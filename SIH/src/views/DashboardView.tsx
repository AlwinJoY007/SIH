import React from 'react';
import {
  FolderKanban,
  Wallet,
  Compass,
  Landmark,
  Plus,
  ArrowRight,
  ShieldCheck,
  TrendingUp,
  FileSearch,
} from 'lucide-react';
import { RECENT_CASES } from '../data/mockInvestigation';
import { StatusBadge, PriorityBadge } from '../components/common/Badge';

interface DashboardViewProps {
  onNavigate: (viewId: string) => void;
  onSelectCase: (caseId: string) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({ onNavigate, onSelectCase }) => {
  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12 animate-fadeIn">
      {/* Header & Main CTA */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-mono font-semibold text-cyan-600 bg-cyan-50 px-2.5 py-0.5 rounded-full border border-cyan-200">
              CYBERCRIME INVESTIGATION CONSOLE
            </span>
            <span className="text-xs font-mono text-slate-400">• SIH26183</span>
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Investigation Dashboard</h2>
          <p className="text-sm text-slate-500 mt-0.5">
            Monitor cryptocurrency investigations and analyze reported wallet activity.
          </p>
        </div>

        <button
          onClick={() => onNavigate('new-investigation')}
          className="flex items-center gap-2 px-5 py-2.5 bg-navy-900 hover:bg-navy-800 text-white rounded-xl font-bold text-xs shadow-elevated hover:shadow-glow-cyan transition-all transform active:scale-95 flex-shrink-0"
        >
          <Plus className="w-4 h-4 text-cyan-400" />
          <span>+ NEW INVESTIGATION</span>
        </button>
      </div>

      {/* Top 4 Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1 */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-card hover:border-slate-300 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              ACTIVE INVESTIGATIONS
            </span>
            <div className="w-9 h-9 rounded-xl bg-navy-50 text-navy-800 flex items-center justify-center">
              <FolderKanban className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-slate-900 font-mono">12</span>
            <span className="text-xs font-medium text-emerald-600 flex items-center">
              <TrendingUp className="w-3 h-3 mr-0.5" /> +3 this week
            </span>
          </div>
          <p className="text-[11px] text-slate-400 mt-1 font-mono">Simulated Demo Cases</p>
        </div>

        {/* Card 2 */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-card hover:border-slate-300 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              WALLETS ANALYZED
            </span>
            <div className="w-9 h-9 rounded-xl bg-cyan-50 text-cyan-800 flex items-center justify-center">
              <Wallet className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-slate-900 font-mono">248</span>
            <span className="text-xs font-medium text-slate-500">Across 5 Hops</span>
          </div>
          <p className="text-[11px] text-slate-400 mt-1 font-mono">Simulated Ledger Hops</p>
        </div>

        {/* Card 3 */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-card hover:border-slate-300 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              PRIORITY LEADS
            </span>
            <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-800 flex items-center justify-center">
              <Compass className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-amber-600 font-mono">37</span>
            <span className="text-xs font-medium text-amber-700 bg-amber-50 px-1.5 py-0.5 rounded">Actionable</span>
          </div>
          <p className="text-[11px] text-slate-400 mt-1 font-mono">High-Heuristic Clusters</p>
        </div>

        {/* Card 4 */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-card hover:border-slate-300 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              POTENTIAL VASP TOUCHPOINTS
            </span>
            <div className="w-9 h-9 rounded-xl bg-purple-50 text-purple-800 flex items-center justify-center">
              <Landmark className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-purple-700 font-mono">9</span>
            <span className="text-xs font-medium text-purple-700 bg-purple-50 px-1.5 py-0.5 rounded">Exit Gates</span>
          </div>
          <p className="text-[11px] text-slate-400 mt-1 font-mono">Subpoena/Preservation Ready</p>
        </div>
      </div>

      {/* Featured Banner: WHERE -> WHY -> WHAT NEXT */}
      <div className="p-4 bg-gradient-to-r from-navy-950 via-navy-900 to-navy-850 rounded-2xl text-white shadow-elevated border border-navy-800 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wide">
                TRACEX PHILOSOPHY
              </span>
              <span className="text-[10px] text-slate-400 bg-navy-800 px-2 py-0.5 rounded-full">
                Explainable Investigation Trail
              </span>
            </div>
            <p className="text-xs text-slate-300 mt-0.5">
              Turn a victim-reported wallet into an explainable forensic trail:{' '}
              <strong className="text-white">WHERE did funds go?</strong> →{' '}
              <strong className="text-white">WHY is it suspicious?</strong> →{' '}
              <strong className="text-white">WHAT NEXT should be examined?</strong>
            </p>
          </div>
        </div>
        <button
          onClick={() => onNavigate('philosophy')}
          className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold text-cyan-200 border border-white/15 transition-colors flex items-center gap-1.5 flex-shrink-0"
        >
          <span>Explore Philosophy</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Recent Investigations Table */}
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-card overflow-hidden">
        <div className="p-5 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-900">Recent Investigations</h3>
            <p className="text-xs text-slate-500">
              Showing active case dossiers tracked under Cybercrime Division standards.
            </p>
          </div>
          <button
            onClick={() => onNavigate('case-management')}
            className="text-xs font-semibold text-cyan-700 hover:text-cyan-900 flex items-center gap-1 transition-colors"
          >
            <span>View All Cases (12)</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50/80 text-slate-500 font-semibold border-b border-slate-100 uppercase text-[11px] tracking-wider">
              <tr>
                <th className="py-3.5 px-5">Case ID</th>
                <th className="py-3.5 px-5">Reported Wallet</th>
                <th className="py-3.5 px-5">Network</th>
                <th className="py-3.5 px-5">Status</th>
                <th className="py-3.5 px-5">Priority</th>
                <th className="py-3.5 px-5">Last Analysis</th>
                <th className="py-3.5 px-5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
              {RECENT_CASES.map((item) => (
                <tr
                  key={item.id}
                  onClick={() => onSelectCase(item.id)}
                  className="hover:bg-slate-50/90 cursor-pointer transition-colors group"
                >
                  <td className="py-4 px-5">
                    <span className="font-mono font-bold text-navy-900 group-hover:text-cyan-600 transition-colors">
                      {item.id}
                    </span>
                  </td>
                  <td className="py-4 px-5">
                    <span className="font-mono text-slate-600 bg-slate-100 px-2 py-1 rounded">
                      {item.reportedWallet.substring(0, 8)}...{item.reportedWallet.substring(item.reportedWallet.length - 4)}
                    </span>
                  </td>
                  <td className="py-4 px-5">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-cyan-500"></span>
                      {item.network}
                    </span>
                  </td>
                  <td className="py-4 px-5">
                    <StatusBadge status={item.status} />
                  </td>
                  <td className="py-4 px-5">
                    <PriorityBadge priority={item.priority} />
                  </td>
                  <td className="py-4 px-5 text-slate-500">{item.lastUpdated}</td>
                  <td className="py-4 px-5 text-right">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectCase(item.id);
                      }}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-navy-900 hover:text-white text-slate-700 text-xs font-semibold transition-all shadow-subtle"
                    >
                      <span>Open Dossier</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
