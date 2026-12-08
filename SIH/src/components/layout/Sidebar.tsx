import React from 'react';
import {
  LayoutDashboard,
  FolderGit2,
  SearchCode,
  Network,
  AlertOctagon,
  HelpCircle,
  TrendingUp,
  Landmark,
  Clock3,
  FileText,
  Users,
  Award,
  Sparkles,
  Shield,
  Layers,
  FileSearch,
} from 'lucide-react';

interface SidebarProps {
  currentView: string;
  onNavigate: (viewId: string) => void;
}

interface NavItem {
  id: string;
  label: string;
  icon: React.ElementType;
  badge?: string;
  badgeColor?: string;
  category?: string;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentView, onNavigate }) => {
  const primaryNavItems: NavItem[] = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'case-management', label: 'Investigations', icon: FolderGit2, badge: '12 Active' },
    { id: 'new-investigation', label: 'Wallet Analysis', icon: SearchCode, badge: 'New' },
    { id: 'fund-flow', label: 'Fund Flow Graph', icon: Network, badge: 'Hero' },
    { id: 'transactions', label: 'Transaction Details', icon: FileSearch },
    { id: 'risk-patterns', label: 'Risk & Patterns', icon: AlertOctagon, badge: '3 Flags', badgeColor: 'bg-red-50 text-red-700' },
    { id: 'why-flagged', label: 'Why Was This Flagged?', icon: HelpCircle },
    { id: 'what-next', label: 'What Next? (Priorities)', icon: TrendingUp, badge: '4 Leads' },
    { id: 'vasp-endpoint', label: 'Potential VASP', icon: Landmark, badge: 'Endpoint' },
    { id: 'evidence-timeline', label: 'Evidence Timeline', icon: Clock3 },
    { id: 'report', label: 'Investigation Report', icon: FileText },
  ];

  const presentationNavItems: NavItem[] = [
    { id: 'who-uses-tracex', label: 'Who Uses TRACEX?', icon: Users },
    { id: 'impact-benefits', label: 'Impact & Benefits', icon: Award },
    { id: 'philosophy', label: 'WHERE • WHY • NEXT', icon: Sparkles },
  ];

  return (
    <aside className="w-64 bg-navy-950 text-slate-300 flex flex-col h-screen sticky top-0 border-r border-navy-900 select-none no-print flex-shrink-0">
      {/* Brand Header */}
      <div className="p-5 border-b border-navy-900/80">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-500 via-navy-600 to-purple-600 flex items-center justify-center text-white shadow-glow-cyan">
            <Shield className="w-5 h-5 text-white stroke-[2.5]" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold tracking-wider text-base text-white">TRACEX</span>
              <span className="text-[9px] px-1.5 py-0.5 rounded font-mono font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                PROTOTYPE
              </span>
            </div>
            <p className="text-[10px] text-slate-400 font-medium tracking-tight">Explainable Blockchain Forensics</p>
          </div>
        </div>

        {/* SIH Hackathon Metadata Badge */}
        <div className="mt-3.5 p-2 rounded-xl bg-navy-900/90 border border-slate-800/80 text-[11px] space-y-0.5">
          <div className="flex justify-between items-center text-slate-400 font-medium">
            <span>Hackathon</span>
            <span className="text-cyan-400 font-semibold">SIH 2026</span>
          </div>
          <div className="flex justify-between items-center text-slate-400">
            <span>Problem</span>
            <span className="font-mono text-slate-300 font-medium text-[10px]">SIH26183</span>
          </div>
          <div className="flex justify-between items-center text-slate-400">
            <span>Team</span>
            <span className="text-slate-300 font-medium text-[10px]">Sixth Gear (SIH-0007)</span>
          </div>
        </div>
      </div>

      {/* Navigation Links */}
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
        {/* Core Investigation Flow */}
        <div className="space-y-1">
          <div className="px-3 pb-1 text-[10px] font-bold uppercase tracking-wider text-slate-300 font-mono">
            Investigation Workflow
          </div>
          {primaryNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all group ${
                  isActive
                    ? 'bg-cyan-500/15 text-cyan-300 font-semibold border border-cyan-500/30 shadow-sm'
                    : 'text-slate-300 hover:text-white hover:bg-navy-900/70'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <Icon
                    className={`w-4 h-4 flex-shrink-0 transition-colors ${
                      isActive ? 'text-cyan-400' : 'text-slate-400 group-hover:text-slate-200'
                    }`}
                  />
                  <span className="truncate">{item.label}</span>
                </div>
                {item.badge && (
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded font-mono font-semibold flex-shrink-0 ${
                      item.badgeColor || (isActive ? 'bg-cyan-500/20 text-cyan-300' : 'bg-navy-900 text-slate-400')
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Presentation & Philosophy */}
        <div className="space-y-1">
          <div className="px-3 pb-1 text-[10px] font-bold uppercase tracking-wider text-slate-300 font-mono">
            Platform & Impact
          </div>
          {presentationNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all group ${
                  isActive
                    ? 'bg-purple-500/15 text-purple-300 font-semibold border border-purple-500/30 shadow-sm'
                    : 'text-slate-300 hover:text-white hover:bg-navy-900/70'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <Icon
                    className={`w-4 h-4 flex-shrink-0 transition-colors ${
                      isActive ? 'text-purple-400' : 'text-slate-400 group-hover:text-slate-200'
                    }`}
                  />
                  <span className="truncate">{item.label}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Footer / Bottom Actions */}
      <div className="p-3 border-t border-navy-900 text-slate-400 text-xs space-y-1">
        <div className="px-3 py-1.5 rounded-lg bg-navy-900/60 text-[11px] flex items-center justify-between">
          <span className="text-slate-400">Simulation Status</span>
          <span className="inline-flex items-center gap-1 text-emerald-400 font-mono text-[10px]">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
            SYNCED
          </span>
        </div>
        <div className="px-3 py-1 text-[10px] text-slate-300 leading-tight">
          Designed for Cybercrime Units & Digital Forensic Agencies
        </div>
      </div>
    </aside>
  );
};
