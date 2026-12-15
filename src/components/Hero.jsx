import { motion } from 'framer-motion';
import { MessageCircle, ArrowRight } from 'lucide-react';
import { buildWhatsAppUrl, trackEvent } from '../utils/leadHelpers';

const Hero = () => {
  return (
    <section className="relative w-full pt-32 pb-24 lg:pt-40 lg:pb-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-center">
        {/* Left Content — Clean, Calm, Spacious */}
        <motion.div
          className="lg:col-span-6"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent mb-5">
            Always On, Always There &bull; Harare&apos;s Tech &amp; Software Partner
          </p>

          <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-heading font-extrabold leading-[1.14] tracking-tight mb-6 text-textPrimary">
            Beat Downtime. <span className="text-gradient">Automate Growth.</span>
          </h1>

          <p className="text-muted text-lg leading-relaxed mb-10 max-w-xl">
            We develop <span className="text-textPrimary font-medium">bespoke software</span> (web, mobile &amp; ClicknPay-integrated systems), supply{' '}
            <span className="text-textPrimary font-medium">Pineapple Crown All-in-One PCs</span>, deploy{' '}
            <span className="text-textPrimary font-medium">AI WhatsApp Bots</span>, and provide{' '}
            <span className="text-textPrimary font-medium">3D Hologram Displays</span> across Zimbabwe.
          </p>

          {/* Clean Hierarchy: 1 Primary + 1 Calm Secondary */}
          <div className="flex flex-wrap items-center gap-4 mb-12">
            <a
              href="#builder"
              className="inline-flex items-center justify-center gap-2 bg-accent text-slate-950 font-semibold px-7 py-3.5 rounded-xl hover:brightness-110 transition-all text-sm sm:text-base"
            >
              Configure a PC / Quote <ArrowRight size={17} />
            </a>
            <a
              href={buildWhatsAppUrl("Hi eTechZim! I'd like a quote for my business.")}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('whatsapp_click', { source: 'hero_cta' })}
              className="inline-flex items-center justify-center gap-2 bg-bg2 border border-borderLine hover:border-slate-500 text-textPrimary font-medium px-6 py-3.5 rounded-xl transition-all text-sm sm:text-base"
            >
              <MessageCircle size={17} className="text-emerald-400" /> WhatsApp Sales
            </a>
          </div>

          {/* Minimal, Easy-to-Scan Trust Metrics */}
          <div className="grid grid-cols-3 gap-6 pt-8 border-t border-borderLine max-w-md">
            <div>
              <p className="text-2xl font-heading font-bold text-textPrimary">$580+</p>
              <p className="text-xs text-muted mt-1">Pineapple Crown PCs</p>
            </div>
            <div>
              <p className="text-2xl font-heading font-bold text-textPrimary">&lt; 15 min</p>
              <p className="text-xs text-muted mt-1">WhatsApp reply</p>
            </div>
            <div>
              <p className="text-2xl font-heading font-bold text-textPrimary">12 Mo</p>
              <p className="text-xs text-muted mt-1">Harare warranty</p>
            </div>
          </div>
        </motion.div>

        {/* Right Content — Uncluttered Hardware Showcase */}
        <motion.div
          className="lg:col-span-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <div className="bg-bg2 border border-borderLine rounded-3xl p-4 sm:p-5 shadow-2xl">
            <div className="relative rounded-2xl overflow-hidden aspect-[16/10] bg-bg">
              <img
                src="/images/pineapple-crown-aio.jpg"
                alt="Pineapple Crown All-in-One Desktop PC"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="pt-5 px-2 pb-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <img
                  src="/images/pineapple-crown-logo-light.png"
                  alt="Pineapple Crown"
                  className="h-10 w-10 object-contain flex-shrink-0"
                />
                <div>
                  <p className="text-sm font-heading font-bold text-textPrimary">Pineapple Crown All-in-One Series</p>
                  <p className="text-xs text-muted">Custom-built, energy-efficient &bull; Bulk fleet discounts up to 15%</p>
                </div>
              </div>
              <a
                href="#builder"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline whitespace-nowrap"
              >
                Build yours <ArrowRight size={15} />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
