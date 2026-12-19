import { useState } from 'react';
import { motion } from 'framer-motion';
import { FileDown, Building2, X } from 'lucide-react';
import { openCompanyProfile, submitLead } from '../utils/leadHelpers';

const testimonials = [
  {
    name: 'Mrs. Tendai Moyo',
    role: 'Head of IT, Harare Academy',
    result: '3 Campuses Upgraded',
    quote:
      'eTechZim installed our 4K smartboard system across three campuses on schedule. Student participation jumped immediately and our teachers love how intuitive the setup is.',
    stars: 5,
    color: 'bg-blue-500',
  },
  {
    name: 'Farai Chikwanda',
    role: 'Marketing Director, Zim Beverages Ltd',
    result: '3× Booth Foot Traffic',
    quote:
      'The 3D hologram display at our product launch stopped people in their tracks. Attendees were filming our floating bottle visual and sharing it all over social media.',
    stars: 5,
    color: 'bg-emerald-500',
  },
  {
    name: 'Blessing Mutasa',
    role: 'Operations Manager, FinTech Zimbabwe',
    result: '20 All-in-Ones in 14 Days',
    quote:
      'We needed 20 sleek, reliable workstations fast with proper local support. eTechZim delivered custom-configured Pineapple Crown All-in-One PCs in two weeks—our desks have never looked cleaner.',
    stars: 5,
    color: 'bg-purple-500',
  },
  {
    name: 'Rudo Ncube',
    role: 'CEO, Ncube & Associates',
    result: 'Zero Downtime Since',
    quote:
      'Their engineers overhauled our entire office network and added Fiber + Starlink failover in three days. Our accounting and client calls have been rock-solid ever since.',
    stars: 5,
    color: 'bg-rose-500',
  },
  {
    name: 'Tatenda Khumalo',
    role: 'Owner, Khumalo Retail Group',
    result: 'Faster Stock Decisions',
    quote:
      'eTechZim built our custom inventory platform from scratch. The automated stock alerts and AI-powered sales analytics completely transformed how we reorder.',
    stars: 5,
    color: 'bg-amber-500',
  },
  {
    name: 'Simba Dube',
    role: 'CX Manager, Horizon Insurance',
    result: '-70% Response Time',
    quote:
      'Deploying their AI WhatsApp support bot cut our customer response times by 70% in the first month and freed our agents to focus on closing policy renewals.',
    stars: 5,
    color: 'bg-indigo-500',
  },
];

const Testimonials = () => {
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [lead, setLead] = useState({ name: '', company: '', contact: '' });

  const handleProfileDownload = (e) => {
    e.preventDefault();
    if (!lead.name.trim() || !lead.contact.trim()) return;
    openCompanyProfile();
    submitLead({
      name: lead.name.trim(),
      company: lead.company.trim(),
      phone: lead.contact.includes('@') ? '' : lead.contact.trim(),
      email: lead.contact.includes('@') ? lead.contact.trim() : '',
      service: 'Other / General Enquiry',
      budget: 'Corporate Procurement',
      message: 'Downloaded eTechZim PVT LTD Corporate Profile PDF.',
      source: 'company_profile_pdf',
    }).catch(() => {});
    setShowProfileModal(false);
  };

  return (
    <section id="testimonials" className="py-24 px-6 relative max-w-7xl mx-auto border-t border-borderLine">
      <div className="text-center mb-14">
        <span className="text-accent font-bold tracking-wider uppercase text-sm mb-3 block">PROVEN RESULTS</span>
        <h2 className="text-4xl md:text-5xl font-heading font-extrabold mb-4">Trusted by Forward-Thinking Teams</h2>
      </div>

      <div className="relative marquee-mask overflow-hidden py-2 mb-14">
        <div
          style={{ '--marquee-duration': '48s' }}
          className="continuous-track gap-6"
        >
          {[...testimonials, ...testimonials].map((t, i) => (
            <div
              key={`${t.name}-${i}`}
              className="w-[330px] sm:w-[380px] flex-shrink-0 group relative bg-bg2 border border-borderLine p-6 sm:p-7 rounded-2xl overflow-hidden hover:border-slate-500/70 transition-all flex flex-col"
            >
              <div className="flex items-center justify-between gap-2 mb-5">
                <div className="flex text-amber-400 text-sm">
                  {[...Array(5)].map((_, idx) => (
                    <span key={idx}>{idx < t.stars ? '★' : '☆'}</span>
                  ))}
                </div>
                <span className="text-[11px] font-semibold text-accent bg-accent/10 border border-accent/20 px-2.5 py-0.5 rounded-full">
                  {t.result}
                </span>
              </div>

              <p className="text-muted text-sm sm:text-base leading-relaxed mb-7 flex-grow italic">&ldquo;{t.quote}&rdquo;</p>

              <div className="flex items-center gap-3.5 mt-auto border-t border-borderLine/60 pt-5">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-xs ${t.color}`}>
                  {t.name
                    .split(' ')
                    .map((n) => n[0])
                    .join('')
                    .substring(0, 2)}
                </div>
                <div>
                  <h5 className="font-heading font-bold text-textPrimary text-sm leading-tight">{t.name}</h5>
                  <p className="text-xs text-muted leading-tight mt-1">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* B2B Procurement Lead Magnet: Company Profile Download */}
      <div className="bg-gradient-to-r from-bg2 via-bg3 to-bg2 border border-accent/30 rounded-3xl p-7 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-start gap-4 max-w-2xl">
          <div className="w-12 h-12 rounded-2xl bg-accent/15 border border-accent/30 text-accent flex items-center justify-center flex-shrink-0">
            <Building2 size={24} />
          </div>
          <div>
            <span className="text-accent text-xs font-bold uppercase tracking-wider">For Procurement, Schools &amp; Corporates</span>
            <h3 className="text-2xl font-heading font-bold mt-1 mb-1.5">Need Our Official Company Profile?</h3>
            <p className="text-sm text-muted">
              Download the eTechZim PVT LTD Corporate Profile (PDF) covering our Pineapple Crown PCs, 3D Holograms, AI Automation, SLAs, and engineering credentials for vendor onboarding.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setShowProfileModal(true)}
          className="inline-flex items-center gap-2 bg-accent text-black font-bold px-6 py-4 rounded-xl hover:bg-opacity-90 transition-all whitespace-nowrap text-sm"
        >
          <FileDown size={18} /> Download Company Profile
        </button>
      </div>

      {/* Gated Company Profile Modal */}
      {showProfileModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-bg2 border border-borderLine rounded-2xl max-w-md w-full p-6 sm:p-8 relative shadow-2xl">
            <button
              type="button"
              onClick={() => setShowProfileModal(false)}
              className="absolute top-4 right-4 text-muted hover:text-textPrimary p-1"
              aria-label="Close"
            >
              <X size={20} />
            </button>
            <span className="text-accent text-xs font-bold uppercase tracking-wider block mb-2">Instant PDF Download</span>
            <h3 className="text-2xl font-heading font-bold mb-2">eTechZim Corporate Profile</h3>
            <p className="text-sm text-muted mb-5">
              Enter your name and WhatsApp or work email to open the print/save-ready Corporate Profile immediately.
            </p>
            <form onSubmit={handleProfileDownload} className="space-y-3.5">
              <input
                type="text"
                required
                placeholder="Your Full Name *"
                value={lead.name}
                onChange={(e) => setLead({ ...lead, name: e.target.value })}
                className="w-full bg-bg dark:bg-[#0a0c14] border border-borderLine rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-accent"
              />
              <input
                type="text"
                placeholder="Company / School / Organisation"
                value={lead.company}
                onChange={(e) => setLead({ ...lead, company: e.target.value })}
                className="w-full bg-bg dark:bg-[#0a0c14] border border-borderLine rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-accent"
              />
              <input
                type="text"
                required
                placeholder="WhatsApp Number or Work Email *"
                value={lead.contact}
                onChange={(e) => setLead({ ...lead, contact: e.target.value })}
                className="w-full bg-bg dark:bg-[#0a0c14] border border-borderLine rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-accent"
              />
              <button
                type="submit"
                className="w-full bg-accent text-black font-bold py-3.5 rounded-xl hover:bg-opacity-90 transition-all text-sm"
              >
                Open Corporate Profile PDF →
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};

export default Testimonials;
