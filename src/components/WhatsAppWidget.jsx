import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Send, X } from 'lucide-react';
import { WHATSAPP_NUMBER, buildWhatsAppUrl, trackEvent } from '../utils/leadHelpers';

const SYSTEM_PROMPT = `
You are the official eTechZim AI Sales & Support Assistant, representing eTechZim PVT LTD—a global technology and software engineering partner headquartered in Zimbabwe.
Your goal is to answer visitors' questions accurately and guide qualified buyers to request a quote or chat with our sales & engineering desk on WhatsApp.

=== eTechZim Knowledge Base ===
- Company: eTechZim PVT LTD (Global technology partner, headquartered in Zimbabwe)
- Contact: Email info@etechzim.co.zw | WhatsApp/Phone +263 77 325 7425
- Response SLA: Under 15 minutes on WhatsApp (Mon–Fri); same business day for formal email quotes.
- Core Offerings & Pricing (USD):
  1. Pineapple Crown All-in-One Desktop PCs (by eTechZim):
     - Starts at $580 USD (base: Office & Admin, Intel Core i3, 8GB RAM, 256GB NVMe SSD, 21.5" Full HD).
     - Upgrades: Processor (i5 +$80, i7 +$180, i9 +$320), RAM (16GB +$60, 32GB +$130, 64GB +$250), Storage (512GB +$40, 1TB +$90, 2TB +$170), Display (24" +$50, 27" +$110, 32" 4K +$200).
     - Add-ons: Extended 24-Month Local Warranty (+$45), Wi-Fi 6 (+$20), Dedicated GPU (+$85), HD Webcam (+$20), Wireless KB+Mouse (+$25), Windows 11 Pro (+$35).
     - Corporate Bulk Discounts: 5+ units (5% off), 10+ units (10% off), 20+ units (15% off). 12-month hardware warranty.
  2. 3D Hologram Fan Displays (Buy or Event Hire):
     - Pricing is custom-quoted based on display size, number of units, event duration, location, and 3D animation requirements. Available as Weekend Activation, Expo/ZITF Booth Pro, or Monthly Retail Lease. Custom 3D animation included.
  3. Managed IT & Zero-Downtime Network Retainers:
     - SME Care ($199/mo), Business Pro ($499/mo), Enterprise SLA (custom). Includes multi-ISP failover (Fiber + Starlink), Wi-Fi 6, and 24/7 support.
  4. AI Services & WhatsApp Business Automation:
     - Starter WhatsApp AI Agent ($350 setup + $99/mo), Growth Workflow Automation ($950 setup + $249/mo), Custom Enterprise AI.
  5. Interactive Smartboards & Boardroom AV: 4K interactive displays for schools and boardrooms.
  6. Bespoke Software Development: Web apps, mobile apps, ERP/POS & API integrations.

=== Guidelines ===
1. Keep replies concise, helpful, and commercial.
2. Always match the exact USD prices above.
3. Whenever the user asks for a formal quote, event date availability, bulk order, or to speak with a human, answer briefly and append '[WHATSAPP_REFERRAL]' at the end.
`;

const WhatsAppWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const getFormattedTime = () => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  const [messages, setMessages] = useState([
    {
      id: 'msg-1',
      text: 'Welcome to eTechZim — Always On, Always There.',
      sender: 'bot',
      time: getFormattedTime(),
    },
    {
      id: 'msg-2',
      text: 'Ask me about Pineapple Crown All-in-One PCs (from $580), 3D Hologram Rentals, AI WhatsApp Bots, or Managed IT packages!',
      sender: 'bot',
      time: getFormattedTime(),
    },
  ]);

  const chatEndRef = useRef(null);

  const chips = [
    { label: 'Pineapple Crown PCs', text: 'Tell me about the Pineapple Crown All-in-One PC pricing and bulk discounts.' },
    { label: '3D Hologram Hire', text: 'How can I hire a 3D Hologram Display for an event?' },
    { label: 'Custom Software & AI', text: 'Tell me about your custom software development and AI WhatsApp automation.' },
    { label: 'Managed IT Plans', text: 'What are your monthly Managed IT and Network packages?' },
  ];

  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping]);

  const mapHistory = () => {
    const mapped = [
      {
        role: 'model',
        parts: [
          {
            text: 'Welcome to eTechZim! Ask me about Pineapple Crown PCs, 3D Hologram Rentals, AI automation, or Managed IT.',
          },
        ],
      },
    ];

    messages.forEach((msg) => {
      if (msg.id !== 'msg-1' && msg.id !== 'msg-2') {
        mapped.push({
          role: msg.sender === 'user' ? 'user' : 'model',
          parts: [{ text: msg.text.replace(/\[WHATSAPP_REFERRAL\]/gi, '').trim() }],
        });
      }
    });
    return mapped;
  };

  const callAI = async (userText) => {
    const proxyUrl = import.meta.env.VITE_AI_PROXY_URL;
    const history = mapHistory();

    // Preferred: Backend proxy (keeps Gemini API key off the client bundle)
    if (proxyUrl) {
      const res = await fetch(proxyUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userText, history, systemPrompt: SYSTEM_PROMPT }),
      });
      if (!res.ok) throw new Error(`Proxy error ${res.status}`);
      const data = await res.json();
      if (data.reply) return data.reply;
    }

    // Optional direct fallback only if user configured VITE_GEMINI_API_KEY
    const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error('No AI endpoint configured; using local sales assistant.');
    }

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [...history, { role: 'user', parts: [{ text: userText }] }],
          systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
          generationConfig: { temperature: 0.4, maxOutputTokens: 500 },
        }),
      }
    );

    if (!response.ok) throw new Error(`Gemini API Error: ${response.status}`);
    const data = await response.json();
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!text) throw new Error('Empty AI response');
    return text;
  };

  const getLocalFallbackResponse = (input) => {
    const text = input.toLowerCase();

    const rules = [
      {
        keywords: ['pineapple', 'pc', 'computer', 'builder', 'desktop', 'all-in-one', 'aio', 'hardware'],
        response:
          'Our Pineapple Crown All-in-One PCs start at $580 USD (Core i3, 8GB RAM, 256GB NVMe SSD, 21.5" FHD) — sleek, space-saving, and energy-efficient with a 12-month hardware warranty. Bulk discounts: 5% off (5+), 10% off (10+), 15% off (20+). Want a formal quote? [WHATSAPP_REFERRAL]',
      },
      {
        keywords: ['hologram', 'holographic', '3d', 'display', 'fan', 'expo', 'zitf', 'event', 'rent', 'hire'],
        response:
          '3D Hologram Fan Displays are available for outright purchase or turnkey event hire (Weekend Activations, Expo/ZITF Booths, and Monthly Retail Leases) with custom 3D animation included. Because every setup depends on display size, units, venue, and duration, we prepare tailored quotes—message us on WhatsApp for fast pricing & date availability: [WHATSAPP_REFERRAL]',
      },
      {
        keywords: ['ai', 'chatbot', 'whatsapp', 'automation', 'bot'],
        response:
          'Our AI WhatsApp & Business Automation packages start at $350 setup + $99/mo for a 24/7 AI sales/support bot, up to $950 setup + $249/mo for full workflow automation. Want a live demo for your business? [WHATSAPP_REFERRAL]',
      },
      {
        keywords: ['network', 'internet', 'wifi', 'retainer', 'managed', 'starlink', 'cabling'],
        response:
          'Managed IT & Zero-Downtime Network Retainers:\n• SME Care: $199/mo\n• Business Pro (Fiber + Starlink failover & 24/7 support): $499/mo\n• Enterprise SLA: Custom\nChat with our engineers to assess your office: [WHATSAPP_REFERRAL]',
      },
      {
        keywords: ['smartboard', 'smart board', 'av', 'boardroom', 'school', 'classroom'],
        response:
          'We supply and install 4K Interactive Smartboards & full boardroom/school AV systems across Zimbabwe, with training and local warranty. Need a campus or boardroom quote? [WHATSAPP_REFERRAL]',
      },
      {
        keywords: ['price', 'pricing', 'cost', 'quote', 'discount', 'bulk', 'buy', 'order'],
        response:
          'Pineapple Crown PCs start at $580, Managed IT from $199/mo, AI WhatsApp Bots from $350 setup + $99/mo, and 3D Hologram Hiring is custom-quoted per event & setup. Connect with our sales desk for an instant formal USD quote: [WHATSAPP_REFERRAL]',
      },
      {
        keywords: ['contact', 'email', 'phone', 'location', 'harare', 'where'],
        response:
          'eTechZim serves enterprise clients worldwide (headquartered in Zimbabwe). Email: info@etechzim.co.zw | WhatsApp: +263 77 325 7425. [WHATSAPP_REFERRAL]',
      },
    ];

    let bestMatch = null;
    let maxMatches = 0;
    rules.forEach((rule) => {
      const count = rule.keywords.reduce((acc, kw) => (text.includes(kw) ? acc + 1 : acc), 0);
      if (count > maxMatches) {
        maxMatches = count;
        bestMatch = rule;
      }
    });

    if (bestMatch && maxMatches > 0) {
      const isReferral = bestMatch.response.includes('[WHATSAPP_REFERRAL]');
      return {
        text: bestMatch.response.replace('[WHATSAPP_REFERRAL]', '').trim(),
        showWhatsapp: isReferral,
      };
    }

    return {
      text: 'Our engineering & sales team can give you an exact answer and USD quote on WhatsApp right now (typically under 15 mins):',
      showWhatsapp: true,
    };
  };

  const handleSend = async (textToSend) => {
    if (!textToSend.trim()) return;

    const userMsg = {
      id: `user-${Date.now()}`,
      text: textToSend,
      sender: 'user',
      time: getFormattedTime(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    try {
      const replyText = await callAI(textToSend);
      setIsTyping(false);
      const isReferral = replyText.includes('[WHATSAPP_REFERRAL]');
      const cleanReply = replyText.replace(/\[WHATSAPP_REFERRAL\]/gi, '').trim();

      setMessages((prev) => [
        ...prev,
        {
          id: `bot-${Date.now()}`,
          text: cleanReply,
          sender: 'bot',
          time: getFormattedTime(),
          showWhatsapp: isReferral,
          whatsappUrl: buildWhatsAppUrl(`Hi eTechZim! Following up from your website chat: "${textToSend}"`),
        },
      ]);
    } catch {
      const localResponse = getLocalFallbackResponse(textToSend);
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: `bot-${Date.now()}`,
          text: localResponse.text,
          sender: 'bot',
          time: getFormattedTime(),
          showWhatsapp: localResponse.showWhatsapp,
          whatsappUrl: buildWhatsAppUrl(`Hi eTechZim! Following up from your website chat: "${textToSend}"`),
        },
      ]);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') handleSend(inputText);
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 font-sans">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.92 }}
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            className="mb-4 w-[360px] h-[500px] max-w-[calc(100vw-2rem)] bg-bg2/95 border border-borderLine rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.65)] overflow-hidden flex flex-col backdrop-blur-xl"
          >
            {/* Header */}
            <div className="bg-bg3 border-b border-borderLine p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-accent/10 border border-accent/30 flex items-center justify-center text-accent font-bold font-heading text-sm">
                    eTZ
                  </div>
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-bg3 rounded-full animate-pulse"></span>
                </div>
                <div>
                  <h4 className="text-sm font-bold text-textPrimary font-heading">eTechZim Sales Assistant</h4>
                  <p className="text-[11px] text-emerald-400">Replies instantly &bull; Sales Desk</p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <a
                  href={buildWhatsAppUrl("Hi eTechZim, I'd like to speak with your sales team.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('whatsapp_click', { source: 'widget_header' })}
                  className="text-green-500 hover:text-green-400 p-1.5 rounded-lg hover:bg-bg2 transition-colors"
                  aria-label="Open WhatsApp"
                  title="Switch to WhatsApp"
                >
                  <MessageCircle size={18} />
                </a>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="text-muted hover:text-textPrimary p-1.5 rounded-lg hover:bg-bg2 transition-colors"
                  aria-label="Close Chat"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col max-w-[88%] ${msg.sender === 'user' ? 'ml-auto items-end' : 'mr-auto items-start'}`}
                >
                  <div
                    className={`p-3 rounded-2xl text-sm ${
                      msg.sender === 'user'
                        ? 'bg-accent3/20 border border-accent3/30 text-textPrimary rounded-tr-none'
                        : 'bg-accent/10 border border-accent/20 text-textPrimary rounded-tl-none'
                    }`}
                  >
                    <p className="whitespace-pre-wrap leading-relaxed">{msg.text}</p>
                    {msg.showWhatsapp && (
                      <a
                        href={msg.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => trackEvent('whatsapp_click', { source: 'widget_referral' })}
                        className="mt-3 inline-flex items-center gap-2 bg-[#25d366] text-black font-bold px-3.5 py-2 rounded-lg text-xs hover:bg-opacity-90 transition-all uppercase tracking-wider"
                      >
                        <MessageCircle size={14} /> Continue on WhatsApp
                      </a>
                    )}
                  </div>
                  <span className="text-[10px] text-muted/60 mt-1 px-1">{msg.time}</span>
                </div>
              ))}

              {isTyping && (
                <div className="flex flex-col items-start max-w-[85%] mr-auto">
                  <div className="p-3 bg-accent/10 border border-accent/20 text-textPrimary rounded-2xl rounded-tl-none">
                    <div className="flex gap-1.5 items-center py-1 px-2">
                      <span className="w-1.5 h-1.5 bg-accent rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                      <span className="w-1.5 h-1.5 bg-accent rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                      <span className="w-1.5 h-1.5 bg-accent rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                    </div>
                  </div>
                </div>
              )}

              {!messages.some((m) => m.sender === 'user') && !isTyping && (
                <div className="space-y-2 pt-1">
                  <p className="text-[11px] text-muted px-1 font-semibold uppercase tracking-wider">Quick Pricing &amp; Info:</p>
                  <div className="flex flex-wrap gap-2">
                    {chips.map((chip, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleSend(chip.text)}
                        className="bg-bg3 hover:bg-accent/10 border border-borderLine hover:border-accent text-muted hover:text-accent rounded-full px-3 py-1.5 text-[11px] font-medium transition-all text-left"
                      >
                        {chip.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div ref={chatEndRef} />
            </div>

            {/* Input */}
            <div className="p-3.5 border-t border-borderLine bg-bg3 flex gap-2">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={handleKeyPress}
                placeholder="Ask about pricing, rentals, PCs..."
                className="flex-1 bg-bg border border-borderLine rounded-lg px-3.5 py-2 text-sm text-textPrimary placeholder:text-muted/50 focus:outline-none focus:ring-1 focus:ring-accent/50"
              />
              <button
                type="button"
                onClick={() => handleSend(inputText)}
                disabled={!inputText.trim() || isTyping}
                className="bg-accent text-black p-2.5 rounded-lg hover:bg-opacity-90 disabled:opacity-50 transition-all"
                aria-label="Send Message"
              >
                <Send size={16} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button — Calm, Refined Emerald */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="relative group w-13 h-13 p-3.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-full shadow-lg border border-emerald-400/30 flex items-center justify-center hover:scale-105 active:scale-95 transition-all"
        aria-label={isOpen ? 'Close Chat' : 'Chat with eTechZim Sales'}
      >
        {isOpen ? <X size={22} /> : <MessageCircle size={22} />}
      </button>
    </div>
  );
};

export default WhatsAppWidget;
