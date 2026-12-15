import { ArrowRight } from 'lucide-react';
import { useLead } from '../context/LeadContext';

const services = [
  {
    image: '/images/pineapple-crown-aio.jpg',
    badge: 'From $580 USD',
    title: 'Pineapple Crown All-in-One PCs',
    serviceKey: 'Pineapple Crown All-in-One PCs',
    route: '/pineapple-crown-all-in-one-pc',
    desc: 'Custom-configured, space-saving All-in-One desktops with energy-efficient performance and 12-month local Harare warranty.',
  },
  {
    image: '/images/hologram-display.jpg',
    badge: 'Purchase or Hire',
    title: '3D Hologram Fan Displays',
    serviceKey: 'Hologram Fan Displays (Purchase / Rental)',
    route: '/hologram-displays-zimbabwe',
    desc: 'Floating 3D visuals for ZITF, expos, product launches, and retail storefronts with custom 3D animation included.',
  },
  {
    image: '/images/ai-automation.jpg',
    badge: '24/7 Automation',
    title: 'AI Services & WhatsApp Bots',
    serviceKey: 'AI Services & WhatsApp Automation',
    route: '/ai-automation-zimbabwe',
    desc: 'Automated WhatsApp sales & support agents, workflow pipelines, and dashboards that cut manual admin.',
  },
  {
    image: '/images/smartboard-av.jpg',
    badge: 'Schools & Boardrooms',
    title: 'Interactive Smartboards & AV',
    serviceKey: 'Smartboards & Boardroom AV',
    route: '/smartboards-av-zimbabwe',
    desc: '4K interactive smartboards, digital signage, and complete boardroom & campus AV systems with training.',
  },
  {
    image: '/images/network-infra.jpg',
    badge: 'From $199/mo SLA',
    title: 'Internet & Network Infrastructure',
    serviceKey: 'Managed Network & Internet Retainer',
    route: null,
    desc: 'Zero-downtime Fiber + Starlink failover, structured cabling, Wi-Fi 6 deployment, and managed IT retainers.',
  },
  {
    image: '/images/software-dev.jpg',
    badge: 'Full-Stack B2B',
    title: 'Bespoke Software Development',
    serviceKey: 'Software Development',
    route: '/software-development-zimbabwe',
    desc: 'Custom web apps, mobile apps, ERP/POS portals, and ClicknPay / banking API integrations built to scale.',
  },
];

const Services = ({ onNavigate }) => {
  const { prefillQuote } = useLead();

  return (
    <section id="services" className="py-24 lg:py-28 px-6 lg:px-8 relative max-w-7xl mx-auto border-t border-borderLine">
      <div className="mb-16 max-w-2xl">
        <p className="text-accent font-semibold tracking-[0.16em] uppercase text-xs mb-3">What We Deliver</p>
        <h2 className="text-3xl sm:text-4xl font-heading font-bold mb-4 text-textPrimary">
          Enterprise Technology Built for ROI
        </h2>
        <p className="text-muted text-base sm:text-lg leading-relaxed">
          Every solution is packaged for fast deployment, dependable local Harare support, and measurable business outcomes.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service) => (
          <div
            key={service.title}
            className="bg-bg2 border border-borderLine group rounded-2xl flex flex-col hover:border-slate-500/60 transition-all duration-300 overflow-hidden"
          >
            <div className="relative h-48 w-full overflow-hidden bg-bg">
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
              />
            </div>

            <div className="p-7 flex flex-col flex-grow">
              <span className="text-xs font-semibold text-accent mb-2">{service.badge}</span>
              <h3 className="text-xl font-heading font-bold mb-3 text-textPrimary">{service.title}</h3>
              <p className="text-muted text-sm leading-relaxed mb-7 flex-grow">{service.desc}</p>

              <button
                type="button"
                onClick={() => {
                  if (service.route && onNavigate) {
                    onNavigate(service.route);
                  } else {
                    prefillQuote({
                      service: service.serviceKey,
                      message: `I'd like more information and a USD quote for ${service.title}.`,
                      source: 'services_card',
                    });
                  }
                }}
                className="mt-auto text-sm font-semibold text-textPrimary group-hover:text-accent inline-flex items-center gap-1.5 transition-colors w-fit"
              >
                {service.route ? 'Explore solution' : 'Request a quote'} <ArrowRight size={15} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
