import { useState, useEffect, useCallback } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BentoShowcase from './components/BentoShowcase';
import PineappleCrownShowcase from './components/PineappleCrownShowcase';
import PCBuilder from './components/PCBuilder';
import Packages from './components/Packages';
import TechChallenge from './components/TechChallenge';
import WhyEtechzim from './components/WhyEtechzim';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppWidget from './components/WhatsAppWidget';
import VerticalLandingPage, { VERTICAL_PAGES } from './components/VerticalLandingPage';
import { LeadProvider } from './context/LeadContext';
import { ThemeProvider } from './context/ThemeContext';
import { initAnalytics } from './utils/leadHelpers';

const DEFAULT_TITLE = 'eTechZim | Always On, Always There — Custom Software, All-in-One PCs & AI';
const DEFAULT_DESC =
  'eTechZim PVT LTD — Always On, Always There. Global enterprise technology partner delivering bespoke software, ClicknPay integrations, Pineapple Crown All-in-One Desktop PCs (from $580), 3D Hologram Displays, and AI WhatsApp Bots.';

function App() {
  const [currentPath, setCurrentPath] = useState(() => window.location.pathname || '/');

  useEffect(() => {
    initAnalytics();
    const onPopState = () => setCurrentPath(window.location.pathname || '/');
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (!VERTICAL_PAGES[currentPath]) {
      document.title = DEFAULT_TITLE;
      const descTag = document.querySelector('meta[name="description"]');
      if (descTag) descTag.setAttribute('content', DEFAULT_DESC);
    }
  }, [currentPath]);

  const navigate = useCallback((path) => {
    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path);
    }
    setCurrentPath(path);
  }, []);

  const isVerticalPage = Boolean(VERTICAL_PAGES[currentPath]);

  return (
    <ThemeProvider>
      <LeadProvider onNavigateHome={() => navigate('/')}>
        <div className="grid-overlay"></div>
        <div className="relative z-10">
          <Navbar onNavigate={navigate} currentPath={currentPath} />
          <main>
            {isVerticalPage ? (
              <VerticalLandingPage path={currentPath} onNavigate={navigate} />
            ) : (
              <>
                <Hero />
                <BentoShowcase onNavigate={navigate} />
                <PineappleCrownShowcase />
                <PCBuilder />
                <Packages />
                <TechChallenge />
                <WhyEtechzim />
                <Testimonials />
                <Contact />
              </>
            )}
          </main>
          <Footer onNavigate={navigate} />
          <WhatsAppWidget />
        </div>
      </LeadProvider>
    </ThemeProvider>
  );
}

export default App;
