import { createContext, useContext, useState, useCallback } from 'react';
import { PINEAPPLE_CROWN_MODELS } from '../data/pineappleCrownModels';

const LeadContext = createContext(null);

export const LeadProvider = ({ children, onNavigateHome }) => {
  const [quoteDraft, setQuoteDraft] = useState(null);
  const [selectedChassis, setSelectedChassis] = useState(PINEAPPLE_CROWN_MODELS[0]);

  const prefillQuote = useCallback(
    ({ service = '', budget = '', message = '', source = 'website' }) => {
      setQuoteDraft({
        service,
        budget,
        message,
        source,
        timestamp: Date.now(),
      });

      const scrollToContact = () => {
        const el = document.getElementById('contact');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      };

      if (onNavigateHome && window.location.pathname !== '/') {
        onNavigateHome();
        setTimeout(scrollToContact, 120);
      } else {
        scrollToContact();
      }
    },
    [onNavigateHome]
  );

  const selectChassisForBuilder = useCallback(
    (model) => {
      setSelectedChassis(model);
      const scrollToBuilder = () => {
        const el = document.getElementById('builder');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      };

      if (onNavigateHome && window.location.pathname !== '/') {
        onNavigateHome();
        setTimeout(scrollToBuilder, 120);
      } else {
        scrollToBuilder();
      }
    },
    [onNavigateHome]
  );

  const clearQuoteDraft = useCallback(() => setQuoteDraft(null), []);

  return (
    <LeadContext.Provider
      value={{
        quoteDraft,
        prefillQuote,
        clearQuoteDraft,
        selectedChassis,
        setSelectedChassis,
        selectChassisForBuilder,
      }}
    >
      {children}
    </LeadContext.Provider>
  );
};

export const useLead = () => {
  const ctx = useContext(LeadContext);
  if (!ctx) {
    throw new Error('useLead must be used inside LeadProvider');
  }
  return ctx;
};
