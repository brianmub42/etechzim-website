import { useState } from 'react';
import { ArrowRight, Calendar, MessageCircle, X } from 'lucide-react';
import { useLead } from '../context/LeadContext';
import { buildWhatsAppUrl, submitLead, trackEvent } from '../utils/leadHelpers';

const Products = ({ onNavigate }) => {
  const { prefillQuote } = useLead();
  const [showDateModal, setShowDateModal] = useState(false);
  const [eventForm, setEventForm] = useState({ name: '', phone: '', eventDate: '', eventName: '' });
  const [eventSubmitted, setEventSubmitted] = useState(false);

  const handleDateCheck = async (e) => {
    e.preventDefault();
    if (!eventForm.name.trim() || !eventForm.phone.trim()) return;
    await submitLead({
      name: eventForm.name.trim(),
      phone: eventForm.phone.trim(),
      service: 'Hologram Fan Displays (Purchase / Rental)',
      budget: '$500–$2,000',
      message: `Event Date Availability Check — Date: ${eventForm.eventDate || 'TBD'}, Event: ${eventForm.eventName || 'Not specified'}`,
      source: 'hologram_date_check',
    }).catch(() => {});
    setEventSubmitted(true);
  };

  const secondaryProducts = [
    {
      image: '/images/pineapple-crown-aio.jpg',
      logo: '/images/pineapple-crown-logo-light.png',
      title: 'Pineapple Crown All-in-One PCs',
      tag: 'From $580 USD',
      desc: 'Sleek, space-saving All-in-One desktops with Intel i3–i9, 12-month local Harare warranty & corporate bulk pricing.',
      action: () => {
        const el = document.getElementById('builder');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      },
      cta: 'Configure build',
    },
    {
      image: '/images/ai-automation.jpg',
      title: 'AI WhatsApp Sales & Support Bots',
      tag: 'From $350 + $99/mo',
      desc: 'Automate customer replies, capture leads 24/7, and eliminate manual admin workflows.',
      action: () =>
        onNavigate
          ? onNavigate('/ai-automation-zimbabwe')
          : prefillQuote({
              service: 'AI Services & WhatsApp Automation',
              budget: '$500–$2,000',
              message: 'I want a demo of your AI WhatsApp Sales & Support Bot.',
              source: 'products_card',
            }),
      cta: 'View AI solutions',
    },
    {
      image: '/images/network-infra.jpg',
      title: 'Zero-Downtime Managed Networks',
      tag: 'From $199/mo',
      desc: 'Fiber + Starlink failover, enterprise Wi-Fi 6, structured cabling, and 4-hour Harare SLA.',
      action: () =>
        prefillQuote({
          service: 'Managed Network & Internet Retainer',
          budget: 'Monthly Retainer / Discuss',
          message: 'I need a quote for a Zero-Downtime Managed Network / Fiber + Starlink failover setup.',
          source: 'products_card',
        }),
      cta: 'Request site audit',
    },
    {
      image: '/images/smartboard-av.jpg',
      title: '4K Interactive Smartboard Solutions',
      tag: 'Schools & Boardrooms',
      desc: 'Upgrade classrooms and executive boardrooms with collaborative 4K touch displays & AV.',
      action: () =>
        onNavigate
          ? onNavigate('/smartboards-av-zimbabwe')
          : prefillQuote({
              service: 'Smartboards & Boardroom AV',
              budget: '$2,000–$10,000',
              message: 'I need pricing for 4K Interactive Smartboards and boardroom/classroom AV.',
              source: 'products_card',
            }),
      cta: 'Explore smartboards',
    },
  ];

  return (
    <section id="products" className="py-24 lg:py-28 px-6 lg:px-8 relative max-w-7xl mx-auto border-t border-borderLine">
      <div className="mb-16 max-w-2xl">
        <p className="text-accent font-semibold tracking-[0.16em] uppercase text-xs mb-3">Featured Solutions</p>
        <h2 className="text-3xl sm:text-4xl font-heading font-bold mb-4 text-textPrimary">Our Flagship Offerings</h2>
        <p className="text-muted text-base sm:text-lg leading-relaxed">
          Select any flagship offering below to configure pricing, check rental dates, or explore full specifications.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
        {/* LEFT - Large Feature Card */}
        <div className="lg:col-span-6 bg-bg2 border border-borderLine rounded-3xl overflow-hidden flex flex-col justify-between group">
          <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-bg">
            <img
              src="/images/hologram-display.jpg"
              alt="eTechZim 3D Hologram Fan Display at exhibition booth"
              className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
            />
          </div>

          <div className="p-7 sm:p-9 flex flex-col flex-grow justify-between">
            <div>
              <span className="text-xs font-semibold text-accent uppercase tracking-wider block mb-2">
                Available for Event Hire &bull; Or Buy Outright
              </span>
              <h3 className="text-2xl sm:text-3xl font-heading font-bold mb-3 text-textPrimary">
                3D Hologram Fan Displays
              </h3>
              <p className="text-muted text-sm sm:text-base leading-relaxed mb-6">
                Stop foot traffic at ZITF, Harare Agricultural Show, product launches, and retail storefronts with floating 3D visuals.
              </p>

              <ul className="space-y-2.5 mb-8 text-sm text-muted">
                {[
                  'High-resolution 3D multi-blade spinning LED visuals (65cm–100cm+)',
                  'Custom 3D logo & product animations created by our Harare studio',
                  'Turnkey delivery, protective enclosure & technician support',
                ].map((spec, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="text-accent mt-1 text-xs">●</span>
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => {
                  setEventSubmitted(false);
                  setShowDateModal(true);
                }}
                className="inline-flex items-center justify-center gap-2 bg-accent text-slate-950 font-semibold px-5 py-3 rounded-xl hover:brightness-110 transition-all text-sm"
              >
                <Calendar size={16} /> Check Event Availability
              </button>
              <button
                type="button"
                onClick={() => onNavigate && onNavigate('/hologram-displays-zimbabwe')}
                className="inline-flex items-center justify-center gap-2 bg-bg3 border border-borderLine text-textPrimary hover:border-slate-500 font-medium px-5 py-3 rounded-xl transition-colors text-sm"
              >
                Details &amp; Pricing <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT - Clean Clickable Stack */}
        <div className="lg:col-span-6 flex flex-col gap-5 justify-between">
          {secondaryProducts.map((prod) => (
            <button
              type="button"
              key={prod.title}
              onClick={prod.action}
              className="w-full text-left group bg-bg2 border border-borderLine p-5 rounded-2xl flex items-center gap-5 hover:border-slate-500/70 hover:bg-bg3/60 transition-all cursor-pointer"
            >
              <div className="relative flex-shrink-0 w-24 h-20 rounded-xl overflow-hidden bg-bg border border-borderLine">
                <img src={prod.image} alt={prod.title} className="w-full h-full object-cover" />
                {prod.logo && (
                  <img
                    src={prod.logo}
                    alt="Pineapple Crown"
                    className="absolute bottom-1 right-1 h-6 w-6 object-contain drop-shadow"
                  />
                )}
              </div>
              <div className="flex-grow min-w-0">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                  <h4 className="font-heading font-bold text-base text-textPrimary group-hover:text-accent transition-colors">
                    {prod.title}
                  </h4>
                  <span className="text-xs font-medium text-accent">{prod.tag}</span>
                </div>
                <p className="text-xs sm:text-sm text-muted line-clamp-2 mb-2 leading-relaxed">{prod.desc}</p>
                <span className="text-xs font-semibold text-textPrimary group-hover:text-accent inline-flex items-center gap-1 transition-colors">
                  {prod.cta} <ArrowRight size={13} />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Hologram Event Date Availability Modal */}
      {showDateModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-bg2 border border-borderLine rounded-2xl max-w-md w-full p-7 relative shadow-2xl">
            <button
              type="button"
              onClick={() => setShowDateModal(false)}
              className="absolute top-5 right-5 text-muted hover:text-textPrimary p-1"
              aria-label="Close"
            >
              <X size={20} />
            </button>
            {eventSubmitted ? (
              <div className="text-center py-4">
                <h3 className="text-2xl font-heading font-bold mb-2">Availability Request Sent</h3>
                <p className="text-sm text-muted mb-6">
                  We&apos;re checking our Harare hologram fleet for <strong>{eventForm.eventDate || 'your event'}</strong>. Want instant confirmation?
                </p>
                <a
                  href={buildWhatsAppUrl(
                    `Hi eTechZim! I want to check 3D Hologram Fan availability for ${eventForm.eventDate || 'my upcoming event'} (${eventForm.eventName || 'Event'}). Name: ${eventForm.name}`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('whatsapp_click', { source: 'hologram_modal' })}
                  className="w-full inline-flex items-center justify-center gap-2 bg-accent text-slate-950 font-semibold py-3.5 rounded-xl text-sm"
                >
                  <MessageCircle size={17} /> Confirm on WhatsApp
                </a>
              </div>
            ) : (
              <>
                <p className="text-accent text-xs font-semibold uppercase tracking-wider mb-1.5">3D Hologram Rental Desk</p>
                <h3 className="text-2xl font-heading font-bold mb-2">Check Event Availability</h3>
                <p className="text-sm text-muted mb-6">
                  Reserve units ahead of ZITF, Harare Show, or product launches.
                </p>
                <form onSubmit={handleDateCheck} className="space-y-4">
                  <input
                    type="text"
                    required
                    placeholder="Your Name *"
                    value={eventForm.name}
                    onChange={(e) => setEventForm({ ...eventForm, name: e.target.value })}
                    className="w-full bg-bg border border-borderLine rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-accent"
                  />
                  <input
                    type="tel"
                    required
                    placeholder="WhatsApp Number (+263...) *"
                    value={eventForm.phone}
                    onChange={(e) => setEventForm({ ...eventForm, phone: e.target.value })}
                    className="w-full bg-bg border border-borderLine rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-accent"
                  />
                  <input
                    type="date"
                    value={eventForm.eventDate}
                    onChange={(e) => setEventForm({ ...eventForm, eventDate: e.target.value })}
                    className="w-full bg-bg border border-borderLine rounded-xl px-4 py-3 text-sm text-textPrimary focus:outline-none focus:border-accent"
                  />
                  <input
                    type="text"
                    placeholder="Event / Venue (e.g. ZITF, Product Launch)"
                    value={eventForm.eventName}
                    onChange={(e) => setEventForm({ ...eventForm, eventName: e.target.value })}
                    className="w-full bg-bg border border-borderLine rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-accent"
                  />
                  <button
                    type="submit"
                    className="w-full bg-accent text-slate-950 font-semibold py-3.5 rounded-xl hover:brightness-110 transition-all text-sm"
                  >
                    Check Availability →
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </section>
  );
};

export default Products;
