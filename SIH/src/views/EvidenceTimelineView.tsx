import React from 'react';
import {
  Clock3,
  ArrowRight,
  Network,
  ShieldCheck,
  Zap,
  Split,
  Combine,
  Landmark,
  Copy,
  ExternalLink,
} from 'lucide-react';
import { TIMELINE_EVENTS } from '../data/mockInvestigation';
import { useToast } from '../components/common/Toast';

interface EvidenceTimelineViewProps {
  onNavigate: (viewId: string) => void;
  onSelectEventInGraph: (nodeId: string) => void;
}

export const EvidenceTimelineView: React.FC<EvidenceTimelineViewProps> = ({
  onNavigate,
  onSelectEventInGraph,
}) => {
  const { showToast } = useToast();

  const handleCopy = (hash: string) => {
    navigator.clipboard?.writeText?.(hash);
    showToast('Hash Copied', `${hash} copied to clipboard.`);
  };

  const handleInspectInGraph = (nodeId: string) => {
    onSelectEventInGraph(nodeId);
    onNavigate('fund-flow');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-mono font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
              CHRONOLOGICAL RECONSTRUCTION
            </span>
            <span className="text-xs font-mono text-slate-400">• 17 Minutes Forensic Window</span>
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Evidence Timeline</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Sequential progression of observable blockchain transfers from victim report to service endpoint.
          </p>
        </div>

        <button
          onClick={() => onNavigate('report')}
          className="flex items-center gap-1.5 px-4 py-2 bg-navy-900 hover:bg-navy-800 text-white rounded-xl text-xs font-bold shadow-sm transition-all flex-shrink-0"
        >
          <span>Generate Official Report</span>
          <ArrowRight className="w-3.5 h-3.5 text-cyan-400" />
        </button>
      </div>

      {/* Vertical Timeline Card */}
      <div className="bg-white rounded-3xl border border-slate-200/90 shadow-card p-6 md:p-8">
        <div className="relative border-l-2 border-slate-200 ml-4 md:ml-6 space-y-8 pl-6 md:pl-8">
          {TIMELINE_EVENTS.map((item, index) => {
            const isHigh = item.severity === 'HIGH';
            const isVasp = item.severity === 'MEDIUM';

            return (
              <div key={item.id} className="relative group">
                {/* Timeline Dot Icon */}
                <div
                  className={`absolute -left-[35px] md:-left-[43px] top-0 w-8 h-8 rounded-full border-4 border-white flex items-center justify-center shadow-subtle ${
                    isHigh
                      ? 'bg-red-600 text-white'
                      : isVasp
                      ? 'bg-purple-600 text-white'
                      : 'bg-navy-900 text-cyan-400'
                  }`}
                >
                  <Clock3 className="w-3.5 h-3.5" />
                </div>

                {/* Event Card */}
                <div className="bg-slate-50/80 hover:bg-slate-50 rounded-2xl border border-slate-200/90 p-5 space-y-3 transition-all hover:border-slate-300 hover:shadow-subtle">
                  {/* Top Bar: Time & Behaviour Tag */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-extrabold text-navy-900 bg-white px-2.5 py-1 rounded-lg border border-slate-200 shadow-subtle">
                        {item.timeUTC} UTC
                      </span>
                      <span
                        className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded ${
                          isHigh
                            ? 'bg-red-100 text-red-700'
                            : isVasp
                            ? 'bg-purple-100 text-purple-700'
                            : 'bg-cyan-100 text-cyan-800'
                        }`}
                      >
                        {item.behaviourTag}
                      </span>
                    </div>

                    <span className="font-mono text-xs font-bold text-slate-900">
                      {item.amountETH.toFixed(2)} ETH
                    </span>
                  </div>

                  {/* Title & Description */}
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">{item.title}</h4>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  {/* Wallet & Hash Metadata Bar */}
                  <div className="pt-2 border-t border-slate-200/60 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-500">
                    <div className="flex items-center gap-3">
                      <span>
                        Wallet: <strong className="text-slate-800">{item.wallet}</strong>
                      </span>
                      <span>
                        Tx: <strong className="text-slate-800">{item.txHash}</strong>
                      </span>
                    </div>

                    <button
                      onClick={() => handleInspectInGraph(item.graphNodeId)}
                      className="inline-flex items-center gap-1 text-xs font-sans font-semibold text-cyan-700 hover:text-navy-900 transition-colors"
                    >
                      <Network className="w-3.5 h-3.5" />
                      <span>View in Fund-Flow Graph</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
