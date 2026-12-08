import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Loader2,
  ShieldAlert,
  Cpu,
  FastForward,
  ArrowRight,
  Database,
  Network,
  Sparkles,
} from 'lucide-react';

interface AnalysisProgressViewProps {
  wallet: string;
  network: string;
  depth: number;
  onComplete: () => void;
}

interface StepItem {
  id: number;
  label: string;
  detail: string;
}

const ENGINE_STEPS: StepItem[] = [
  { id: 1, label: 'Wallet received', detail: 'Verifying EVM checksum & complaint registration ID' },
  { id: 2, label: 'Fetching observable transaction activity', detail: 'Scanning 1,284 transaction logs across 5 hops' },
  { id: 3, label: 'Building fund-flow graph', detail: 'Constructing directional weighted transfer matrix' },
  { id: 4, label: 'Tracing connected wallets', detail: 'Resolving 87 peer addresses and calculating hop distances' },
  { id: 5, label: 'Detecting behavioural patterns', detail: 'Running heuristic algorithms for rapid relay, splitting & pooling' },
  { id: 6, label: 'Identifying potential endpoints', detail: 'Scanning known hot-wallet cluster heuristics for VASP gateways' },
  { id: 7, label: 'Preparing investigation intelligence', detail: 'Synthesizing actionable evidence trail and priority leads' },
];

export const AnalysisProgressView: React.FC<AnalysisProgressViewProps> = ({
  wallet,
  network,
  depth,
  onComplete,
}) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    // 7 steps over ~3 seconds
    const stepInterval = 450;
    const interval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev >= ENGINE_STEPS.length) {
          clearInterval(interval);
          setIsDone(true);
          // Auto transition after completion
          setTimeout(() => {
            onComplete();
          }, 800);
          return prev;
        }
        return prev + 1;
      });
    }, stepInterval);

    return () => clearInterval(interval);
  }, [onComplete]);

  const progressPercent = Math.min(100, Math.round((currentStep / ENGINE_STEPS.length) * 100));

  return (
    <div className="max-w-2xl mx-auto py-8 space-y-6 animate-fadeIn">
      {/* Engine Card */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-elevated p-8 relative overflow-hidden">
        {/* Subtle decorative glow */}
        <div className="absolute -top-24 -right-24 w-60 h-60 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>

        {/* Top Header */}
        <div className="text-center space-y-2 mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-navy-50 border border-navy-100 text-xs font-mono font-bold text-navy-900">
            <Cpu className="w-3.5 h-3.5 text-cyan-600 animate-spin-slow" />
            <span>TRACEX ANALYSIS ENGINE</span>
          </div>
          <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">
            Automated Forensic Pipeline
          </h2>
          <p className="text-xs text-slate-500 font-mono">
            Target: {wallet.substring(0, 10)}...{wallet.substring(wallet.length - 6)} • {network} • {depth} Hops
          </p>
        </div>

        {/* Dynamic Progress Bar */}
        <div className="space-y-1.5 mb-8">
          <div className="flex justify-between items-center text-xs font-mono">
            <span className="font-semibold text-slate-700">
              {isDone ? 'Forensic Analytics Complete' : `Processing Phase ${currentStep} of ${ENGINE_STEPS.length}...`}
            </span>
            <span className="font-bold text-cyan-600">{progressPercent}%</span>
          </div>
          <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
            <div
              className="h-full bg-gradient-to-r from-navy-900 via-cyan-600 to-emerald-500 transition-all duration-300 rounded-full shadow-glow-cyan"
              style={{ width: `${progressPercent}%` }}
            ></div>
          </div>
        </div>

        {/* Animated Steps List */}
        <div className="space-y-3">
          {ENGINE_STEPS.map((step) => {
            const isCompleted = step.id < currentStep || isDone;
            const isCurrent = step.id === currentStep && !isDone;
            const isPending = step.id > currentStep;

            return (
              <div
                key={step.id}
                className={`flex items-start gap-3.5 p-3 rounded-2xl border transition-all duration-300 ${
                  isCurrent
                    ? 'bg-cyan-50/70 border-cyan-300/80 shadow-subtle transform translate-x-1'
                    : isCompleted
                    ? 'bg-slate-50/60 border-slate-200/60'
                    : 'bg-transparent border-transparent opacity-40'
                }`}
              >
                <div className="flex-shrink-0 mt-0.5">
                  {isCompleted ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  ) : isCurrent ? (
                    <Loader2 className="w-5 h-5 text-cyan-600 animate-spin" />
                  ) : (
                    <div className="w-5 h-5 rounded-full border border-slate-300 flex items-center justify-center text-[10px] font-mono text-slate-400">
                      {step.id}
                    </div>
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between">
                    <p
                      className={`text-xs font-bold ${
                        isCurrent
                          ? 'text-cyan-950 font-bold'
                          : isCompleted
                          ? 'text-slate-800'
                          : 'text-slate-400'
                      }`}
                    >
                      Step {step.id}: {step.label}
                    </p>
                    {isCompleted && (
                      <span className="text-[10px] font-mono text-emerald-700 font-semibold">
                        DONE
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-slate-500 truncate mt-0.5">{step.detail}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Actions */}
        <div className="mt-8 pt-4 border-t border-slate-100 flex items-center justify-between">
          <span className="text-[11px] text-slate-400 font-mono">
            {isDone ? '✓ Intelligence ready' : 'Simulating real-time blockchain analytics...'}
          </span>
          <button
            onClick={onComplete}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:text-navy-900 bg-slate-100 hover:bg-slate-200 rounded-xl transition-all"
          >
            <FastForward className="w-3.5 h-3.5" />
            <span>Skip Demo Analysis</span>
          </button>
        </div>
      </div>
    </div>
  );
};
