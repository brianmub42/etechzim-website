import { useState } from 'react';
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

  const [config, setConfig] = useState({
    useCase: PC_OPTIONS.useCase[0],
    processor: PC_OPTIONS.processor[1], // Default to i5 for great business value
    ram: PC_OPTIONS.ram[1], // 16GB
    storage: PC_OPTIONS.storage[1], // 512GB
    displaySize: PC_OPTIONS.displaySize[1], // 24"
    addons: [PC_OPTIONS.addons[4]], // Wireless KB+Mouse pre-selected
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
    window.open(buildWhatsAppUrl(`Hi eTechZim! I configured this PC on your website:\n\n${getBuildSummaryText()}`), '_blank', 'noopener,noreferrer');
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
      notes: hasExtendedWarranty ? 'Includes Extended 24-Month Local Harare Hardware Warranty.' : '',
    });

    // Silently log the B2B lead in background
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
    <section id="builder" className="pt-24 pb-36 lg:pb-24 px-6 relative max-w-7xl mx-auto border-t border-borderLine">
      <div className="mb-14 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-3 mb-4 px-3.5 py-1.5 rounded-full bg-bg2 border border-accent/30">
            <img
              src="/images/pineapple-crown-logo-light.png"
              alt="Pineapple Crown Logo"
              className="h-7 w-7 object-contain"
            />
            <span className="text-accent font-bold tracking-wider uppercase text-xs">
              PINEAPPLE CROWN SERIES &bull; STARTS AT $580 USD
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-heading font-extrabold mb-4">
            Build Your Pineapple Crown All-in-One PC
          </h2>
          <p className="text-muted text-lg max-w-2xl">
            Custom-configured, sleek All-in-One desktop computers engineered for modern offices and schools. Pick corporate bulk quantities for up to 15% off and download an instant formal USD quote.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1.45fr_1fr] gap-12 lg:gap-16">
        {/* LEFT - Configuration Options */}
        <div className="flex flex-col gap-9">
          {/* Chassis Design Picker (Synced with Gallery) */}
          <div className="bg-bg2 border border-borderLine rounded-2xl p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
              <h4 className="font-heading font-bold text-lg text-textPrimary">Chassis Design Series</h4>
              <a href="#designs" className="text-xs font-semibold text-accent hover:underline">
                View all 13 designs ↑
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
                    className={`px-3.5 py-2 rounded-xl text-xs font-medium border transition-all ${
                      isSelected
                        ? 'bg-accent/15 border-accent text-accent font-semibold'
                        : 'bg-bg3 border-borderLine text-muted hover:border-slate-500 hover:text-textPrimary'
                    }`}
                  >
                    {m.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Bulk Quantity Tier Selector */}
          <div className="bg-bg2 border border-accent/25 rounded-2xl p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <h4 className="font-heading font-bold text-lg text-textPrimary">Quantity &amp; Corporate Bulk Discount</h4>
              {discountPercent > 0 && (
                <span className="text-xs font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 px-3 py-1 rounded-full">
                  Saving ${discountAmount.toLocaleString()} ({discountPercent}% off)
                </span>
              )}
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
              {QUANTITY_TIERS.map((tier) => {
                const isSelected = quantity === tier.qty;
                return (
                  <button
                    key={tier.qty}
                    type="button"
                    onClick={() => setQuantity(tier.qty)}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      isSelected
                        ? 'bg-accent/15 border-accent text-accent shadow-[0_0_15px_rgba(0,212,255,0.15)]'
                        : 'bg-bg3 border-borderLine text-muted hover:border-accent/40 hover:text-textPrimary'
                    }`}
                  >
                    <div className="font-bold text-sm">{tier.label}</div>
                    <div className="text-[11px] opacity-80">{tier.badge || 'Standard'}</div>
                  </button>
                );
              })}
            </div>
            <div className="flex items-center gap-3 text-xs text-muted">
              <span>Custom quantity:</span>
              <input
                type="number"
                min="1"
                max="500"
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value, 10) || 1))}
                className="w-20 bg-bg border border-borderLine rounded-lg px-3 py-1.5 text-textPrimary font-bold text-center focus:outline-none focus:border-accent"
              />
              <span>(5+ units: 5% off &bull; 10+: 10% off &bull; 20+: 15% off)</span>
            </div>
          </div>

          {/* Steps 1 to 5 */}
          {[
            { key: 'useCase', title: 'Step 01 — Use Case', options: PC_OPTIONS.useCase },
            { key: 'processor', title: 'Step 02 — Processor', options: PC_OPTIONS.processor },
            { key: 'ram', title: 'Step 03 — Memory (RAM)', options: PC_OPTIONS.ram },
            { key: 'storage', title: 'Step 04 — SSD Storage', options: PC_OPTIONS.storage },
            { key: 'displaySize', title: 'Step 05 — Display Size', options: PC_OPTIONS.displaySize },
          ].map((step, idx) => (
            <div key={idx}>
              <h4 className="font-heading font-semibold text-lg mb-3.5 text-textPrimary">{step.title}</h4>
              <div className="flex flex-wrap gap-2.5">
                {step.options.map((opt) => {
                  const isSelected = config[step.key].id === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleSelect(step.key, opt)}
                      className={`px-4 py-2.5 rounded-full text-sm font-medium border transition-all ${
                        isSelected
                          ? 'bg-accent/15 border-accent text-accent shadow-[0_0_15px_rgba(0,212,255,0.15)]'
                          : 'bg-bg2 border-borderLine text-muted hover:border-accent/50 hover:text-textPrimary'
                      }`}
                    >
                      {opt.label}{' '}
                      <span className="opacity-70 ml-1">{opt.price === 0 ? '(Included)' : `(+$${opt.price})`}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          {/* Step 6 - Add-ons */}
          <div>
            <h4 className="font-heading font-semibold text-lg mb-3.5 text-textPrimary">Step 06 — Accessories &amp; Add-ons</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {PC_OPTIONS.addons.map((addon) => {
                const isSelected = config.addons.some((a) => a.id === addon.id);
                return (
                  <label
                    key={addon.id}
                    className={`flex items-center gap-3 p-4 rounded-xl border cursor-pointer transition-all ${
                      isSelected ? 'bg-accent/10 border-accent' : 'bg-bg2 border-borderLine hover:border-accent/40'
                    }`}
                  >
                    <input
                      type="checkbox"
                      className="w-5 h-5 rounded border-borderLine text-accent focus:ring-accent accent-accent"
                      checked={isSelected}
                      onChange={() => handleAddonToggle(addon)}
                    />
                    <div className="flex flex-col flex-grow">
                      <div className="flex items-center justify-between gap-2">
                        <span className={`font-medium text-sm ${isSelected ? 'text-accent' : 'text-textPrimary'}`}>
                          {addon.label}
                        </span>
                        {addon.popular && (
                          <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-accent/20 text-accent">
                            Popular
                          </span>
                        )}
                      </div>
                      <span className="text-xs text-muted">+${addon.price} USD / unit</span>
                    </div>
                  </label>
                );
              })}
            </div>
          </div>
        </div>

        {/* RIGHT - Live Branded Product Preview & Instant Quote Panel */}
        <div id="builder-preview" className="lg:sticky lg:top-24 h-max scroll-mt-24">
          <div className="bg-bg3 border border-borderLine rounded-3xl p-6 sm:p-7 relative overflow-hidden shadow-2xl">
            {/* Live Selected Chassis Design Preview */}
            <div className="w-full aspect-[16/10] relative mb-6 rounded-2xl overflow-hidden border border-borderLine bg-white p-3 flex items-center justify-center">
              <img
                src={selectedChassis.image}
                alt={`Pineapple Crown ${selectedChassis.name} All-in-One Desktop PC`}
                className="w-full h-full object-contain"
              />
            </div>

            <div className="flex items-center justify-between gap-2 mb-5 pb-4 border-b border-borderLine">
              <div className="flex items-center gap-2.5">
                <img
                  src="/images/pineapple-crown-logo-light.png"
                  alt="Pineapple Crown"
                  className="h-8 w-8 object-contain"
                />
                <div>
                  <span className="text-sm font-heading font-bold text-textPrimary block leading-tight">
                    {selectedChassis.name}
                  </span>
                  <span className="text-[11px] text-muted">{selectedChassis.finish}</span>
                </div>
              </div>
              {hasExtendedWarranty && (
                <span className="inline-flex items-center gap-1 text-emerald-400 text-xs font-semibold">
                  <ShieldCheck size={13} /> 24-Mo Warranty
                </span>
              )}
            </div>

            {/* Summary List */}
            <div className="space-y-2.5 mb-6">
              {[
                { label: 'Chassis Design', value: selectedChassis.name },
                { label: 'Use Case', value: config.useCase.label },
                { label: 'Processor', value: config.processor.label },
                { label: 'Memory', value: config.ram.label },
                { label: 'Storage', value: config.storage.label },
                { label: 'Display', value: config.displaySize.label },
              ].map((item, i) => (
                <div key={i} className="flex justify-between items-center text-sm border-b border-borderLine/50 pb-2">
                  <span className="text-muted">{item.label}</span>
                  <span className="font-medium text-textPrimary text-right">{item.value}</span>
                </div>
              ))}
              {config.addons.length > 0 && (
                <div className="flex justify-between items-start text-sm pt-1">
                  <span className="text-muted">Add-ons</span>
                  <span className="font-medium text-textPrimary text-right max-w-[62%] flex flex-wrap justify-end gap-1">
                    {config.addons.map((a) => (
                      <span key={a.id} className="bg-bg2 px-2 py-0.5 rounded text-[11px] border border-borderLine">
                        {a.label.split(' (')[0]}
                      </span>
                    ))}
                  </span>
                </div>
              )}
            </div>

            {/* Price Box */}
            <div className="bg-bg2 border border-borderLine rounded-xl p-5 mb-5 text-center">
              <p className="text-xs text-muted uppercase tracking-wider font-bold mb-1">
                {quantity > 1 ? `Total for ${quantity} Units (USD)` : 'Estimated Price (USD)'}
              </p>
              <div className="flex items-baseline justify-center gap-2">
                <h3 className="text-4xl sm:text-5xl font-heading font-extrabold text-accent">
                  ${totalPrice.toLocaleString()}
                </h3>
                {discountPercent > 0 && (
                  <span className="text-sm text-muted line-through">${subtotal.toLocaleString()}</span>
                )}
              </div>
              {quantity > 1 && (
                <p className="text-xs text-emerald-400 font-semibold mt-1">
                  ${Math.round(totalPrice / quantity).toLocaleString()} / unit after {discountPercent}% bulk discount
                </p>
              )}
              <p className="text-xs text-muted mt-2 inline-flex items-center gap-1.5">
                <ShieldCheck size={14} className="text-accent" /> 12-Month Local Harare Hardware Warranty
              </p>
            </div>

            {/* Clean Hierarchy: 1 Primary + 2 Calm Secondary CTAs */}
            <div className="space-y-2.5">
              <button
                type="button"
                onClick={() => setShowPdfModal(true)}
                className="w-full flex items-center justify-center gap-2 bg-accent text-slate-950 font-semibold py-3.5 rounded-xl hover:brightness-110 transition-all text-sm sm:text-base"
              >
                <FileText size={17} /> Download Formal PDF Quote
              </button>

              <button
                type="button"
                onClick={handleSendToWhatsApp}
                className="w-full flex items-center justify-center gap-2 bg-bg2 border border-borderLine hover:border-slate-500 text-textPrimary font-medium py-3.5 rounded-xl transition-all text-sm"
              >
                <MessageCircle size={17} className="text-emerald-400" /> Order / Quote on WhatsApp
              </button>

              <button
                type="button"
                onClick={handleSendToContact}
                className="w-full flex items-center justify-center gap-1.5 text-muted hover:text-accent font-medium py-2.5 rounded-xl transition-colors text-xs"
              >
                Email Custom / Corporate Proposal <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Gated PDF Proforma Quote Modal */}
      {showPdfModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-bg2 border border-borderLine rounded-2xl max-w-md w-full p-6 sm:p-8 relative shadow-2xl">
            <button
              type="button"
              onClick={() => setShowPdfModal(false)}
              className="absolute top-4 right-4 text-muted hover:text-textPrimary p-1"
              aria-label="Close modal"
            >
              <X size={20} />
            </button>
            <span className="text-accent text-xs font-bold uppercase tracking-wider block mb-2">
              Instant Procurement Quote
            </span>
            <h3 className="text-2xl font-heading font-bold mb-2">Download Your Formal Quote</h3>
            <p className="text-sm text-muted mb-5">
              Enter who to address this <strong>${totalPrice.toLocaleString()} USD</strong> Pineapple Crown quotation to. It opens immediately as a print/save-ready PDF.
            </p>
            <form onSubmit={handleGeneratePdfQuote} className="space-y-3.5">
              <input
                type="text"
                placeholder="Your Full Name *"
                value={pdfLead.name}
                onChange={(e) => setPdfLead({ ...pdfLead, name: e.target.value })}
                className="w-full bg-[#0a0c14] border border-borderLine rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-accent"
              />
              <input
                type="text"
                placeholder="Company / School Name"
                value={pdfLead.company}
                onChange={(e) => setPdfLead({ ...pdfLead, company: e.target.value })}
                className="w-full bg-[#0a0c14] border border-borderLine rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-accent"
              />
              <input
                type="tel"
                placeholder="WhatsApp / Phone (+263...) *"
                value={pdfLead.phone}
                onChange={(e) => setPdfLead({ ...pdfLead, phone: e.target.value })}
                className="w-full bg-[#0a0c14] border border-borderLine rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-accent"
              />
              <input
                type="email"
                placeholder="Work Email (Optional)"
                value={pdfLead.email}
                onChange={(e) => setPdfLead({ ...pdfLead, email: e.target.value })}
                className="w-full bg-[#0a0c14] border border-borderLine rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-accent"
              />
              {pdfError && <p className="text-red-400 text-xs">{pdfError}</p>}
              <button
                type="submit"
                className="w-full bg-accent text-black font-bold py-3.5 rounded-xl hover:bg-opacity-90 transition-all text-sm"
              >
                Generate Formal Quote PDF →
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Sticky Bottom Bar for Mobile viewports (padded on right to avoid WhatsApp FAB overlap) */}
      <div className="fixed bottom-0 left-0 w-full z-30 bg-[#0c0f1a]/95 backdrop-blur-md border-t border-borderLine/80 p-3.5 pr-24 flex justify-between items-center lg:hidden shadow-[0_-8px_30px_rgba(0,0,0,0.5)]">
        <div>
          <span className="text-[10px] text-muted uppercase tracking-wider font-bold block">
            Pineapple Crown ({quantity}x)
          </span>
          <span className="text-xl font-heading font-extrabold text-accent">${totalPrice.toLocaleString()}</span>
        </div>
        <a
          href="#builder-preview"
          className="bg-accent text-black font-bold px-4 py-2.5 rounded-lg text-xs tracking-wide uppercase transition-all hover:bg-opacity-90"
        >
          View Quote
        </a>
      </div>
    </section>
  );
};

export default PCBuilder;
