import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, MessageCircle, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { useLead } from '../context/LeadContext';
import { buildWhatsAppUrl, trackEvent } from '../utils/leadHelpers';

const TABS = [
  {
    id: 'hologram',
    label: '3D Hologram Rentals',
    subtitle: 'Turnkey rentals for trade expos, launches, conferences, and retail storefronts.',
    serviceName: 'Hologram Fan Displays (Purchase / Rental)',
    plans: [
      {
        name: 'Weekend Activation',
        price: 'Custom Quote',
        cadence: '1–3 day event hire',
        badge: 'Quick Launch',
        desc: 'Ideal for product launches, retail promos, and corporate dinners.',
        features: [
          '1× High-Definition 65cm 3D Hologram Fan',
          'Protective floor stand & safety enclosure',
          '1× Custom 3D animated logo/product visual',
          'Delivery, setup & full teardown included',
        ],
        budget: 'Prefer to discuss',
      },
      {
        name: 'Expo / ZITF Booth Pro',
        price: 'Custom Quote',
        cadence: 'Exhibition package',
        badge: 'Most Popular',
        featured: true,
        desc: 'Command the aisle at international expos, trade shows, or flagship conferences.',
        features: [
          '2× Synced Hologram Fans or 1× Large 100cm Unit',
          '3× Custom 3D product & brand animations',
          'Cloud playlist control + backup power unit',
          'On-site technician standby & full setup',
        ],
        budget: 'Prefer to discuss',
      },
      {
        name: 'Monthly Retail Lease',
        price: 'Custom Quote',
        cadence: 'Monthly lease',
        badge: 'Storefront Growth',
        desc: 'Turn foot traffic into paying customers at your mall or showroom.',
        features: [
          'Commercial-grade wall or window-mount fan',
          '2× Fresh 3D promotional animations every month',
          'Remote cloud content updates from our studio',
          'Full hardware swap warranty included',
        ],
        budget: 'Monthly Retainer / Discuss',
      },
    ],
  },
  {
    id: 'ai',
    label: 'AI WhatsApp Automation',
    subtitle: 'Capture leads, answer customer queries, and automate admin 24/7.',
    serviceName: 'AI Services & WhatsApp Automation',
    plans: [
      {
        name: 'Starter WhatsApp AI Bot',
        price: '$350',
        cadence: 'setup + $99/mo',
        badge: 'Fast ROI',
        desc: 'Never miss a WhatsApp sales inquiry—built for retail, clinics & real estate.',
        features: [
          '24/7 AI trained on your pricing, catalog & FAQs',
          'Instant lead qualification & CRM/Sheet logging',
          'Seamless handover to human sales reps',
          'Monthly prompt tuning & uptime monitoring',
        ],
        budget: '$500–$2,000',
      },
      {
        name: 'Growth Business Automation',
        price: '$950',
        cadence: 'setup + $249/mo',
        badge: 'Most Popular',
        featured: true,
        desc: 'Automate quotes, appointment booking, follow-ups, and reporting.',
        features: [
          'Multi-channel AI (WhatsApp + Website + Email)',
          'Automated quote generation & follow-up reminders',
          'Integration with accounting, POS, or inventory tools',
          'Live executive KPI dashboard & priority support',
        ],
        budget: '$2,000–$10,000',
      },
      {
        name: 'Custom Enterprise AI',
        price: 'Custom',
        cadence: 'Tailored SLA',
        badge: 'Enterprise',
        desc: 'Private AI pipelines, document processing, and bespoke analytics.',
        features: [
          'Custom LLM workflows on private company data',
          'ERP / CRM / Banking API deep integrations',
          'Staff training & change management workshops',
          'Dedicated engineering & priority SLA',
        ],
        budget: '$10,000+',
      },
    ],
  },
  {
    id: 'managed-it',
    label: 'Managed IT & Networks',
    subtitle: 'Predictable monthly retainers that eliminate office downtime and Wi-Fi dead zones.',
    serviceName: 'Managed Network & Internet Retainer',
    plans: [
      {
        name: 'SME Care',
        price: '$199',
        cadence: '/ month',
        badge: 'Up to 15 Users',
        desc: 'Reliable IT & network support for growing teams and offices.',
        features: [
          'Proactive Wi-Fi & router health monitoring',
          'Remote helpdesk + 2 scheduled on-site visits/month',
          'Endpoint security & automated cloud backups',
          'Priority hardware warranty support',
        ],
        budget: 'Monthly Retainer / Discuss',
      },
      {
        name: 'Business Pro Zero-Downtime',
        price: '$499',
        cadence: '/ month',
        badge: 'Most Popular',
        featured: true,
        desc: 'Multi-ISP failover (Fiber + Starlink) and 24/7 support for active teams.',
        features: [
          'Automatic Fiber + Starlink/LTE failover setup',
          'Enterprise Wi-Fi 6 & segmented guest/POS VLANs',
          'Unlimited remote support + 4-hour rapid response SLA',
          'Quarterly cybersecurity & infrastructure audit',
        ],
        budget: 'Monthly Retainer / Discuss',
      },
      {
        name: 'Enterprise & Multi-Branch',
        price: 'Custom',
        cadence: '/ month',
        badge: 'Multi-Site',
        desc: 'Full SD-WAN, structured cabling, server management & on-site engineers.',
        features: [
          'Multi-branch VPN & centralized firewall security',
          '24/7 NOC monitoring & guaranteed uptime SLA',
          'Fleet procurement for Pineapple Crown All-in-One PCs',
          'Dedicated account manager & monthly board reports',
        ],
        budget: '$10,000+',
      },
    ],
  },
  {
    id: 'software',
    label: 'Custom Software',
    subtitle: 'Full-stack web apps, mobile apps, and ClicknPay-ready business systems built for scale.',
    serviceName: 'Software Development',
    plans: [
      {
        name: 'Web App & Business Portal',
        price: 'Custom Quote',
        cadence: 'Tailored scope',
        badge: 'Operations & Sales',
        desc: 'Custom client portals, inventory platforms, booking engines, and admin dashboards.',
        features: [
          'Modern responsive web app engineered for speed',
          'Role-based access, audit logs & automated reports',
          'ClicknPay & local payment gateway integration',
          'Full team training, handover & maintenance SLA',
        ],
        budget: '$2,000–$10,000',
      },
      {
        name: 'Mobile App (iOS & Android)',
        price: 'Custom Quote',
        cadence: 'End-to-end build',
        badge: 'Most Popular',
        featured: true,
        desc: 'High-performance customer or field-team mobile apps built for African connectivity.',
        features: [
          'Cross-platform iOS & Android with offline-first sync',
          'Push notifications, GPS/asset tracking & WhatsApp alerts',
          'ClicknPay checkout, receipts & backend API included',
          'App Store & Google Play publishing + ongoing support',
        ],
        budget: '$2,000–$10,000',
      },
      {
        name: 'Enterprise ERP & API Integration',
        price: 'Custom Quote',
        cadence: 'Enterprise SLA',
        badge: 'Scale & Automate',
        desc: 'Connect POS, accounting, payroll, ClicknPay, and custom workflows into one platform.',
        features: [
          'Bespoke ERP/CRM modules & legacy system migration',
          'Secure REST/webhook integrations with banks & ClicknPay',
          'High-availability cloud or on-premise deployment',
          'Dedicated engineering & 24/7 support SLA',
        ],
        budget: '$10,000+',
      },
    ],
  },
];

const AUTO_CYCLE_MS = 7000;

const Packages = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isHovered, setIsHovered] = useState(false);
  const [isUserLocked, setIsUserLocked] = useState(true);
  const { prefillQuote } = useLead();

  const activeTab = TABS[activeIndex] || TABS[0];

  // Gentle auto-cycle every 7s unless hovered or user manually clicked a tab/arrow
  useEffect(() => {
    if (isHovered || isUserLocked) return undefined;
    const timer = setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % TABS.length);
    }, AUTO_CYCLE_MS);
    return () => clearInterval(timer);
  }, [isHovered, isUserLocked]);

  const handleSelectTab = (idx) => {
    setDirection(idx >= activeIndex ? 1 : -1);
    setActiveIndex(idx);
    setIsUserLocked(true);
  };

  const handleStep = (delta) => {
    setDirection(delta);
    setActiveIndex((prev) => (prev + delta + TABS.length) % TABS.length);
    setIsUserLocked(true);
  };

  const handleRequestProposal = (plan) => {
    trackEvent('package_select', { category: activeTab.id, plan: plan.name, price: plan.price });
    prefillQuote({
      service: activeTab.serviceName,
      budget: plan.budget,
      message: `I'm interested in the "${plan.name}" package (${plan.price} ${plan.cadence}) under ${activeTab.label}. Please send a formal proposal.`,
      source: `packages_${activeTab.id}`,
    });
  };

  const handleWhatsAppBook = (plan) => {
    trackEvent('whatsapp_click', { source: `packages_${activeTab.id}`, plan: plan.name });
    const msg = `Hi eTechZim! I'd like details on the "${plan.name}" package (${plan.price} ${plan.cadence}) under ${activeTab.label}.`;
    window.open(buildWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="packages" className="py-24 lg:py-28 px-6 lg:px-8 relative max-w-7xl mx-auto border-t border-borderLine">
      <div className="text-center mb-12 max-w-2xl mx-auto">
        <p className="text-accent font-semibold tracking-[0.16em] uppercase text-xs mb-3">Transparent Pricing</p>
        <h2 className="text-3xl sm:text-4xl font-heading font-bold mb-4 text-textPrimary">
          Ready-to-Deploy Packages &amp; Rentals
        </h2>
        <p className="text-muted text-base sm:text-lg leading-relaxed">
          Clear USD pricing with no hidden surprises. Select a turnkey package or request a custom SLA.
        </p>
      </div>

      {/* Interactive Area — Pauses auto-cycling immediately on hover */}
      <div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Gliding Segmented Tab Switcher + Left/Right Arrows */}
        <div className="flex items-center justify-center gap-3 mb-6">
          <button
            type="button"
            onClick={() => handleStep(-1)}
            aria-label="Previous category"
            className="hidden sm:inline-flex items-center justify-center w-10 h-10 rounded-full bg-bg2 border border-borderLine text-muted hover:text-textPrimary hover:border-slate-500 transition-colors flex-shrink-0"
          >
            <ChevronLeft size={18} />
          </button>

          <div className="inline-flex flex-wrap justify-center gap-1 p-1.5 rounded-2xl bg-bg2 border border-borderLine">
            {TABS.map((tab, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleSelectTab(idx)}
                  className={`relative px-5 py-2.5 rounded-xl font-medium text-sm transition-colors overflow-hidden ${
                    isActive ? 'text-white dark:text-slate-950 font-semibold' : 'text-muted hover:text-textPrimary'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="packagesActiveTabPill"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 bg-accent rounded-xl -z-0"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                  {/* Subtle progress line on active tab while auto-cycling */}
                  {isActive && !isUserLocked && !isHovered && (
                    <motion.span
                      key={`progress-${tab.id}-${activeIndex}`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: AUTO_CYCLE_MS / 1000, ease: 'linear' }}
                      style={{ transformOrigin: 'left' }}
                      className="absolute bottom-0 left-2 right-2 h-[2px] bg-slate-950/35 rounded-full z-10"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => handleStep(1)}
            aria-label="Next category"
            className="hidden sm:inline-flex items-center justify-center w-10 h-10 rounded-full bg-bg2 border border-borderLine text-muted hover:text-textPrimary hover:border-slate-500 transition-colors flex-shrink-0"
          >
            <ChevronRight size={18} />
          </button>
        </div>

        <p className="text-center text-muted text-sm mb-12">{activeTab.subtitle}</p>

        {/* Pricing Cards — Directional Slide Transition */}
        <div className="overflow-hidden">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={activeTab.id}
              custom={direction}
              initial={{ opacity: 0.9, x: direction * 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -20 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="grid grid-cols-1 lg:grid-cols-3 gap-8"
            >
              {activeTab.plans.map((plan) => (
                <div
                  key={plan.name}
                  className={`rounded-3xl p-8 flex flex-col border transition-all ${
                    plan.featured
                      ? 'bg-bg3 border-accent/60 shadow-xl'
                      : 'bg-bg2 border-borderLine hover:border-slate-500/60'
                  }`}
                >
                  <span
                    className={`w-fit text-xs font-semibold mb-4 ${
                      plan.featured ? 'text-accent' : 'text-muted'
                    }`}
                  >
                    {plan.badge}
                  </span>

                  <h3 className="text-xl font-heading font-bold mb-2 text-textPrimary">{plan.name}</h3>
                  <p className="text-sm text-muted mb-6 min-h-[42px] leading-relaxed">{plan.desc}</p>

                  <div className="mb-7 pb-6 border-b border-borderLine">
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl font-heading font-bold text-textPrimary">{plan.price}</span>
                      <span className="text-xs text-muted">{plan.cadence}</span>
                    </div>
                  </div>

                  <ul className="space-y-3.5 mb-8 flex-grow">
                    {plan.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-muted">
                        <Check size={16} className="text-accent flex-shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="space-y-2.5 mt-auto">
                    <button
                      type="button"
                      onClick={() => handleRequestProposal(plan)}
                      className={`w-full py-3.5 px-5 rounded-full font-semibold text-sm inline-flex items-center justify-center gap-1.5 transition-all ${
                        plan.featured
                          ? 'bg-slate-950 text-white hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200'
                          : 'bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-900 dark:bg-white/[0.06] dark:border-white/15 dark:hover:border-white/30 dark:text-textPrimary'
                      }`}
                    >
                      Request Formal Quote <ArrowRight size={15} />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleWhatsAppBook(plan)}
                      className="w-full py-2.5 px-4 rounded-full text-muted hover:text-textPrimary font-medium text-xs inline-flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <MessageCircle size={14} className="text-emerald-400" /> Or enquire on WhatsApp
                    </button>
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default Packages;
