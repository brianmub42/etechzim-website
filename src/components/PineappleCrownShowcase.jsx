import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, MessageCircle, Cpu, HardDrive, MemoryStick, Maximize2, X } from 'lucide-react';
import { PINEAPPLE_CROWN_MODELS, MODEL_CATEGORIES } from '../data/pineappleCrownModels';
import { useLead } from '../context/LeadContext';
import { buildWhatsAppUrl, trackEvent } from '../utils/leadHelpers';

const PineappleCrownShowcase = ({ compact = false }) => {
  const [activeCategory, setActiveCategory] = useState('featured');
  const [spotlightModel, setSpotlightModel] = useState(PINEAPPLE_CROWN_MODELS[0]);
  const [lightboxModel, setLightboxModel] = useState(null);
  const { selectChassisForBuilder } = useLead();

  const filteredModels =
    activeCategory === 'featured'
      ? PINEAPPLE_CROWN_MODELS.filter((m) => m.featured)
      : PINEAPPLE_CROWN_MODELS.filter((m) => m.category === activeCategory);

  const handleCategoryChange = (catId) => {
    setActiveCategory(catId);
    const nextList =
      catId === 'featured'
        ? PINEAPPLE_CROWN_MODELS.filter((m) => m.featured)
        : PINEAPPLE_CROWN_MODELS.filter((m) => m.category === catId);
    if (nextList.length > 0) {
      setSpotlightModel(nextList[0]);
    }
  };

  const handleConfigure = (model) => {
    setLightboxModel(null);
    trackEvent('pc_builder_quote', { source: 'apple_showroom', chassis: model.name });
    selectChassisForBuilder(model);
  };

  const handleWhatsAppModel = (model) => {
    trackEvent('whatsapp_click', { source: 'apple_showroom', chassis: model.name });
    const msg = `Hi eTechZim! I'm interested in the Pineapple Crown ${model.name} (${model.sizes.join(' / ')} — ${model.finish}) All-in-One Desktop PC. Can you share availability and pricing?`;
    window.open(buildWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="designs"
      className={`${compact ? 'rounded-3xl my-6' : 'border-t border-slate-200 dark:border-white/[0.08]'} bg-transparent text-textPrimary py-24 lg:py-28 px-6 lg:px-8 relative`}
    >
      <div className="max-w-7xl mx-auto">
        {/* Centered Editorial Intro */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <img
            src="/images/pineapple-crown-logo.png"
            alt="Pineapple Crown"
            className="h-16 w-auto object-contain mx-auto mb-5 mix-blend-multiply dark:invert dark:mix-blend-screen opacity-95"
          />
          <p className="text-accent font-semibold tracking-[0.16em] uppercase text-xs mb-3">
            Pineapple Crown All-in-One Collection
          </p>
          <h2 className="text-4xl sm:text-5xl font-heading font-extrabold tracking-tight text-slate-950 dark:text-white mb-4">
            Clean desks. Effortless power.
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg leading-relaxed">
            Explore 13 real All-in-One chassis designs—from ultra-slim white office &amp; school fleets to ergonomic pop-up camera desks and curved ultrawide displays. Starting at $580 USD.
          </p>
        </div>

        {/* Adaptive Spotlight Stage */}
        <div className="bg-white dark:bg-[#0f1523] rounded-[32px] p-6 sm:p-10 lg:p-12 shadow-[0_16px_50px_rgba(15,23,42,0.07)] dark:shadow-[0_24px_60px_rgba(0,0,0,0.45)] border border-slate-200 dark:border-white/10 mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Crisp Light Gallery Frame for Spec-Sheet PNGs */}
            <div className="lg:col-span-7 relative flex items-center justify-center min-h-[280px] sm:min-h-[360px] bg-white rounded-2xl p-4 sm:p-6">
              <AnimatePresence mode="wait">
                <motion.button
                  key={spotlightModel.id}
                  type="button"
                  onClick={() => setLightboxModel(spotlightModel)}
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.22 }}
                  className="w-full flex items-center justify-center group cursor-zoom-in relative"
                  aria-label={`Inspect ${spotlightModel.name}`}
                >
                  <img
                    src={spotlightModel.image}
                    alt={`Pineapple Crown ${spotlightModel.name}`}
                    className="max-h-[340px] w-auto object-contain group-hover:scale-[1.02] transition-transform duration-500"
                  />
                  <span className="absolute bottom-2 right-2 bg-[#070a12]/85 text-white text-[11px] font-medium px-3 py-1.5 rounded-full inline-flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Maximize2 size={12} /> Full view
                  </span>
                </motion.button>
              </AnimatePresence>
            </div>

            {/* Clean Spec Column */}
            <div className="lg:col-span-5 flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-accent uppercase tracking-wider mb-2">
                <span>{spotlightModel.finish}</span>
                <span>&bull;</span>
                <span>{spotlightModel.sizes.join(' / ')}</span>
              </div>
              <h3 className="text-3xl sm:text-4xl font-heading font-extrabold text-slate-950 dark:text-white mb-3">
                {spotlightModel.name}
              </h3>
              <p className="text-base font-medium text-slate-800 dark:text-slate-200 mb-2">{spotlightModel.highlight}</p>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-7">
                {spotlightModel.bestFor}. Custom-configured to order with Intel Core i3/i5/i7, RAM from 8GB, and NVMe SSD from 128GB.
              </p>

              <div className="flex flex-wrap gap-3 mb-7">
                <button
                  type="button"
                  onClick={() => handleConfigure(spotlightModel)}
                  className="inline-flex items-center justify-center gap-2 bg-slate-950 hover:bg-slate-800 text-white dark:bg-white dark:hover:bg-slate-200 dark:text-slate-950 font-semibold px-6 py-3.5 rounded-full text-sm transition-colors"
                >
                  Configure &amp; Price <ArrowRight size={16} />
                </button>
                <button
                  type="button"
                  onClick={() => handleWhatsAppModel(spotlightModel)}
                  className="inline-flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-900 dark:bg-white/[0.05] dark:hover:bg-white/[0.1] dark:border-white/15 dark:text-white font-medium px-5 py-3.5 rounded-full text-sm transition-colors"
                >
                  <MessageCircle size={16} className="text-emerald-600 dark:text-emerald-400" /> Enquire on WhatsApp
                </button>
              </div>

              <div className="flex flex-wrap gap-4 pt-5 border-t border-slate-200 dark:border-white/10 text-xs text-slate-600 dark:text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <Cpu size={14} className="text-accent" /> Intel i3 / i5 / i7
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <HardDrive size={14} className="text-accent" /> SSD from 128GB
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MemoryStick size={14} className="text-accent" /> RAM from 8GB
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
          <div className="inline-flex flex-wrap justify-center gap-1 p-1 rounded-full bg-slate-200/70 dark:bg-[#0f1523] border border-slate-200 dark:border-white/10">
            {MODEL_CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleCategoryChange(cat.id)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-slate-950 text-white dark:bg-white dark:text-slate-950 font-semibold shadow-sm'
                      : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400">Hover to pause &bull; Click any chassis to inspect above</p>
        </div>

        {/* Smooth Continuous Horizontal Model Carousel (Pauses Immediately on Hover) */}
        <div className="relative marquee-mask overflow-hidden py-2">
          <div
            key={activeCategory}
            style={{ '--marquee-duration': `${Math.max(26, filteredModels.length * 6.5)}s` }}
            className={`continuous-track gap-5 ${lightboxModel ? 'is-paused' : ''}`}
          >
            {[...filteredModels, ...filteredModels].map((model, idx) => {
              const isSelected = spotlightModel.id === model.id;
              return (
                <button
                  type="button"
                  key={`${model.id}-${idx}`}
                  onClick={() => setSpotlightModel(model)}
                  className={`w-[260px] sm:w-[290px] flex-shrink-0 text-left bg-white dark:bg-[#0f1523] rounded-3xl p-4 border transition-all duration-300 ${
                    isSelected
                      ? 'border-accent ring-1 ring-accent/40 shadow-lg'
                      : 'border-slate-200 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/25'
                  }`}
                >
                  <div className="aspect-[16/10] w-full flex items-center justify-center mb-3.5 bg-white rounded-2xl p-2.5">
                    <img
                      src={model.image}
                      alt={`Pineapple Crown ${model.name}`}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-2 mb-1 px-1">
                    <h4 className="font-heading font-bold text-sm text-slate-950 dark:text-white">{model.name}</h4>
                    <span className="text-[11px] font-semibold text-accent">{model.sizes.join(' / ')}</span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-1 px-1">{model.highlight}</p>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Full-View Lightbox */}
      {lightboxModel && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxModel(null)}
        >
          <div
            className="bg-[#0f1523] text-white border border-white/15 rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxModel(null)}
              className="absolute top-4 right-4 z-10 bg-white/10 hover:bg-white/20 text-white p-2 rounded-full transition-colors"
              aria-label="Close preview"
            >
              <X size={18} />
            </button>
            <div className="p-6 sm:p-8 flex items-center justify-center bg-white m-4 sm:m-6 rounded-2xl">
              <img
                src={lightboxModel.image}
                alt={`Pineapple Crown ${lightboxModel.name}`}
                className="max-h-[58vh] w-auto object-contain"
              />
            </div>
            <div className="bg-[#0b101d] px-6 sm:px-8 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/10">
              <div>
                <h3 className="text-xl font-heading font-bold text-white">{lightboxModel.name}</h3>
                <p className="text-xs text-slate-400">
                  {lightboxModel.sizes.join(' / ')} &bull; {lightboxModel.finish} &bull; {lightboxModel.highlight}
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleConfigure(lightboxModel)}
                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-200 text-slate-950 font-semibold px-6 py-2.5 rounded-full text-sm transition-colors"
              >
                Configure This Design <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default PineappleCrownShowcase;
