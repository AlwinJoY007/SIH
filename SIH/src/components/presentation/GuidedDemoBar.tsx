import React, { useEffect, useState } from 'react';
import { Play, Pause, ChevronLeft, ChevronRight, X, Sparkles, Compass } from 'lucide-react';

export interface DemoStep {
  step: number;
  viewId: string;
  title: string;
  highlight: string;
  description: string;
}

export const DEMO_STEPS: DemoStep[] = [
  {
    step: 1,
    viewId: 'dashboard',
    title: 'Investigation Command Dashboard',
    highlight: 'Active Case Triage',
    description: 'Monitor active complaints, scanned transaction volume, and priority leads.',
  },
  {
    step: 2,
    viewId: 'new-investigation',
    title: 'Victim Suspect Wallet Intake',
    highlight: 'Intake & Configuration',
    description: 'Enter victim-reported wallet address, select blockchain network, and configure trace depth.',
  },
  {
    step: 3,
    viewId: 'analysis-progress',
    title: 'Forensic Analytics Engine',
    highlight: '7-Phase Automated Pipeline',
    description: 'Real-time simulation of multi-hop ledger reconstruction and pattern heuristics.',
  },
  {
    step: 4,
    viewId: 'overview',
    title: 'Case Intelligence Overview',
    highlight: 'Case TRX-2026-001',
    description: 'Executive briefing of 1,284 transactions, 87 connected wallets, and 4 major signal pillars.',
  },
  {
    step: 5,
    viewId: 'fund-flow',
    title: 'Interactive Fund-Flow Graph',
    highlight: 'Hero Feature — WHERE',
    description: 'Trace 5 observable hops from victim source to intermediate nodes and exit gateways.',
  },
  {
    step: 6,
    viewId: 'transactions',
    title: 'Transaction Activity & Flags',
    highlight: 'Forensic Ledger',
    description: 'Examine individual transaction hashes annotated with Rapid and Split indicators.',
  },
  {
    step: 7,
    viewId: 'risk-patterns',
    title: 'Suspicious Behaviour Indicators',
    highlight: 'Behavioural Heuristics',
    description: 'Examine Rapid Transfers (180s), Fan-out Splitting, and Convergence pooling.',
  },
  {
    step: 8,
    viewId: 'why-flagged',
    title: 'WHY WAS THIS FLAGGED?',
    highlight: 'Explainable Reasoning — WHY',
    description: 'Three-tier causal decomposition: Observed Activity → Behavioural Pattern → Investigation Significance.',
  },
  {
    step: 9,
    viewId: 'what-next',
    title: 'WHAT NEXT? Actionable Targets',
    highlight: 'Actionable Leads — WHAT NEXT',
    description: 'Ranked triage from #01 to #04 with direct tracing and subpoena action guidance.',
  },
  {
    step: 10,
    viewId: 'vasp-endpoint',
    title: 'Potential Service Endpoint',
    highlight: 'Exchange / VASP Touchpoint',
    description: 'Identify potential exchange hot wallets for legal preservation and formal Section 91 inquiries.',
  },
  {
    step: 11,
    viewId: 'evidence-timeline',
    title: 'Digital Evidence Timeline',
    highlight: 'Chronological Trail',
    description: 'Reconstruct chronological event sequencing from initial 10:30 receipt to 10:47 off-ramp attempt.',
  },
  {
    step: 12,
    viewId: 'report',
    title: 'Formal Forensic Dossier',
    highlight: 'Standardized LEA Report',
    description: 'Exportable standardized investigation dossier with digital hash verification and executive sign-off.',
  },
];

interface GuidedDemoBarProps {
  currentView: string;
  onNavigate: (viewId: string) => void;
  isOpen: boolean;
  onClose: () => void;
}

export const GuidedDemoBar: React.FC<GuidedDemoBarProps> = ({
  currentView,
  onNavigate,
  isOpen,
  onClose,
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [countdown, setCountdown] = useState(8);

  const currentStepIndex = DEMO_STEPS.findIndex((s) => s.viewId === currentView);
  const activeStep = currentStepIndex !== -1 ? DEMO_STEPS[currentStepIndex] : DEMO_STEPS[0];
  const stepNumber = currentStepIndex !== -1 ? currentStepIndex + 1 : 1;

  // Auto-play timer
  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | null = null;
    if (isPlaying && isOpen) {
      interval = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            // Advance to next step
            const nextIndex = (currentStepIndex + 1) % DEMO_STEPS.length;
            onNavigate(DEMO_STEPS[nextIndex].viewId);
            return 8;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isPlaying, isOpen, currentStepIndex, onNavigate]);

  // Reset countdown on view change
  useEffect(() => {
    setCountdown(8);
  }, [currentView]);

  if (!isOpen) return null;

  const handleNext = () => {
    const nextIdx = Math.min(DEMO_STEPS.length - 1, (currentStepIndex === -1 ? 0 : currentStepIndex) + 1);
    onNavigate(DEMO_STEPS[nextIdx].viewId);
  };

  const handlePrev = () => {
    const prevIdx = Math.max(0, (currentStepIndex === -1 ? 0 : currentStepIndex) - 1);
    onNavigate(DEMO_STEPS[prevIdx].viewId);
  };

  return (
    <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 z-40 w-[95%] max-w-4xl bg-navy-950/95 text-white backdrop-blur-md border border-cyan-500/30 rounded-2xl shadow-2xl p-3.5 transition-all animate-slideUp no-print">
      <div className="flex flex-col md:flex-row items-center justify-between gap-3">
        {/* Left: Step Info */}
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-navy-700 flex items-center justify-center font-bold text-white shadow-glow-cyan text-sm">
            {stepNumber < 10 ? `0${stepNumber}` : stepNumber}
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-cyan-400 font-mono">
                {activeStep.highlight}
              </span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-navy-800 text-slate-300 font-mono">
                {stepNumber} of {DEMO_STEPS.length}
              </span>
            </div>
            <h4 className="text-sm font-bold text-white truncate">{activeStep.title}</h4>
            <p className="text-xs text-slate-300 truncate hidden sm:block">{activeStep.description}</p>
          </div>
        </div>

        {/* Right: Controls */}
        <div className="flex items-center gap-2 flex-shrink-0 w-full md:w-auto justify-end">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
              isPlaying
                ? 'bg-amber-500 hover:bg-amber-600 text-slate-950 shadow-sm'
                : 'bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/40'
            }`}
            title={isPlaying ? 'Pause auto demo presentation' : 'Play auto demo presentation'}
          >
            {isPlaying ? (
              <>
                <Pause className="w-3.5 h-3.5" />
                <span>Auto-playing ({countdown}s)</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5" />
                <span>Auto Demo</span>
              </>
            )}
          </button>

          <div className="flex items-center gap-1 bg-navy-900 border border-slate-700/60 rounded-xl p-1">
            <button
              onClick={handlePrev}
              disabled={currentStepIndex <= 0}
              className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-navy-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              title="Previous Demo Step"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-xs font-mono text-slate-400 px-1">
              {stepNumber}/{DEMO_STEPS.length}
            </span>
            <button
              onClick={handleNext}
              disabled={currentStepIndex >= DEMO_STEPS.length - 1}
              className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-navy-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              title="Next Demo Step"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white hover:bg-navy-800 rounded-xl transition-colors ml-1"
            title="Close Demo Bar"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
