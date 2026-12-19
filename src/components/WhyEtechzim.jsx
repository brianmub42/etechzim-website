import { motion } from 'framer-motion';
import { Check, Zap, ShieldCheck, TrendingUp, Handshake, Layers } from 'lucide-react';

const PILLARS = [
  { icon: Zap, title: 'Fast deployment', text: 'Rapid go-to-market execution with dedicated engineering teams.' },
  { icon: ShieldCheck, title: 'Secure by design', text: 'Enterprise security, backup, and reliability standards.' },
  { icon: TrendingUp, title: 'Scalable solutions', text: 'Architecture that grows smoothly with your business.' },
  { icon: Handshake, title: 'Partnership model', text: 'Always On, Always There — long-term SLA accountability.' },
];

const WhyEtechzim = () => {
  return (
    <section id="why" className="py-24 lg:py-28 px-6 lg:px-8 relative max-w-7xl mx-auto border-t border-borderLine">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-16 items-center">
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          className="flex flex-col justify-center"
        >
          <p className="text-accent font-semibold tracking-[0.16em] uppercase text-xs mb-3">Why eTechZim</p>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold mb-6 text-textPrimary">
            Your Partner in Digital Transformation
          </h2>

          <div className="mb-8 p-6 bg-bg2 border-l-2 border-accent rounded-r-2xl">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-accent mb-2">Our Vision</h3>
            <p className="text-lg font-heading text-textPrimary leading-snug">
              &ldquo;To be the leading technology partner for businesses, driving profitability through cutting-edge solutions.&rdquo;
            </p>
          </div>

          <p className="text-muted text-base sm:text-lg mb-9 leading-relaxed">
            At eTechZim, we bridge the gap between complex technology and measurable business outcomes. Every software platform, hardware fleet, and network we deploy is backed by responsive local engineering.
          </p>

          <ul className="space-y-4">
            {[
              'Global delivery, enterprise-grade SLA',
              'End-to-end delivery & local warranty ownership',
              'Engineered for real African business conditions',
              'Cross-sector experience: finance, retail, schools & logistics',
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-3.5 text-sm sm:text-base text-textPrimary">
                <div className="flex-shrink-0 w-7 h-7 rounded-lg bg-accent/10 border border-accent/25 flex items-center justify-center text-accent">
                  <Check size={15} strokeWidth={2.5} />
                </div>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Right Column Grid — Clean Lucide Vector Icons */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-5"
        >
          {PILLARS.map((block) => {
            const Icon = block.icon;
            return (
              <div
                key={block.title}
                className="bg-bg2 border border-borderLine p-6 rounded-2xl flex flex-col gap-3.5 hover:border-slate-500/70 transition-colors"
              >
                <div className="w-11 h-11 rounded-xl bg-accent/10 border border-accent/20 text-accent flex items-center justify-center">
                  <Icon size={20} strokeWidth={1.8} />
                </div>
                <h4 className="font-heading font-bold text-base text-textPrimary">{block.title}</h4>
                <p className="text-sm text-muted leading-relaxed">{block.text}</p>
              </div>
            );
          })}

          <div className="col-span-1 sm:col-span-2 bg-bg2 border border-accent/30 p-7 rounded-2xl flex flex-col sm:flex-row items-start gap-5">
            <div className="w-12 h-12 rounded-xl bg-accent/10 border border-accent/25 text-accent flex items-center justify-center flex-shrink-0">
              <Layers size={22} strokeWidth={1.8} />
            </div>
            <div>
              <h4 className="font-heading font-bold text-lg text-textPrimary mb-1.5">Enterprise-Grade Innovation</h4>
              <p className="text-muted text-sm leading-relaxed">
                From bespoke ClicknPay-integrated software to Pineapple Crown desktop fleets and 3D holographic displays—architected for resilience and measurable business profitability.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyEtechzim;
