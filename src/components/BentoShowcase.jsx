import { useState } from 'react';
import { ArrowRight, Calendar, MessageCircle, X, Bot, Code2, Wifi, Monitor, Sparkles, Tv } from 'lucide-react';
import { useLead } from '../context/LeadContext';
import { buildWhatsAppUrl, submitLead, trackEvent } from '../utils/leadHelpers';

const BentoShowcase = ({ onNavigate }) => {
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
      budget: 'Prefer to discuss',
      message: `Event Date Availability Check — Date: ${eventForm.eventDate || 'TBD'}, Event: ${eventForm.eventName || 'Not specified'}`,
      source: 'bento_hologram_date_check',
    }).catch(() => {});
    setEventSubmitted(true);
  };

  return (
    <section id="capabilities" className="py-24 lg:py-28 px-6 lg:px-8 max-w-7xl mx-auto border-t border-slate-200 dark:border-white/[0.08]">
      <div className="mb-14 max-w-2xl">
        <p className="text-accent font-semibold tracking-[0.16em] uppercase text-xs mb-3">What We Build &amp; Deliver</p>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold tracking-tight text-slate-950 dark:text-white mb-4">
          Six verticals. One accountable technology partner.
        </h2>
        <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg leading-relaxed">
          Every capability is engineered for measurable ROI—click any tile to explore specs, check availability, or request a tailored USD quote.
        </p>
      </div>

      {/* Asymmetrical Apple / Linear Bento Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* TILE 1 (7 cols) — 3D Hologram Fan Displays */}
        <div className="lg:col-span-7 group relative rounded-[28px] overflow-hidden bg-[#0f1523] border border-white/10 hover:border-white/25 transition-all flex flex-col justify-between min-h-[380px]">
          <div className="absolute inset-0">
            <img
              src="/images/hologram-display.jpg"
              alt="3D Hologram Fan Displays by eTechZim"
              className="w-full h-full object-cover opacity-55 group-hover:scale-[1.03] transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#070a12] via-[#070a12]/65 to-[#070a12]/25"></div>
          </div>

          <div className="relative z-10 p-7 sm:p-9 flex flex-col justify-between h-full">
            <div className="inline-flex items-center gap-2 w-fit px-3 py-1 rounded-full bg-black/50 backdrop-blur-md border border-white/15 text-xs font-medium text-accent">
              <Sparkles size={13} /> Event Hire &amp; Outright Purchase
            </div>

            <div className="mt-24">
              <h3 className="text-2xl sm:text-3xl font-heading font-bold text-white mb-2.5">
                3D Hologram Fan Displays
              </h3>
              <p className="text-slate-300 text-sm sm:text-base max-w-lg mb-6 leading-relaxed">
                Stop foot traffic at trade expos, corporate conferences, product launches, and flagship malls—custom 3D logo animation and full setup included.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setEventSubmitted(false);
                    setShowDateModal(true);
                  }}
                  className="inline-flex items-center gap-2 bg-white text-slate-950 font-semibold px-5 py-2.5 rounded-full text-xs sm:text-sm hover:bg-slate-200 transition-colors"
                >
                  <Calendar size={15} /> Check Event Date
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate && onNavigate('/hologram-displays-zimbabwe')}
                  className="inline-flex items-center gap-1.5 text-white hover:text-accent font-medium text-xs sm:text-sm px-3 py-2 transition-colors"
                >
                  Explore Holograms <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* TILE 2 (5 cols) — 24/7 AI WhatsApp Automation (Micro-UI Card) */}
        <div
          onClick={() => onNavigate && onNavigate('/ai-automation-zimbabwe')}
          className="lg:col-span-5 group rounded-[28px] bg-white dark:bg-gradient-to-b dark:from-[#11192c] dark:to-[#0b101d] border border-slate-200 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/25 shadow-sm dark:shadow-none p-7 sm:p-8 flex flex-col justify-between cursor-pointer transition-all"
        >
          <div>
            <div className="flex items-center justify-between gap-2 mb-5">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                <Bot size={15} /> 24/7 AI Automation
              </span>
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-white/[0.06] px-2.5 py-1 rounded-full">
                -70% Reply Time
              </span>
            </div>

            <h3 className="text-2xl font-heading font-bold text-slate-950 dark:text-white mb-2">AI WhatsApp Sales &amp; Support</h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-6">
              Answer customer queries, qualify leads, and book appointments automatically while you sleep.
            </p>

            {/* Clean Live Micro-UI Preview */}
            <div className="bg-slate-50 dark:bg-[#070a12]/80 border border-slate-200 dark:border-white/[0.08] rounded-2xl p-4 space-y-2.5 mb-6">
              <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                <span>Incoming WhatsApp</span>
                <span className="text-emerald-600 dark:text-emerald-400 font-medium">0.8s reply</span>
              </div>
              <p className="text-xs text-slate-700 dark:text-slate-300 bg-white dark:bg-white/[0.05] border border-slate-200/70 dark:border-transparent rounded-xl px-3 py-2">
                &ldquo;Are you open Saturday? Send me pricing for 10 units.&rdquo;
              </p>
              <p className="text-xs text-accent bg-accent/10 border border-accent/20 rounded-xl px-3 py-2">
                Instant quote sent &bull; Lead logged to Sales CRM ✓
              </p>
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-950 dark:text-white group-hover:text-accent transition-colors">
            Explore AI Automation <ArrowRight size={15} />
          </span>
        </div>

        {/* TILE 3 (5 cols) — Bespoke Software Development & ClicknPay */}
        <div
          onClick={() => onNavigate && onNavigate('/software-development-zimbabwe')}
          className="lg:col-span-5 group rounded-[28px] overflow-hidden bg-white dark:bg-[#0f1523] border border-slate-200 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/25 shadow-sm dark:shadow-none flex flex-col justify-between cursor-pointer transition-all"
        >
          <div className="relative h-44 w-full overflow-hidden">
            <img
              src="/images/software-dev.jpg"
              alt="Custom Software Development in Zimbabwe"
              className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-[#0f1523] via-transparent to-transparent"></div>
          </div>

          <div className="p-7 pt-3 flex flex-col flex-grow justify-between">
            <div>
              <div className="flex items-center gap-2 mb-2.5">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent">
                  <Code2 size={14} /> Custom Software
                </span>
                <span className="text-[11px] font-medium text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 rounded-full">
                  ClicknPay Ready
                </span>
              </div>
              <h3 className="text-2xl font-heading font-bold text-slate-950 dark:text-white mb-2">Web, Mobile &amp; ERP Systems</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-6">
                Bespoke business portals, iOS/Android apps, and ClicknPay / banking API integrations engineered for scale.
              </p>
            </div>

            <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-950 dark:text-white group-hover:text-accent transition-colors">
              Explore Software Development <ArrowRight size={15} />
            </span>
          </div>
        </div>

        {/* TILE 4 (7 cols) — Pineapple Crown Hardware Teaser */}
        <a
          href="#designs"
          className="lg:col-span-7 group relative rounded-[28px] overflow-hidden bg-[#0f1523] border border-white/10 hover:border-white/25 flex flex-col justify-between min-h-[340px] transition-all"
        >
          <div className="absolute inset-0">
            <img
              src="/images/pineapple-crown-aio.jpg"
              alt="Pineapple Crown All-in-One Desktop Computers"
              className="w-full h-full object-cover opacity-55 group-hover:scale-[1.03] transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#070a12] via-[#070a12]/60 to-transparent"></div>
          </div>

          <div className="relative z-10 p-7 sm:p-9 flex flex-col justify-between h-full">
            <div className="flex items-center justify-between gap-4">
              <div className="inline-flex items-center gap-2.5">
                <img
                  src="/images/pineapple-crown-logo-light.png"
                  alt="Pineapple Crown"
                  className="h-8 w-8 object-contain"
                />
                <span className="text-xs font-semibold uppercase tracking-widest text-white">Pineapple Crown</span>
              </div>
              <span className="text-xs font-semibold text-slate-950 bg-white px-3 py-1 rounded-full">
                From $580 USD
              </span>
            </div>

            <div className="mt-20">
              <h3 className="text-2xl sm:text-3xl font-heading font-bold text-white mb-2">
                13 Custom All-in-One Desktop Designs
              </h3>
              <p className="text-slate-300 text-sm sm:text-base max-w-lg mb-5 leading-relaxed">
                Space-saving, cable-free workstations for schools, corporate fleets, and executives—up to 15% bulk discount and 12-month hardware warranty.
              </p>
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent group-hover:underline">
                <Monitor size={15} /> Enter the Pineapple Crown Showroom <ArrowRight size={15} />
              </span>
            </div>
          </div>
        </a>

        {/* TILE 5 (6 cols) — Interactive 4K Smartboards & AV */}
        <div
          onClick={() => onNavigate && onNavigate('/smartboards-av-zimbabwe')}
          className="lg:col-span-6 group rounded-[28px] overflow-hidden bg-white dark:bg-[#0f1523] border border-slate-200 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/25 shadow-sm dark:shadow-none flex flex-col sm:flex-row items-stretch cursor-pointer transition-all"
        >
          <div className="sm:w-2/5 h-48 sm:h-auto overflow-hidden flex-shrink-0">
            <img
              src="/images/smartboard-av.jpg"
              alt="4K Interactive Smartboards and Boardroom AV"
              className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
            />
          </div>
          <div className="p-7 flex flex-col justify-between flex-grow">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent mb-2">
                <Tv size={14} /> Schools &amp; Boardrooms
              </span>
              <h3 className="text-xl font-heading font-bold text-slate-950 dark:text-white mb-2">4K Smartboards &amp; AV</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-5">
                Interactive 65&quot;–86&quot; touch panels, conference cameras, and full campus or boardroom installation.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-950 dark:text-white group-hover:text-accent transition-colors">
              Explore Smartboards <ArrowRight size={14} />
            </span>
          </div>
        </div>

        {/* TILE 6 (6 cols) — Zero-Downtime Managed Networks */}
        <div
          onClick={() =>
            prefillQuote({
              service: 'Managed Network & Internet Retainer',
              budget: 'Monthly Retainer / Discuss',
              message: 'I need a quote for Zero-Downtime Managed Network / Fiber + Starlink failover.',
              source: 'bento_network',
            })
          }
          className="lg:col-span-6 group rounded-[28px] overflow-hidden bg-white dark:bg-[#0f1523] border border-slate-200 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/25 shadow-sm dark:shadow-none flex flex-col sm:flex-row items-stretch cursor-pointer transition-all"
        >
          <div className="sm:w-2/5 h-48 sm:h-auto overflow-hidden flex-shrink-0">
            <img
              src="/images/network-infra.jpg"
              alt="Managed Network Infrastructure Zimbabwe"
              className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
            />
          </div>
          <div className="p-7 flex flex-col justify-between flex-grow">
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent">
                  <Wifi size={14} /> Managed IT &amp; Networks
                </span>
                <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">From $199/mo</span>
              </div>
              <h3 className="text-xl font-heading font-bold text-slate-950 dark:text-white mb-2">Zero-Downtime Connectivity</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-5">
                Automatic Fiber + Starlink failover, enterprise Wi-Fi 6, structured cabling, and rapid 4-hour response SLA.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-950 dark:text-white group-hover:text-accent transition-colors">
              Request Network Audit <ArrowRight size={14} />
            </span>
          </div>
        </div>
      </div>

      {/* Hologram Event Date Availability Modal */}
      {showDateModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#0f1523] border border-white/15 rounded-3xl max-w-md w-full p-7 relative shadow-2xl">
            <button
              type="button"
              onClick={() => setShowDateModal(false)}
              className="absolute top-5 right-5 text-slate-400 hover:text-white p-1"
              aria-label="Close"
            >
              <X size={20} />
            </button>
            {eventSubmitted ? (
              <div className="text-center py-4">
                <h3 className="text-2xl font-heading font-bold mb-2 text-white">Availability Request Sent</h3>
                <p className="text-sm text-slate-400 mb-6">
                  We&apos;re checking our hologram display fleet for <strong>{eventForm.eventDate || 'your event'}</strong>. Want instant confirmation?
                </p>
                <a
                  href={buildWhatsAppUrl(
                    `Hi eTechZim! I want to check 3D Hologram Fan availability for ${eventForm.eventDate || 'my upcoming event'} (${eventForm.eventName || 'Event'}). Name: ${eventForm.name}`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('whatsapp_click', { source: 'hologram_modal' })}
                  className="w-full inline-flex items-center justify-center gap-2 bg-white text-slate-950 font-semibold py-3.5 rounded-full text-sm"
                >
                  <MessageCircle size={17} className="text-emerald-600" /> Confirm on WhatsApp
                </a>
              </div>
            ) : (
              <>
                <p className="text-accent text-xs font-semibold uppercase tracking-wider mb-1.5">3D Hologram Hire Desk</p>
                <h3 className="text-2xl font-heading font-bold mb-2 text-white">Check Event Availability</h3>
                <p className="text-sm text-slate-400 mb-6">
                  Reserve units ahead of trade expos, corporate conferences, or product launches.
                </p>
                <form onSubmit={handleDateCheck} className="space-y-3.5">
                  <input
                    type="text"
                    required
                    placeholder="Your Name *"
                    value={eventForm.name}
                    onChange={(e) => setEventForm({ ...eventForm, name: e.target.value })}
                    className="w-full bg-[#070a12] border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-accent"
                  />
                  <input
                    type="tel"
                    required
                    placeholder="WhatsApp Number (+263...) *"
                    value={eventForm.phone}
                    onChange={(e) => setEventForm({ ...eventForm, phone: e.target.value })}
                    className="w-full bg-[#070a12] border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-accent"
                  />
                  <input
                    type="date"
                    value={eventForm.eventDate}
                    onChange={(e) => setEventForm({ ...eventForm, eventDate: e.target.value })}
                    className="w-full bg-[#070a12] border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-accent"
                  />
                  <input
                    type="text"
                    placeholder="Event / Venue (e.g. ZITF, Product Launch)"
                    value={eventForm.eventName}
                    onChange={(e) => setEventForm({ ...eventForm, eventName: e.target.value })}
                    className="w-full bg-[#070a12] border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-accent"
                  />
                  <button
                    type="submit"
                    className="w-full bg-white text-slate-950 font-semibold py-3.5 rounded-full hover:bg-slate-200 transition-all text-sm"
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

export default BentoShowcase;
