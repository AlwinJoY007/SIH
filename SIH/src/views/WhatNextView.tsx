import React from 'react';
import {
  TrendingUp,
  ArrowRight,
  ShieldCheck,
  SearchCode,
  Landmark,
  FileSearch,
  ExternalLink,
  Target,
} from 'lucide-react';
import { PRIORITY_LEADS } from '../data/mockInvestigation';
import { PriorityBadge } from '../components/common/Badge';

interface WhatNextViewProps {
  onNavigate: (viewId: string) => void;
  onSelectLead: (lead: typeof PRIORITY_LEADS[0]) => void;
}

export const WhatNextView: React.FC<WhatNextViewProps> = ({ onNavigate, onSelectLead }) => {
  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-12 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-mono font-semibold text-cyan-600 bg-cyan-50 px-2.5 py-0.5 rounded-full border border-cyan-200">
              ACTIONABLE TRIAGE INTELLIGENCE
            </span>
            <span className="text-xs font-mono text-slate-400">• Step 3 of Philosophy</span>
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">What Next?</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Prioritized investigation targets ranked by forensic significance and intervention urgency.
          </p>
        </div>

        <button
          onClick={() => onNavigate('vasp-endpoint')}
          className="flex items-center gap-1.5 px-4 py-2 bg-navy-900 hover:bg-navy-800 text-white rounded-xl text-xs font-bold shadow-sm transition-all flex-shrink-0"
        >
          <Landmark className="w-3.5 h-3.5 text-cyan-400" />
          <span>Examine Potential VASP</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Concept Callout */}
      <div className="p-4 bg-navy-950 rounded-2xl text-white border border-navy-800 flex items-center justify-between shadow-card">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-bold">
            <Target className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-cyan-300 font-mono uppercase">
              Investigative Decision Guidance
            </h4>
            <p className="text-xs text-slate-300">
              Instead of sifting through hundreds of raw addresses, focus immediate inquiry on these prioritized nodes.
            </p>
          </div>
        </div>
      </div>

      {/* Ranked Leads List */}
      <div className="space-y-4">
        {PRIORITY_LEADS.map((lead) => (
          <div
            key={lead.rank}
            className="bg-white rounded-2xl border border-slate-200/90 shadow-card p-5 md:p-6 flex flex-col md:flex-row md:items-center justify-between gap-5 hover:border-slate-300 hover:shadow-elevated transition-all group"
          >
            {/* Rank Number & Target Info */}
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-navy-50 border border-navy-100 flex items-center justify-center font-mono font-extrabold text-navy-900 text-lg group-hover:bg-cyan-50 group-hover:text-cyan-800 transition-colors flex-shrink-0">
                {lead.rank}
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="text-base font-bold text-slate-900">{lead.targetTitle}</h3>
                  <span className="text-[10px] font-mono text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                    {lead.targetType}
                  </span>
                  <PriorityBadge priority={lead.priority} />
                </div>

                <div className="font-mono text-xs text-slate-500 break-all">
                  {lead.targetAddress}
                </div>

                <p className="text-xs text-slate-700 pt-1 font-medium leading-relaxed">
                  <strong className="text-slate-900">Reason: </strong>
                  {lead.reason}
                </p>
              </div>
            </div>

            {/* Action CTA Button */}
            <div className="flex-shrink-0">
              <button
                onClick={() => onSelectLead(lead)}
                className="w-full md:w-auto px-5 py-2.5 rounded-xl bg-navy-900 hover:bg-navy-800 text-white text-xs font-bold transition-all shadow-subtle hover:shadow-glow-cyan flex items-center justify-center gap-2"
              >
                <span>{lead.actionLabel}</span>
                <ArrowRight className="w-3.5 h-3.5 text-cyan-400" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
