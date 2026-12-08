import React from 'react';
import { X, Copy, ExternalLink, ArrowDownLeft, ArrowUpRight, Clock, ShieldAlert, Sparkles, Check, GitCommit } from 'lucide-react';
import { WalletNode } from '../../types/investigation';
import { RoleBadge, PriorityBadge } from '../common/Badge';
import { useToast } from '../common/Toast';

interface NodeDetailDrawerProps {
  node: WalletNode | null;
  onClose: () => void;
  onTraceFromHere: (address: string) => void;
  onViewTransactions: () => void;
}

export const NodeDetailDrawer: React.FC<NodeDetailDrawerProps> = ({
  node,
  onClose,
  onTraceFromHere,
  onViewTransactions,
}) => {
  const { showToast } = useToast();
  const [copied, setCopied] = React.useState(false);

  if (!node) return null;

  const handleCopy = () => {
    navigator.clipboard?.writeText?.(node.address);
    setCopied(true);
    showToast('Address Copied', `${node.address.substring(0, 10)}... copied to clipboard.`);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="absolute top-4 right-4 bottom-4 w-96 bg-white/95 backdrop-blur-md rounded-2xl border border-slate-200 shadow-elevated z-30 flex flex-col animate-slideLeft overflow-hidden">
      {/* Drawer Header */}
      <div className="p-4 border-b border-slate-100 flex items-start justify-between bg-slate-50/70">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <RoleBadge role={node.role} />
            <PriorityBadge priority={node.priority} />
          </div>
          <h3 className="text-base font-bold text-slate-900">{node.label}</h3>
        </div>
        <button
          onClick={onClose}
          className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Drawer Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 text-xs">
        {/* Address Card */}
        <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-1.5">
          <div className="flex justify-between items-center text-slate-500 font-medium">
            <span>Observable Wallet Hash</span>
            <span className="font-mono text-[10px] text-cyan-600 bg-cyan-50 px-1.5 py-0.5 rounded">
              HOP {node.hopLevel}
            </span>
          </div>
          <div className="flex items-center justify-between gap-2 font-mono text-slate-800 break-all text-[11px] bg-white p-2 rounded-lg border border-slate-200">
            <span>{node.address}</span>
            <button
              onClick={handleCopy}
              className="p-1 text-slate-400 hover:text-navy-900 rounded transition-colors flex-shrink-0"
              title="Copy Address"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 gap-2.5">
          <div className="p-3 rounded-xl border border-slate-200/80 bg-white shadow-subtle">
            <div className="flex items-center gap-1.5 text-slate-500 mb-1">
              <ArrowDownLeft className="w-3.5 h-3.5 text-emerald-600" />
              <span>Incoming Value</span>
            </div>
            <div className="text-base font-bold text-slate-900 font-mono">
              {node.incomingETH.toFixed(2)} <span className="text-xs text-slate-500 font-normal">ETH</span>
            </div>
          </div>

          <div className="p-3 rounded-xl border border-slate-200/80 bg-white shadow-subtle">
            <div className="flex items-center gap-1.5 text-slate-500 mb-1">
              <ArrowUpRight className="w-3.5 h-3.5 text-ruby-600" />
              <span>Outgoing Value</span>
            </div>
            <div className="text-base font-bold text-slate-900 font-mono">
              {node.outgoingETH.toFixed(2)} <span className="text-xs text-slate-500 font-normal">ETH</span>
            </div>
          </div>

          <div className="p-3 rounded-xl border border-slate-200/80 bg-white shadow-subtle">
            <div className="flex items-center gap-1.5 text-slate-500 mb-1">
              <GitCommit className="w-3.5 h-3.5 text-cyan-600" />
              <span>Transactions</span>
            </div>
            <div className="text-base font-bold text-slate-900 font-mono">{node.txCount}</div>
          </div>

          <div className="p-3 rounded-xl border border-slate-200/80 bg-white shadow-subtle">
            <div className="flex items-center gap-1.5 text-slate-500 mb-1">
              <Clock className="w-3.5 h-3.5 text-slate-500" />
              <span>Current Balance</span>
            </div>
            <div className="text-base font-bold text-slate-900 font-mono">
              {node.balanceETH.toFixed(2)} <span className="text-xs text-slate-500 font-normal">ETH</span>
            </div>
          </div>
        </div>

        {/* Flagged Reason / Heuristic Signal */}
        {node.flaggedReason && (
          <div className="p-3.5 rounded-xl bg-amber-50/70 border border-amber-200/80 space-y-1.5">
            <div className="flex items-center gap-1.5 text-amber-800 font-bold">
              <ShieldAlert className="w-4 h-4 text-amber-600 flex-shrink-0" />
              <span>Investigation Flag Reason</span>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed">{node.flaggedReason}</p>
          </div>
        )}

        {/* Potential VASP Notice */}
        {node.isVaspEndpoint && (
          <div className="p-3.5 rounded-xl bg-purple-50 border border-purple-200 space-y-1.5">
            <div className="flex items-center gap-1.5 text-purple-900 font-bold">
              <Sparkles className="w-4 h-4 text-purple-600 flex-shrink-0" />
              <span>Potential Service Endpoint Identified</span>
            </div>
            <p className="text-xs text-purple-900/90 leading-relaxed">
              Cluster heuristic indicates deposit address linked with <strong>{node.vaspName}</strong>. Ready for formal Section 91 inquiry.
            </p>
          </div>
        )}

        {/* Timestamps */}
        <div className="space-y-1 text-slate-500 bg-slate-50 p-2.5 rounded-xl border border-slate-200">
          <div className="flex justify-between">
            <span>First Observed:</span>
            <span className="font-mono text-slate-700">{node.firstSeen}</span>
          </div>
          <div className="flex justify-between">
            <span>Last Activity:</span>
            <span className="font-mono text-slate-700">{node.lastSeen}</span>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="p-4 border-t border-slate-100 bg-slate-50 flex gap-2">
        <button
          onClick={onViewTransactions}
          className="flex-1 py-2 px-3 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 font-semibold text-xs transition-colors shadow-subtle"
        >
          VIEW TRANSACTIONS
        </button>
        <button
          onClick={() => onTraceFromHere(node.address)}
          className="flex-1 py-2 px-3 rounded-xl bg-navy-900 hover:bg-navy-800 text-white font-semibold text-xs transition-colors shadow-sm flex items-center justify-center gap-1.5"
        >
          <ExternalLink className="w-3.5 h-3.5" />
          TRACE FROM HERE
        </button>
      </div>
    </div>
  );
};
