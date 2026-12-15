import { useState } from 'react';
import { Menu, X, MessageCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { buildWhatsAppUrl, trackEvent } from '../utils/leadHelpers';

const Navbar = ({ onNavigate, currentPath = '/' }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleSectionLink = (e, hash) => {
    setIsOpen(false);
    if (currentPath !== '/' && onNavigate) {
      e.preventDefault();
      onNavigate('/');
      setTimeout(() => {
        const el = document.querySelector(hash);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    }
  };

  return (
    <nav className="fixed top-0 left-0 w-full h-[76px] bg-bg/85 backdrop-blur-xl border-b border-borderLine z-50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 h-full flex items-center justify-between">
        {/* Logo */}
        <a
          href="/"
          onClick={(e) => {
            if (onNavigate) {
              e.preventDefault();
              onNavigate('/');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
          className="flex items-center hover:opacity-90 transition-opacity"
        >
          <img src="/logo-transparent.png" alt="eTechZim PVT LTD Logo" className="h-9 w-auto object-contain" />
        </a>

        {/* Desktop Nav */}
        <ul className="hidden lg:flex items-center gap-8 font-sans font-medium text-sm text-muted">
          <li>
            <a href="/#services" onClick={(e) => handleSectionLink(e, '#services')} className="hover:text-textPrimary transition-colors">
              Services
            </a>
          </li>
          <li>
            <a href="/#products" onClick={(e) => handleSectionLink(e, '#products')} className="hover:text-textPrimary transition-colors">
              Products
            </a>
          </li>
          <li>
            <a href="/#builder" onClick={(e) => handleSectionLink(e, '#builder')} className="hover:text-textPrimary transition-colors">
              PC Builder
            </a>
          </li>
          <li>
            <a href="/#packages" onClick={(e) => handleSectionLink(e, '#packages')} className="hover:text-textPrimary transition-colors">
              Packages
            </a>
          </li>
          <li>
            <a href="/#challenge" onClick={(e) => handleSectionLink(e, '#challenge')} className="hover:text-textPrimary transition-colors">
              ROI Calculator
            </a>
          </li>
        </ul>

        {/* Desktop CTAs — Calm Secondary + Single Crisp Primary */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href={buildWhatsAppUrl("Hi eTechZim! I'd like to enquire about your technology solutions.")}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('whatsapp_click', { source: 'navbar' })}
            className="inline-flex items-center gap-1.5 text-muted hover:text-textPrimary font-medium px-3.5 py-2 rounded-lg text-sm transition-colors"
          >
            <MessageCircle size={16} className="text-emerald-400" /> WhatsApp
          </a>
          <a
            href="/#contact"
            onClick={(e) => handleSectionLink(e, '#contact')}
            className="bg-accent text-slate-950 font-semibold px-5 py-2.5 rounded-lg text-sm hover:brightness-110 transition-all"
          >
            Get a Quote
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="lg:hidden text-textPrimary p-2" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu">
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden fixed top-[76px] left-0 w-full h-[calc(100vh-76px)] bg-bg/98 backdrop-blur-xl border-t border-borderLine p-8 flex flex-col justify-between z-40 overflow-y-auto"
          >
            <div className="flex flex-col gap-2 mt-2">
              {[
                { label: 'Services', hash: '#services' },
                { label: 'Products', hash: '#products' },
                { label: 'Pineapple Crown PC Builder', hash: '#builder' },
                { label: 'Packages & Rentals', hash: '#packages' },
                { label: 'ROI Calculator', hash: '#challenge' },
              ].map((item) => (
                <a
                  key={item.hash}
                  href={`/${item.hash}`}
                  onClick={(e) => handleSectionLink(e, item.hash)}
                  className="text-lg font-heading font-semibold text-textPrimary hover:text-accent transition-colors py-3.5 border-b border-borderLine"
                >
                  {item.label}
                </a>
              ))}
            </div>

            <div className="space-y-3 mt-8">
              <a
                href="/#contact"
                onClick={(e) => handleSectionLink(e, '#contact')}
                className="block w-full bg-accent text-slate-950 text-center font-semibold px-5 py-3.5 rounded-xl text-base"
              >
                Get a Formal Quote
              </a>
              <a
                href={buildWhatsAppUrl("Hi eTechZim! I'd like to speak with your sales team.")}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  setIsOpen(false);
                  trackEvent('whatsapp_click', { source: 'mobile_menu' });
                }}
                className="w-full inline-flex items-center justify-center gap-2 bg-bg2 border border-borderLine text-textPrimary font-semibold px-5 py-3.5 rounded-xl text-base"
              >
                <MessageCircle size={18} className="text-emerald-400" /> Chat on WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
