import { useState, useEffect, useRef } from 'react';
import { MessageCircle, FileText, ArrowRight, ShieldCheck, X } from 'lucide-react';
import { useLead } from '../context/LeadContext';
import { PINEAPPLE_CROWN_MODELS } from '../data/pineappleCrownModels';
import { buildWhatsAppUrl, openPrintableQuote, submitLead, trackEvent } from '../utils/leadHelpers';

export const PC_BASE_PRICE = 580;

export const PC_OPTIONS = {
  useCase: [
    { id: 'office', label: 'Office & Admin', price: 0 },
    { id: 'server', label: 'POS / Kiosk / Reception', price: 60 },
    { id: 'creative', label: 'Creative & Design', price: 110 },
    { id: 'gaming', label: 'Performance & Media', price: 160 },
  ],
  processor: [
    { id: 'i3', label: 'Intel Core i3 — Entry', price: 0 },
    { id: 'i5', label: 'Intel Core i5 — Business', price: 80 },
    { id: 'i7', label: 'Intel Core i7 — Performance', price: 180 },
    { id: 'i9', label: 'Intel Core i9 — Pro', price: 320 },
  ],
  ram: [
    { id: '8gb', label: '8GB DDR4', price: 0 },
    { id: '16gb', label: '16GB DDR4', price: 60 },
    { id: '32gb', label: '32GB DDR4', price: 130 },
    { id: '64gb', label: '64GB DDR4', price: 250 },
  ],
  storage: [
    { id: '128gb', label: '128GB NVMe SSD', price: 0 },
    { id: '256gb', label: '256GB NVMe SSD', price: 25 },
    { id: '512gb', label: '512GB NVMe SSD', price: 60 },
    { id: '1tb', label: '1TB NVMe SSD', price: 110 },
    { id: '2tb', label: '2TB NVMe SSD', price: 190 },
  ],
  displaySize: [
    { id: '21', label: '21.5" Full HD', price: 0 },
    { id: '24', label: '24" Full HD', price: 50 },
    { id: '27', label: '27" QHD', price: 110 },
    { id: '32', label: '32" 4K UHD', price: 200 },
  ],
  addons: [
    { id: 'warranty24', label: 'Extended 24-Month Local Warranty', price: 45, popular: true },
    { id: 'wifi6', label: 'Wi-Fi 6 + Bluetooth Card', price: 20 },
    { id: 'gpu', label: 'Dedicated Graphics (GPU)', price: 85 },
    { id: 'webcam', label: 'Pop-up HD Webcam + Mic', price: 20 },
    { id: 'wireless', label: 'Wireless Keyboard + Mouse', price: 25 },
    { id: 'win11', label: 'Windows 11 Pro License', price: 35 },
  ],
};

const QUANTITY_TIERS = [
  { qty: 1, label: '1 Unit', discount: 0 },
  { qty: 5, label: '5 Units', discount: 5, badge: 'Save 5%' },
  { qty: 10, label: '10 Units', discount: 10, badge: 'Save 10%' },
  { qty: 20, label: '20+ Fleet', discount: 15, badge: 'Save 15%' },
];

const PCBuilder = () => {
  const { prefillQuote, selectedChassis, setSelectedChassis } = useLead();
  const sectionRef = useRef(null);
  const [isBuilderInView, setIsBuilderInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => setIsBuilderInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const [config, setConfig] = useState({
    useCase: PC_OPTIONS.useCase[0],
    processor: PC_OPTIONS.processor[1],
    ram: PC_OPTIONS.ram[1],
    storage: PC_OPTIONS.storage[2], // 512GB
    displaySize: PC_OPTIONS.displaySize[1], // 24"
    addons: [PC_OPTIONS.addons[4]], // Wireless KB+Mouse
  });

  const [quantity, setQuantity] = useState(1);
  const [showPdfModal, setShowPdfModal] = useState(false);
  const [pdfLead, setPdfLead] = useState({ name: '', phone: '', company: '', email: '' });
  const [pdfError, setPdfError] = useState('');

  const handleSelect = (category, item) => {
    setConfig((prev) => ({ ...prev, [category]: item }));
  };

  const handleAddonToggle = (addon) => {
    setConfig((prev) => {
      const exists = prev.addons.find((a) => a.id === addon.id);
      if (exists) {
        return { ...prev, addons: prev.addons.filter((a) => a.id !== addon.id) };
      }
      return { ...prev, addons: [...prev.addons, addon] };
    });
  };

  const unitPrice =
    PC_BASE_PRICE +
    config.useCase.price +
    config.processor.price +
    config.ram.price +
    config.storage.price +
    config.displaySize.price +
    config.addons.reduce((sum, a) => sum + a.price, 0);

  const discountPercent = quantity >= 20 ? 15 : quantity >= 10 ? 10 : quantity >= 5 ? 5 : 0;
  const subtotal = unitPrice * quantity;
  const discountAmount = Math.round((subtotal * discountPercent) / 100);
  const totalPrice = subtotal - discountAmount;
  const hasExtendedWarranty = config.addons.some((a) => a.id === 'warranty24');

  const getBuildSummaryText = () => {
    const addonsList = config.addons.length > 0 ? config.addons.map((a) => a.label).join(', ') : 'None';
    return [
      `Pineapple Crown All-in-One PC Quote Request:`,
      `• Chassis Design: ${selectedChassis.name} (${selectedChassis.finish})`,
      `• Quantity: ${quantity} unit${quantity > 1 ? 's' : ''}${discountPercent > 0 ? ` (${discountPercent}% bulk discount)` : ''}`,
      `• Use Case: ${config.useCase.label}`,
      `• Processor: ${config.processor.label}`,
      `• RAM: ${config.ram.label}`,
      `• Storage: ${config.storage.label}`,
      `• Display: ${config.displaySize.label}`,
      `• Add-ons: ${addonsList}`,
      `• Unit Price: $${unitPrice.toLocaleString()} USD`,
      `• Estimated Total: $${totalPrice.toLocaleString()} USD`,
    ].join('\n');
  };

  const getBudgetBucket = (amount) => {
    if (amount < 500) return 'Under $500';
    if (amount <= 2000) return '$500–$2,000';
    if (amount <= 10000) return '$2,000–$10,000';
    return '$10,000+';
  };

  const handleSendToContact = () => {
    trackEvent('pc_builder_quote', { unit_price: unitPrice, quantity, total_price: totalPrice });
    prefillQuote({
      service: 'PC Builder Quote',
      budget: getBudgetBucket(totalPrice),
      message: getBuildSummaryText(),
      source: 'pc_builder',
    });
  };

  const handleSendToWhatsApp = () => {
    trackEvent('whatsapp_click', { source: 'pc_builder', total_price: totalPrice, quantity });
    window.open(
      buildWhatsAppUrl(`Hi eTechZim! I configured this Pineapple Crown PC on your website:\n\n${getBuildSummaryText()}`),
      '_blank',
      'noopener,noreferrer'
    );
  };

  const handleGeneratePdfQuote = async (e) => {
    e.preventDefault();
    if (!pdfLead.name.trim() || (!pdfLead.phone.trim() && !pdfLead.email.trim())) {
      setPdfError('Please enter your name and WhatsApp number (or email) to unlock your formal PDF quote.');
      return;
    }
    setPdfError('');

    const items = [
      { label: 'Chassis Design', value: `Pineapple Crown — ${selectedChassis.name} (${selectedChassis.finish})`, price: PC_BASE_PRICE },
      { label: 'Workload Profile', value: config.useCase.label, price: config.useCase.price },
      { label: 'Processor', value: config.processor.label, price: config.processor.price },
      { label: 'Memory (RAM)', value: config.ram.label, price: config.ram.price },
      { label: 'Primary Storage', value: config.storage.label, price: config.storage.price },
      { label: 'Display Panel', value: config.displaySize.label, price: config.displaySize.price },
      ...config.addons.map((a) => ({ label: 'Add-on', value: a.label, price: a.price })),
    ];

    const quoteRef = openPrintableQuote({
      customerName: pdfLead.name.trim(),
      company: pdfLead.company.trim(),
      phone: pdfLead.phone.trim(),
      email: pdfLead.email.trim(),
      title: 'Pineapple Crown All-in-One Desktop PC',
      items,
      quantity,
      discountPercent,
      unitPrice,
      subtotal,
      discountAmount,
      totalPrice,
      notes: hasExtendedWarranty ? 'Includes Extended 24-Month Hardware Warranty.' : '',
    });

    submitLead({
      name: pdfLead.name.trim(),
      phone: pdfLead.phone.trim(),
      email: pdfLead.email.trim(),
      company: pdfLead.company.trim(),
      service: 'PC Builder Quote',
      budget: getBudgetBucket(totalPrice),
      message: `Downloaded PDF Proforma Quote (${quoteRef}).\n${getBuildSummaryText()}`,
      source: 'pc_builder_pdf_quote',
    }).catch(() => {});

    setShowPdfModal(false);
  };

  return (
    <section
      ref={sectionRef}
      id="builder"
      className="bg-transparent text-textPrimary pt-10 pb-32 lg:pb-28 px-6 lg:px-8 relative border-t border-slate-200 dark:border-white/[0.08]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 max-w-2xl">
          <p className="text-accent font-semibold tracking-[0.16em] uppercase text-xs mb-2.5">
            Custom Studio Configurator
          </p>
          <h2 className="text-3xl sm:text-4xl font-heading font-extrabold tracking-tight text-slate-950 dark:text-white mb-3">
            Configure your Pineapple Crown.
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-base leading-relaxed">
            Tailor chassis, processor, RAM, storage, and fleet quantity—then download an instant formal USD quotation PDF or order on WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* LEFT — Sticky Adaptive Live Preview & Quote Box */}
          <div id="builder-preview" className="lg:col-span-5 lg:sticky lg:top-24 scroll-mt-24">
            <div className="bg-white dark:bg-[#0f1523] rounded-[30px] p-6 sm:p-8 shadow-[0_16px_50px_rgba(15,23,42,0.07)] dark:shadow-[0_24px_60px_rgba(0,0,0,0.45)] border border-slate-200 dark:border-white/10">
              {/* Crisp Light Gallery Frame for Spec-Sheet PNG */}
              <div className="w-full aspect-[16/10] flex items-center justify-center mb-6 bg-white rounded-2xl p-3 border border-slate-100 dark:border-transparent">
                <img
                  src={selectedChassis.image}
                  alt={`Pineapple Crown ${selectedChassis.name}`}
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="flex items-center justify-between gap-2 pb-4 mb-5 border-b border-slate-200 dark:border-white/10">
                <div>
                  <h3 className="text-lg font-heading font-bold text-slate-950 dark:text-white">{selectedChassis.name}</h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400">{selectedChassis.finish}</p>
                </div>
                {hasExtendedWarranty && (
                  <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-2.5 py-1 rounded-full text-[11px] font-semibold">
                    <ShieldCheck size={13} /> 24-Mo Warranty
                  </span>
                )}
              </div>

              {/* Clean Spec Summary */}
              <div className="space-y-2 mb-6 text-sm">
                {[
                  { label: 'Processor', value: config.processor.label.split('—')[0].trim() },
                  { label: 'Memory', value: config.ram.label },
                  { label: 'Storage', value: config.storage.label },
                  { label: 'Display', value: config.displaySize.label },
                ].map((row) => (
                  <div key={row.label} className="flex justify-between items-center py-1 border-b border-slate-100 dark:border-white/[0.06]">
                    <span className="text-slate-600 dark:text-slate-400">{row.label}</span>
                    <span className="font-semibold text-slate-950 dark:text-white">{row.value}</span>
                  </div>
                ))}
                {config.addons.length > 0 && (
                  <div className="flex justify-between items-start pt-1.5 text-xs">
                    <span className="text-slate-600 dark:text-slate-400">Add-ons</span>
                    <span className="text-right font-medium text-slate-950 dark:text-white max-w-[65%]">
                      {config.addons.map((a) => a.label.split(' (')[0]).join(', ')}
                    </span>
                  </div>
                )}
              </div>

              {/* Total Price */}
              <div className="bg-slate-50 dark:bg-[#070a12]/70 border border-slate-200 dark:border-white/[0.08] rounded-2xl p-5 mb-5 text-center">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                  {quantity > 1 ? `Fleet Total (${quantity} Units)` : 'Estimated Price (USD)'}
                </p>
                <div className="flex items-baseline justify-center gap-2">
                  <span className="text-4xl font-heading font-extrabold text-slate-950 dark:text-white">
                    ${totalPrice.toLocaleString()}
                  </span>
                  {discountPercent > 0 && (
                    <span className="text-sm text-slate-400 dark:text-slate-500 line-through">${subtotal.toLocaleString()}</span>
                  )}
                </div>
                {discountPercent > 0 && (
                  <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 mt-1">
                    ${Math.round(totalPrice / quantity).toLocaleString()} / unit ({discountPercent}% fleet savings)
                  </p>
                )}
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1.5">12-Month Hardware Warranty Included</p>
              </div>

              {/* Unified Pill Action Stack */}
              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={() => setShowPdfModal(true)}
                  className="w-full flex items-center justify-center gap-2 bg-slate-950 hover:bg-slate-800 text-white dark:bg-white dark:hover:bg-slate-200 dark:text-slate-950 font-semibold py-3.5 rounded-full text-sm transition-colors"
                >
                  <FileText size={16} /> Download Formal PDF Quote
                </button>
                <button
                  type="button"
                  onClick={handleSendToWhatsApp}
                  className="w-full flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-900 dark:bg-white/[0.05] dark:hover:bg-white/[0.1] dark:border-white/15 dark:text-white font-semibold py-3.5 rounded-full text-sm transition-colors"
                >
                  <MessageCircle size={16} className="text-emerald-600 dark:text-emerald-400" /> Order / Quote on WhatsApp
                </button>
                <button
                  type="button"
                  onClick={handleSendToContact}
                  className="w-full flex items-center justify-center gap-1.5 text-accent hover:underline font-medium py-2 text-xs"
                >
                  Email Corporate Proposal <ArrowRight size={13} />
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT — Adaptive Option Selectors */}
          <div className="lg:col-span-7 space-y-6">
            {/* Chassis Picker */}
            <div className="bg-white dark:bg-[#0f1523] rounded-3xl p-6 border border-slate-200 dark:border-white/10 shadow-sm dark:shadow-none">
              <div className="flex items-center justify-between gap-2 mb-3.5">
                <h4 className="font-heading font-bold text-base text-slate-950 dark:text-white">01. Chassis Design</h4>
                <a href="#designs" className="text-xs font-semibold text-accent hover:underline">
                  Inspect designs ↑
                </a>
              </div>
              <div className="flex flex-wrap gap-2">
                {PINEAPPLE_CROWN_MODELS.map((m) => {
                  const isSelected = selectedChassis.id === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setSelectedChassis(m)}
                      className={`px-3.5 py-2 rounded-full text-xs font-medium border transition-all ${
                        isSelected
                          ? 'bg-slate-950 border-slate-950 text-white dark:bg-white dark:border-white dark:text-slate-950 font-semibold'
                          : 'bg-slate-100 border-slate-200 text-slate-700 hover:border-slate-300 dark:bg-[#070a12]/60 dark:border-white/10 dark:text-slate-300 dark:hover:border-white/25 dark:hover:text-white'
                      }`}
                    >
                      {m.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Bulk Quantity */}
            <div className="bg-white dark:bg-[#0f1523] rounded-3xl p-6 border border-slate-200 dark:border-white/10 shadow-sm dark:shadow-none">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <h4 className="font-heading font-bold text-base text-slate-950 dark:text-white">02. Quantity &amp; Fleet Savings</h4>
                {discountPercent > 0 && (
                  <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-3 py-1 rounded-full">
                    Saving ${discountAmount.toLocaleString()} ({discountPercent}% off)
                  </span>
                )}
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-4">
                {QUANTITY_TIERS.map((tier) => {
                  const isSelected = quantity === tier.qty;
                  return (
                    <button
                      key={tier.qty}
                      type="button"
                      onClick={() => setQuantity(tier.qty)}
                      className={`p-3 rounded-2xl border text-left transition-all ${
                        isSelected
                          ? 'border-accent bg-accent/10 ring-1 ring-accent/40'
                          : 'border-slate-200 hover:border-slate-300 bg-slate-50 dark:border-white/10 dark:hover:border-white/25 dark:bg-[#070a12]/50'
                      }`}
                    >
                      <div className="font-bold text-sm text-slate-950 dark:text-white">{tier.label}</div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400">{tier.badge || 'Standard'}</div>
                    </button>
                  );
                })}
              </div>
              <div className="flex items-center gap-3 text-xs text-slate-600 dark:text-slate-400">
                <span>Custom count:</span>
                <input
                  type="number"
                  min="1"
                  max="500"
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value, 10) || 1))}
                  className="w-20 bg-slate-50 dark:bg-[#070a12] border border-slate-300 dark:border-white/15 rounded-lg px-3 py-1.5 text-slate-950 dark:text-white font-bold text-center focus:outline-none focus:border-accent"
                />
                <span>(5+: 5% off &bull; 10+: 10% off &bull; 20+: 15% off)</span>
              </div>
            </div>

            {/* Hardware Spec Cards */}
            {[
              { key: 'processor', title: '03. Processor', options: PC_OPTIONS.processor },
              { key: 'ram', title: '04. Memory (RAM)', options: PC_OPTIONS.ram },
              { key: 'storage', title: '05. SSD Storage', options: PC_OPTIONS.storage },
              { key: 'displaySize', title: '06. Display Size', options: PC_OPTIONS.displaySize },
              { key: 'useCase', title: '07. Workload Optimization', options: PC_OPTIONS.useCase },
            ].map((step) => (
              <div key={step.key} className="bg-white dark:bg-[#0f1523] rounded-3xl p-6 border border-slate-200 dark:border-white/10 shadow-sm dark:shadow-none">
                <h4 className="font-heading font-bold text-base text-slate-950 dark:text-white mb-4">{step.title}</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {step.options.map((opt) => {
                    const isSelected = config[step.key].id === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => handleSelect(step.key, opt)}
                        className={`px-4 py-3.5 rounded-2xl border text-left flex items-center justify-between gap-2 transition-all ${
                          isSelected
                            ? 'border-accent bg-accent/10 ring-1 ring-accent/40'
                            : 'border-slate-200 hover:border-slate-300 bg-slate-50 dark:border-white/10 dark:hover:border-white/25 dark:bg-[#070a12]/50'
                        }`}
                      >
                        <span className="text-sm font-medium text-slate-950 dark:text-white">{opt.label}</span>
                        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                          {opt.price === 0 ? 'Included' : `+$${opt.price}`}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}

            {/* Accessories & Add-ons */}
            <div className="bg-white dark:bg-[#0f1523] rounded-3xl p-6 border border-slate-200 dark:border-white/10 shadow-sm dark:shadow-none">
              <h4 className="font-heading font-bold text-base text-slate-950 dark:text-white mb-4">08. Accessories &amp; Add-ons</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {PC_OPTIONS.addons.map((addon) => {
                  const isSelected = config.addons.some((a) => a.id === addon.id);
                  return (
                    <label
                      key={addon.id}
                      className={`flex items-center gap-3 p-4 rounded-2xl border cursor-pointer transition-all ${
                        isSelected
                          ? 'border-accent bg-accent/10 ring-1 ring-accent/40'
                          : 'border-slate-200 hover:border-slate-300 bg-slate-50 dark:border-white/10 dark:hover:border-white/25 dark:bg-[#070a12]/50'
                      }`}
                    >
                      <input
                        type="checkbox"
                        className="w-4 h-4 rounded accent-[#0284c7] dark:accent-[#38bdf8]"
                        checked={isSelected}
                        onChange={() => handleAddonToggle(addon)}
                      />
                      <div className="flex flex-col flex-grow">
                        <span className="font-medium text-sm text-slate-950 dark:text-white">{addon.label}</span>
                        <span className="text-xs text-slate-500 dark:text-slate-400">+${addon.price} USD / unit</span>
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Gated PDF Proforma Quote Modal */}
      {showPdfModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#0f1523] text-white border border-white/15 rounded-3xl max-w-md w-full p-7 relative shadow-2xl">
            <button
              type="button"
              onClick={() => setShowPdfModal(false)}
              className="absolute top-5 right-5 text-slate-400 hover:text-white p-1"
              aria-label="Close modal"
            >
              <X size={20} />
            </button>
            <p className="text-accent text-xs font-semibold uppercase tracking-wider mb-1.5">
              Instant Procurement Quote
            </p>
            <h3 className="text-2xl font-heading font-bold mb-2 text-white">Download Your Formal Quote</h3>
            <p className="text-sm text-slate-400 mb-5">
              Enter who to address this <strong className="text-white">${totalPrice.toLocaleString()} USD</strong> {selectedChassis.name} quotation to. It opens immediately as a print/save-ready PDF.
            </p>
            <form onSubmit={handleGeneratePdfQuote} className="space-y-3.5">
              <input
                type="text"
                placeholder="Your Full Name *"
                value={pdfLead.name}
                onChange={(e) => setPdfLead({ ...pdfLead, name: e.target.value })}
                className="w-full bg-[#070a12] border border-white/15 rounded-xl px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-accent"
              />
              <input
                type="text"
                placeholder="Company / School Name"
                value={pdfLead.company}
                onChange={(e) => setPdfLead({ ...pdfLead, company: e.target.value })}
                className="w-full bg-[#070a12] border border-white/15 rounded-xl px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-accent"
              />
              <input
                type="tel"
                placeholder="WhatsApp / Phone (+263...) *"
                value={pdfLead.phone}
                onChange={(e) => setPdfLead({ ...pdfLead, phone: e.target.value })}
                className="w-full bg-[#070a12] border border-white/15 rounded-xl px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-accent"
              />
              <input
                type="email"
                placeholder="Work Email (Optional)"
                value={pdfLead.email}
                onChange={(e) => setPdfLead({ ...pdfLead, email: e.target.value })}
                className="w-full bg-[#070a12] border border-white/15 rounded-xl px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-accent"
              />
              {pdfError && <p className="text-red-400 text-xs">{pdfError}</p>}
              <button
                type="submit"
                className="w-full bg-white hover:bg-slate-200 text-slate-950 font-semibold py-3.5 rounded-full transition-colors text-sm"
              >
                Generate Formal Quote PDF →
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Sticky Bottom Bar for Mobile — only visible while scrolling #builder */}
      {isBuilderInView && (
        <div className="fixed bottom-0 left-0 w-full z-30 bg-white/[0.98] dark:bg-[#070a12]/[0.98] backdrop-blur-md border-t border-slate-200 dark:border-white/10 px-4 py-3 pr-24 flex justify-between items-center lg:hidden shadow-[0_-8px_24px_rgba(15,23,42,0.12)] dark:shadow-[0_-8px_24px_rgba(0,0,0,0.45)]">
          <div>
            <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase tracking-wider font-semibold block">
              {selectedChassis.name} ({quantity}x)
            </span>
            <span className="text-xl font-heading font-extrabold text-slate-950 dark:text-white">${totalPrice.toLocaleString()}</span>
          </div>
          <a
            href="#builder-preview"
            className="bg-slate-950 text-white dark:bg-white dark:text-slate-950 font-semibold px-4 py-2 rounded-full text-xs whitespace-nowrap"
          >
            View Quote
          </a>
        </div>
      )}
    </section>
  );
};

export default PCBuilder;
