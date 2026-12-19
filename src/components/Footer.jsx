import { MessageCircle, Mail } from 'lucide-react';
import { buildWhatsAppUrl, CONTACT_EMAIL, trackEvent } from '../utils/leadHelpers';
import { useTheme } from '../context/ThemeContext';

const Footer = ({ onNavigate }) => {
  const { isDark } = useTheme();
  const handleRoute = (e, path) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(path);
    }
  };

  return (
    <footer className="border-t border-borderLine bg-bg2 dark:bg-[#0a0c14] py-14 px-6 transition-colors">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">
        {/* Brand */}
        <div className="md:col-span-1">
          <a
            href="/"
            onClick={(e) => handleRoute(e, '/')}
            className="inline-flex items-center mb-3 hover:opacity-90 transition-opacity"
          >
            <img
              src={isDark ? '/logo-transparent.png' : '/logo.png'}
              alt="eTechZim PVT LTD Logo"
              className={`h-9 w-auto object-contain ${isDark ? '' : 'mix-blend-multiply'}`}
            />
          </a>
          <p className="text-[11px] uppercase tracking-[0.2em] text-accent font-bold mb-3">Always On, Always There</p>
          <p className="text-xs text-muted leading-relaxed">
            Global enterprise technology &amp; software partner delivering Custom Software, Pineapple Crown All-in-One PCs, 3D Hologram Displays, AI WhatsApp Automation, and Zero-Downtime Networks worldwide.
          </p>
        </div>

        {/* Dedicated Solution Pages (SEO + Direct Access) */}
        <div>
          <h4 className="font-heading font-bold text-sm text-textPrimary uppercase tracking-wider mb-4">Solutions</h4>
          <ul className="space-y-2.5 text-sm text-muted">
            <li>
              <a href="/pineapple-crown-all-in-one-pc" onClick={(e) => handleRoute(e, '/pineapple-crown-all-in-one-pc')} className="hover:text-accent transition-colors">
                Pineapple Crown All-in-One PCs
              </a>
            </li>
            <li>
              <a href="/hologram-displays-zimbabwe" onClick={(e) => handleRoute(e, '/hologram-displays-zimbabwe')} className="hover:text-accent transition-colors">
                3D Hologram Fan Rentals
              </a>
            </li>
            <li>
              <a href="/ai-automation-zimbabwe" onClick={(e) => handleRoute(e, '/ai-automation-zimbabwe')} className="hover:text-accent transition-colors">
                AI WhatsApp Automation
              </a>
            </li>
            <li>
              <a href="/software-development-zimbabwe" onClick={(e) => handleRoute(e, '/software-development-zimbabwe')} className="hover:text-accent transition-colors">
                Custom Software Development
              </a>
            </li>
            <li>
              <a href="/smartboards-av-zimbabwe" onClick={(e) => handleRoute(e, '/smartboards-av-zimbabwe')} className="hover:text-accent transition-colors">
                4K Smartboards &amp; Boardroom AV
              </a>
            </li>
          </ul>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-heading font-bold text-sm text-textPrimary uppercase tracking-wider mb-4">Quick Links</h4>
          <ul className="space-y-2.5 text-sm text-muted">
            <li><a href="/#builder" className="hover:text-accent transition-colors">PC Builder &amp; Instant Quote</a></li>
            <li><a href="/#packages" className="hover:text-accent transition-colors">Packages &amp; Pricing</a></li>
            <li><a href="/#challenge" className="hover:text-accent transition-colors">Downtime ROI Calculator</a></li>
            <li><a href="/#contact" className="hover:text-accent transition-colors">Request Formal Quote</a></li>
          </ul>
        </div>

        {/* Direct Contact */}
        <div>
          <h4 className="font-heading font-bold text-sm text-textPrimary uppercase tracking-wider mb-4">Sales &amp; Support Desk</h4>
          <div className="space-y-3">
            <a
              href={buildWhatsAppUrl("Hi eTechZim! I'd like to discuss a project.")}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('whatsapp_click', { source: 'footer' })}
              className="inline-flex items-center gap-2 text-sm text-[#25d366] font-semibold hover:underline"
            >
              <MessageCircle size={16} /> +263 77 325 7425 (WhatsApp)
            </a>
            <div>
              <a href={`mailto:${CONTACT_EMAIL}`} className="inline-flex items-center gap-2 text-sm text-muted hover:text-accent transition-colors">
                <Mail size={16} /> {CONTACT_EMAIL}
              </a>
            </div>
            <p className="text-xs text-muted/80">Serving Clients Worldwide &bull; Zimbabwe HQ</p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-6 border-t border-borderLine/60 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-muted/70">
        <div>© {new Date().getFullYear()} eTechZim PVT LTD. All rights reserved.</div>
        <div>Pineapple Crown&trade; All-in-One Series &bull; Engineered for Zimbabwe</div>
      </div>
    </footer>
  );
};

export default Footer;
