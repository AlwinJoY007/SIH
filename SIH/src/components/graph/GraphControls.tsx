import React from 'react';
import { ZoomIn, ZoomOut, RotateCcw, Filter, Eye, Layers } from 'lucide-react';

export type FilterType = 'ALL' | 'REPORTED' | 'CONNECTED' | 'PRIORITY' | 'VASP';

interface GraphControlsProps {
  currentFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  zoomLevel: number;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onResetZoom: () => void;
  traceDepth: number;
  onDepthChange: (depth: number) => void;
}

export const GraphControls: React.FC<GraphControlsProps> = ({
  currentFilter,
  onFilterChange,
  zoomLevel,
  onZoomIn,
  onZoomOut,
  onResetZoom,
  traceDepth,
  onDepthChange,
}) => {
  const filterOptions: { id: FilterType; label: string }[] = [
    { id: 'ALL', label: 'All Wallets (8)' },
    { id: 'REPORTED', label: 'Reported Suspect' },
    { id: 'PRIORITY', label: 'Priority Leads (3)' },
    { id: 'VASP', label: 'Potential VASP' },
    { id: 'CONNECTED', label: 'Intermediates' },
  ];

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 p-3 bg-white/90 backdrop-blur-md rounded-2xl border border-slate-200/90 shadow-subtle text-xs select-none">
      {/* Filters */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
        <div className="flex items-center gap-1 text-slate-500 font-medium mr-1.5">
          <Filter className="w-3.5 h-3.5 text-slate-400" />
          <span>Filter:</span>
        </div>
        {filterOptions.map((opt) => (
          <button
            key={opt.id}
            onClick={() => onFilterChange(opt.id)}
            className={`px-2.5 py-1 rounded-xl font-medium transition-all text-xs whitespace-nowrap ${
              currentFilter === opt.id
                ? 'bg-navy-900 text-white font-semibold shadow-sm'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {/* Controls & Depth */}
      <div className="flex items-center gap-3">
        {/* Trace Depth Selector */}
        <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl border border-slate-200">
          <span className="text-[11px] font-medium text-slate-500 pl-1">Depth:</span>
          {[3, 5, 7].map((d) => (
            <button
              key={d}
              onClick={() => onDepthChange(d)}
              className={`px-2 py-0.5 rounded-lg text-xs font-mono font-semibold transition-all ${
                traceDepth === d
                  ? 'bg-white text-navy-900 shadow-subtle'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              {d} Hops
            </button>
          ))}
        </div>

        {/* Zoom Controls */}
        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200">
          <button
            onClick={onZoomOut}
            className="p-1 rounded-lg text-slate-600 hover:bg-white hover:text-slate-900 transition-colors"
            title="Zoom Out"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <span className="font-mono text-slate-600 px-1 text-[11px] min-w-[36px] text-center">
            {Math.round(zoomLevel * 100)}%
          </span>
          <button
            onClick={onZoomIn}
            className="p-1 rounded-lg text-slate-600 hover:bg-white hover:text-slate-900 transition-colors"
            title="Zoom In"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button
            onClick={onResetZoom}
            className="p-1 rounded-lg text-slate-500 hover:bg-white hover:text-navy-900 transition-colors ml-0.5"
            title="Reset View"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export const GraphLegend: React.FC = () => {
  return (
    <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-600 bg-white/90 backdrop-blur-md px-3 py-2 rounded-xl border border-slate-200/90 shadow-subtle">
      <div className="flex items-center gap-1.5">
        <span className="w-3 h-3 rounded-full bg-red-600 ring-2 ring-red-200 flex-shrink-0"></span>
        <span className="font-semibold text-slate-800">Reported Suspect</span>
      </div>
      <div className="flex items-center gap-1.5">
        <span className="w-3 h-3 rounded-full bg-cyan-600 ring-2 ring-cyan-200 flex-shrink-0"></span>
        <span>Connected Wallet</span>
      </div>
      <div className="flex items-center gap-1.5">
        <span className="w-3 h-3 rounded-full bg-amber-500 ring-2 ring-amber-200 flex-shrink-0"></span>
        <span className="font-semibold text-amber-900">Priority Lead</span>
      </div>
      <div className="flex items-center gap-1.5">
        <span className="w-3 h-3 rounded-full bg-purple-600 ring-2 ring-purple-200 flex-shrink-0"></span>
        <span className="font-semibold text-purple-900">POTENTIAL VASP</span>
      </div>
      <div className="flex items-center gap-1.5 border-l border-slate-200 pl-3">
        <span className="w-5 h-0.5 bg-red-500 border-dashed border-t border-red-500"></span>
        <span className="text-red-700 font-medium">Suspicious Fast Path</span>
      </div>
    </div>
  );
};
