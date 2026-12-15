import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, RotateCcw, MessageCircle, Calculator, Monitor, Wifi, Bot, Sparkles } from 'lucide-react';
import { useLead } from '../context/LeadContext';
import { buildWhatsAppUrl, trackEvent } from '../utils/leadHelpers';

const QUESTIONS = {
  0: {
    q: "You're running a business in Zimbabwe. What's costing you the most money right now?",
    options: [
      { id: 'A', text: 'Slow, outdated office computers are costing our team hours', next: 1 },
      { id: 'B', text: 'Unreliable internet & Wi-Fi stalls our team / POS', next: 2 },
      { id: 'C', text: 'Staff waste hours on repetitive WhatsApp & admin tasks', next: 3 },
      { id: 'D', text: 'Our booth or storefront needs to attract way more buyers', next: 4 },
    ],
  },
  1: {
    q: 'What is your biggest frustration with your current office workstations?',
    options: [
      { id: 'q1a', text: 'Slow boot times, freezes & lagging software', next: 'resA' },
      { id: 'q1b', text: 'Bulky towers, messy cables & cluttered desks', next: 'resA' },
      { id: 'q1c', text: 'High electricity draw on our solar / inverter setup', next: 'resA' },
      { id: 'q1d', text: 'Imported PCs with no local Harare warranty or parts', next: 'resA' },
    ],
  },
  2: {
    q: 'What does connectivity downtime impact most?',
    options: [
      { id: 'q2a', text: 'Cloud accounting, ERP & shared team files', next: 'resB' },
      { id: 'q2b', text: 'POS card/EcoCash payments & customer checkout', next: 'resB' },
      { id: 'q2c', text: 'Client video calls & remote teams dropping off', next: 'resB' },
      { id: 'q2d', text: 'The entire office grinds to a halt', next: 'resB' },
    ],
  },
  3: {
    q: 'Which manual workflow drains the most hours?',
    options: [
      { id: 'q3a', text: 'Answering repetitive WhatsApp & customer queries', next: 'resC' },
      { id: 'q3b', text: 'Reconciling inventory, invoices & stock sheets', next: 'resC' },
      { id: 'q3c', text: 'Manual data entry into accounting / CRM systems', next: 'resC' },
      { id: 'q3d', text: 'Chasing leads & scheduling appointments', next: 'resC' },
    ],
  },
  4: {
    q: 'Where do you want to stop customers in their tracks?',
    options: [
      { id: 'q4a', text: 'A high-impact new product launch', next: 'resD' },
      { id: 'q4b', text: 'Standing out at ZITF or Harare Agricultural Show', next: 'resD' },
      { id: 'q4c', text: 'Upgrading a mall or retail storefront window', next: 'resD' },
      { id: 'q4d', text: 'An executive corporate conference or gala', next: 'resD' },
    ],
  },
};

const RESULTS = {
  resA: {
    Icon: Monitor,
    service: 'Pineapple Crown All-in-One PCs',
    budget: '$2,000–$10,000',
    title: 'Pineapple Crown Custom All-in-One Desktop PCs',
    desc: 'Upgrade your team to sleek, energy-efficient All-in-One desktops with NVMe SSD speed, clean cable-free desks, 12-month local Harare warranty, and up to 15% off for corporate fleets — starting from $580 USD.',
    estUnitCost: 580,
    hourlyCostDefault: 12,
    hoursLostDefault: 4,
    metricLabel: 'Hours lost per staff member / week to slow or unreliable PCs',
  },
  resB: {
    Icon: Wifi,
    service: 'Managed Network & Internet Retainer',
    budget: 'Monthly Retainer / Discuss',
    title: 'Zero-Downtime Managed Network (Fiber + Starlink Failover)',
    desc: 'We architect automatic multi-ISP failover, enterprise Wi-Fi 6, and segmented POS/Office VLANs backed by a 4-hour Harare on-site SLA—starting at $199/mo.',
    estUnitCost: 499,
    hourlyCostDefault: 14,
    hoursLostDefault: 4,
    metricLabel: 'Hours lost per staff member / week to internet drops',
  },
  resC: {
    Icon: Bot,
    service: 'AI Services & WhatsApp Automation',
    budget: '$500–$2,000',
    title: '24/7 AI WhatsApp Sales & Workflow Automation',
    desc: 'Deploy a custom AI agent trained on your catalog and processes to answer WhatsApp inquiries in seconds, log leads, and eliminate repetitive admin—starting at $350 setup + $99/mo.',
    estUnitCost: 650,
    hourlyCostDefault: 10,
    hoursLostDefault: 8,
    metricLabel: 'Hours spent per staff member / week on manual admin',
  },
  resD: {
    Icon: Sparkles,
    service: 'Hologram Fan Displays (Purchase / Rental)',
    budget: '$500–$2,000',
    title: '3D Hologram Fan Display Solutions (Buy or Event Rental)',
    desc: 'Command 3× more booth traffic and viral social shares with floating 3D product visuals. Turnkey event hire and outright purchase options available—including custom 3D animation by our in-house studio.',
    estUnitCost: 550,
    hourlyCostDefault: 15,
    hoursLostDefault: 4,
    metricLabel: 'Estimated missed high-value leads / week',
  },
};

const TechChallenge = () => {
  const { prefillQuote } = useLead();
  const [step, setStep] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [chosenPath, setChosenPath] = useState([]);

  // ROI Calculator state
  const [teamSize, setTeamSize] = useState(8);
  const [hoursLostPerWeek, setHoursLostPerWeek] = useState(5);

  const isResult = typeof step === 'string';
  const progressPercent = step === 0 ? 33 : isResult ? 100 : 66;

  const handleOptionClick = (opt) => {
    setSelectedOption(opt.id);
    setChosenPath((prev) => [...prev, opt.text]);
    setTimeout(() => {
      if (typeof opt.next === 'string' && RESULTS[opt.next]) {
        setHoursLostPerWeek(RESULTS[opt.next].hoursLostDefault);
      }
      setStep(opt.next);
      setSelectedOption(null);
    }, 350);
  };

  const resetGame = () => {
    setStep(0);
    setSelectedOption(null);
    setChosenPath([]);
  };

  const activeResult = isResult ? RESULTS[step] : null;
  const monthlyLossUsd = activeResult ? Math.round(teamSize * hoursLostPerWeek * 4 * activeResult.hourlyCostDefault) : 0;
  const annualLossUsd = monthlyLossUsd * 12;

  const buildContextSummary = () => {
    if (!activeResult) return '';
    return [
      `Recommended Solution: ${activeResult.title}`,
      `Challenge Identified: ${chosenPath.join(' → ')}`,
      `ROI Estimate: ${teamSize} staff × ${hoursLostPerWeek} hrs/wk lost ≈ $${monthlyLossUsd.toLocaleString()}/month ($${annualLossUsd.toLocaleString()}/year) in lost productivity.`,
    ].join('\n');
  };

  const handleSolveWithQuote = () => {
    trackEvent('generate_lead', { source: 'tech_challenge_roi', service: activeResult.service, monthly_loss: monthlyLossUsd });
    prefillQuote({
      service: activeResult.service,
      budget: activeResult.budget,
      message: buildContextSummary(),
      source: 'tech_challenge_roi',
    });
  };

  const handleSolveOnWhatsApp = () => {
    trackEvent('whatsapp_click', { source: 'tech_challenge_roi', service: activeResult.service });
    window.open(
      buildWhatsAppUrl(`Hi eTechZim! I ran your Tech Challenge ROI Calculator:\n\n${buildContextSummary()}\n\nCan we discuss how to fix this?`),
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <section id="challenge" className="py-24 px-6 relative max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <span className="text-accent font-bold tracking-wider uppercase text-sm mb-3 block">INTERACTIVE ROI DIAGNOSTIC</span>
        <h2 className="text-4xl md:text-5xl font-heading font-extrabold mb-4">
          How Much Is Tech Downtime Costing You?
        </h2>
        <p className="text-muted text-lg max-w-2xl mx-auto">
          Answer 2 quick questions to diagnose your biggest bottleneck and calculate your monthly USD savings with eTechZim.
        </p>
      </div>

      <div className="bg-bg2 border border-borderLine rounded-2xl overflow-hidden shadow-2xl min-h-[460px] flex flex-col relative">
        <div className="w-full h-1.5 bg-bg">
          <div className="h-full bg-accent-gradient transition-all duration-500 ease-out" style={{ width: `${progressPercent}%` }} />
        </div>

        <div className="p-6 sm:p-10 flex-grow flex flex-col justify-center">
          <AnimatePresence mode="wait">
            {!isResult ? (
              <motion.div
                key={`question-${step}`}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.25 }}
                className="w-full"
              >
                <h3 className="text-2xl md:text-3xl font-heading font-bold mb-8 text-center max-w-2xl mx-auto text-textPrimary leading-tight">
                  {QUESTIONS[step].q}
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {QUESTIONS[step].options.map((opt) => {
                    const isSelected = selectedOption === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => handleOptionClick(opt)}
                        disabled={selectedOption !== null}
                        className={`text-left p-5 rounded-xl border transition-all duration-200 font-medium ${
                          isSelected
                            ? 'bg-accent/15 border-accent shadow-[0_0_20px_rgba(0,212,255,0.2)] scale-[1.01]'
                            : 'bg-bg3 border-borderLine hover:border-accent/40 hover:bg-accent/5'
                        }`}
                      >
                        {opt.text}
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35 }}
                className="max-w-2xl mx-auto w-full"
              >
                <div className="text-center mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-accent/10 border border-accent/25 text-accent flex items-center justify-center mx-auto mb-4">
                    <activeResult.Icon size={26} strokeWidth={1.8} />
                  </div>
                  <span className="text-xs font-semibold uppercase tracking-widest text-accent">Recommended Solution</span>
                  <h3 className="text-2xl sm:text-3xl font-heading font-bold mt-1 mb-3 text-textPrimary">
                    {activeResult.title}
                  </h3>
                  <p className="text-sm sm:text-base text-muted leading-relaxed">{activeResult.desc}</p>
                </div>

                {/* Live ROI Cost Calculator */}
                <div className="bg-bg3 border border-accent/25 rounded-2xl p-5 sm:p-6 mb-7">
                  <div className="flex items-center gap-2 text-accent text-xs font-bold uppercase tracking-wider mb-4">
                    <Calculator size={15} /> Live Monthly Cost of Inaction Estimator
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                    <div>
                      <div className="flex justify-between text-xs mb-1.5">
                        <span className="text-muted">Team / Staff Affected</span>
                        <span className="font-bold text-textPrimary">{teamSize} staff</span>
                      </div>
                      <input
                        type="range"
                        min="1"
                        max="50"
                        value={teamSize}
                        onChange={(e) => setTeamSize(Number(e.target.value))}
                        className="w-full accent-accent cursor-pointer"
                      />
                    </div>
                    <div>
                      <div className="flex justify-between text-xs mb-1.5">
                        <span className="text-muted">Hrs Lost / Person / Week</span>
                        <span className="font-bold text-textPrimary">{hoursLostPerWeek} hrs</span>
                      </div>
                      <input
                        type="range"
                        min="1"
                        max="20"
                        value={hoursLostPerWeek}
                        onChange={(e) => setHoursLostPerWeek(Number(e.target.value))}
                        className="w-full accent-accent cursor-pointer"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-borderLine/60 text-center">
                    <div>
                      <span className="text-[11px] uppercase tracking-wider text-muted block">Est. Monthly Loss</span>
                      <span className="text-2xl sm:text-3xl font-heading font-extrabold text-amber-400">
                        ${monthlyLossUsd.toLocaleString()}
                      </span>
                    </div>
                    <div>
                      <span className="text-[11px] uppercase tracking-wider text-muted block">Est. Annual Loss</span>
                      <span className="text-2xl sm:text-3xl font-heading font-extrabold text-accent">
                        ${annualLossUsd.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={handleSolveWithQuote}
                    className="flex items-center gap-2 bg-accent text-slate-950 font-semibold px-6 py-3.5 rounded-xl hover:brightness-110 transition-all w-full sm:w-auto justify-center text-sm"
                  >
                    Get Tailored Quote <ArrowRight size={17} />
                  </button>
                  <button
                    type="button"
                    onClick={handleSolveOnWhatsApp}
                    className="flex items-center gap-2 bg-bg3 border border-borderLine hover:border-slate-500 text-textPrimary font-medium px-6 py-3.5 rounded-xl transition-all w-full sm:w-auto justify-center text-sm"
                  >
                    <MessageCircle size={17} className="text-emerald-400" /> Discuss on WhatsApp
                  </button>
                  <button
                    type="button"
                    onClick={resetGame}
                    className="flex items-center gap-1.5 text-muted hover:text-textPrimary font-medium px-4 py-3 rounded-xl transition-colors w-full sm:w-auto justify-center text-sm"
                  >
                    <RotateCcw size={15} /> Restart
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default TechChallenge;
