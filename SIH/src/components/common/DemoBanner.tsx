import React, { useState } from 'react';
import { AlertTriangle, ShieldCheck, Info, X } from 'lucide-react';

export const DemoBanner: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 text-xs font-medium transition-all shadow-subtle group"
        title="Click to view SIH Prototype & Demo Data Disclaimers"
      >
        <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
        <span className="font-semibold tracking-wide">PROTOTYPE MODE</span>
        <span className="text-amber-600/70 text-[10px] uppercase font-mono hidden sm:inline">• SIMULATED DATA</span>
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-2xl shadow-elevated border border-slate-200 max-w-lg w-full p-6 space-y-4 animate-scaleUp">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-600">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">TRACEX Prototype Notice</h3>
                  <p className="text-xs font-medium text-slate-500">Smart India Hackathon 2026 • SIH26183</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-700 space-y-2 leading-relaxed">
              <p className="font-semibold text-slate-900">
                This demonstration uses simulated blockchain transaction data to illustrate the intended investigation workflow.
              </p>
              <p>
                Real blockchain data sources, live node synchronization, and automated ML forensics will be integrated in the full implementation phase.
              </p>
            </div>

            <div className="space-y-2 text-xs text-slate-600">
              <div className="flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                <span>
                  <strong>Non-Custodial & Non-Defamatory:</strong> Wallet addresses, hashes, and cluster labels are simulated for demonstration purposes and do not represent real persons or confirmed judicial rulings.
                </span>
              </div>
              <div className="flex items-start gap-2">
                <Info className="w-4 h-4 text-cyan-600 flex-shrink-0 mt-0.5" />
                <span>
                  <strong>Investigator Decision Support:</strong> Indicators and heuristics provide explainable triage leads for human forensic officers rather than automated legal determination.
                </span>
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                onClick={() => setIsOpen(false)}
                className="px-4 py-2 bg-navy-900 hover:bg-navy-800 text-white rounded-xl text-xs font-semibold shadow-sm transition-all"
              >
                Acknowledge & Continue Demo
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
