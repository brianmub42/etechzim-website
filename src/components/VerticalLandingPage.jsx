import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, Check, MessageCircle, ShieldCheck } from 'lucide-react';
import { useLead } from '../context/LeadContext';
import { buildWhatsAppUrl, trackEvent } from '../utils/leadHelpers';
import PineappleCrownShowcase from './PineappleCrownShowcase';

export const VERTICAL_PAGES = {
  '/pineapple-crown-all-in-one-pc': {
    metaTitle: 'Pineapple Crown All-in-One Desktop PCs | eTechZim',
    metaDesc:
      'Custom Pineapple Crown All-in-One desktop computers. Sleek, space-saving, energy-efficient desktops starting at $580 USD with 12-month hardware warranty and corporate bulk discounts.',
    badge: 'Pineapple Crown Series by eTechZim',
    logo: '/images/pineapple-crown-logo-light.png',
    headline: 'Sleek, Custom-Built All-in-One Desktop PCs',
    subheadline:
      'Upgrade your office, school lab, or reception desk with cable-free, energy-efficient performance. Pineapple Crown All-in-One PCs start at $580 USD with 12-month hardware warranty and up to 15% off for corporate fleets.',
    image: '/images/pineapple-crown-aio.jpg',
    serviceKey: 'Pineapple Crown All-in-One PCs',
    defaultBudget: '$500–$2,000',
    highlights: [
      'Starting at $580 USD (Intel Core i3, 8GB RAM, 256GB NVMe SSD, 21.5" Full HD)',
      'Clean, cable-free All-in-One chassis — no bulky desktop towers cluttering desks',
      'Energy-efficient low-power draw ideal for modern offices & solar/inverter setups',
      'Scale up to Core i9, 64GB RAM, 2TB SSD & 32" 4K displays',
      'Corporate fleet discounts: 5% off (5+), 10% off (10+), 15% off (20+ units)',
      '12-Month Hardware Warranty (optional 24-month upgrade)',
    ],
    tiers: [
      { name: 'Office Starter', price: '$580', detail: 'i3 • 8GB • 256GB NVMe SSD • 21.5" Full HD' },
      { name: 'Business Pro', price: '$810', detail: 'i5 • 16GB • 512GB NVMe SSD • 24" Full HD' },
      { name: 'Executive / Creative', price: '$1,160', detail: 'i7 • 32GB • 1TB NVMe SSD • 27" QHD' },
    ],
    faqs: [
      {
        q: 'Can we customize specs for different departments?',
        a: 'Yes! Every Pineapple Crown All-in-One is built to order—choose Intel Core i3 to i9, 8GB to 64GB RAM, up to 2TB NVMe SSD, and 21.5" to 32" 4K displays.',
      },
      {
        q: 'Do you supply schools and corporate offices in bulk?',
        a: 'Yes. We supply 5 to 200+ units with tiered bulk discounts up to 15%, custom Windows 11 Pro imaging, and nationwide Zimbabwe delivery.',
      },
    ],
  },
  '/hologram-displays-zimbabwe': {
    metaTitle: '3D Hologram Fan Display Rentals & Sales in Harare, Zimbabwe | eTechZim',
    metaDesc:
      'Hire or buy 3D Hologram Fan Displays in Zimbabwe for ZITF, Harare Agricultural Show, product launches, and retail storefronts. Custom packages with 3D animation and full setup.',
    badge: 'Event Rentals & Retail Displays',
    headline: '3D Hologram Fan Displays That Stop Foot Traffic',
    subheadline:
      'Command attention at ZITF, Harare Agricultural Show, corporate launches, and malls. Available for tailored event hire or outright purchase—including custom 3D animation and full technical setup.',
    image: '/images/hologram-display.jpg',
    serviceKey: 'Hologram Fan Displays (Purchase / Rental)',
    defaultBudget: '$500–$2,000',
    highlights: [
      'Floating 3D mid-air visuals visible even in bright exhibition halls',
      'In-house 3D studio turns your logo or product into spinning holographic video',
      'Turnkey Harare delivery, protective safety stand, and technician setup',
      'Available as single 65cm–100cm units or synced multi-fan hologram walls',
    ],
    tiers: [
      { name: 'Weekend Activation', price: 'Custom Quote', detail: '1× 65cm fan + stand + 1 custom 3D logo animation' },
      { name: 'Expo / ZITF Booth Pro', price: 'Custom Quote', detail: '2× synced fans or 100cm unit + 3 custom 3D visuals' },
      { name: 'Monthly Retail Lease', price: 'Custom Quote', detail: 'Storefront mount + 2 fresh 3D promo animations/mo' },
    ],
    faqs: [
      {
        q: 'Do I need to supply my own 3D video content?',
        a: 'No! Send us your logo, product photos, or promo message and our in-house 3D studio creates your floating holographic animation as part of the package.',
      },
      {
        q: 'How far in advance should we book for ZITF or Harare Show?',
        a: 'We recommend booking at least 2–3 weeks before major expos so we can reserve your units and finalize your 3D animations.',
      },
    ],
  },
  '/ai-automation-zimbabwe': {
    metaTitle: 'AI WhatsApp Chatbots & Business Automation in Zimbabwe | eTechZim',
    metaDesc:
      'Automate customer support, WhatsApp sales inquiries, and manual admin with custom AI solutions in Harare, Zimbabwe. Starting at $350 setup + $99/month.',
    badge: '24/7 AI Sales & Workflow Automation',
    headline: 'Turn WhatsApp Into a 24/7 AI Sales & Support Engine',
    subheadline:
      'Stop losing buyers who message after hours or wait too long for a reply. eTechZim deploys custom AI agents trained on your catalog, pricing, and workflows—cutting response times by up to 70%.',
    image: '/images/ai-automation.jpg',
    serviceKey: 'AI Services & WhatsApp Automation',
    defaultBudget: '$500–$2,000',
    highlights: [
      'Instant 24/7 WhatsApp & website replies trained on your exact business data',
      'Automatic lead capture into Google Sheets, HubSpot, or your CRM',
      'Automated quotation generation, booking reminders & invoice reconciliation',
      'Seamless escalation to human sales reps for high-value deals',
    ],
    tiers: [
      { name: 'Starter WhatsApp AI Bot', price: '$350 + $99/mo', detail: '24/7 FAQ, catalog & lead capture bot' },
      { name: 'Growth Automation', price: '$950 + $249/mo', detail: 'Multi-channel AI + CRM/POS workflow automation' },
      { name: 'Custom Enterprise AI', price: 'Custom SLA', detail: 'Private LLM pipelines, ERP integration & training' },
    ],
    faqs: [
      {
        q: 'How fast can you launch an AI WhatsApp bot for our business?',
        a: 'Our Starter WhatsApp AI Bot typically goes live within 5–7 business days once you share your product list, pricing, and FAQs.',
      },
      {
        q: 'Can the AI hand over complex conversations to our staff?',
        a: 'Yes. Whenever a buyer asks for custom negotiation or human help, the AI sends a clean summary straight to your sales team.',
      },
    ],
  },
  '/smartboards-av-zimbabwe': {
    metaTitle: 'Interactive 4K Smartboards & Boardroom AV in Zimbabwe | eTechZim',
    metaDesc:
      'Supply, installation, and training for 4K Interactive Smartboards and corporate boardroom AV across Harare and Zimbabwe. Ideal for schools, universities, and executives.',
    badge: 'Schools, Universities & Boardrooms',
    headline: 'Interactive 4K Smartboards & Executive Boardroom AV',
    subheadline:
      'Modernize classrooms and executive meeting rooms with ultra-responsive 4K touch smartboards, wireless screen sharing, and crystal-clear video conferencing—installed and supported locally.',
    image: '/images/smartboard-av.jpg',
    serviceKey: 'Smartboards & Boardroom AV',
    defaultBudget: '$2,000–$10,000',
    highlights: [
      '65", 75", and 86" 4K UHD multi-touch interactive panels (Android + Windows OPS)',
      'Seamless Zoom, Microsoft Teams & Google Meet boardroom camera/mic integration',
      'Professional wall mounting, concealed cabling & mobile heavy-duty stands',
      'On-site teacher/staff training + dedicated warranty & support',
    ],
    tiers: [
      { name: 'Classroom Interactive 65"', price: 'Request Quote', detail: '4K touch panel + wall mount + teacher training' },
      { name: 'Executive Boardroom 75"', price: 'Request Quote', detail: '75" 4K panel + 4K conference camera & speakerphone' },
      { name: 'Multi-Campus Rollout', price: 'Volume Pricing', detail: 'Bulk school/corporate pricing + managed support SLA' },
    ],
    faqs: [
      {
        q: 'Do you handle full installation and staff training?',
        a: 'Yes. Every deployment includes delivery, mounting, cabling, software setup, and hands-on training for your teachers or executives.',
      },
      {
        q: 'Do you offer payment plans or phased rollouts for schools?',
        a: 'We work with private schools, colleges, and corporates on phased campus deployments and approved corporate purchase terms.',
      },
    ],
  },
  '/software-development-zimbabwe': {
    metaTitle: 'Custom Software Development | eTechZim — Always On, Always There',
    metaDesc:
      'Bespoke web applications, mobile apps, business portals, and ClicknPay / ERP API integrations engineered by eTechZim PVT LTD.',
    badge: 'Always On, Always There • Custom Software',
    headline: 'Bespoke Software Engineered for Business Profitability',
    subheadline:
      'From custom web portals and mobile apps to ERP/POS systems and ClicknPay payment integrations, our software engineering team builds reliable systems tailored to how your business actually operates.',
    image: '/images/software-dev.jpg',
    serviceKey: 'Software Development',
    defaultBudget: '$2,000–$10,000',
    highlights: [
      'Full-stack web applications, internal portals, and executive analytics dashboards',
      'iOS & Android mobile apps with offline-first resilience for field teams',
      'Seamless ClicknPay, EcoCash, InnBucks, POS & accounting API integrations',
      'Clean UI/UX, enterprise security, and source-code transparency',
      'Backed by our Always On, Always There engineering maintenance & SLA support',
    ],
    tiers: [
      { name: 'Web App & Business Portal', price: 'Custom Quote', detail: 'Client portals, inventory, invoicing & ClicknPay checkout' },
      { name: 'Mobile App (iOS & Android)', price: 'Custom Quote', detail: 'Customer or field-ops app + cloud backend & store launch' },
      { name: 'Enterprise ERP & Integrations', price: 'Custom Quote', detail: 'Custom multi-branch platforms, APIs & dedicated SLA' },
    ],
    faqs: [
      {
        q: 'Can you integrate local Zimbabwean payments like ClicknPay?',
        a: 'Yes. We integrate ClicknPay alongside corporate bank workflows, automated invoicing, and WhatsApp payment notifications.',
      },
      {
        q: 'Do you support and maintain the software after launch?',
        a: 'Absolutely. Living our "Always On, Always There" promise, every build comes with documentation, staff training, and optional ongoing SLA support.',
      },
    ],
  },
};

// Clean global ad-friendly URL aliases
VERTICAL_PAGES['/all-in-one-pcs'] = VERTICAL_PAGES['/pineapple-crown-all-in-one-pc'];
VERTICAL_PAGES['/custom-software'] = VERTICAL_PAGES['/software-development-zimbabwe'];

const VerticalLandingPage = ({ path, onNavigate }) => {
  const page = VERTICAL_PAGES[path];
  const { prefillQuote } = useLead();

  useEffect(() => {
    if (!page) return;
    document.title = page.metaTitle;
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) descTag.setAttribute('content', page.metaDesc);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [page]);

  if (!page) return null;

  const handleQuote = (customNote = '') => {
    prefillQuote({
      service: page.serviceKey,
      budget: page.defaultBudget,
      message: customNote || `I'm enquiring about ${page.headline}. Please send a formal USD quotation.`,
      source: `landing_${path.replace('/', '')}`,
    });
  };

  return (
    <div className="pt-28 pb-28 px-6 lg:px-8 max-w-6xl mx-auto">
      <button
        type="button"
        onClick={() => onNavigate('/')}
        className="inline-flex items-center gap-2 text-sm text-muted hover:text-textPrimary mb-10 transition-colors"
      >
        <ArrowLeft size={16} /> Back to eTechZim Home
      </button>

      {/* Hero Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2.5 text-accent text-xs font-semibold uppercase tracking-[0.15em] mb-4">
            {page.logo && (
              <img src={page.logo} alt="Brand logo" className="h-7 w-7 object-contain" />
            )}
            <span>{page.badge}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold leading-[1.15] mb-5 text-textPrimary">
            {page.headline}
          </h1>
          <p className="text-muted text-base sm:text-lg leading-relaxed mb-9">{page.subheadline}</p>

          <div className="flex flex-wrap gap-3.5">
            <button
              type="button"
              onClick={() => handleQuote()}
              className="inline-flex items-center gap-2 bg-accent text-slate-950 font-semibold px-6 py-3.5 rounded-xl hover:brightness-110 transition-all text-sm sm:text-base"
            >
              Request Formal Quote <ArrowRight size={17} />
            </button>
            <a
              href={buildWhatsAppUrl(`Hi eTechZim! I'm interested in ${page.headline}. Please share pricing & availability.`)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('whatsapp_click', { source: `landing_${path}` })}
              className="inline-flex items-center gap-2 bg-bg2 border border-borderLine hover:border-slate-500 text-textPrimary font-medium px-6 py-3.5 rounded-xl transition-all text-sm sm:text-base"
            >
              <MessageCircle size={17} className="text-emerald-400" /> WhatsApp Sales
            </a>
          </div>
        </div>

        <div className="lg:col-span-6 rounded-3xl overflow-hidden border border-borderLine bg-bg2 shadow-xl">
          <img src={page.image} alt={page.headline} className="w-full aspect-[16/10] object-cover" />
        </div>
      </div>

      {/* Highlights */}
      <div className="bg-bg2 border border-borderLine rounded-3xl p-8 sm:p-10 mb-16">
        <h2 className="text-2xl font-heading font-bold mb-6 text-textPrimary">Key Specifications &amp; Benefits</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {page.highlights.map((item, idx) => (
            <div key={idx} className="flex items-start gap-3 p-4 rounded-xl bg-bg3/60 border border-borderLine">
              <Check size={17} className="text-accent flex-shrink-0 mt-0.5" />
              <span className="text-sm text-textPrimary leading-relaxed">{item}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Show the interactive 13-model gallery on the Pineapple Crown landing page */}
      {path === '/pineapple-crown-all-in-one-pc' && (
        <div className="mb-14">
          <PineappleCrownShowcase compact />
        </div>
      )}

      {/* Pricing Tiers */}
      <div className="mb-16">
        <h2 className="text-2xl sm:text-3xl font-heading font-bold mb-7 text-textPrimary">Popular Packages (USD)</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {page.tiers.map((tier) => (
            <div key={tier.name} className="bg-bg2 border border-borderLine rounded-2xl p-7 flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-heading font-bold mb-2 text-textPrimary">{tier.name}</h3>
                <div className="text-3xl font-heading font-bold text-accent mb-3">{tier.price}</div>
                <p className="text-sm text-muted mb-7 leading-relaxed">{tier.detail}</p>
              </div>
              <button
                type="button"
                onClick={() => handleQuote(`Interested in "${tier.name}" (${tier.price}) — ${tier.detail}`)}
                className="w-full py-3 rounded-xl bg-bg3 border border-borderLine hover:border-slate-400 text-textPrimary font-semibold text-sm transition-all"
              >
                Request this package →
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* FAQs */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-7 mb-16">
        {page.faqs.map((faq, idx) => (
          <div key={idx} className="bg-bg2 border border-borderLine rounded-2xl p-7">
            <h3 className="font-heading font-bold text-base mb-2.5 text-textPrimary">{faq.q}</h3>
            <p className="text-sm text-muted leading-relaxed">{faq.a}</p>
          </div>
        ))}
      </div>

      {/* Final CTA Strip */}
      <div className="bg-bg2 border border-borderLine rounded-3xl p-8 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <ShieldCheck size={32} className="text-accent flex-shrink-0" />
          <div>
            <h3 className="text-xl font-heading font-bold text-textPrimary">Ready to deploy for your organization?</h3>
            <p className="text-sm text-muted mt-1">Speak directly with an eTechZim engineer and receive a formal USD quote today.</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => handleQuote()}
          className="bg-accent text-slate-950 font-semibold px-7 py-3.5 rounded-xl hover:brightness-110 transition-all whitespace-nowrap text-sm"
        >
          Get Your Quote →
        </button>
      </div>
    </div>
  );
};

export default VerticalLandingPage;
