import { useState } from 'react';
import { Menu, X, MessageCircle, Sun, Moon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { buildWhatsAppUrl, trackEvent } from '../utils/leadHelpers';
import { useTheme } from '../context/ThemeContext';

const Navbar = ({ onNavigate, currentPath = '/' }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { isDark, toggleTheme } = useTheme();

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
    <nav className="fixed top-0 left-0 w-full h-[72px] bg-white dark:bg-[#070a12] border-b border-slate-200 dark:border-white/[0.08] shadow-[0_4px_20px_rgba(15,23,42,0.06)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.45)] z-50 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 h-full flex items-center justify-between">
        {/* Adaptive Logo */}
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
          <img
            src={isDark ? '/logo-transparent.png' : '/logo.png'}
            alt="eTechZim PVT LTD Logo"
            className={`h-8 sm:h-9 w-auto object-contain ${isDark ? '' : 'mix-blend-multiply'}`}
          />
        </a>

        {/* Minimalist Desktop Nav */}
        <ul className="hidden lg:flex items-center gap-7 font-sans font-medium text-[13px] tracking-wide text-slate-600 dark:text-slate-300">
          <li>
            <a href="/#capabilities" onClick={(e) => handleSectionLink(e, '#capabilities')} className="hover:text-slate-950 dark:hover:text-white transition-colors">
              Solutions
            </a>
          </li>
          <li>
            <a href="/#designs" onClick={(e) => handleSectionLink(e, '#designs')} className="hover:text-slate-950 dark:hover:text-white transition-colors">
              Pineapple Crown
            </a>
          </li>
          <li>
            <a href="/#builder" onClick={(e) => handleSectionLink(e, '#builder')} className="hover:text-slate-950 dark:hover:text-white transition-colors">
              Configure PC
            </a>
          </li>
          <li>
            <a href="/#packages" onClick={(e) => handleSectionLink(e, '#packages')} className="hover:text-slate-950 dark:hover:text-white transition-colors">
              Packages
            </a>
          </li>
          <li>
            <a href="/#challenge" onClick={(e) => handleSectionLink(e, '#challenge')} className="hover:text-slate-950 dark:hover:text-white transition-colors">
              ROI Calculator
            </a>
          </li>
        </ul>

        {/* Theme Switcher + Calm Secondary + Crisp Primary */}
        <div className="hidden lg:flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full border border-slate-200 dark:border-white/15 bg-slate-100/80 dark:bg-white/[0.05] text-slate-700 dark:text-slate-200 hover:bg-slate-200/80 dark:hover:bg-white/[0.1] text-xs font-medium transition-colors"
          >
            {isDark ? <Sun size={14} className="text-amber-300" /> : <Moon size={14} className="text-slate-700" />}
            <span>{isDark ? 'Light' : 'Dark'}</span>
          </button>
          <a
            href={buildWhatsAppUrl("Hi eTechZim! I'd like to discuss a technology solution.")}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('whatsapp_click', { source: 'navbar' })}
            className="inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white font-medium px-3 py-2 rounded-full text-[13px] transition-colors"
          >
            <MessageCircle size={15} className="text-emerald-600 dark:text-emerald-400" /> WhatsApp
          </a>
          <a
            href="/#contact"
            onClick={(e) => handleSectionLink(e, '#contact')}
            className="bg-slate-950 text-white hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200 font-semibold px-4 py-2 rounded-full text-[13px] transition-all"
          >
            Get a Quote
          </a>
        </div>

        {/* Mobile Theme Toggle + Menu Toggle */}
        <div className="lg:hidden flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="p-2 rounded-full border border-slate-200 dark:border-white/15 bg-slate-100 dark:bg-white/[0.06] text-slate-700 dark:text-slate-200"
          >
            {isDark ? <Sun size={17} className="text-amber-300" /> : <Moon size={17} />}
          </button>
          <button className="text-slate-900 dark:text-white p-2" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu">
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden fixed top-[72px] left-0 w-full h-[calc(100vh-72px)] bg-white/[0.98] dark:bg-[#070a12]/[0.98] backdrop-blur-2xl border-t border-slate-200 dark:border-white/10 p-8 flex flex-col justify-between z-40 overflow-y-auto"
          >
            <div className="flex flex-col gap-1 mt-2">
              {[
                { label: 'Solutions', hash: '#capabilities' },
                { label: 'Pineapple Crown Showroom', hash: '#designs' },
                { label: 'Configure PC', hash: '#builder' },
                { label: 'Packages & Pricing', hash: '#packages' },
                { label: 'ROI Calculator', hash: '#challenge' },
              ].map((item) => (
                <a
                  key={item.hash}
                  href={`/${item.hash}`}
                  onClick={(e) => handleSectionLink(e, item.hash)}
                  className="text-lg font-heading font-semibold text-slate-900 dark:text-white hover:text-accent transition-colors py-3.5 border-b border-slate-200 dark:border-white/10"
                >
                  {item.label}
                </a>
              ))}
            </div>

            <div className="space-y-3 mt-8">
              <a
                href="/#contact"
                onClick={(e) => handleSectionLink(e, '#contact')}
                className="block w-full bg-slate-950 text-white dark:bg-white dark:text-slate-950 text-center font-semibold px-5 py-3.5 rounded-full text-sm"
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
                className="w-full inline-flex items-center justify-center gap-2 bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white font-medium px-5 py-3.5 rounded-full text-sm"
              >
                <MessageCircle size={17} className="text-emerald-600 dark:text-emerald-400" /> Chat on WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
