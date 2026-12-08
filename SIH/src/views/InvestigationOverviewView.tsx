import React from 'react';
import {
  Network,
  AlertOctagon,
  Landmark,
  Clock3,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Share2,
  FileText,
  Copy,
  TrendingUp,
  Compass,
} from 'lucide-react';
import { CURRENT_CASE } from '../data/mockInvestigation';
import { StatusBadge, PriorityBadge } from '../components/common/Badge';
import { useToast } from '../components/common/Toast';

interface InvestigationOverviewViewProps {
  onNavigate: (viewId: string) => void;
}

export const InvestigationOverviewView: React.FC<InvestigationOverviewViewProps> = ({ onNavigate }) => {
  const { showToast } = useToast();

  const handleCopyWallet = () => {
    navigator.clipboard?.writeText?.(CURRENT_CASE.reportedWallet);
    showToast('Copied Address', 'Reported suspect wallet address copied to clipboard.');
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 pb-12 animate-fadeIn">
      {/* Header Banner */}
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-card p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-mono font-bold text-slate-500">CASE ID:</span>
            <span className="text-xs font-mono font-extrabold text-navy-900 bg-navy-50 px-2 py-0.5 rounded border border-navy-100">
              {CURRENT_CASE.id}
            </span>
            <StatusBadge status={CURRENT_CASE.status} />
            <PriorityBadge priority={CURRENT_CASE.priority} />
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Investigation Overview</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Automated multi-hop intelligence generated for cybercrime taskforce review.
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={() => onNavigate('report')}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs transition-colors shadow-subtle"
          >
            <FileText className="w-3.5 h-3.5 text-slate-600" />
            <span>Generate Report</span>
          </button>
          <button
            onClick={() => onNavigate('fund-flow')}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-navy-900 hover:bg-navy-800 text-white font-semibold text-xs transition-all shadow-elevated"
          >
            <Network className="w-3.5 h-3.5 text-cyan-400" />
            <span>Open Fund-Flow Graph</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Top 6 Summary Data Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {/* Metric 1 */}
        <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-subtle">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
            REPORTED WALLET
          </span>
          <div className="mt-1 flex items-center justify-between">
            <span className="font-mono text-xs font-bold text-navy-900 truncate">
              {CURRENT_CASE.reportedWallet.substring(0, 6)}...{CURRENT_CASE.reportedWallet.substring(CURRENT_CASE.reportedWallet.length - 4)}
            </span>
            <button
              onClick={handleCopyWallet}
              className="text-slate-400 hover:text-navy-900 p-0.5"
              title="Copy wallet"
            >
              <Copy className="w-3 h-3" />
            </button>
          </div>
          <span className="text-[10px] text-ruby-600 font-medium">Suspect Target</span>
        </div>

        {/* Metric 2 */}
        <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-subtle">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">NETWORK</span>
          <div className="mt-1 font-bold text-xs text-slate-900 flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-cyan-500"></span>
            <span>{CURRENT_CASE.network}</span>
          </div>
          <span className="text-[10px] text-slate-400 font-mono">EVM Layer 1</span>
        </div>

        {/* Metric 3 */}
        <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-subtle">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">TRACE DEPTH</span>
          <div className="mt-1 font-mono text-base font-extrabold text-slate-900">
            {CURRENT_CASE.traceDepth} <span className="text-xs font-normal text-slate-500">HOPS</span>
          </div>
          <span className="text-[10px] text-emerald-600 font-medium">Full Chain Traced</span>
        </div>

        {/* Metric 4 */}
        <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-subtle">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
            TRANSACTIONS ANALYZED
          </span>
          <div className="mt-1 font-mono text-base font-extrabold text-slate-900">
            {CURRENT_CASE.transactionsAnalyzed.toLocaleString()}
          </div>
          <span className="text-[10px] text-slate-400 font-mono">100% Parsed</span>
        </div>

        {/* Metric 5 */}
        <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-subtle">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
            CONNECTED WALLETS
          </span>
          <div className="mt-1 font-mono text-base font-extrabold text-slate-900">
            {CURRENT_CASE.connectedWallets}
          </div>
          <span className="text-[10px] text-cyan-700 font-medium">Cluster Resolved</span>
        </div>

        {/* Metric 6 */}
        <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-subtle">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
            PRIORITY LEADS
          </span>
          <div className="mt-1 font-mono text-base font-extrabold text-ruby-600">
            {CURRENT_CASE.priorityLeads}
          </div>
          <span className="text-[10px] text-ruby-600 font-medium font-mono">Urgent Triage</span>
        </div>
      </div>

      {/* 4 Major Signal Pillar Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Card 1: Fund Flow */}
        <div
          onClick={() => onNavigate('fund-flow')}
          className="bg-white rounded-2xl border border-slate-200/90 shadow-card p-6 hover:border-cyan-500/60 hover:shadow-glow-cyan transition-all cursor-pointer group"
        >
          <div className="flex items-start justify-between">
            <div className="p-3 rounded-xl bg-cyan-50 text-cyan-700 border border-cyan-100">
              <Network className="w-6 h-6" />
            </div>
            <span className="text-xs font-semibold text-cyan-700 group-hover:translate-x-1 transition-transform flex items-center gap-1">
              View Graph <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </div>
          <div className="mt-4">
            <span className="text-xs font-bold font-mono text-cyan-600 uppercase tracking-wider">
              PILLAR 01 • WHERE
            </span>
            <h3 className="text-lg font-bold text-slate-900 mt-0.5">FUND FLOW</h3>
            <p className="text-sm text-slate-600 mt-1 font-medium">
              Funds traced across 5 observable hops
            </p>
            <p className="text-xs text-slate-400 mt-2">
              Visualizes 2.50 ETH transit from victim-reported origin through multi-hop fan-out and consolidation.
            </p>
          </div>
        </div>

        {/* Card 2: Pattern Analysis */}
        <div
          onClick={() => onNavigate('risk-patterns')}
          className="bg-white rounded-2xl border border-slate-200/90 shadow-card p-6 hover:border-red-500/60 hover:shadow-glow-red transition-all cursor-pointer group"
        >
          <div className="flex items-start justify-between">
            <div className="p-3 rounded-xl bg-red-50 text-red-700 border border-red-100">
              <AlertOctagon className="w-6 h-6" />
            </div>
            <span className="text-xs font-semibold text-red-700 group-hover:translate-x-1 transition-transform flex items-center gap-1">
              View Flags <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </div>
          <div className="mt-4">
            <span className="text-xs font-bold font-mono text-red-600 uppercase tracking-wider">
              PILLAR 02 • WHY
            </span>
            <h3 className="text-lg font-bold text-slate-900 mt-0.5">PATTERN ANALYSIS</h3>
            <p className="text-sm text-slate-600 mt-1 font-medium">
              3 behavioural indicators detected
            </p>
            <p className="text-xs text-slate-400 mt-2">
              Rapid relay (180s), fan-out splitting into 3 addresses, and re-convergence pooling prior to off-ramp.
            </p>
          </div>
        </div>

        {/* Card 3: VASP Touchpoints */}
        <div
          onClick={() => onNavigate('vasp-endpoint')}
          className="bg-white rounded-2xl border border-slate-200/90 shadow-card p-6 hover:border-purple-500/60 transition-all cursor-pointer group"
        >
          <div className="flex items-start justify-between">
            <div className="p-3 rounded-xl bg-purple-50 text-purple-700 border border-purple-100">
              <Landmark className="w-6 h-6" />
            </div>
            <span className="text-xs font-semibold text-purple-700 group-hover:translate-x-1 transition-transform flex items-center gap-1">
              View Endpoint <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </div>
          <div className="mt-4">
            <span className="text-xs font-bold font-mono text-purple-600 uppercase tracking-wider">
              PILLAR 03 • TARGET
            </span>
            <h3 className="text-lg font-bold text-slate-900 mt-0.5">VASP TOUCHPOINTS</h3>
            <p className="text-sm text-slate-600 mt-1 font-medium">
              2 potential service endpoints
            </p>
            <p className="text-xs text-slate-400 mt-2">
              Observable flow terminates at a potential exchange gateway suitable for immediate preservation notices.
            </p>
          </div>
        </div>

        {/* Card 4: Evidence */}
        <div
          onClick={() => onNavigate('evidence-timeline')}
          className="bg-white rounded-2xl border border-slate-200/90 shadow-card p-6 hover:border-emerald-500/60 transition-all cursor-pointer group"
        >
          <div className="flex items-start justify-between">
            <div className="p-3 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-100">
              <Clock3 className="w-6 h-6" />
            </div>
            <span className="text-xs font-semibold text-emerald-700 group-hover:translate-x-1 transition-transform flex items-center gap-1">
              View Timeline <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </div>
          <div className="mt-4">
            <span className="text-xs font-bold font-mono text-emerald-600 uppercase tracking-wider">
              PILLAR 04 • EVIDENCE
            </span>
            <h3 className="text-lg font-bold text-slate-900 mt-0.5">EVIDENCE</h3>
            <p className="text-sm text-slate-600 mt-1 font-medium">
              24 evidence-linked events
            </p>
            <p className="text-xs text-slate-400 mt-2">
              Chronological cryptographic log linking each block height, timestamp, and transfer to forensic hashes.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
