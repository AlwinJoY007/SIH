import React, { useState } from 'react';
import { FundFlowGraph } from '../components/graph/FundFlowGraph';
import { GraphControls, GraphLegend, FilterType } from '../components/graph/GraphControls';
import { NodeDetailDrawer } from '../components/graph/NodeDetailDrawer';
import { WalletNode } from '../types/investigation';
import { GRAPH_NODES, CURRENT_CASE } from '../data/mockInvestigation';
import { Network, HelpCircle, ArrowRight, ShieldAlert, Sparkles } from 'lucide-react';
import { useToast } from '../components/common/Toast';

interface FundFlowViewProps {
  onNavigate: (viewId: string) => void;
  onTraceAddress: (address: string) => void;
}

export const FundFlowView: React.FC<FundFlowViewProps> = ({ onNavigate, onTraceAddress }) => {
  const { showToast } = useToast();
  const [selectedNode, setSelectedNode] = useState<WalletNode | null>(GRAPH_NODES[1]); // Default select reported wallet
  const [filter, setFilter] = useState<FilterType>('ALL');
  const [zoom, setZoom] = useState<number>(1.0);
  const [traceDepth, setTraceDepth] = useState<number>(5);

  const handleTraceFromHere = (address: string) => {
    showToast('Trace Initiated', `Tracing secondary multi-hop expansion from ${address.substring(0, 10)}...`);
    onTraceAddress(address);
  };

  const handleViewTransactions = () => {
    onNavigate('transactions');
  };

  return (
    <div className="space-y-4 max-w-7xl mx-auto pb-12 animate-fadeIn">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-mono font-semibold text-cyan-600 bg-cyan-50 px-2.5 py-0.5 rounded-full border border-cyan-200">
              WHERE • FUND MOVEMENT TOPOLOGY
            </span>
            <span className="text-xs font-mono text-slate-400">• 5 Observable Hops</span>
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Fund-Flow Investigation</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Visualize the movement of funds across connected wallet addresses.
          </p>
        </div>

        {/* Quick Jump to WHY & WHAT NEXT */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => onNavigate('why-flagged')}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold transition-colors"
          >
            <HelpCircle className="w-3.5 h-3.5 text-slate-500" />
            <span>Why Was This Flagged?</span>
          </button>
          <button
            onClick={() => onNavigate('what-next')}
            className="flex items-center gap-1.5 px-3.5 py-1.5 bg-navy-900 hover:bg-navy-800 text-white rounded-xl text-xs font-semibold shadow-sm transition-all"
          >
            <span>What Next?</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Control Bar */}
      <GraphControls
        currentFilter={filter}
        onFilterChange={setFilter}
        zoomLevel={zoom}
        onZoomIn={() => setZoom((prev) => Math.min(Number((prev + 0.15).toFixed(2)), 2.2))}
        onZoomOut={() => setZoom((prev) => Math.max(Number((prev - 0.15).toFixed(2)), 0.5))}
        onResetZoom={() => setZoom(1.0)}
        traceDepth={traceDepth}
        onDepthChange={setTraceDepth}
      />

      {/* Main Graph Viewport with Node Detail Drawer */}
      <div className="relative">
        <FundFlowGraph
          selectedNode={selectedNode}
          onSelectNode={setSelectedNode}
          filter={filter}
          zoom={zoom}
          onZoomChange={setZoom}
        />

        {/* Slide-out Drawer */}
        <NodeDetailDrawer
          node={selectedNode}
          onClose={() => setSelectedNode(null)}
          onTraceFromHere={handleTraceFromHere}
          onViewTransactions={handleViewTransactions}
        />
      </div>

      {/* Bottom Legend & Methodology Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pt-1">
        <GraphLegend />
        <div className="text-[11px] text-slate-500 font-medium flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-500"></span>
          <span>Directional arrows indicate verified on-chain transfers with ETH volumes.</span>
        </div>
      </div>
    </div>
  );
};
