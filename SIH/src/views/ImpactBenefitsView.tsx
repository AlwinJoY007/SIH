import React from 'react';
import {
  Award,
  Users,
  TrendingDown,
  Clock,
  ArrowRight,
  ShieldCheck,
  Zap,
  Eye,
  Target,
  FileCheck,
  CheckCircle2,
} from 'lucide-react';

interface ImpactBenefitsViewProps {
  onNavigate: (viewId: string) => void;
}

export const ImpactBenefitsView: React.FC<ImpactBenefitsViewProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-12 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-mono font-semibold text-cyan-600 bg-cyan-50 px-2.5 py-0.5 rounded-full border border-cyan-200">
              NATIONAL CYBERCRIME IMPACT
            </span>
            <span className="text-xs font-mono text-slate-400">• SIH26183 Value Proposition</span>
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            Impact & Benefits
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Measurable societal, economic, and law-enforcement operational advantages delivered by TRACEX.
          </p>
        </div>

        <button
          onClick={() => onNavigate('philosophy')}
          className="flex items-center gap-1.5 px-4 py-2 bg-navy-900 hover:bg-navy-800 text-white rounded-xl text-xs font-bold shadow-sm transition-all flex-shrink-0"
        >
          <span>WHERE • WHY • WHAT NEXT</span>
          <ArrowRight className="w-3.5 h-3.5 text-cyan-400" />
        </button>
      </div>

      {/* 4 Visual Impact Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-card hover:border-slate-300 transition-all text-center">
          <div className="w-10 h-10 mx-auto rounded-xl bg-cyan-50 text-cyan-700 flex items-center justify-center mb-3">
            <Zap className="w-5 h-5" />
          </div>
          <div className="font-mono text-2xl font-extrabold text-slate-900">85% Faster</div>
          <div className="text-xs font-bold text-slate-700 uppercase tracking-wider mt-1">
            FASTER INVESTIGATION
          </div>
          <p className="text-[11px] text-slate-400 mt-1">From hours of manual hops to automated multi-hop triage</p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-card hover:border-slate-300 transition-all text-center">
          <div className="w-10 h-10 mx-auto rounded-xl bg-purple-50 text-purple-700 flex items-center justify-center mb-3">
            <Eye className="w-5 h-5" />
          </div>
          <div className="font-mono text-2xl font-extrabold text-slate-900">100% Trace</div>
          <div className="text-xs font-bold text-slate-700 uppercase tracking-wider mt-1">
            CLEARER VISIBILITY
          </div>
          <p className="text-[11px] text-slate-400 mt-1">Intuitive visual flow maps replacing raw transaction hashes</p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-card hover:border-slate-300 transition-all text-center">
          <div className="w-10 h-10 mx-auto rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center mb-3">
            <Target className="w-5 h-5" />
          </div>
          <div className="font-mono text-2xl font-extrabold text-slate-900">Top 4 Targets</div>
          <div className="text-xs font-bold text-slate-700 uppercase tracking-wider mt-1">
            PRIORITIZED LEADS
          </div>
          <p className="text-[11px] text-slate-400 mt-1">Actionable triage ranked by velocity, splitting, and endpoints</p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-card hover:border-slate-300 transition-all text-center">
          <div className="w-10 h-10 mx-auto rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center mb-3">
            <FileCheck className="w-5 h-5" />
          </div>
          <div className="font-mono text-2xl font-extrabold text-slate-900">Court Ready</div>
          <div className="text-xs font-bold text-slate-700 uppercase tracking-wider mt-1">
            BETTER EVIDENCE
          </div>
          <p className="text-[11px] text-slate-400 mt-1">Standardized dossiers with cryptographic SHA-256 validation</p>
        </div>
      </div>

      {/* 3 Pillars: Social, Economic, Operational */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Pillar 1: Social Benefits */}
        <div className="bg-white rounded-3xl border border-slate-200/90 shadow-card p-6 md:p-8 space-y-4">
          <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
            <div className="w-10 h-10 rounded-xl bg-cyan-50 text-cyan-800 flex items-center justify-center">
              <Users className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900">SOCIAL BENEFITS</h3>
          </div>
          <ul className="space-y-3 text-xs text-slate-700 leading-relaxed font-medium">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-cyan-600 flex-shrink-0 mt-0.5" />
              <span>
                <strong>Faster response to victims:</strong> Transforms public grievances into active traces within minutes of lodging complaints.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-cyan-600 flex-shrink-0 mt-0.5" />
              <span>
                <strong>Improves confidence in investigations:</strong> Provides victims and prosecutors with transparent, explainable visual trails.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-cyan-600 flex-shrink-0 mt-0.5" />
              <span>
                <strong>Strengthens cybercrime security:</strong> Deters criminal syndicates by making complex laundering trails instantly discoverable.
              </span>
            </li>
          </ul>
        </div>

        {/* Pillar 2: Economic Benefits */}
        <div className="bg-white rounded-3xl border border-slate-200/90 shadow-card p-6 md:p-8 space-y-4">
          <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-800 flex items-center justify-center">
              <TrendingDown className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900">ECONOMIC BENEFITS</h3>
          </div>
          <ul className="space-y-3 text-xs text-slate-700 leading-relaxed font-medium">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
              <span>
                <strong>Identify and recover fraud proceeds:</strong> Pinpoints the exact exchange gateways where fiat withdrawal occurs.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
              <span>
                <strong>Limits further movement of funds:</strong> Rapid preservation notices stop layering before funds disperse permanently.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
              <span>
                <strong>Reduces financial losses:</strong> Increases the proportion of frozen suspect balances returned to rightful victim accounts.
              </span>
            </li>
          </ul>
        </div>

        {/* Pillar 3: Operational Benefits */}
        <div className="bg-white rounded-3xl border border-slate-200/90 shadow-card p-6 md:p-8 space-y-4">
          <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
            <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-800 flex items-center justify-center">
              <Award className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900">OPERATIONAL BENEFITS</h3>
          </div>
          <ul className="space-y-3 text-xs text-slate-700 leading-relaxed font-medium">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-purple-600 flex-shrink-0 mt-0.5" />
              <span>
                <strong>Reduces manual tracing effort:</strong> Automates tedious block explorer copy-pasting into cohesive graph topology.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-purple-600 flex-shrink-0 mt-0.5" />
              <span>
                <strong>Standardized investigation reports:</strong> Formatted dossiers compliant with judicial evidence standards.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-purple-600 flex-shrink-0 mt-0.5" />
              <span>
                <strong>Better exchange coordination:</strong> Direct identification of VASP touchpoints accelerates preservation orders.
              </span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};
