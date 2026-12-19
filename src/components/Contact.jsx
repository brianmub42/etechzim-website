import { useState, useEffect } from 'react';
import { MessageCircle, CheckCircle2, Sparkles, Mail, MapPin, Clock } from 'lucide-react';
import { useLead } from '../context/LeadContext';
import { buildWhatsAppUrl, CONTACT_EMAIL, submitLead, trackEvent } from '../utils/leadHelpers';

const SERVICE_OPTIONS = [
  'Pineapple Crown All-in-One PCs',
  'PC Builder Quote',
  'Hologram Fan Displays (Purchase / Rental)',
  'AI Services & WhatsApp Automation',
  'Managed Network & Internet Retainer',
  'Smartboards & Boardroom AV',
  'Software Development',
  'Other / General Enquiry',
];

const BUDGET_OPTIONS = ['Under $500', '$500–$2,000', '$2,000–$10,000', '$10,000+', 'Monthly Retainer / Discuss'];

const Contact = () => {
  const { quoteDraft, clearQuoteDraft } = useLead();

  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    company: '',
    service: '',
    budget: '',
    message: '',
    source: 'contact_form',
  });

  const [prefillBanner, setPrefillBanner] = useState(false);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    if (quoteDraft) {
      setFormData((prev) => ({
        ...prev,
        service: quoteDraft.service || prev.service,
        budget: quoteDraft.budget || prev.budget,
        message: quoteDraft.message || prev.message,
        source: quoteDraft.source || 'prefilled_funnel',
      }));
      setPrefillBanner(true);
      setIsSuccess(false);
    }
  }, [quoteDraft]);

  const getErrors = (force = false) => {
    if (!hasSubmitted && !force) return {};
    const newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Please enter your name';

    const hasPhone = formData.phone.trim().length >= 7;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const hasEmail = emailRegex.test(formData.email.trim());

    if (!hasPhone && !hasEmail) {
      newErrors.contact = 'Enter a WhatsApp/phone number or a valid email so we can reply';
    }
    if (formData.email.trim() && !hasEmail) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData.service) newErrors.service = 'Please select a service';
    return newErrors;
  };

  const errors = getErrors();

  const buildSummaryMessage = () => {
    const lines = [
      `Hi eTechZim! My name is ${formData.fullName || 'a prospective client'}${formData.company ? ` (${formData.company})` : ''}.`,
      formData.service ? `Service: ${formData.service}` : null,
      formData.budget ? `Budget: ${formData.budget}` : null,
      formData.message ? `Details: ${formData.message}` : null,
    ].filter(Boolean);
    return lines.join('\n');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setHasSubmitted(true);
    setSubmitError('');

    const activeErrors = getErrors(true);
    if (Object.keys(activeErrors).length > 0) return;

    setIsSubmitting(true);
    try {
      await submitLead({
        name: formData.fullName.trim(),
        phone: formData.phone.trim(),
        email: formData.email.trim(),
        company: formData.company.trim(),
        service: formData.service,
        budget: formData.budget || 'Not specified',
        message: formData.message.trim() || 'Requested callback / quotation.',
        source: formData.source,
      });
      setIsSuccess(true);
      clearQuoteDraft();
    } catch {
      setSubmitError('Could not reach the email server right now. Click "Send via WhatsApp" below for instant delivery.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleWhatsAppDirect = () => {
    trackEvent('whatsapp_click', {
      source: 'contact_form_direct',
      service: formData.service || 'General',
    });
    window.open(buildWhatsAppUrl(buildSummaryMessage()), '_blank', 'noopener,noreferrer');
  };

  const resetForm = () => {
    setFormData({
      fullName: '',
      phone: '',
      email: '',
      company: '',
      service: '',
      budget: '',
      message: '',
      source: 'contact_form',
    });
    setPrefillBanner(false);
    setHasSubmitted(false);
    setSubmitError('');
    setIsSuccess(false);
  };

  return (
    <section id="contact" className="py-24 px-6 relative max-w-7xl mx-auto border-t border-borderLine">
      <div className="mb-14">
        <span className="text-accent font-bold tracking-wider uppercase text-sm mb-3 block">GET A QUOTE</span>
        <h2 className="text-4xl md:text-5xl font-heading font-extrabold mb-4">Let&apos;s Turn Your Tech Into Profit</h2>
        <p className="text-muted text-lg max-w-2xl">
          Request a formal USD quotation, book a 3D hologram demo, or message our engineering &amp; sales desk directly on WhatsApp for a reply in under 15 minutes during business hours.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-12 lg:gap-16">
        {/* LEFT - Streamlined Lead Capture Form */}
        <div className="relative bg-white dark:bg-bg3 border border-borderLine rounded-2xl overflow-hidden shadow-sm dark:shadow-xl">
          <div className="absolute top-0 left-0 w-full h-[2px] bg-accent-gradient"></div>

          <div className="p-6 sm:p-10 min-h-[540px] flex flex-col justify-center">
            {isSuccess ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 rounded-full bg-emerald-500/15 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 size={36} />
                </div>
                <h3 className="text-3xl font-heading font-bold mb-3">Enquiry Received!</h3>
                <p className="text-base text-muted mb-8 max-w-md mx-auto">
                  Thank you, <span className="text-textPrimary font-semibold">{formData.fullName}</span>. Our engineering &amp; sales team has received your request and will respond shortly. Want an even faster answer?
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={handleWhatsAppDirect}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#25d366] text-black font-bold px-6 py-3.5 rounded-lg hover:bg-opacity-90 transition-all"
                  >
                    <MessageCircle size={18} /> Fast-Track on WhatsApp
                  </button>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="w-full sm:w-auto bg-bg2 border border-borderLine text-textPrimary px-6 py-3.5 rounded-lg hover:border-accent hover:text-accent transition-colors"
                  >
                    Send another enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {prefillBanner && (
                  <div className="flex items-start gap-3 p-4 rounded-xl bg-accent/10 border border-accent/30 text-sm text-textPrimary">
                    <Sparkles size={18} className="text-accent flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-accent">Quote details pre-filled</p>
                      <p className="text-xs text-muted mt-0.5">
                        Just add your name &amp; WhatsApp number (or email) below and we&apos;ll send your formal USD quote right away.
                      </p>
                    </div>
                  </div>
                )}

                {/* Row 1: Name & Company */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-muted uppercase tracking-wider mb-1.5">Full Name *</label>
                    <input
                      type="text"
                      placeholder="e.g. Tatenda Moyo"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className={`w-full bg-bg dark:bg-[#0a0c14] border rounded-lg px-4 py-3 placeholder:text-muted/60 focus:outline-none focus:ring-2 focus:ring-accent/50 ${
                        errors.fullName ? 'border-red-500/60' : 'border-borderLine'
                      }`}
                    />
                    {errors.fullName && <span className="text-red-400 text-xs mt-1 block">{errors.fullName}</span>}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-muted uppercase tracking-wider mb-1.5">Company / School</label>
                    <input
                      type="text"
                      placeholder="Optional"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="w-full bg-bg dark:bg-[#0a0c14] border border-borderLine rounded-lg px-4 py-3 placeholder:text-muted/60 focus:outline-none focus:ring-2 focus:ring-accent/50"
                    />
                  </div>
                </div>

                {/* Row 2: WhatsApp & Email */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-muted uppercase tracking-wider mb-1.5">WhatsApp / Phone *</label>
                    <input
                      type="tel"
                      placeholder="+263 77 XXX XXXX"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className={`w-full bg-bg dark:bg-[#0a0c14] border rounded-lg px-4 py-3 placeholder:text-muted/60 focus:outline-none focus:ring-2 focus:ring-accent/50 ${
                        errors.contact ? 'border-red-500/60' : 'border-borderLine'
                      }`}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-muted uppercase tracking-wider mb-1.5">Work Email</label>
                    <input
                      type="email"
                      placeholder="you@company.co.zw"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className={`w-full bg-bg dark:bg-[#0a0c14] border rounded-lg px-4 py-3 placeholder:text-muted/60 focus:outline-none focus:ring-2 focus:ring-accent/50 ${
                        errors.email || errors.contact ? 'border-red-500/60' : 'border-borderLine'
                      }`}
                    />
                  </div>
                </div>
                {(errors.contact || errors.email) && (
                  <span className="text-red-400 text-xs block -mt-2">{errors.email || errors.contact}</span>
                )}

                {/* Row 3: Service */}
                <div>
                  <label className="block text-xs font-semibold text-muted uppercase tracking-wider mb-1.5">What do you need? *</label>
                  <select
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className={`w-full bg-bg dark:bg-[#0a0c14] border rounded-lg px-4 py-3 text-textPrimary focus:outline-none focus:ring-2 focus:ring-accent/50 ${
                      errors.service ? 'border-red-500/60' : 'border-borderLine'
                    }`}
                  >
                    <option value="">— Select a solution —</option>
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  {errors.service && <span className="text-red-400 text-xs mt-1 block">{errors.service}</span>}
                </div>

                {/* Row 4: Budget */}
                <div>
                  <label className="block text-xs font-semibold text-muted uppercase tracking-wider mb-2">Estimated Budget (USD)</label>
                  <div className="flex flex-wrap gap-2">
                    {BUDGET_OPTIONS.map((budget) => (
                      <button
                        key={budget}
                        type="button"
                        onClick={() => setFormData({ ...formData, budget })}
                        className={`px-3.5 py-2 rounded-full text-xs sm:text-sm font-medium border transition-all ${
                          formData.budget === budget
                            ? 'bg-accent/15 border-accent text-accent'
                            : 'bg-bg dark:bg-[#0a0c14] border-borderLine text-muted hover:border-accent/40'
                        }`}
                      >
                        {budget}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Row 5: Details */}
                <div>
                  <label className="block text-xs font-semibold text-muted uppercase tracking-wider mb-1.5">Project Details (Optional)</label>
                  <textarea
                    placeholder="Quantity, event date, office size, or specific goals..."
                    rows="4"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-bg dark:bg-[#0a0c14] border border-borderLine rounded-lg px-4 py-3 min-h-[110px] resize-y placeholder:text-muted/60 focus:outline-none focus:ring-2 focus:ring-accent/50"
                  />
                </div>

                {submitError && (
                  <p className="text-amber-400 text-xs bg-amber-500/10 border border-amber-500/30 rounded-lg p-3">
                    {submitError}
                  </p>
                )}

                {/* Dual Action Buttons: Unified Pill Primary + Calm Secondary */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-slate-950 text-white hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200 font-semibold py-3.5 rounded-full transition-all text-sm sm:text-base flex justify-center items-center disabled:opacity-70"
                  >
                    {isSubmitting ? 'Sending...' : 'Request Formal Quote →'}
                  </button>
                  <button
                    type="button"
                    onClick={handleWhatsAppDirect}
                    className="w-full bg-white hover:bg-slate-100 border border-slate-300 text-slate-900 dark:bg-white/[0.05] dark:border-white/15 dark:hover:bg-white/[0.1] dark:text-white font-medium py-3.5 rounded-full transition-all text-sm sm:text-base flex justify-center items-center gap-2"
                  >
                    <MessageCircle size={17} className="text-emerald-600 dark:text-emerald-400" /> Send via WhatsApp
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* RIGHT - Single Unified Sales & Trust Panel */}
        <div className="bg-bg2 border border-slate-200 dark:border-white/[0.08] rounded-2xl divide-y divide-slate-200 dark:divide-white/[0.08] self-start overflow-hidden shadow-sm dark:shadow-none">
          <div className="p-6 sm:p-7">
            <p className="text-emerald-600 dark:text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-2">
              Fastest Conversion Channel
            </p>
            <h4 className="font-heading font-bold text-xl text-textPrimary mb-2">Direct Sales &amp; Engineering Desk</h4>
            <p className="text-sm text-muted mb-5 leading-relaxed">
              Need pricing today, bulk corporate stock check, or urgent hologram event availability? Message an engineer directly.
            </p>
            <a
              href={buildWhatsAppUrl("Hi eTechZim, I'd like to speak with your sales and engineering desk.")}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('whatsapp_click', { source: 'contact_card' })}
              className="w-full inline-flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 border border-slate-200 dark:bg-white/[0.05] dark:border-white/15 hover:border-emerald-500/60 dark:hover:bg-white/[0.08] text-textPrimary font-semibold py-3 px-4 rounded-full transition-all text-sm"
            >
              <MessageCircle size={17} className="text-emerald-600 dark:text-emerald-400" /> Chat on WhatsApp (+263 77 325 7425)
            </a>
          </div>

          <div className="p-5 sm:px-7 flex items-start gap-4">
            <MapPin className="text-accent flex-shrink-0 mt-0.5" size={20} />
            <div>
              <h5 className="font-semibold text-sm text-textPrimary mb-0.5">Global Reach &amp; Delivery</h5>
              <p className="text-sm text-muted">Serving enterprise clients worldwide &bull; Headquartered in Zimbabwe</p>
            </div>
          </div>

          <a
            href={`mailto:${CONTACT_EMAIL}?subject=eTechZim%20Project%20Enquiry`}
            className="p-5 sm:px-7 flex items-start gap-4 hover:bg-slate-50 dark:hover:bg-white/[0.03] transition-colors"
          >
            <Mail className="text-accent flex-shrink-0 mt-0.5" size={20} />
            <div>
              <h5 className="font-semibold text-sm text-textPrimary mb-0.5">Procurement &amp; Email Desk</h5>
              <p className="text-sm text-accent hover:underline">{CONTACT_EMAIL}</p>
            </div>
          </a>

          <div className="p-5 sm:px-7 flex items-start gap-4">
            <Clock className="text-accent flex-shrink-0 mt-0.5" size={20} />
            <div>
              <h5 className="font-semibold text-sm text-textPrimary mb-0.5">Response SLA</h5>
              <p className="text-sm text-muted">
                WhatsApp: <span className="text-accent font-semibold">&lt; 15 mins</span> (Mon–Fri) &bull; Formal Email Quotes: <span className="text-textPrimary">Same business day</span>
              </p>
            </div>
          </div>

          <div className="p-5 sm:px-7">
            <h5 className="font-semibold text-sm text-textPrimary mb-1.5">Accepted Payment Methods</h5>
            <p className="text-xs text-muted leading-relaxed">
              ClicknPay &bull; USD Cash &bull; Nostro Bank Transfer &bull; EcoCash USD &bull; InnBucks &bull; Corporate Purchase Orders (approved B2B &amp; school accounts).
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
