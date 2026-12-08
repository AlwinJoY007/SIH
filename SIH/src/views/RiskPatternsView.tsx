import React from 'react';
import {
  AlertOctagon,
  Zap,
  Split,
  Combine,
  ShieldAlert,
  ArrowRight,
  Info,
  Clock,
  HelpCircle,
} from 'lucide-react';
import { BEHAVIOURAL_PATTERNS } from '../data/mockInvestigation';
import { PriorityBadge } from '../components/common/Badge';

interface RiskPatternsViewProps {
  onNavigate: (viewId: string) => void;
  onViewEvidenceForPattern: (patternId: string) => void;
}

export const RiskPatternsView: React.FC<RiskPatternsViewProps> = ({
  onNavigate,
  onViewEvidenceForPattern,
}) => {
  return (
    <div className="max-w-7xl mx-auto space-y-6 pb-12 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-mono font-semibold text-red-700 bg-red-50 px-2.5 py-0.5 rounded-full border border-red-200">
              BEHAVIOURAL HEURISTICS
            </span>
            <span className="text-xs font-mono text-slate-400">• Explainable Signals</span>
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            Behavioural Pattern Analysis
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Identify observable structural anomalies across multi-hop transaction topologies.
          </p>
        </div>

        <button
          onClick={() => onNavigate('why-flagged')}
          className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-navy-900 hover:bg-navy-800 text-white font-semibold text-xs shadow-sm transition-all flex-shrink-0"
        >
          <HelpCircle className="w-3.5 h-3.5 text-cyan-400" />
          <span>Why Was This Flagged?</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Prominent Summary Card: INVESTIGATION PRIORITY */}
      <div className="bg-white rounded-2xl border-2 border-red-200/80 shadow-elevated p-6 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-red-50 border border-red-200 text-red-600 flex items-center justify-center flex-shrink-0">
            <ShieldAlert className="w-7 h-7 animate-pulse" />
          </div>
          <div>
            <div className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider">
              INVESTIGATION PRIORITY
            </div>
            <div className="text-3xl font-extrabold text-red-600 tracking-tight mt-0.5">
              HIGH
            </div>
            <p className="text-xs text-slate-600 mt-1 font-medium">
              Based on observable transaction behaviour across 5 hops within a 17-minute timeframe.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs text-slate-600">
          <Info className="w-4 h-4 text-cyan-600 flex-shrink-0" />
          <span>
            Indicators reflect computational heuristics (velocity, fan-out, clustering) and do not represent automated criminal rulings.
          </span>
        </div>
      </div>

      {/* Detected Indicators Heading */}
      <div>
        <h3 className="text-base font-bold text-slate-900">Detected Indicators</h3>
        <p className="text-xs text-slate-500">
          Heuristic signals isolated for investigative review and subpoena substantiation.
        </p>
      </div>

      {/* 3 Pattern Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {BEHAVIOURAL_PATTERNS.map((pattern, idx) => {
          const Icon = idx === 0 ? Zap : idx === 1 ? Split : Combine;
          return (
            <div
              key={pattern.id}
              className="bg-white rounded-2xl border border-slate-200/90 shadow-card p-6 flex flex-col justify-between space-y-4 hover:border-slate-300 transition-all group"
            >
              <div>
                {/* Status & Severity */}
                <div className="flex items-center justify-between mb-3">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                    Status: {pattern.status}
                  </span>
                  <PriorityBadge priority={pattern.severity} />
                </div>

                {/* Pattern Icon & Title */}
                <div className="flex items-center gap-2.5 mb-2">
                  <div className="p-2 rounded-xl bg-navy-50 text-navy-900 border border-navy-100">
                    <Icon className="w-5 h-5 text-cyan-600" />
                  </div>
                  <h4 className="text-base font-bold text-slate-900 tracking-tight">
                    {pattern.title}
                  </h4>
                </div>

                {/* Description */}
                <p className="text-xs text-slate-600 leading-relaxed font-medium">
                  {pattern.description}
                </p>

                {/* Timeframe pill */}
                <div className="mt-3.5 flex items-center gap-1.5 text-[11px] font-mono text-slate-500 bg-slate-50 p-2 rounded-lg border border-slate-200">
                  <Clock className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                  <span className="truncate">{pattern.timeframe}</span>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-2 border-t border-slate-100">
                <button
                  onClick={() => onViewEvidenceForPattern(pattern.id)}
                  className="w-full py-2 px-3 rounded-xl bg-slate-50 hover:bg-navy-900 hover:text-white border border-slate-200 text-slate-700 font-semibold text-xs transition-all flex items-center justify-center gap-1.5 group-hover:border-navy-900"
                >
                  <span>View Evidence</span>
                  <ArrowRight className="w-3.5 h-3.5 text-cyan-500" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
