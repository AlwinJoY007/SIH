import React from 'react';
import { Shield, Bell, UserCheck, Play, Sparkles } from 'lucide-react';
import { CURRENT_CASE } from '../../data/mockInvestigation';
import { DemoBanner } from '../common/DemoBanner';
import { useToast } from '../common/Toast';

interface TopbarProps {
  currentViewTitle: string;
  activeCaseId?: string;
  onOpenDemoBar: () => void;
  isDemoBarOpen: boolean;
}

export const Topbar: React.FC<TopbarProps> = ({
  currentViewTitle,
  activeCaseId = CURRENT_CASE.id,
  onOpenDemoBar,
  isDemoBarOpen,
}) => {
  const { showToast } = useToast();

  const handleNotificationClick = () => {
    showToast(
      'Investigation Alerts (3)',
      'High velocity outbound relay detected on Hop 2. Potential VASP deposit confirmed.',
      'warning'
    );
  };

  return (
    <header className="h-16 bg-white/90 backdrop-blur-md border-b border-slate-200/80 px-6 flex items-center justify-between sticky top-0 z-30 shadow-subtle no-print">
      {/* Left: View Title & Active Case */}
      <div className="flex items-center gap-4">
        <div>
          <h1 className="text-base font-bold text-slate-900 tracking-tight flex items-center gap-2">
            {currentViewTitle}
          </h1>
        </div>

        {activeCaseId && (
          <div className="hidden sm:flex items-center gap-2 px-2.5 py-1 bg-navy-50 border border-navy-100 rounded-lg text-xs font-mono text-navy-800">
            <span className="w-1.5 h-1.5 rounded-full bg-navy-600"></span>
            <span className="font-semibold text-slate-500">CASE:</span>
            <span className="font-bold text-navy-900">{activeCaseId}</span>
          </div>
        )}
      </div>

      {/* Right: Actions, Demo Mode Badge & Profile */}
      <div className="flex items-center gap-3">
        {/* Guided Demo Launch Button */}
        <button
          onClick={onOpenDemoBar}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all shadow-subtle ${
            isDemoBarOpen
              ? 'bg-navy-900 text-cyan-400 border border-cyan-500/40 shadow-glow-cyan'
              : 'bg-gradient-to-r from-navy-900 to-navy-800 hover:from-navy-800 hover:to-navy-700 text-white'
          }`}
          title="Toggle Guided Demo Walkthrough for SIH judges"
        >
          <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
          <span className="hidden md:inline">Guided Demo Tour</span>
          <span className="md:hidden">Demo</span>
        </button>

        {/* Prototype Mode Indicator */}
        <DemoBanner />

        {/* Alerts / Notification */}
        <button
          onClick={handleNotificationClick}
          className="relative p-2 rounded-xl text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors"
          title="Case Alerts"
        >
          <Bell className="w-4 h-4" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500 ring-2 ring-white"></span>
        </button>

        {/* Investigator Avatar / Profile */}
        <div className="flex items-center gap-2.5 pl-2 border-l border-slate-200">
          <div className="w-8 h-8 rounded-xl bg-navy-100 border border-navy-200 flex items-center justify-center text-navy-900 font-bold text-xs">
            RS
          </div>
          <div className="hidden lg:block text-left">
            <div className="text-xs font-semibold text-slate-900 flex items-center gap-1">
              Insp. R. Sharma
              <UserCheck className="w-3 h-3 text-cyan-600" />
            </div>
            <div className="text-[10px] text-slate-500 font-medium">Cyber Crime Unit (CFC-04)</div>
          </div>
        </div>
      </div>
    </header>
  );
};
