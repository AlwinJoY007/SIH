import React, { useState, useRef, useEffect } from 'react';
import { GRAPH_NODES, GRAPH_EDGES } from '../../data/mockInvestigation';
import { WalletNode, FlowEdge } from '../../types/investigation';
import { FilterType } from './GraphControls';
import { Shield, Sparkles, AlertTriangle, ArrowRight, CornerDownRight } from 'lucide-react';

interface FundFlowGraphProps {
  selectedNode: WalletNode | null;
  onSelectNode: (node: WalletNode | null) => void;
  filter: FilterType;
  zoom: number;
  onZoomChange: (newZoom: number) => void;
  highlightedEdgeId?: string | null;
}

export const FundFlowGraph: React.FC<FundFlowGraphProps> = ({
  selectedNode,
  onSelectNode,
  filter,
  zoom,
  onZoomChange,
  highlightedEdgeId,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 50, y: 150 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [hoveredNode, setHoveredNode] = useState<WalletNode | null>(null);
  const [animationStage, setAnimationStage] = useState(3); // 1: reported, 2: connected, 3: full edges

  // Sequential appearance animation on mount
  useEffect(() => {
    setAnimationStage(1);
    const t1 = setTimeout(() => setAnimationStage(2), 600);
    const t2 = setTimeout(() => setAnimationStage(3), 1200);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  // Pan interaction
  const handleMouseDown = (e: React.MouseEvent) => {
    // Only drag if clicking background, not node
    if ((e.target as HTMLElement).tagName === 'svg' || (e.target as HTMLElement).id === 'graph-canvas') {
      setIsDragging(true);
      setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      setPan({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y,
      });
    }
  };

  const handleMouseUp = () => setIsDragging(false);

  // Wheel zoom
  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    const zoomFactor = e.deltaY < 0 ? 1.08 : 0.92;
    const newZoom = Math.min(Math.max(zoom * zoomFactor, 0.5), 2.2);
    onZoomChange(Number(newZoom.toFixed(2)));
  };

  // Node filtering
  const isNodeVisible = (node: WalletNode) => {
    if (filter === 'ALL') return true;
    if (filter === 'REPORTED') return node.role === 'REPORTED_SUSPECT';
    if (filter === 'PRIORITY') return node.priority === 'HIGH';
    if (filter === 'VASP') return node.role === 'POTENTIAL_VASP';
    if (filter === 'CONNECTED') return node.role === 'INTERMEDIATE';
    return true;
  };

  // Node position helper
  const getNode = (id: string) => GRAPH_NODES.find((n) => n.id === id);

  return (
    <div
      ref={containerRef}
      id="graph-canvas"
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onWheel={handleWheel}
      className={`relative w-full h-[540px] rounded-2xl bg-gradient-to-br from-[#F8FAFC] via-[#F1F5F9] to-[#E2E8F0] border border-slate-200 overflow-hidden select-none cursor-${
        isDragging ? 'grabbing' : 'grab'
      }`}
    >
      {/* Background grid pattern */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-40">
        <defs>
          <pattern id="grid-pattern" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#94A3B8" strokeWidth="0.5" strokeDasharray="2,2" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid-pattern)" />
      </svg>

      {/* Main Transform Layer */}
      <svg
        className="w-full h-full"
        style={{
          transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
          transformOrigin: '0 0',
          transition: isDragging ? 'none' : 'transform 0.15s ease-out',
        }}
      >
        <defs>
          {/* Arrowhead markers */}
          <marker id="arrow-normal" markerWidth="8" markerHeight="8" refX="28" refY="4" orient="auto">
            <path d="M 0 0 L 8 4 L 0 8 z" fill="#64748B" />
          </marker>
          <marker id="arrow-rapid" markerWidth="9" markerHeight="9" refX="29" refY="4.5" orient="auto">
            <path d="M 0 0 L 9 4.5 L 0 9 z" fill="#E11D48" />
          </marker>
          <marker id="arrow-split" markerWidth="9" markerHeight="9" refX="29" refY="4.5" orient="auto">
            <path d="M 0 0 L 9 4.5 L 0 9 z" fill="#D97706" />
          </marker>
          <marker id="arrow-vasp" markerWidth="9" markerHeight="9" refX="30" refY="4.5" orient="auto">
            <path d="M 0 0 L 9 4.5 L 0 9 z" fill="#7C3AED" />
          </marker>
        </defs>

        {/* 1. EDGES */}
        {animationStage >= 2 &&
          GRAPH_EDGES.map((edge) => {
            const source = getNode(edge.from);
            const target = getNode(edge.to);
            if (!source || !target) return null;
            if (!isNodeVisible(source) && !isNodeVisible(target)) return null;

            const isHighlighted = highlightedEdgeId === edge.id;
            const isRapid = edge.indicator === 'RAPID';
            const isSplit = edge.indicator === 'SPLIT';
            const isVasp = edge.indicator === 'ENDPOINT_DEPOSIT';

            let strokeColor = '#94A3B8';
            let markerId = 'url(#arrow-normal)';
            let strokeDashClass = 'animate-flow-dash';

            if (isRapid) {
              strokeColor = '#E11D48';
              markerId = 'url(#arrow-rapid)';
              strokeDashClass = 'animate-flow-fast';
            } else if (isSplit) {
              strokeColor = '#D97706';
              markerId = 'url(#arrow-split)';
              strokeDashClass = 'animate-flow-dash';
            } else if (isVasp) {
              strokeColor = '#7C3AED';
              markerId = 'url(#arrow-vasp)';
              strokeDashClass = 'animate-flow-dash';
            }

            // Calculate midpoint for badge
            const midX = (source.x + target.x) / 2;
            const midY = (source.y + target.y) / 2 - (source.y === target.y ? 14 : 0);

            // Path curve
            const dx = target.x - source.x;
            const dy = target.y - source.y;
            const pathData =
              Math.abs(dy) > 20
                ? `M ${source.x} ${source.y} C ${source.x + dx * 0.5} ${source.y}, ${source.x + dx * 0.5} ${target.y}, ${target.x} ${target.y}`
                : `M ${source.x} ${source.y} L ${target.x} ${target.y}`;

            return (
              <g key={edge.id} className="transition-all duration-300">
                {/* Background path for hover detection */}
                <path d={pathData} fill="none" stroke="transparent" strokeWidth="20" />

                {/* Visible animated line */}
                <path
                  d={pathData}
                  fill="none"
                  stroke={strokeColor}
                  strokeWidth={isHighlighted || isRapid ? 3.5 : 2.5}
                  markerEnd={markerId}
                  className={strokeDashClass}
                />

                {/* Edge Label Badge */}
                <g transform={`translate(${midX}, ${midY})`} className="pointer-events-none">
                  <rect
                    x="-42"
                    y="-11"
                    width="84"
                    height="20"
                    rx="6"
                    fill="#FFFFFF"
                    stroke={strokeColor}
                    strokeWidth="1.2"
                    className="shadow-sm"
                  />
                  <text
                    x="0"
                    y="3"
                    textAnchor="middle"
                    fill="#0F172A"
                    fontSize="9.5"
                    fontFamily="JetBrains Mono, monospace"
                    fontWeight="600"
                  >
                    {edge.amountETH.toFixed(2)} ETH
                  </text>
                  {/* Timestamp below */}
                  <text
                    x="0"
                    y="18"
                    textAnchor="middle"
                    fill="#64748B"
                    fontSize="8.5"
                    fontFamily="Inter, sans-serif"
                    fontWeight="500"
                  >
                    {edge.timestamp}
                  </text>
                </g>
              </g>
            );
          })}

        {/* 2. NODES */}
        {GRAPH_NODES.map((node, index) => {
          if (!isNodeVisible(node)) return null;

          // Animation staggering
          if (animationStage === 1 && node.role !== 'REPORTED_SUSPECT' && node.role !== 'VICTIM') {
            return null;
          }

          const isSelected = selectedNode?.id === node.id;
          const isSuspect = node.role === 'REPORTED_SUSPECT';
          const isVasp = node.role === 'POTENTIAL_VASP';
          const isPriority = node.priority === 'HIGH' && !isSuspect;
          const isVictim = node.role === 'VICTIM';

          let haloColor = 'border-slate-300';
          let ringColor = '#64748B';
          let nodeBg = '#FFFFFF';
          let badgeText = `HOP ${node.hopLevel}`;

          if (isSuspect) {
            ringColor = '#E11D48';
            badgeText = 'SUSPECT';
          } else if (isVasp) {
            ringColor = '#7C3AED';
            badgeText = 'POTENTIAL VASP';
          } else if (isPriority) {
            ringColor = '#D97706';
            badgeText = 'LEAD';
          } else if (isVictim) {
            ringColor = '#0891B2';
            badgeText = 'VICTIM';
          }

          return (
            <g
              key={node.id}
              transform={`translate(${node.x}, ${node.y})`}
              onClick={(e) => {
                e.stopPropagation();
                onSelectNode(node);
              }}
              onMouseEnter={() => setHoveredNode(node)}
              onMouseLeave={() => setHoveredNode(null)}
              className="cursor-pointer transition-transform duration-200 hover:scale-105"
            >
              {/* Outer pulsing ring for suspect / priority / VASP */}
              {(isSuspect || isPriority) && (
                <circle
                  r="34"
                  fill="none"
                  stroke={ringColor}
                  strokeWidth="2"
                  className="animate-ping-slow opacity-40"
                />
              )}

              {isVasp && (
                <circle
                  r="38"
                  fill="none"
                  stroke="#7C3AED"
                  strokeWidth="2"
                  className="animate-ping-slow opacity-40"
                />
              )}

              {/* Selection Ring */}
              {isSelected && (
                <circle
                  r="36"
                  fill="none"
                  stroke="#06B6D4"
                  strokeWidth="3"
                  strokeDasharray="4,4"
                  className="animate-spin-slow"
                />
              )}

              {/* Outer Base Circle */}
              <circle
                r={isVasp ? 30 : isSuspect ? 28 : 24}
                fill={nodeBg}
                stroke={ringColor}
                strokeWidth={isSuspect || isVasp ? 3.5 : 2.5}
                className="shadow-elevated transition-colors"
              />

              {/* Inner Node Icon or Monogram */}
              {isSuspect ? (
                <g transform="translate(-10, -10)" pointerEvents="none">
                  <path
                    d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"
                    fill="#E11D48"
                    transform="scale(0.85)"
                  />
                  <circle cx="10" cy="10" r="3" fill="#FFFFFF" />
                </g>
              ) : isVasp ? (
                <g transform="translate(-10, -10)" pointerEvents="none">
                  <rect x="2" y="2" width="16" height="16" rx="3" fill="#7C3AED" />
                  <path d="M4 14h12M4 10h12M4 6h12" stroke="#FFFFFF" strokeWidth="1.5" />
                </g>
              ) : isPriority ? (
                <circle r="12" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.5" pointerEvents="none" />
              ) : (
                <circle r="9" fill="#F1F5F9" stroke="#94A3B8" strokeWidth="1" pointerEvents="none" />
              )}

              {/* Node Title Label (Above or Below) */}
              <text
                x="0"
                y={isVasp ? 48 : 42}
                textAnchor="middle"
                fill="#0F172A"
                fontSize="11.5"
                fontFamily="Inter, sans-serif"
                fontWeight="700"
                className="pointer-events-none drop-shadow-sm"
              >
                {node.label}
              </text>

              {/* Address substring (Below Title) */}
              <text
                x="0"
                y={isVasp ? 61 : 55}
                textAnchor="middle"
                fill="#64748B"
                fontSize="9.5"
                fontFamily="JetBrains Mono, monospace"
                className="pointer-events-none"
              >
                {node.address.substring(0, 6)}...{node.address.substring(node.address.length - 4)}
              </text>

              {/* Top Badge (Role / Hop) */}
              <g transform={`translate(0, -${isVasp ? 38 : 34})`} className="pointer-events-none">
                <rect
                  x="-36"
                  y="-8"
                  width="72"
                  height="16"
                  rx="8"
                  fill={isSuspect ? '#FFE4E6' : isVasp ? '#EDE9FE' : isPriority ? '#FEF3C7' : '#F1F5F9'}
                  stroke={ringColor}
                  strokeWidth="1"
                />
                <text
                  x="0"
                  y="3.5"
                  textAnchor="middle"
                  fill={isSuspect ? '#9F1239' : isVasp ? '#5B21B6' : isPriority ? '#92400E' : '#475569'}
                  fontSize="8.5"
                  fontFamily="Inter, sans-serif"
                  fontWeight="700"
                  letterSpacing="0.5"
                >
                  {badgeText}
                </text>
              </g>
            </g>
          );
        })}
      </svg>

      {/* Floating Info Pill on Hover */}
      {hoveredNode && !selectedNode && (
        <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md p-3 rounded-xl border border-slate-200 shadow-elevated pointer-events-none text-xs space-y-1 animate-fadeIn">
          <div className="flex items-center gap-1.5 font-bold text-slate-900">
            <span>{hoveredNode.label}</span>
            <span className="font-mono text-[10px] text-cyan-600 bg-cyan-50 px-1.5 py-0.5 rounded">
              HOP {hoveredNode.hopLevel}
            </span>
          </div>
          <div className="font-mono text-slate-500 text-[11px]">{hoveredNode.address}</div>
          <div className="flex gap-3 text-slate-600 pt-1 font-mono text-[11px]">
            <span>In: {hoveredNode.incomingETH} ETH</span>
            <span>Out: {hoveredNode.outgoingETH} ETH</span>
            <span>Tx: {hoveredNode.txCount}</span>
          </div>
        </div>
      )}

      {/* Instructions watermark */}
      <div className="absolute bottom-3 left-4 text-[11px] text-slate-500 pointer-events-none font-medium bg-white/80 backdrop-blur-sm px-2.5 py-1 rounded-lg border border-slate-200/80">
        💡 Drag canvas to pan • Scroll to zoom • Click any wallet node for forensic drill-down
      </div>
    </div>
  );
};
