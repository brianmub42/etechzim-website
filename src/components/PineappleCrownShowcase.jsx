import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Maximize2, MessageCircle, Cpu, HardDrive, MemoryStick, X, Sparkles } from 'lucide-react';
import { PINEAPPLE_CROWN_MODELS, MODEL_CATEGORIES } from '../data/pineappleCrownModels';
import { useLead } from '../context/LeadContext';
import { buildWhatsAppUrl, trackEvent } from '../utils/leadHelpers';

const USE_CASES = [
  { title: 'Office & Computer Labs', desc: 'Fast web, Office Suite & school/corporate deployments.' },
  { title: 'Space-Saving Design', desc: 'Eliminate bulky towers and tangled desk cables.' },
  { title: 'HDR Multimedia & Audio', desc: 'Crisp displays with built-in speakers for work & media.' },
  { title: 'Easy Wireless Setup', desc: 'Clean, portable footprint ready for flexible offices.' },
];

const PineappleCrownShowcase = ({ compact = false }) => {
  const [activeCategory, setActiveCategory] = useState('featured');
  const [activeModel, setActiveModel] = useState(null);
  const { selectChassisForBuilder } = useLead();

  const filteredModels =
    activeCategory === 'featured'
      ? PINEAPPLE_CROWN_MODELS.filter((m) => m.featured)
      : PINEAPPLE_CROWN_MODELS.filter((m) => m.category === activeCategory);

  const handleConfigure = (model) => {
    setActiveModel(null);
    trackEvent('pc_builder_quote', { source: 'design_gallery', chassis: model.name });
    selectChassisForBuilder(model);
  };

  const handleWhatsAppModel = (model) => {
    trackEvent('whatsapp_click', { source: 'design_gallery', chassis: model.name });
    const msg = `Hi eTechZim! I love the Pineapple Crown ${model.name} (${model.sizes.join(' / ')} — ${model.finish}) All-in-One Desktop PC. Can you share availability and pricing?`;
    window.open(buildWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="designs"
      className={`${compact ? 'py-14' : 'py-24 lg:py-28 px-6 lg:px-8 max-w-7xl mx-auto border-t border-borderLine'} relative`}
    >
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-3 mb-4">
            <img
              src="/images/pineapple-crown-logo-light.png"
              alt="Pineapple Crown Logo"
              className="h-9 w-9 object-contain"
            />
            <span className="text-accent font-semibold tracking-[0.16em] uppercase text-xs">
              Pineapple Crown Collection &bull; 13 Real Chassis Designs
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold mb-4 text-textPrimary">
            Choose Your Signature All-in-One Design
          </h2>
          <p className="text-muted text-base sm:text-lg leading-relaxed">
            From ultra-slim white school &amp; office fleets to ergonomic pop-up camera workstations and curved ultrawide displays—every chassis is custom-built to your Intel i3/i5/i7, RAM, and SSD specs.
          </p>
        </div>

        {/* Clean Category Filter */}
        <div className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-2xl bg-bg2 border border-borderLine w-fit">
          {MODEL_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-accent text-slate-950 font-semibold'
                    : 'text-muted hover:text-textPrimary'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 4 Clean Use-Case Highlights (from catalog Slide 1) */}
      {!compact && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {USE_CASES.map((uc) => (
            <div key={uc.title} className="bg-bg2/70 border border-borderLine rounded-2xl p-5">
              <h4 className="font-heading font-bold text-sm text-textPrimary mb-1">{uc.title}</h4>
              <p className="text-xs text-muted leading-relaxed">{uc.desc}</p>
            </div>
          ))}
        </div>
      )}

      {/* Smooth Continuous Horizontal Slider — Pauses Immediately on Hover or Lightbox Open */}
      <div className="relative marquee-mask overflow-hidden py-2">
        <div
          key={activeCategory}
          style={{ '--marquee-duration': `${Math.max(26, filteredModels.length * 7)}s` }}
          className={`continuous-track gap-6 ${activeModel ? 'is-paused' : ''}`}
        >
          {[...filteredModels, ...filteredModels].map((model, idx) => (
            <div
              key={`${model.id}-${idx}`}
              className="w-[320px] sm:w-[360px] flex-shrink-0 group bg-bg2 border border-borderLine hover:border-slate-500/70 rounded-3xl overflow-hidden flex flex-col transition-all duration-300"
            >
              {/* Crisp White Studio Stage for Multi-Angle Real Hardware */}
              <button
                type="button"
                onClick={() => setActiveModel(model)}
                className="relative bg-white p-4 aspect-[16/10] w-full flex items-center justify-center overflow-hidden cursor-zoom-in"
                aria-label={`Inspect ${model.name}`}
              >
                <img
                  src={model.image}
                  alt={`Pineapple Crown ${model.name} All-in-One Desktop PC`}
                  className="w-full h-full object-contain group-hover:scale-[1.03] transition-transform duration-500"
                />
                <span className="absolute top-3 right-3 bg-slate-900/80 text-white text-[11px] font-medium px-2.5 py-1 rounded-full inline-flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 size={11} /> Inspect angles
                </span>
              </button>

              {/* Card Body */}
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <h3 className="text-lg font-heading font-bold text-textPrimary">{model.name}</h3>
                  <span className="text-xs font-semibold text-accent bg-accent/10 px-2.5 py-0.5 rounded-full">
                    {model.sizes.join(' / ')}
                  </span>
                </div>

                <p className="text-xs font-medium text-slate-300 mb-1.5">{model.highlight}</p>
                <p className="text-xs text-muted leading-relaxed mb-6 flex-grow">
                  {model.bestFor} &bull; {model.finish}
                </p>

                <div className="flex items-center justify-between gap-3 pt-4 border-t border-borderLine mt-auto">
                  <button
                    type="button"
                    onClick={() => handleConfigure(model)}
                    className="text-sm font-semibold text-accent hover:underline inline-flex items-center gap-1.5"
                  >
                    Configure &amp; Price <ArrowRight size={14} />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleWhatsAppModel(model)}
                    className="text-xs font-medium text-muted hover:text-textPrimary inline-flex items-center gap-1 transition-colors"
                  >
                    <MessageCircle size={14} className="text-emerald-400" /> Enquire
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <p className="text-center text-xs text-muted mt-4">
        Hover over any design to pause &bull; Click an image to inspect front, back &amp; side angles
      </p>

      {/* Customization Strip (from Slide 17) */}
      <div className="mt-10 bg-bg2 border border-borderLine rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-wrap items-center justify-center md:justify-start gap-6 text-sm">
          <span className="inline-flex items-center gap-2 text-textPrimary font-semibold">
            <Sparkles size={16} className="text-accent" /> Every design is customizable:
          </span>
          <span className="inline-flex items-center gap-1.5 text-muted">
            <Cpu size={15} className="text-accent" /> Intel Core i3 / i5 / i7
          </span>
          <span className="inline-flex items-center gap-1.5 text-muted">
            <HardDrive size={15} className="text-accent" /> SSD from 128GB
          </span>
          <span className="inline-flex items-center gap-1.5 text-muted">
            <MemoryStick size={15} className="text-accent" /> RAM from 8GB
          </span>
        </div>
        <a
          href="#builder"
          className="text-sm font-semibold text-accent hover:underline whitespace-nowrap inline-flex items-center gap-1"
        >
          Open Interactive Configurator <ArrowRight size={15} />
        </a>
      </div>

      {/* Full-View Model Inspection Lightbox Modal */}
      {activeModel && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveModel(null)}
        >
          <div
            className="bg-bg2 border border-borderLine rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveModel(null)}
              className="absolute top-4 right-4 z-10 bg-slate-900/80 hover:bg-slate-900 text-white p-2 rounded-full transition-colors"
              aria-label="Close preview"
            >
              <X size={18} />
            </button>

            <div className="bg-white p-6 sm:p-8 flex items-center justify-center max-h-[55vh]">
              <img
                src={activeModel.image}
                alt={`Pineapple Crown ${activeModel.name}`}
                className="max-h-[46vh] w-auto object-contain"
              />
            </div>

            <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div>
                <div className="flex flex-wrap items-center gap-2.5 mb-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-accent">
                    Pineapple Crown Series
                  </span>
                  <span className="text-xs text-muted">&bull;</span>
                  <span className="text-xs text-textPrimary font-medium">
                    Sizes: {activeModel.sizes.join(', ')}
                  </span>
                </div>
                <h3 className="text-2xl font-heading font-bold text-textPrimary mb-1">{activeModel.name}</h3>
                <p className="text-sm text-muted">
                  {activeModel.highlight} &mdash; {activeModel.bestFor}. Customizable with Intel i3/i5/i7, RAM from 8GB &amp; SSD from 128GB.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
                <button
                  type="button"
                  onClick={() => handleConfigure(activeModel)}
                  className="inline-flex items-center justify-center gap-2 bg-accent text-slate-950 font-semibold px-5 py-3 rounded-xl hover:brightness-110 transition-all text-sm whitespace-nowrap"
                >
                  Configure &amp; Price <ArrowRight size={16} />
                </button>
                <button
                  type="button"
                  onClick={() => handleWhatsAppModel(activeModel)}
                  className="inline-flex items-center justify-center gap-2 bg-bg3 border border-borderLine hover:border-slate-500 text-textPrimary font-medium px-5 py-3 rounded-xl transition-all text-sm whitespace-nowrap"
                >
                  <MessageCircle size={16} className="text-emerald-400" /> WhatsApp Enquiry
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default PineappleCrownShowcase;
