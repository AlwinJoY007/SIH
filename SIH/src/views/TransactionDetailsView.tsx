import React, { useState } from 'react';
import { GRAPH_EDGES, GRAPH_NODES } from '../data/mockInvestigation';
import { FlowEdge } from '../types/investigation';
import {
  FileSearch,
  ArrowRight,
  ExternalLink,
  Copy,
  Check,
  X,
  AlertTriangle,
  Network,
  Clock,
  Layers,
  ArrowDownLeft,
} from 'lucide-react';
import { useToast } from '../components/common/Toast';

interface TransactionDetailsViewProps {
  onNavigate: (viewId: string) => void;
  onHighlightInGraph: (edgeId: string) => void;
}

export const TransactionDetailsView: React.FC<TransactionDetailsViewProps> = ({
  onNavigate,
  onHighlightInGraph,
}) => {
  const { showToast } = useToast();
  const [selectedTx, setSelectedTx] = useState<FlowEdge | null>(GRAPH_EDGES[1]);
  const [copiedHash, setCopiedHash] = useState<string | null>(null);

  const handleCopy = (hash: string) => {
    navigator.clipboard?.writeText?.(hash);
    setCopiedHash(hash);
    showToast('Hash Copied', `${hash.substring(0, 10)}... copied to clipboard.`);
    setTimeout(() => setCopiedHash(null), 2000);
  };

  const getNodeLabel = (id: string) => {
    const n = GRAPH_NODES.find((node) => node.id === id);
    return n ? n.label : id;
  };

  const getNodeAddress = (id: string) => {
    const n = GRAPH_NODES.find((node) => node.id === id);
    return n ? n.address : id;
  };

  const handleViewInGraph = (tx: FlowEdge) => {
    onHighlightInGraph(tx.id);
    onNavigate('fund-flow');
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12 animate-fadeIn relative">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-mono font-semibold text-cyan-600 bg-cyan-50 px-2.5 py-0.5 rounded-full border border-cyan-200">
              LEDGER AUDIT LOG
            </span>
            <span className="text-xs font-mono text-slate-400">• Case TRX-2026-001</span>
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Transaction Activity</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Cryptographic ledger entries with automated forensic indicator tagging.
          </p>
        </div>

        <button
          onClick={() => onNavigate('fund-flow')}
          className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-navy-900 hover:bg-navy-800 text-white font-semibold text-xs transition-all shadow-subtle flex-shrink-0"
        >
          <Network className="w-3.5 h-3.5 text-cyan-400" />
          <span>Switch to Graph View</span>
        </button>
      </div>

      {/* Transaction Table */}
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-card overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/60">
          <div className="text-xs font-bold text-slate-700">
            Observable Flow Transactions ({GRAPH_EDGES.length})
          </div>
          <span className="text-[11px] text-slate-400 font-mono">
            Click row to open forensic detail drawer
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-100 uppercase text-[10px] tracking-wider">
              <tr>
                <th className="py-3 px-4">Transaction ID</th>
                <th className="py-3 px-4">From</th>
                <th className="py-3 px-4">To</th>
                <th className="py-3 px-4">Amount</th>
                <th className="py-3 px-4">Timestamp</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Indicator</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
              {GRAPH_EDGES.map((tx) => {
                const isSelected = selectedTx?.id === tx.id;
                return (
                  <tr
                    key={tx.id}
                    onClick={() => setSelectedTx(tx)}
                    className={`cursor-pointer transition-colors ${
                      isSelected ? 'bg-cyan-50/70' : 'hover:bg-slate-50'
                    }`}
                  >
                    <td className="py-3.5 px-4">
                      <span className="font-mono text-xs font-bold text-navy-900">
                        {tx.txHash.substring(0, 10)}...{tx.txHash.substring(tx.txHash.length - 4)}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="font-mono text-[11px] text-slate-800">
                        {getNodeLabel(tx.from)}
                      </div>
                      <div className="font-mono text-[10px] text-slate-400">
                        {getNodeAddress(tx.from).substring(0, 6)}...
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="font-mono text-[11px] text-slate-800">
                        {getNodeLabel(tx.to)}
                      </div>
                      <div className="font-mono text-[10px] text-slate-400">
                        {getNodeAddress(tx.to).substring(0, 6)}...
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="font-mono font-bold text-slate-900">
                        {tx.amountETH.toFixed(2)} ETH
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-slate-500 font-mono">{tx.timestamp}</td>
                    <td className="py-3.5 px-4">
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                        Completed
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      {tx.indicator === 'RAPID' ? (
                        <span className="inline-flex items-center gap-1 text-[10px] font-extrabold text-ruby-700 bg-ruby-50 px-2 py-0.5 rounded border border-ruby-200 animate-pulse">
                          RAPID RELAY
                        </span>
                      ) : tx.indicator === 'SPLIT' ? (
                        <span className="inline-flex items-center gap-1 text-[10px] font-extrabold text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                          SPLIT FAN-OUT
                        </span>
                      ) : tx.indicator === 'ENDPOINT_DEPOSIT' ? (
                        <span className="inline-flex items-center gap-1 text-[10px] font-extrabold text-purple-700 bg-purple-50 px-2 py-0.5 rounded border border-purple-200">
                          POTENTIAL VASP
                        </span>
                      ) : (
                        <span className="text-slate-400 font-mono">—</span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleViewInGraph(tx);
                        }}
                        className="p-1.5 rounded-lg bg-slate-100 hover:bg-navy-900 hover:text-white text-slate-600 transition-colors"
                        title="View in Fund Flow Graph"
                      >
                        <Network className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Slide-out Transaction Detail Drawer */}
      {selectedTx && (
        <div className="fixed top-20 right-6 bottom-6 w-96 bg-white/95 backdrop-blur-md rounded-2xl border border-slate-200 shadow-elevated z-40 flex flex-col animate-slideLeft overflow-hidden">
          <div className="p-4 border-b border-slate-100 flex items-start justify-between bg-slate-50">
            <div>
              <div className="text-[10px] font-mono text-cyan-600 font-bold uppercase tracking-wider">
                TRANSACTION DETAILS
              </div>
              <h3 className="text-sm font-bold text-slate-900 mt-0.5">
                {selectedTx.amountETH.toFixed(2)} ETH Transfer
              </h3>
            </div>
            <button
              onClick={() => setSelectedTx(null)}
              className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/60"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-4 flex-1 overflow-y-auto space-y-4 text-xs">
            {/* Hash */}
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
              <span className="text-[10px] font-bold text-slate-400 uppercase">Transaction Hash</span>
              <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-slate-800 break-all bg-white p-2 rounded-lg border border-slate-200">
                <span>{selectedTx.txHash}</span>
                <button
                  onClick={() => handleCopy(selectedTx.txHash)}
                  className="p-1 text-slate-400 hover:text-navy-900 flex-shrink-0"
                >
                  {copiedHash === selectedTx.txHash ? (
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            </div>

            {/* Sender & Receiver */}
            <div className="space-y-2">
              <div className="p-3 rounded-xl border border-slate-200 bg-white">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Sender (From)</span>
                <div className="font-bold text-slate-900 mt-0.5">{getNodeLabel(selectedTx.from)}</div>
                <div className="font-mono text-[10px] text-slate-500 break-all">
                  {getNodeAddress(selectedTx.from)}
                </div>
              </div>

              <div className="p-3 rounded-xl border border-slate-200 bg-white">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Receiver (To)</span>
                <div className="font-bold text-slate-900 mt-0.5">{getNodeLabel(selectedTx.to)}</div>
                <div className="font-mono text-[10px] text-slate-500 break-all">
                  {getNodeAddress(selectedTx.to)}
                </div>
              </div>
            </div>

            {/* Block & Timestamp */}
            <div className="grid grid-cols-2 gap-2 text-[11px]">
              <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-200">
                <span className="text-slate-400 block text-[10px]">Block Height</span>
                <span className="font-mono font-bold text-slate-800">#{selectedTx.blockNumber}</span>
              </div>
              <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-200">
                <span className="text-slate-400 block text-[10px]">Timestamp</span>
                <span className="font-mono font-bold text-slate-800">{selectedTx.timestamp}</span>
              </div>
            </div>

            {/* Indicator Details */}
            {selectedTx.indicatorLabel && (
              <div className="p-3 bg-amber-50/80 rounded-xl border border-amber-200 text-amber-900 space-y-1">
                <div className="flex items-center gap-1.5 font-bold">
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                  <span>Observed Pattern Flag</span>
                </div>
                <p className="text-xs">{selectedTx.indicatorLabel}</p>
              </div>
            )}
          </div>

          <div className="p-4 border-t border-slate-100 bg-slate-50">
            <button
              onClick={() => handleViewInGraph(selectedTx)}
              className="w-full py-2.5 px-4 rounded-xl bg-navy-900 hover:bg-navy-800 text-white font-semibold text-xs shadow-sm flex items-center justify-center gap-2"
            >
              <Network className="w-4 h-4 text-cyan-400" />
              <span>VIEW IN FUND FLOW</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
