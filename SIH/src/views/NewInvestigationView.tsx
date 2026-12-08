import React, { useState } from 'react';
import {
  SearchCode,
  ShieldAlert,
  Sliders,
  CheckSquare,
  Square,
  ArrowRight,
  Info,
  Sparkles,
  HelpCircle,
  Copy,
} from 'lucide-react';
import { CURRENT_CASE } from '../data/mockInvestigation';
import { useToast } from '../components/common/Toast';

interface NewInvestigationViewProps {
  onStartAnalysis: (config: {
    wallet: string;
    network: string;
    depth: number;
    options: Record<string, boolean>;
  }) => void;
}

export const NewInvestigationView: React.FC<NewInvestigationViewProps> = ({ onStartAnalysis }) => {
  const { showToast } = useToast();
  const [walletAddress, setWalletAddress] = useState(CURRENT_CASE.reportedWallet);
  const [network, setNetwork] = useState('Ethereum');
  const [traceDepth, setTraceDepth] = useState<number>(5);
  const [options, setOptions] = useState({
    txHistory: true,
    fundFlowMapping: true,
    behaviouralPatterns: true,
    vaspIdentification: true,
  });

  const toggleOption = (key: keyof typeof options) => {
    setOptions((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleFillDemo = (addr: string) => {
    setWalletAddress(addr);
    showToast('Demo Address Populated', 'Loaded simulated victim-reported suspect wallet.');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!walletAddress.trim()) {
      showToast('Validation Error', 'Please specify a suspect wallet address.', 'warning');
      return;
    }
    onStartAnalysis({
      wallet: walletAddress,
      network,
      depth: traceDepth,
      options,
    });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12 animate-fadeIn">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 mb-1">
          <span className="text-xs font-mono font-semibold text-cyan-600 bg-cyan-50 px-2.5 py-0.5 rounded-full border border-cyan-200">
            CASE INTAKE & CONFIGURATION
          </span>
          <span className="text-xs font-mono text-slate-400">• SIH26183</span>
        </div>
        <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Start New Investigation</h2>
        <p className="text-sm text-slate-500 mt-0.5">
          Analyze a victim-reported cryptocurrency wallet and reconstruct observable fund movement.
        </p>
      </div>

      {/* Main Intake Form Card */}
      <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-slate-200/90 shadow-card p-6 md:p-8 space-y-6">
        {/* Victim Wallet Input Area */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
              <ShieldAlert className="w-4 h-4 text-ruby-600" />
              <span>Victim-Reported Suspect Wallet Address</span>
              <span className="text-ruby-600">*</span>
            </label>
            <span className="text-[11px] text-slate-400 font-mono">EVM 42-Character Hex</span>
          </div>

          <div className="relative">
            <input
              type="text"
              value={walletAddress}
              onChange={(e) => setWalletAddress(e.target.value)}
              placeholder="0x71C824b2612985e3F6D238914A8f32192FA4"
              className="w-full pl-4 pr-24 py-3.5 bg-slate-50 border border-slate-300 rounded-xl font-mono text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-cyan-500/30 focus:border-cyan-500 transition-all placeholder:text-slate-400 shadow-inner"
            />
            <button
              type="button"
              onClick={() => handleFillDemo(CURRENT_CASE.reportedWallet)}
              className="absolute right-2 top-2 bottom-2 px-3 bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 rounded-lg text-xs font-semibold shadow-subtle transition-all"
              title="Prefill primary simulated suspect wallet"
            >
              Paste Demo
            </button>
          </div>

          {/* Demo helper pill */}
          <div className="flex items-center justify-between pt-1">
            <p className="text-xs text-slate-500 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-cyan-600" />
              <span>Demo wallet address loaded:</span>
              <strong className="font-mono text-slate-800">0x71C...92FA</strong>
            </p>
            <button
              type="button"
              onClick={() => handleFillDemo('0x8A4e19B6d03E992384aF77883204910231BD')}
              className="text-xs text-cyan-600 hover:text-cyan-800 underline font-medium"
            >
              Try Alternate Demo Wallet (0x8A4...)
            </button>
          </div>
        </div>

        {/* Configuration Row: Network & Trace Depth */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          {/* Network Selector */}
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center justify-between">
              <span>Blockchain Network</span>
              <span className="text-[10px] text-slate-400 font-normal">Layer-1 & L2</span>
            </label>
            <div className="grid grid-cols-3 gap-2">
              {['Ethereum', 'Polygon', 'Arbitrum'].map((net) => (
                <button
                  type="button"
                  key={net}
                  onClick={() => setNetwork(net)}
                  className={`py-2.5 px-3 rounded-xl text-xs font-semibold border transition-all flex items-center justify-center gap-1.5 ${
                    network === net
                      ? 'bg-navy-900 text-white border-navy-900 shadow-sm'
                      : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
                  }`}
                >
                  <span
                    className={`w-2 h-2 rounded-full ${
                      net === 'Ethereum'
                        ? 'bg-cyan-400'
                        : net === 'Polygon'
                        ? 'bg-purple-400'
                        : 'bg-blue-400'
                    }`}
                  ></span>
                  <span>{net}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Trace Depth */}
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center justify-between">
              <span>Observable Trace Depth</span>
              <span className="text-[10px] text-cyan-700 font-semibold font-mono">Recommended: 5 Hops</span>
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { hops: 3, label: '3 Hops', note: 'Fast triage' },
                { hops: 5, label: '5 Hops', note: 'Default standard' },
                { hops: 7, label: '7 Hops', note: 'Deep forensic' },
              ].map((item) => (
                <button
                  type="button"
                  key={item.hops}
                  onClick={() => setTraceDepth(item.hops)}
                  className={`py-2 px-3 rounded-xl text-xs font-semibold border transition-all flex flex-col items-center ${
                    traceDepth === item.hops
                      ? 'bg-navy-900 text-white border-navy-900 shadow-sm'
                      : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
                  }`}
                >
                  <span className="font-mono text-sm">{item.label}</span>
                  <span
                    className={`text-[9px] ${
                      traceDepth === item.hops ? 'text-cyan-300' : 'text-slate-400'
                    }`}
                  >
                    {item.note}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Analysis Options Checkboxes */}
        <div className="space-y-2 pt-2 border-t border-slate-100">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1">
            <Sliders className="w-3.5 h-3.5 text-slate-500" />
            <span>Automated Analysis Modules</span>
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <button
              type="button"
              onClick={() => toggleOption('txHistory')}
              className="flex items-center gap-2.5 p-3 rounded-xl border border-slate-200/90 bg-slate-50/70 hover:bg-slate-100/70 text-left transition-colors"
            >
              {options.txHistory ? (
                <CheckSquare className="w-4 h-4 text-cyan-600 flex-shrink-0" />
              ) : (
                <Square className="w-4 h-4 text-slate-400 flex-shrink-0" />
              )}
              <div>
                <div className="text-xs font-semibold text-slate-800">Transaction History Mapping</div>
                <div className="text-[11px] text-slate-500">Reconstruct chronological transfer volume & timestamps</div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => toggleOption('fundFlowMapping')}
              className="flex items-center gap-2.5 p-3 rounded-xl border border-slate-200/90 bg-slate-50/70 hover:bg-slate-100/70 text-left transition-colors"
            >
              {options.fundFlowMapping ? (
                <CheckSquare className="w-4 h-4 text-cyan-600 flex-shrink-0" />
              ) : (
                <Square className="w-4 h-4 text-slate-400 flex-shrink-0" />
              )}
              <div>
                <div className="text-xs font-semibold text-slate-800">Fund-Flow Graph Generation</div>
                <div className="text-[11px] text-slate-500">Build interactive directional multi-hop node topology</div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => toggleOption('behaviouralPatterns')}
              className="flex items-center gap-2.5 p-3 rounded-xl border border-slate-200/90 bg-slate-50/70 hover:bg-slate-100/70 text-left transition-colors"
            >
              {options.behaviouralPatterns ? (
                <CheckSquare className="w-4 h-4 text-cyan-600 flex-shrink-0" />
              ) : (
                <Square className="w-4 h-4 text-slate-400 flex-shrink-0" />
              )}
              <div>
                <div className="text-xs font-semibold text-slate-800">Behavioural Pattern Analysis</div>
                <div className="text-[11px] text-slate-500">Detect rapid transfers, fan-out splitting, and pooling</div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => toggleOption('vaspIdentification')}
              className="flex items-center gap-2.5 p-3 rounded-xl border border-slate-200/90 bg-slate-50/70 hover:bg-slate-100/70 text-left transition-colors"
            >
              {options.vaspIdentification ? (
                <CheckSquare className="w-4 h-4 text-cyan-600 flex-shrink-0" />
              ) : (
                <Square className="w-4 h-4 text-slate-400 flex-shrink-0" />
              )}
              <div>
                <div className="text-xs font-semibold text-slate-800">Potential VASP Identification</div>
                <div className="text-[11px] text-slate-500">Isolate exchange hot wallets for preservation notices</div>
              </div>
            </button>
          </div>
        </div>

        {/* Prototype Clarification Card */}
        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 flex items-start gap-3">
          <Info className="w-4 h-4 text-cyan-600 flex-shrink-0 mt-0.5" />
          <div>
            <span className="font-semibold text-slate-900">Prototype Execution Simulation: </span>
            Clicking Analyze Wallet executes a high-fidelity 7-phase engine simulation, analyzing simulated transactions across 5 hops and generating actionable forensic intelligence.
          </div>
        </div>

        {/* Submit Button */}
        <div className="pt-2 flex justify-end">
          <button
            type="submit"
            className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-navy-900 via-navy-850 to-cyan-800 hover:from-navy-800 hover:to-cyan-700 text-white rounded-xl font-bold text-sm shadow-elevated hover:shadow-glow-cyan transition-all transform active:scale-95 flex items-center justify-center gap-2"
          >
            <SearchCode className="w-4 h-4 text-cyan-300" />
            <span>ANALYZE WALLET</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </form>
    </div>
  );
};
