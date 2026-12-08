import React from 'react';
import {
  Network,
  HelpCircle,
  TrendingUp,
  ArrowRight,
  Shield,
  Sparkles,
  Zap,
  Target,
  FileCheck,
} from 'lucide-react';

interface PhilosophyViewProps {
  onNavigate: (viewId: string) => void;
}

export const PhilosophyView: React.FC<PhilosophyViewProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-16 animate-fadeIn">
      {/* Top Banner */}
      <div className="text-center space-y-3 pt-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-navy-50 border border-navy-100 text-xs font-mono font-bold text-navy-900 shadow-subtle">
          <Sparkles className="w-3.5 h-3.5 text-cyan-600" />
          <span>TRACEX CORE PRODUCT PHILOSOPHY</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
          Explainable Blockchain Investigation
        </h2>
        <p className="text-sm text-slate-500 max-w-2xl mx-auto leading-relaxed">
          Standard blockchain explorers show raw transaction hashes. TRACEX transforms noisy cryptographic ledger activity into an actionable, court-ready investigation trail.
        </p>
      </div>

      {/* The 3 Core Pillars: WHERE -> WHY -> WHAT NEXT */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
        {/* CARD 1: WHERE */}
        <div
          onClick={() => onNavigate('fund-flow')}
          className="bg-white rounded-3xl border border-slate-200/90 shadow-card p-6 md:p-8 flex flex-col justify-between space-y-6 hover:border-cyan-500/80 hover:shadow-glow-cyan transition-all cursor-pointer group"
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-cyan-600 uppercase tracking-widest">
                STAGE 01
              </span>
              <div className="w-10 h-10 rounded-2xl bg-cyan-50 text-cyan-700 flex items-center justify-center">
                <Network className="w-5 h-5" />
              </div>
            </div>

            <h3 className="text-2xl font-extrabold text-slate-900 mt-4 tracking-tight">
              WHERE.
            </h3>
            <p className="text-sm font-bold text-cyan-800 mt-1">
              "Where did the funds go?"
            </p>

            <p className="text-xs text-slate-600 leading-relaxed mt-3 font-medium">
              Multi-hop topological fund flow graph tracking observable transfers across 5 hops from victim source to final exit gates.
            </p>

            {/* Visual Graphic Representation */}
            <div className="mt-6 p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
              <div className="flex items-center justify-between text-[11px] font-mono text-slate-500">
                <span>Victim (0x52A...)</span>
                <span>→</span>
                <span>Suspect (0x71C...)</span>
              </div>
              <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                <div className="w-4/5 h-full bg-cyan-500 rounded-full animate-flow-dash"></div>
              </div>
              <div className="flex items-center justify-between text-[10px] text-cyan-700 font-semibold pt-1">
                <span>Directional Graph Map</span>
                <span>5 Observable Hops</span>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-cyan-700 group-hover:text-cyan-900">
            <span>Explore Fund-Flow Graph</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>

        {/* CARD 2: WHY */}
        <div
          onClick={() => onNavigate('why-flagged')}
          className="bg-white rounded-3xl border border-slate-200/90 shadow-card p-6 md:p-8 flex flex-col justify-between space-y-6 hover:border-red-500/80 hover:shadow-glow-red transition-all cursor-pointer group"
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-red-600 uppercase tracking-widest">
                STAGE 02
              </span>
              <div className="w-10 h-10 rounded-2xl bg-red-50 text-red-700 flex items-center justify-center">
                <HelpCircle className="w-5 h-5" />
              </div>
            </div>

            <h3 className="text-2xl font-extrabold text-slate-900 mt-4 tracking-tight">
              WHY.
            </h3>
            <p className="text-sm font-bold text-red-700 mt-1">
              "Why does the movement matter?"
            </p>

            <p className="text-xs text-slate-600 leading-relaxed mt-3 font-medium">
              Transparent, explainable causal breakdown: Observed Activity → Behavioural Pattern (rapid relay, fan-out splitting, pooling) → Forensic Significance.
            </p>

            {/* Visual Graphic Representation */}
            <div className="mt-6 p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
              <div className="flex items-center justify-between text-[11px] font-mono text-slate-700">
                <span className="font-semibold text-red-600">Rapid Relay</span>
                <span className="text-[10px] bg-red-100 text-red-700 px-1.5 py-0.5 rounded">180s</span>
              </div>
              <div className="flex items-center justify-between text-[11px] font-mono text-slate-700">
                <span className="font-semibold text-amber-600">Fan-out Splitting</span>
                <span className="text-[10px] bg-amber-100 text-amber-700 px-1.5 py-0.5 rounded">3 Leaves</span>
              </div>
              <div className="flex items-center justify-between text-[10px] text-red-700 font-semibold pt-1">
                <span>3 Explainable Indicators</span>
                <span>High Priority</span>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-red-700 group-hover:text-red-900">
            <span>Read Explainable Analysis</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>

        {/* CARD 3: WHAT NEXT */}
        <div
          onClick={() => onNavigate('what-next')}
          className="bg-white rounded-3xl border border-slate-200/90 shadow-card p-6 md:p-8 flex flex-col justify-between space-y-6 hover:border-purple-500/80 hover:shadow-glow-purple transition-all cursor-pointer group"
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-purple-600 uppercase tracking-widest">
                STAGE 03
              </span>
              <div className="w-10 h-10 rounded-2xl bg-purple-50 text-purple-700 flex items-center justify-center">
                <TrendingUp className="w-5 h-5" />
              </div>
            </div>

            <h3 className="text-2xl font-extrabold text-slate-900 mt-4 tracking-tight">
              WHAT NEXT.
            </h3>
            <p className="text-sm font-bold text-purple-800 mt-1">
              "What should investigators examine?"
            </p>

            <p className="text-xs text-slate-600 leading-relaxed mt-3 font-medium">
              Ranked, actionable leads with direct operational guidance: which intermediary to trace, which transaction to subpoena, and which VASP hot wallet to freeze.
            </p>

            {/* Visual Graphic Representation */}
            <div className="mt-6 p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
              <div className="flex items-center justify-between text-[11px] font-mono text-slate-700">
                <span className="font-semibold text-navy-900">#01 Wallet B</span>
                <span className="text-[10px] text-purple-700 font-bold">Trace Target</span>
              </div>
              <div className="flex items-center justify-between text-[11px] font-mono text-slate-700">
                <span className="font-semibold text-navy-900">#04 Potential VASP</span>
                <span className="text-[10px] text-purple-700 font-bold">Preserve Notice</span>
              </div>
              <div className="flex items-center justify-between text-[10px] text-purple-700 font-semibold pt-1">
                <span>Ranked Triage Queue</span>
                <span>Actionable CTAs</span>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-purple-700 group-hover:text-purple-900">
            <span>View Prioritized Leads</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </div>

      {/* Tagline Footer Card */}
      <div className="p-8 bg-gradient-to-r from-navy-950 via-navy-900 to-navy-850 rounded-3xl text-white text-center space-y-3 shadow-elevated border border-navy-800">
        <div className="text-xs font-mono font-bold uppercase tracking-widest text-cyan-400">
          Smart India Hackathon 2026 • Team Sixth Gear (SIH-0007)
        </div>
        <p className="text-xl md:text-2xl font-extrabold tracking-tight max-w-3xl mx-auto">
          "TRACEX transforms complex blockchain activity into an actionable investigation trail."
        </p>
        <p className="text-xs text-slate-400 font-medium">
          Tracing Crypto. Explaining Fraud. Building Evidence.
        </p>
      </div>
    </div>
  );
};
