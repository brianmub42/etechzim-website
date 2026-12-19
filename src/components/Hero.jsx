import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, MessageCircle, Monitor, Bot, Sparkles, CheckCircle2 } from 'lucide-react';
import { buildWhatsAppUrl, trackEvent } from '../utils/leadHelpers';

const DEMO_TABS = [
  { id: 'hardware', label: 'Pineapple Crown', icon: Monitor },
  { id: 'ai', label: 'AI WhatsApp Bot', icon: Bot },
  { id: 'hologram', label: '3D Hologram & Software', icon: Sparkles },
];

const Hero = () => {
  const [activeDemo, setActiveDemo] = useState('hardware');
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return undefined;
    const timer = setInterval(() => {
      setActiveDemo((prev) => {
        const idx = DEMO_TABS.findIndex((t) => t.id === prev);
        return DEMO_TABS[(idx + 1) % DEMO_TABS.length].id;
      });
    }, 6500);
    return () => clearInterval(timer);
  }, [paused]);

  return (
    <section className="relative w-full pt-32 pb-24 lg:pt-36 lg:pb-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12 items-center">
        {/* Left — Crisp Apple/Linear Editorial Copy */}
        <motion.div
          className="lg:col-span-6"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-200/70 dark:bg-white/[0.04] border border-slate-300/80 dark:border-white/10 text-xs font-medium text-slate-700 dark:text-slate-300 mb-7">
            <span className="w-1.5 h-1.5 rounded-full bg-accent"></span>
            Always On, Always There &bull; Global Technology Partner
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-[3.75rem] font-heading font-extrabold leading-[1.08] tracking-tight mb-6 text-slate-950 dark:text-white">
            Technology engineered to{' '}
            <span className="text-gradient">grow your business.</span>
          </h1>

          <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed mb-10 max-w-xl">
            Bespoke software with <span className="text-slate-950 dark:text-white font-medium">ClicknPay</span> integrations,{' '}
            <span className="text-slate-950 dark:text-white font-medium">Pineapple Crown All-in-One PCs</span>, 24/7{' '}
            <span className="text-slate-950 dark:text-white font-medium">AI WhatsApp Bots</span>, and{' '}
            <span className="text-slate-950 dark:text-white font-medium">3D Hologram Displays</span>—all backed by dedicated end-to-end engineering.
          </p>

          {/* Clean Pill CTAs */}
          <div className="flex flex-wrap items-center gap-3.5 mb-12">
            <a
              href="#designs"
              className="inline-flex items-center justify-center gap-2 bg-slate-950 text-white hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200 font-semibold px-7 py-3.5 rounded-full transition-all text-sm sm:text-base"
            >
              Explore Solutions <ArrowRight size={17} />
            </a>
            <a
              href={buildWhatsAppUrl("Hi eTechZim! I'd like to discuss a solution for my business.")}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('whatsapp_click', { source: 'hero_cta' })}
              className="inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-100 border border-slate-300 text-slate-900 dark:bg-white/[0.05] dark:border-white/15 dark:hover:bg-white/[0.1] dark:text-white font-medium px-6 py-3.5 rounded-full transition-all text-sm sm:text-base"
            >
              <MessageCircle size={17} className="text-emerald-600 dark:text-emerald-400" /> WhatsApp Sales
            </a>
          </div>

          {/* Minimalist Proof Strip */}
          <div className="grid grid-cols-3 gap-6 pt-7 border-t border-slate-200 dark:border-white/10 max-w-md">
            <div>
              <p className="text-2xl font-heading font-bold text-slate-950 dark:text-white">13</p>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">Pineapple Crown designs</p>
            </div>
            <div>
              <p className="text-2xl font-heading font-bold text-slate-950 dark:text-white">&lt; 15m</p>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">WhatsApp response</p>
            </div>
            <div>
              <p className="text-2xl font-heading font-bold text-slate-950 dark:text-white">12 Mo</p>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">Hardware warranty</p>
            </div>
          </div>
        </motion.div>

        {/* Right — Interactive Live Demo Stage */}
        <motion.div
          className="lg:col-span-6"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.1 }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="bg-white dark:bg-[#0f1523]/90 border border-slate-200 dark:border-white/10 rounded-[28px] p-4 sm:p-5 shadow-[0_20px_50px_rgba(15,23,42,0.10)] dark:shadow-[0_30px_80px_rgba(0,0,0,0.65)] backdrop-blur-xl">
            {/* Interactive Stage Switcher */}
            <div className="flex items-center gap-1 p-1 rounded-2xl bg-slate-100 dark:bg-black/40 border border-slate-200 dark:border-white/[0.06] mb-4">
              {DEMO_TABS.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeDemo === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setActiveDemo(tab.id);
                      setPaused(true);
                    }}
                    className={`relative flex-1 py-2 px-3 rounded-xl text-xs font-medium inline-flex items-center justify-center gap-1.5 transition-colors ${
                      isActive
                        ? 'text-white dark:text-slate-950 font-semibold'
                        : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="heroStagePill"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 bg-slate-950 dark:bg-white rounded-xl"
                      />
                    )}
                    <Icon size={14} className="relative z-10" />
                    <span className="relative z-10 truncate">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Live Stage Viewport */}
            <div className="relative rounded-2xl overflow-hidden aspect-[16/11] bg-[#070a12] border border-white/[0.06]">
              <AnimatePresence mode="wait">
                {activeDemo === 'hardware' && (
                  <motion.div
                    key="hardware"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.28 }}
                    className="w-full h-full relative flex flex-col justify-between"
                  >
                    <img
                      src="/images/pineapple-crown-aio.jpg"
                      alt="Pineapple Crown All-in-One Desktop PC"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#070a12] via-[#070a12]/70 to-transparent p-5 flex items-end justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <img
                          src="/images/pineapple-crown-logo-light.png"
                          alt="Pineapple Crown"
                          className="h-9 w-9 object-contain"
                        />
                        <div>
                          <p className="text-sm font-heading font-bold text-white">Pineapple Crown All-in-One</p>
                          <p className="text-xs text-slate-300">13 real chassis designs &bull; Starting at $580 USD</p>
                        </div>
                      </div>
                      <a
                        href="#designs"
                        className="text-xs font-semibold text-accent hover:underline whitespace-nowrap"
                      >
                        Browse all 13 →
                      </a>
                    </div>
                  </motion.div>
                )}

                {activeDemo === 'ai' && (
                  <motion.div
                    key="ai"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.28 }}
                    className="w-full h-full p-5 sm:p-6 flex flex-col justify-between bg-gradient-to-b from-[#0d1424] to-[#070a12]"
                  >
                    <div className="flex items-center justify-between pb-3 border-b border-white/10">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center">
                          <Bot size={16} />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-white">eTechZim AI WhatsApp Agent</p>
                          <p className="text-[11px] text-emerald-400">Online 24/7 &bull; Avg reply 0.8s</p>
                        </div>
                      </div>
                      <span className="text-[11px] font-semibold text-accent bg-accent/10 px-2.5 py-1 rounded-full">
                        Live Simulation
                      </span>
                    </div>

                    <div className="space-y-3 my-auto py-3">
                      <div className="ml-auto max-w-[82%] bg-white/10 rounded-2xl rounded-tr-sm px-4 py-2.5 text-xs text-white">
                        Hi, we need 15 All-in-One PCs for our new office rollout. Do you offer bulk pricing?
                      </div>
                      <div className="mr-auto max-w-[88%] bg-accent/15 border border-accent/25 rounded-2xl rounded-tl-sm px-4 py-2.5 text-xs text-slate-100 leading-relaxed">
                        Yes! For 15 Pineapple Crown PCs you automatically qualify for our <strong>10% corporate fleet discount</strong> + 12-month hardware warranty. Would you like an instant PDF Proforma Quote?
                      </div>
                      <div className="flex items-center gap-2 text-[11px] text-emerald-400 pt-1">
                        <CheckCircle2 size={13} /> Lead qualified &amp; logged to CRM automatically
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-white/10 text-xs">
                      <span className="text-slate-400">Deploy on your own WhatsApp in 5 days</span>
                      <a href="#packages" className="text-accent font-semibold hover:underline">
                        View AI plans →
                      </a>
                    </div>
                  </motion.div>
                )}

                {activeDemo === 'hologram' && (
                  <motion.div
                    key="hologram"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.28 }}
                    className="w-full h-full relative"
                  >
                    <img
                      src="/images/hologram-display.jpg"
                      alt="3D Hologram Fan Display by eTechZim"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#070a12] via-[#070a12]/75 to-transparent p-5 flex items-end justify-between gap-4">
                      <div>
                        <p className="text-sm font-heading font-bold text-white">3D Hologram Displays &amp; Custom Software</p>
                        <p className="text-xs text-slate-300">Expo event hire, custom 3D animation &amp; ClicknPay web/mobile apps</p>
                      </div>
                      <a href="#capabilities" className="text-xs font-semibold text-accent hover:underline whitespace-nowrap">
                        Explore →
                      </a>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
