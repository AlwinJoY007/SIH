import React from 'react';
import {
  Landmark,
  ArrowRight,
  ShieldCheck,
  AlertTriangle,
  FileText,
  Network,
  Copy,
  Plus,
  ArrowDownLeft,
  ArrowUpRight,
  Clock,
  Sparkles,
} from 'lucide-react';
import { VASP_ENDPOINT } from '../data/mockInvestigation';
import { useToast } from '../components/common/Toast';

interface VaspEndpointViewProps {
  onNavigate: (viewId: string) => void;
}

export const VaspEndpointView: React.FC<VaspEndpointViewProps> = ({ onNavigate }) => {
  const { showToast } = useToast();

  const handleCopy = () => {
    navigator.clipboard?.writeText?.(VASP_ENDPOINT.address);
    showToast('Address Copied', 'Potential VASP endpoint address copied.');
  };

  const handleAddToInvestigation = () => {
    showToast('Saved to Case File', 'Endpoint tagged for formal Section 91 CrPC Preservation Notice.');
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-12 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-mono font-semibold text-purple-700 bg-purple-50 px-2.5 py-0.5 rounded-full border border-purple-200">
              SERVICE ENDPOINT FORENSICS
            </span>
            <span className="text-xs font-mono text-slate-400">• SIH26183 Core Target</span>
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            Potential Service Endpoint
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Real-time identification of cryptocurrency exchange gateways from victim-reported suspect flows.
          </p>
        </div>

        <button
          onClick={() => onNavigate('evidence-timeline')}
          className="flex items-center gap-1.5 px-4 py-2 bg-navy-900 hover:bg-navy-800 text-white rounded-xl text-xs font-bold shadow-sm transition-all flex-shrink-0"
        >
          <span>Examine Evidence Timeline</span>
          <ArrowRight className="w-3.5 h-3.5 text-cyan-400" />
        </button>
      </div>

      {/* Main Endpoint Intelligence Card */}
      <div className="bg-white rounded-3xl border border-slate-200/90 shadow-card p-6 md:p-8 space-y-6">
        {/* Top Identification Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-purple-50 border border-purple-200 text-purple-700 flex items-center justify-center flex-shrink-0">
              <Landmark className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold text-purple-700 bg-purple-100/70 px-2.5 py-0.5 rounded-full border border-purple-300">
                  {VASP_ENDPOINT.label}
                </span>
                <span className="text-xs text-slate-400 font-mono font-medium">
                  Cluster Confidence: 94.2%
                </span>
              </div>
              <h3 className="text-xl font-extrabold text-slate-900 mt-1">
                {VASP_ENDPOINT.name}
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleAddToInvestigation}
              className="px-4 py-2 rounded-xl bg-purple-50 hover:bg-purple-100 text-purple-700 border border-purple-200 font-semibold text-xs transition-colors flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Add to Investigation</span>
            </button>
            <button
              onClick={() => onNavigate('fund-flow')}
              className="px-4 py-2 rounded-xl bg-navy-900 hover:bg-navy-800 text-white font-semibold text-xs transition-colors flex items-center gap-1.5 shadow-sm"
            >
              <Network className="w-4 h-4 text-cyan-400" />
              <span>View Fund Path</span>
            </button>
          </div>
        </div>

        {/* Address Banner */}
        <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-1.5">
          <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
            <span>Observable Hot-Wallet Deposit Address</span>
            <span className="font-mono text-[11px] text-purple-700 bg-purple-50 px-2 py-0.5 rounded border border-purple-200">
              Terminal Hop #5
            </span>
          </div>
          <div className="flex items-center justify-between gap-3 font-mono text-xs sm:text-sm text-slate-900 break-all bg-white p-3 rounded-xl border border-slate-200">
            <span>{VASP_ENDPOINT.address}</span>
            <button
              onClick={handleCopy}
              className="p-1 text-slate-400 hover:text-navy-900 flex-shrink-0"
              title="Copy Address"
            >
              <Copy className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 4 Metric Boxes */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-subtle">
            <span className="text-[10px] font-bold text-slate-400 uppercase">Observed Interactions</span>
            <div className="mt-1 font-mono text-xl font-bold text-slate-900">
              {VASP_ENDPOINT.observedInteractions}
            </div>
            <span className="text-[11px] text-slate-400">Within Trace Scope</span>
          </div>

          <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-subtle">
            <span className="text-[10px] font-bold text-slate-400 uppercase">Incoming Value</span>
            <div className="mt-1 font-mono text-xl font-bold text-emerald-600">
              {VASP_ENDPOINT.incomingValueETH.toFixed(1)} <span className="text-xs text-slate-500 font-normal">ETH</span>
            </div>
            <span className="text-[11px] text-slate-400">Cumulative Inflow</span>
          </div>

          <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-subtle">
            <span className="text-[10px] font-bold text-slate-400 uppercase">Outgoing Value</span>
            <div className="mt-1 font-mono text-xl font-bold text-slate-900">
              {VASP_ENDPOINT.outgoingValueETH.toFixed(1)} <span className="text-xs text-slate-500 font-normal">ETH</span>
            </div>
            <span className="text-[11px] text-slate-400">Hot Wallet Forwarding</span>
          </div>

          <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-subtle">
            <span className="text-[10px] font-bold text-slate-400 uppercase">Last Observed Activity</span>
            <div className="mt-1 font-mono text-xs font-bold text-purple-700">
              {VASP_ENDPOINT.lastObserved}
            </div>
            <span className="text-[11px] text-slate-400 font-mono">10:47 UTC Terminal</span>
          </div>
        </div>

        {/* "Why It Matters" Section */}
        <div className="p-5 rounded-2xl bg-purple-50/60 border border-purple-200/80 space-y-2">
          <div className="flex items-center gap-2 text-purple-950 font-bold text-sm">
            <Sparkles className="w-4 h-4 text-purple-600" />
            <span>Why This Endpoint Matters</span>
          </div>
          <p className="text-xs text-slate-700 leading-relaxed font-medium">
            {VASP_ENDPOINT.whyItMatters}
          </p>
        </div>

        {/* Recommended Legal Action Callout */}
        <div className="p-5 rounded-2xl bg-navy-50 border border-navy-100 space-y-2">
          <div className="text-xs font-bold font-mono text-navy-900 uppercase tracking-wider">
            Operational Recommendation for Taskforce
          </div>
          <p className="text-xs text-slate-700 leading-relaxed">
            {VASP_ENDPOINT.recommendedAction}
          </p>
        </div>
      </div>
    </div>
  );
};
