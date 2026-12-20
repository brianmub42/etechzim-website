import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 4050);
const DATA_DIR = process.env.LEADS_DATA_DIR || path.join(__dirname, 'data');
const DATA_FILE = path.join(DATA_DIR, 'leads.json');
const ADMIN_PASSWORD = process.env.LEADS_ADMIN_PASSWORD || 'etechzim-admin-2026';
const ALLOWED_ORIGIN = process.env.ALLOWED_ORIGIN || '*';
const WEBHOOK_NOTIFY_URL = process.env.WEBHOOK_NOTIFY_URL || '';
const NOTIFY_EMAIL = process.env.NOTIFY_EMAIL || 'info@etechzim.co.zw';
const WEB3FORMS_KEY = process.env.WEB3FORMS_KEY || '';
const SITE_ORIGIN = process.env.SITE_ORIGIN || 'https://etechzim.co.zw';

fs.mkdirSync(DATA_DIR, { recursive: true });
if (!fs.existsSync(DATA_FILE)) {
  fs.writeFileSync(DATA_FILE, '[]', 'utf8');
}

function readLeads() {
  try {
    const raw = fs.readFileSync(DATA_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeLeads(leads) {
  const tmp = `${DATA_FILE}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(leads, null, 2), 'utf8');
  fs.renameSync(tmp, DATA_FILE);
}

function sendJson(res, status, data) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': ALLOWED_ORIGIN,
    'Access-Control-Allow-Methods': 'GET, POST, PATCH, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Admin-Password',
  });
  res.end(JSON.stringify(data));
}

function isAuthorized(req, urlObj) {
  const headerPw = req.headers['x-admin-password'];
  const auth = req.headers.authorization || '';
  const bearer = auth.startsWith('Bearer ') ? auth.slice(7).trim() : '';
  const queryPw = urlObj.searchParams.get('key') || '';
  const candidate = headerPw || bearer || queryPw;
  if (!candidate) return false;
  const a = Buffer.from(candidate);
  const b = Buffer.from(ADMIN_PASSWORD);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

function parseBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk;
      if (body.length > 512 * 1024) {
        reject(new Error('Payload too large'));
        req.destroy();
      }
    });
    req.on('end', () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch {
        reject(new Error('Invalid JSON'));
      }
    });
    req.on('error', reject);
  });
}

function csvEscape(value) {
  const str = String(value ?? '');
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

async function notifyLead(lead) {
  const subject = `New eTechZim Lead: ${lead.service} — ${lead.name}`;
  const utmSummary = [lead.utm_source, lead.utm_medium, lead.utm_campaign].filter(Boolean).join(' / ');
  const summaryLines = [
    `Lead ID: ${lead.id}`,
    `Name: ${lead.name}`,
    lead.company ? `Company/School: ${lead.company}` : null,
    lead.phone ? `Phone/WhatsApp: ${lead.phone}` : null,
    lead.email ? `Email: ${lead.email}` : null,
    `Service: ${lead.service}`,
    `Budget: ${lead.budget}`,
    `Source: ${lead.source}`,
    utmSummary ? `Ad Campaign (UTM): ${utmSummary}` : null,
    lead.message ? `\nDetails:\n${lead.message}` : null,
    `\nManage in CRM: ${SITE_ORIGIN}/admin`,
  ].filter(Boolean).join('\n');

  // 1. Optional custom webhook (Slack / n8n / Make / Discord)
  if (WEBHOOK_NOTIFY_URL) {
    try {
      await fetch(WEBHOOK_NOTIFY_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: `${subject}\n${summaryLines}`, lead }),
      });
    } catch {
      // Non-blocking
    }
  }

  // 2. Instant Email Alert via Web3Forms (if key configured) or FormSubmit.co
  if (WEB3FORMS_KEY) {
    try {
      await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject,
          from_name: 'eTechZim Website CRM',
          replyto: lead.email || undefined,
          message: summaryLines,
        }),
      });
      return;
    } catch {
      // Fall through to FormSubmit
    }
  }

  if (NOTIFY_EMAIL) {
    try {
      await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(NOTIFY_EMAIL)}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          Origin: SITE_ORIGIN,
          Referer: `${SITE_ORIGIN}/`,
        },
        body: JSON.stringify({
          _subject: subject,
          _template: 'table',
          Lead_ID: lead.id,
          Name: lead.name,
          Company: lead.company || '-',
          Phone_WhatsApp: lead.phone || '-',
          Email: lead.email || '-',
          Service: lead.service,
          Budget: lead.budget,
          Source: lead.source,
          Ad_UTM: utmSummary || '-',
          Message: lead.message || '-',
          CRM_Dashboard: `${SITE_ORIGIN}/admin`,
        }),
      });
    } catch {
      // Non-blocking
    }
  }
}

const ADMIN_HTML_PATH = path.join(__dirname, 'admin.html');

const server = http.createServer(async (req, res) => {
  const urlObj = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
  const pathname = urlObj.pathname;

  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': ALLOWED_ORIGIN,
      'Access-Control-Allow-Methods': 'GET, POST, PATCH, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Admin-Password',
    });
    res.end();
    return;
  }

  // Health check
  if (req.method === 'GET' && pathname === '/api/health') {
    sendJson(res, 200, { ok: true, service: 'etechzim-leads', count: readLeads().length });
    return;
  }

  // Serve Admin CRM UI
  if (req.method === 'GET' && (pathname === '/admin' || pathname === '/admin/')) {
    try {
      const html = fs.readFileSync(ADMIN_HTML_PATH, 'utf8');
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(html);
    } catch {
      res.writeHead(500, { 'Content-Type': 'text/plain' });
      res.end('Admin UI missing');
    }
    return;
  }

  // Public Lead Capture Endpoint
  if (req.method === 'POST' && pathname === '/api/leads') {
    try {
      const payload = await parseBody(req);
      const name = String(payload.name || '').trim();
      const phone = String(payload.phone || '').trim();
      const email = String(payload.email || '').trim();

      if (!name || (!phone && !email)) {
        sendJson(res, 400, { ok: false, error: 'Name and either phone or email are required.' });
        return;
      }

      const lead = {
        id: `LD-${Date.now().toString(36).toUpperCase()}-${crypto.randomBytes(2).toString('hex').toUpperCase()}`,
        name,
        phone,
        email,
        company: String(payload.company || '').trim(),
        service: String(payload.service || 'General Enquiry').trim(),
        budget: String(payload.budget || 'Not specified').trim(),
        message: String(payload.message || '').trim(),
        source: String(payload.source || 'website').trim(),
        pageUrl: String(payload.pageUrl || '').trim(),
        utm_source: String(payload.utm_source || '').trim(),
        utm_medium: String(payload.utm_medium || '').trim(),
        utm_campaign: String(payload.utm_campaign || '').trim(),
        utm_content: String(payload.utm_content || '').trim(),
        status: 'new',
        notes: '',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      const leads = readLeads();
      leads.unshift(lead);
      writeLeads(leads);
      notifyLead(lead);

      sendJson(res, 201, { ok: true, id: lead.id });
    } catch (err) {
      sendJson(res, 400, { ok: false, error: err.message || 'Bad request' });
    }
    return;
  }

  // Protected: List Leads
  if (req.method === 'GET' && pathname === '/api/leads') {
    if (!isAuthorized(req, urlObj)) {
      sendJson(res, 401, { ok: false, error: 'Unauthorized' });
      return;
    }
    const leads = readLeads();
    sendJson(res, 200, { ok: true, leads });
    return;
  }

  // Protected: Export CSV
  if (req.method === 'GET' && pathname === '/api/leads/export.csv') {
    if (!isAuthorized(req, urlObj)) {
      sendJson(res, 401, { ok: false, error: 'Unauthorized' });
      return;
    }
    const leads = readLeads();
    const cols = [
      'id',
      'createdAt',
      'status',
      'name',
      'company',
      'phone',
      'email',
      'service',
      'budget',
      'source',
      'utm_source',
      'utm_medium',
      'utm_campaign',
      'message',
      'notes',
    ];
    const rows = [
      cols.join(','),
      ...leads.map((l) => cols.map((c) => csvEscape(l[c])).join(',')),
    ];
    res.writeHead(200, {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="etechzim-leads-${new Date().toISOString().slice(0, 10)}.csv"`,
    });
    res.end(rows.join('\n'));
    return;
  }

  // Protected: Update lead status or notes
  if (req.method === 'PATCH' && pathname.startsWith('/api/leads/')) {
    if (!isAuthorized(req, urlObj)) {
      sendJson(res, 401, { ok: false, error: 'Unauthorized' });
      return;
    }
    const id = decodeURIComponent(pathname.slice('/api/leads/'.length));
    try {
      const payload = await parseBody(req);
      const leads = readLeads();
      const idx = leads.findIndex((l) => l.id === id);
      if (idx === -1) {
        sendJson(res, 404, { ok: false, error: 'Lead not found' });
        return;
      }
      const allowedStatuses = ['new', 'contacted', 'qualified', 'won', 'lost'];
      if (payload.status && allowedStatuses.includes(payload.status)) {
        leads[idx].status = payload.status;
      }
      if (typeof payload.notes === 'string') {
        leads[idx].notes = payload.notes.trim();
      }
      leads[idx].updatedAt = new Date().toISOString();
      writeLeads(leads);
      sendJson(res, 200, { ok: true, lead: leads[idx] });
    } catch (err) {
      sendJson(res, 400, { ok: false, error: err.message || 'Bad request' });
    }
    return;
  }

  sendJson(res, 404, { ok: false, error: 'Not found' });
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`eTechZim Leads API & Admin CRM running on http://127.0.0.1:${PORT}`);
});
