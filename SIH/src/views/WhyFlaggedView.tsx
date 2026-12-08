import React from 'react';
import {
  HelpCircle,
  ArrowDown,
  ShieldCheck,
  AlertTriangle,
  ArrowRight,
  TrendingUp,
  Eye,
  FileCheck,
} from 'lucide-react';
import { WHY_FLAGGED_STEPS } from '../data/mockInvestigation';

interface WhyFlaggedViewProps {
  onNavigate: (viewId: string) => void;
}

export const WhyFlaggedView: React.FC<WhyFlaggedViewProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-12 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-mono font-semibold text-cyan-600 bg-cyan-50 px-2.5 py-0.5 rounded-full border border-cyan-200">
              EXPLAINABLE FORENSIC REASONING
            </span>
            <span className="text-xs font-mono text-slate-400">• Transparent Heuristics</span>
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            WHY WAS THIS FLAGGED?
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Transparent breakdown decomposing raw blockchain movement into causal investigative significance.
          </p>
        </div>

        <button
          onClick={() => onNavigate('what-next')}
          className="flex items-center gap-1.5 px-4 py-2 bg-navy-900 hover:bg-navy-800 text-white rounded-xl text-xs font-bold shadow-sm transition-all flex-shrink-0"
        >
          <span>Explore "What Next?"</span>
          <ArrowRight className="w-3.5 h-3.5 text-cyan-400" />
        </button>
      </div>

      {/* Mandatory Regulatory & Forensic Disclaimer Card */}
      <div className="p-4 bg-amber-50/90 rounded-2xl border border-amber-300/80 shadow-subtle flex items-start gap-3.5 text-xs text-amber-950">
        <div className="p-2 rounded-xl bg-amber-100 text-amber-800 flex-shrink-0 mt-0.5">
          <AlertTriangle className="w-4 h-4" />
        </div>
        <div>
          <h4 className="font-bold text-amber-900 mb-0.5 uppercase tracking-wide text-[11px] font-mono">
            Mandatory Investigative Disclaimer
          </h4>
          <p className="leading-relaxed">
            <strong>Suspicious activity does not establish fraud or identify a person.</strong> TRACEX provides explainable investigation leads for human forensic officers and legal review under applicable legal standards.
          </p>
        </div>
      </div>

      {/* Visual Explanation Chains */}
      <div className="space-y-6">
        {WHY_FLAGGED_STEPS.map((chain) => (
          <div
            key={chain.id}
            className="bg-white rounded-3xl border border-slate-200/90 shadow-card p-6 md:p-8 space-y-4 hover:border-slate-300 transition-all"
          >
            {/* Header of Chain */}
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <span className="w-7 h-7 rounded-lg bg-navy-900 text-cyan-400 font-mono font-bold text-xs flex items-center justify-center">
                  {chain.chainNumber}
                </span>
                <h3 className="text-base font-bold text-slate-900">{chain.title}</h3>
              </div>
              <span className="text-[11px] font-semibold text-red-700 bg-red-50 border border-red-200 px-2.5 py-0.5 rounded-full">
                HIGH RELEVANCE
              </span>
            </div>

            {/* 3-Tier Visual Flow: Observed Activity -> Behavioural Pattern -> Significance */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 relative pt-2">
              {/* Box 1: Observed Activity */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/90 space-y-2 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-bold font-mono text-slate-400 uppercase tracking-wider block">
                    01 • OBSERVED ACTIVITY
                  </span>
                  <p className="text-xs text-slate-800 font-medium mt-2 leading-relaxed">
                    {chain.observedActivity}
                  </p>
                </div>
                <div className="pt-3 text-[10px] font-mono text-cyan-700 font-semibold flex items-center gap-1">
                  <Eye className="w-3.5 h-3.5" />
                  <span>On-chain Raw Event</span>
                </div>
              </div>

              {/* Box 2: Behavioural Pattern */}
              <div className="p-4 rounded-2xl bg-cyan-50/60 border border-cyan-200/80 space-y-2 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-bold font-mono text-cyan-700 uppercase tracking-wider block">
                    02 • BEHAVIOURAL PATTERN
                  </span>
                  <p className="text-xs text-slate-900 font-medium mt-2 leading-relaxed">
                    {chain.behaviouralPattern}
                  </p>
                </div>
                <div className="pt-3 text-[10px] font-mono text-cyan-800 font-semibold flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-cyan-600" />
                  <span>Automated Heuristic</span>
                </div>
              </div>

              {/* Box 3: Investigation Significance */}
              <div className="p-4 rounded-2xl bg-purple-50/60 border border-purple-200/80 space-y-2 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-bold font-mono text-purple-700 uppercase tracking-wider block">
                    03 • INVESTIGATION SIGNIFICANCE
                  </span>
                  <p className="text-xs text-slate-900 font-medium mt-2 leading-relaxed">
                    {chain.investigationSignificance}
                  </p>
                </div>
                <div className="pt-3 text-[10px] font-mono text-purple-800 font-semibold flex items-center gap-1">
                  <FileCheck className="w-3.5 h-3.5 text-purple-600" />
                  <span>Actionable Evidence Lead</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
