export const WHATSAPP_NUMBER = '263773257425';
export const CONTACT_EMAIL = 'info@etechzim.co.zw';
export const COMPANY_NAME = 'eTechZim PVT LTD';

/**
 * Build a pre-filled WhatsApp click-to-chat URL.
 */
export function buildWhatsAppUrl(message) {
  const encoded = encodeURIComponent(message || "Hi eTechZim, I'd like to discuss a technology solution for my business.");
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;
}

/**
 * Safely fire analytics events to GA4, Meta Pixel, and Microsoft Clarity when configured.
 */
export function trackEvent(eventName, params = {}) {
  try {
    if (typeof window === 'undefined') return;
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, params);
    }
    if (typeof window.fbq === 'function') {
      const fbMap = {
        generate_lead: 'Lead',
        whatsapp_click: 'Contact',
        quote_pdf_download: 'InitiateCheckout',
        pc_builder_quote: 'AddToCart',
        package_select: 'ViewContent',
        company_profile_download: 'Lead',
      };
      window.fbq('track', fbMap[eventName] || 'CustomEvent', {
        event_name: eventName,
        ...params,
      });
    }
    if (typeof window.clarity === 'function') {
      window.clarity('set', 'last_action', eventName);
    }
  } catch {
    // Analytics must never break UX
  }
}

/**
 * Capture & persist UTM ad parameters for lead attribution.
 */
function captureUtmParams() {
  try {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const keys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'];
    const found = {};
    keys.forEach((k) => {
      const val = params.get(k);
      if (val) found[k] = val;
    });
    if (Object.keys(found).length > 0) {
      window.sessionStorage.setItem('etechzim_utm', JSON.stringify(found));
    }
  } catch {
    // ignore storage errors
  }
}

function getUtmParams() {
  try {
    if (typeof window === 'undefined') return {};
    const raw = window.sessionStorage.getItem('etechzim_utm');
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

/**
 * Initialize GA4, Meta Pixel, and Microsoft Clarity if environment IDs are provided.
 */
export function initAnalytics() {
  if (typeof window === 'undefined') return;
  captureUtmParams();

  const ga4Id = import.meta.env.VITE_GA4_ID;
  if (ga4Id && !document.getElementById('ga4-script')) {
    const s = document.createElement('script');
    s.id = 'ga4-script';
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ga4Id)}`;
    document.head.appendChild(s);

    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() {
      window.dataLayer.push(arguments);
    };
    window.gtag('js', new Date());
    window.gtag('config', ga4Id);
  }

  const pixelId = import.meta.env.VITE_META_PIXEL_ID;
  if (pixelId && !window.fbq) {
    (function (f, b, e, v, n, t, s) {
      if (f.fbq) return;
      n = f.fbq = function () {
        n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
      };
      if (!f._fbq) f._fbq = n;
      n.push = n;
      n.loaded = true;
      n.version = '2.0';
      n.queue = [];
      t = b.createElement(e);
      t.async = true;
      t.src = v;
      s = b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t, s);
    })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    window.fbq('init', pixelId);
    window.fbq('track', 'PageView');
  }

  const clarityId = import.meta.env.VITE_CLARITY_ID;
  if (clarityId && !window.clarity) {
    (function (c, l, a, r, i, t, y) {
      c[a] =
        c[a] ||
        function () {
          (c[a].q = c[a].q || []).push(arguments);
        };
      t = l.createElement(r);
      t.async = 1;
      t.src = 'https://www.clarity.ms/tag/' + i;
      y = l.getElementsByTagName(r)[0];
      y.parentNode.insertBefore(t, y);
    })(window, document, 'clarity', 'script', clarityId);
  }
}

/**
 * Submit a lead to the self-hosted Contabo CRM API (/api/leads) or configured VITE_FORM_ENDPOINT.
 * Falls back cleanly to FormSubmit.co so no lead is ever silently lost.
 */
export async function submitLead(payload) {
  const endpoint = import.meta.env.VITE_FORM_ENDPOINT || '/api/leads';
  const utm = getUtmParams();
  const enriched = {
    ...payload,
    ...utm,
    submittedAt: new Date().toISOString(),
    pageUrl: typeof window !== 'undefined' ? window.location.href : '',
  };

  trackEvent('generate_lead', {
    service: payload.service || 'General',
    budget: payload.budget || 'Unspecified',
    source: payload.source || 'contact_form',
    ...utm,
  });

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(enriched),
    });

    if (response.ok) {
      return { mode: 'crm_api', ok: true };
    }
  } catch {
    // Self-hosted API unreachable (e.g. local preview without server) — fall back to FormSubmit
  }

  // Fallback: Use FormSubmit.co AJAX endpoint targeting info@etechzim.co.zw
  try {
    const response = await fetch(`https://formsubmit.co/ajax/${CONTACT_EMAIL}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        _subject: `New eTechZim Lead: ${payload.service || 'Website Enquiry'} — ${payload.name || payload.firstName || 'Visitor'}`,
        _template: 'table',
        ...enriched,
      }),
    });
    if (response.ok) {
      return { mode: 'formsubmit', ok: true };
    }
  } catch {
    // Network blocked or offline: fall back to WhatsApp/mailto confirmation
  }

  return { mode: 'direct_handoff', ok: true };
}

/**
 * Open a clean, print-ready Formal Proforma Quote (Save as PDF) for B2B procurement approval.
 */
export function openPrintableQuote({
  customerName,
  company,
  phone,
  email,
  title,
  items,
  quantity = 1,
  discountPercent = 0,
  unitPrice,
  subtotal,
  discountAmount = 0,
  totalPrice,
  notes = '',
}) {
  const quoteRef = `ETZ-${new Date().getFullYear()}-${String(Math.floor(1000 + Math.random() * 9000))}`;
  const today = new Date().toLocaleDateString('en-ZW', { year: 'numeric', month: 'long', day: 'numeric' });
  const validUntil = new Date(Date.now() + 14 * 86400000).toLocaleDateString('en-ZW', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const rowsHtml = items
    .map(
      (item) => `
      <tr>
        <td style="padding:10px 12px;border-bottom:1px solid #e2e8f0;font-weight:600;color:#0f172a;">${item.label}</td>
        <td style="padding:10px 12px;border-bottom:1px solid #e2e8f0;color:#334155;">${item.value}</td>
        <td style="padding:10px 12px;border-bottom:1px solid #e2e8f0;text-align:right;color:#0f172a;">${item.price > 0 ? `+$${item.price.toLocaleString()}` : 'Included'}</td>
      </tr>`
    )
    .join('');

  const html = `<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <title>Proforma Quote ${quoteRef} — eTechZim PVT LTD</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #0f172a; margin: 0; padding: 36px; background: #fff; }
    .container { max-width: 780px; margin: 0 auto; }
    .header { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 3px solid #00a8cc; padding-bottom: 20px; margin-bottom: 24px; }
    .brand h1 { margin: 0; font-size: 26px; letter-spacing: -0.5px; color: #060810; }
    .brand p { margin: 4px 0 0; font-size: 12px; color: #475569; }
    .meta { text-align: right; font-size: 13px; color: #334155; }
    .meta strong { color: #060810; }
    .badge { display: inline-block; background: #e0f7fa; color: #006064; font-weight: 700; font-size: 11px; padding: 4px 10px; border-radius: 999px; text-transform: uppercase; letter-spacing: 0.08em; margin-bottom: 8px; }
    .grid { display: flex; justify-content: space-between; gap: 24px; margin-bottom: 28px; background: #f8fafc; padding: 16px 20px; border-radius: 10px; border: 1px solid #e2e8f0; }
    .grid h4 { margin: 0 0 6px; font-size: 11px; text-transform: uppercase; letter-spacing: 0.08em; color: #64748b; }
    .grid p { margin: 2px 0; font-size: 13px; color: #0f172a; }
    table { width: 100%; border-collapse: collapse; margin-bottom: 24px; font-size: 14px; }
    th { background: #0f172a; color: #fff; text-align: left; padding: 11px 12px; font-size: 12px; text-transform: uppercase; letter-spacing: 0.06em; }
    .totals { width: 320px; margin-left: auto; font-size: 14px; }
    .totals-row { display: flex; justify-content: space-between; padding: 7px 0; border-bottom: 1px solid #e2e8f0; }
    .totals-grand { display: flex; justify-content: space-between; padding: 12px 0; font-size: 20px; font-weight: 800; color: #007799; border-top: 2px solid #0f172a; margin-top: 6px; }
    .terms { margin-top: 32px; padding-top: 16px; border-top: 1px solid #e2e8f0; font-size: 12px; color: #475569; line-height: 1.6; }
    .print-btn { position: fixed; top: 18px; right: 18px; background: #00a8cc; color: #000; border: none; padding: 10px 18px; font-weight: 700; border-radius: 8px; cursor: pointer; font-size: 13px; }
    @media print { .print-btn { display: none; } body { padding: 0; } }
  </style>
</head>
<body>
  <button class="print-btn" onclick="window.print()">Print / Save as PDF</button>
  <div class="container">
    <div class="header">
      <div class="brand">
        <img src="${window.location.origin}/logo.png" alt="eTechZim PVT LTD" style="height:34px;margin-bottom:8px;display:block;" />
        <span class="badge">Proforma Quotation</span>
        <h1>eTechZim PVT LTD</h1>
        <p>Global Technology Partner &bull; Always On, Always There</p>
        <p>Email: ${CONTACT_EMAIL} &bull; WhatsApp: +263 77 325 7425</p>
      </div>
      <div class="meta">
        <div><strong>Quote Ref:</strong> ${quoteRef}</div>
        <div><strong>Date:</strong> ${today}</div>
        <div><strong>Valid Until:</strong> ${validUntil}</div>
        <div><strong>Currency:</strong> USD</div>
      </div>
    </div>

    <div class="grid">
      <div>
        <h4>Prepared For</h4>
        <p><strong>${customerName || 'Valued Client'}</strong></p>
        ${company ? `<p>${company}</p>` : ''}
        ${phone ? `<p>WhatsApp / Tel: ${phone}</p>` : ''}
        ${email ? `<p>Email: ${email}</p>` : ''}
      </div>
      <div>
        <h4>Solution Summary</h4>
        <p><strong>${title}</strong></p>
        <p>Quantity: ${quantity} unit${quantity > 1 ? 's' : ''}</p>
        <p>Warranty: 12-Month Hardware Warranty</p>
      </div>
    </div>

    <table>
      <thead>
        <tr>
          <th>Component / Feature</th>
          <th>Specification</th>
          <th style="text-align:right;">Unit Price (USD)</th>
        </tr>
      </thead>
      <tbody>
        ${rowsHtml}
      </tbody>
    </table>

    <div class="totals">
      <div class="totals-row"><span>Unit Price</span><strong>$${unitPrice.toLocaleString()}</strong></div>
      <div class="totals-row"><span>Quantity</span><strong>× ${quantity}</strong></div>
      <div class="totals-row"><span>Subtotal</span><strong>$${subtotal.toLocaleString()}</strong></div>
      ${
        discountPercent > 0
          ? `<div class="totals-row" style="color:#059669;"><span>Corporate Bulk Discount (${discountPercent}%)</span><strong>-$${discountAmount.toLocaleString()}</strong></div>`
          : ''
      }
      <div class="totals-grand"><span>Estimated Total (USD)</span><span>$${totalPrice.toLocaleString()}</span></div>
    </div>

    <div class="terms">
      <strong>Terms &amp; Next Steps:</strong><br/>
      1. This is an instant formal estimate valid for 14 days. Final VAT/tax invoice will be issued upon order confirmation.<br/>
      2. Accepted payment methods: ClicknPay, USD Cash, Nostro Bank Transfer, EcoCash USD, InnBucks, and Corporate Purchase Orders (approved accounts).<br/>
      3. Standard build &amp; delivery lead time: 5–10 business days (regional &amp; international delivery available).<br/>
      ${notes ? `4. Notes: ${notes}<br/>` : ''}
      To lock in pricing or request a formal VAT invoice, reply on WhatsApp (+263 77 325 7425) with Quote Ref <strong>${quoteRef}</strong>.
    </div>
  </div>
</body>
</html>`;

  const win = window.open('', '_blank', 'width=900,height=750');
  if (win) {
    win.document.open();
    win.document.write(html);
    win.document.close();
  }
  trackEvent('quote_pdf_download', { quote_ref: quoteRef, total_usd: totalPrice, quantity });
  return quoteRef;
}

/**
 * Open a clean printable/downloadable eTechZim Corporate Profile for B2B procurement teams.
 */
export function openCompanyProfile() {
  const html = `<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <title>eTechZim PVT LTD — Corporate Profile</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #0f172a; margin: 0; padding: 36px; line-height: 1.55; }
    .container { max-width: 780px; margin: 0 auto; }
    .hero { background: #060810; color: #fff; padding: 32px; border-radius: 14px; margin-bottom: 28px; }
    .hero h1 { margin: 0 0 6px; font-size: 30px; color: #00d4ff; }
    .hero p { margin: 0; color: #cbd5e1; font-size: 14px; }
    h2 { font-size: 17px; color: #007799; border-bottom: 2px solid #e2e8f0; padding-bottom: 6px; margin-top: 26px; }
    .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
    .card { background: #f8fafc; border: 1px solid #e2e8f0; padding: 14px 16px; border-radius: 10px; }
    .card h3 { margin: 0 0 6px; font-size: 14px; color: #0f172a; }
    .card p { margin: 0; font-size: 12.5px; color: #475569; }
    .print-btn { position: fixed; top: 18px; right: 18px; background: #00d4ff; color: #000; border: none; padding: 10px 18px; font-weight: 700; border-radius: 8px; cursor: pointer; font-size: 13px; }
    @media print { .print-btn { display: none; } body { padding: 0; } }
  </style>
</head>
<body>
  <button class="print-btn" onclick="window.print()">Print / Save as PDF</button>
  <div class="container">
    <div class="hero">
      <div style="display:inline-block;background:#fff;padding:6px 12px;border-radius:8px;margin-bottom:12px;">
        <img src="${window.location.origin}/logo.png" alt="eTechZim PVT LTD" style="height:30px;display:block;" />
      </div>
      <h1>eTechZim PVT LTD</h1>
      <p>Global Technology Partner &bull; Always On, Always There</p>
    </div>

    <h2>About Us</h2>
    <p style="font-size:13.5px;color:#334155;">
      eTechZim PVT LTD is a global enterprise technology &amp; software partner (headquartered in Zimbabwe) engineered to drive measurable business profitability worldwide. We deliver bespoke software development (including ClicknPay integrations), the <strong>Pineapple Crown All-in-One Desktop PC</strong> series, 3D Hologram Fan Displays, AI &amp; WhatsApp Business Automation, Interactive Smartboards, and Zero-Downtime Network Infrastructure.
    </p>

    <h2>Core Solutions &amp; Verticals</h2>
    <div class="grid">
      <div class="card">
        <h3>Pineapple Crown All-in-One PCs</h3>
        <p>Sleek, space-saving custom All-in-One desktops starting at $580 USD with Intel i3–i9, 12-month hardware warranty, and corporate bulk pricing.</p>
      </div>
      <div class="card">
        <h3>3D Hologram Fan Displays</h3>
        <p>High-impact floating 3D visuals for international expos, product launches, and retail storefronts. Available for event rental or outright purchase with custom 3D animation.</p>
      </div>
      <div class="card">
        <h3>AI Services &amp; WhatsApp Automation</h3>
        <p>24/7 AI sales &amp; customer support agents, automated invoice/inventory pipelines, and business intelligence dashboards that cut admin overhead by up to 70%.</p>
      </div>
      <div class="card">
        <h3>Interactive Smartboards &amp; AV</h3>
        <p>4K collaborative smartboards, digital signage, and complete executive boardroom &amp; school campus AV deployments.</p>
      </div>
      <div class="card">
        <h3>Zero-Downtime Network Infrastructure</h3>
        <p>Enterprise LAN/WAN design, structured cabling, multi-ISP failover (Fiber + Starlink), Wi-Fi 6 coverage, and monthly managed IT retainers.</p>
      </div>
      <div class="card">
        <h3>Bespoke Software Development</h3>
        <p>Full-stack web apps, mobile apps, ERP/POS integrations, and custom API engineering built for African operating conditions.</p>
      </div>
    </div>

    <h2>Why Corporates &amp; Schools Choose eTechZim</h2>
    <ul style="font-size:13px;color:#334155;padding-left:20px;">
      <li><strong>Resilient engineering:</strong> Power-resilient hardware &amp; multi-ISP network redundancy built for demanding environments.</li>
      <li><strong>End-to-end accountability:</strong> Supply, installation, staff training, and 24/7 engineering support.</li>
      <li><strong>Flexible B2B commercial terms:</strong> Bulk corporate discounts, rental packages, and monthly SLA retainers.</li>
    </ul>

    <h2>Contact &amp; Procurement Desk</h2>
    <p style="font-size:13px;color:#334155;">
      <strong>Reach:</strong> Serving Clients Worldwide (Headquartered in Zimbabwe)<br/>
      <strong>Email:</strong> ${CONTACT_EMAIL}<br/>
      <strong>WhatsApp / Direct Sales:</strong> +263 77 325 7425<br/>
      <strong>Website:</strong> https://etechzim.co.zw
    </p>
  </div>
</body>
</html>`;

  const win = window.open('', '_blank', 'width=900,height=750');
  if (win) {
    win.document.open();
    win.document.write(html);
    win.document.close();
  }
  trackEvent('company_profile_download', { source: 'website' });
}
