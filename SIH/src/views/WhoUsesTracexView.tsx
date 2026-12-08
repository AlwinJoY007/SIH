import React from 'react';
import {
  Shield,
  SearchCode,
  Landmark,
  Scale,
  ArrowRight,
  CheckCircle2,
  Users,
} from 'lucide-react';

interface WhoUsesTracexViewProps {
  onNavigate: (viewId: string) => void;
}

export const WhoUsesTracexView: React.FC<WhoUsesTracexViewProps> = ({ onNavigate }) => {
  const userPersonas = [
    {
      id: 1,
      title: 'CYBERCRIME POLICE',
      tagline: 'First-line cyber complaint triage & rapid intervention',
      description:
        'Handle and investigate crypto-related crimes, extortion, phishing complaints, and ransomware reports lodged through national cybercrime portals.',
      keyCapabilities: [
        'Rapid victim suspect wallet intake',
        'Immediate notification of hot wallet destinations',
        'Automated initial triage without waiting on external specialists',
      ],
      icon: Shield,
      accentBg: 'bg-navy-50 text-navy-800 border-navy-200',
    },
    {
      id: 2,
      title: 'DIGITAL FORENSIC INVESTIGATORS',
      tagline: 'Deep ledger audit & cryptographic evidence correlation',
      description:
        'Analyze blockchain transactions and digital evidence, reconstructing peeling chains, mixers, and intermediary hops for judicial court submissions.',
      keyCapabilities: [
        'Multi-hop topological fund-flow graphs',
        'Transparent behavioural heuristic explanations',
        'Hash-verified cryptographic timeline logs',
      ],
      icon: SearchCode,
      accentBg: 'bg-cyan-50 text-cyan-800 border-cyan-200',
    },
    {
      id: 3,
      title: 'FINANCIAL CRIME TEAMS',
      tagline: 'AML / CFT detection & illicit flow monitoring',
      description:
        'Trace and track illicit financial flows, layered fund dispersion, smurfing techniques, and off-ramping attempts across multiple blockchain networks.',
      keyCapabilities: [
        'Automated fan-out and consolidation detection',
        'Velocity and peeling chain identification',
        'Risk-prioritized target recommendations',
      ],
      icon: Landmark,
      accentBg: 'bg-amber-50 text-amber-800 border-amber-200',
    },
    {
      id: 4,
      title: 'LAW ENFORCEMENT AGENCIES',
      tagline: 'Inter-agency coordination & formal legal requests',
      description:
        'Use insights for investigation, coordination, Section 91 CrPC notices, and international Mutual Legal Assistance Treaties (MLAT) with virtual asset exchanges.',
      keyCapabilities: [
        'Exportable court-ready investigation dossiers',
        'Actionable VASP touchpoint identification',
        'Streamlined cooperation with exchange compliance desks',
      ],
      icon: Scale,
      accentBg: 'bg-purple-50 text-purple-800 border-purple-200',
    },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-12 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-mono font-semibold text-cyan-600 bg-cyan-50 px-2.5 py-0.5 rounded-full border border-cyan-200">
              OPERATIONAL AUDIENCE
            </span>
            <span className="text-xs font-mono text-slate-400">• Institutional Fit</span>
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            Who Uses TRACEX?
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Tailored specifically for frontline cyber units, forensic examiners, and law enforcement agencies.
          </p>
        </div>

        <button
          onClick={() => onNavigate('impact-benefits')}
          className="flex items-center gap-1.5 px-4 py-2 bg-navy-900 hover:bg-navy-800 text-white rounded-xl text-xs font-bold shadow-sm transition-all flex-shrink-0"
        >
          <span>View Impact & Benefits</span>
          <ArrowRight className="w-3.5 h-3.5 text-cyan-400" />
        </button>
      </div>

      {/* 4 Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {userPersonas.map((persona) => {
          const Icon = persona.icon;
          return (
            <div
              key={persona.id}
              className="bg-white rounded-3xl border border-slate-200/90 shadow-card p-6 md:p-8 flex flex-col justify-between space-y-6 hover:shadow-elevated transition-all"
            >
              <div>
                <div className="flex items-start gap-4">
                  <div
                    className={`w-12 h-12 rounded-2xl border flex items-center justify-center flex-shrink-0 ${persona.accentBg}`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">{persona.title}</h3>
                    <p className="text-xs text-cyan-700 font-medium mt-0.5">{persona.tagline}</p>
                  </div>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed mt-4 font-medium">
                  {persona.description}
                </p>

                <div className="mt-5 pt-4 border-t border-slate-100 space-y-2">
                  <span className="text-[10px] font-bold font-mono text-slate-400 uppercase tracking-wider block">
                    Key Investigation Capabilities
                  </span>
                  {persona.keyCapabilities.map((cap, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-slate-700">
                      <CheckCircle2 className="w-3.5 h-3.5 text-cyan-600 flex-shrink-0" />
                      <span>{cap}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
