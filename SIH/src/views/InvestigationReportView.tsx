import React from 'react';
import {
  FileText,
  Printer,
  Download,
  Share2,
  ShieldCheck,
  Shield,
  CheckCircle2,
  Landmark,
  FileCode,
  Layers,
  Award,
} from 'lucide-react';
import {
  REPORT_DATA,
  CURRENT_CASE,
  BEHAVIOURAL_PATTERNS,
  PRIORITY_LEADS,
  VASP_ENDPOINT,
  TIMELINE_EVENTS,
} from '../data/mockInvestigation';
import { useToast } from '../components/common/Toast';

export const InvestigationReportView: React.FC = () => {
  const { showToast } = useToast();

  const handleExportPDF = () => {
    showToast('Demo PDF Report Generated', 'Opening print/export dialog for forensic document.');
    window.print();
  };

  const handleExportJSON = () => {
    const jsonStr = JSON.stringify(
      {
        case: CURRENT_CASE,
        report: REPORT_DATA,
        patterns: BEHAVIOURAL_PATTERNS,
        leads: PRIORITY_LEADS,
        vasp: VASP_ENDPOINT,
        timeline: TIMELINE_EVENTS,
      },
      null,
      2
    );
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `TRACEX_${CURRENT_CASE.id}_Report.json`;
    a.click();
    showToast('JSON Exported', 'Downloaded standardized digital forensic evidence JSON.');
  };

  const handleExportCSV = () => {
    const csvContent =
      'Step,Timestamp,Wallet,TxHash,AmountETH,Indicator\n' +
      TIMELINE_EVENTS.map(
        (t) =>
          `"${t.title}","${t.timeUTC}","${t.wallet}","${t.txHash}","${t.amountETH}","${t.behaviourTag}"`
      ).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `TRACEX_${CURRENT_CASE.id}_Ledger.csv`;
    a.click();
    showToast('CSV Exported', 'Downloaded transaction ledger spreadsheet.');
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-16 animate-fadeIn">
      {/* Header & Export Toolbar (no-print) */}
      <div className="no-print flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-mono font-semibold text-cyan-600 bg-cyan-50 px-2.5 py-0.5 rounded-full border border-cyan-200">
              OFFICIAL INVESTIGATION DOSSIER
            </span>
            <span className="text-xs font-mono text-slate-400">• Evidence Artifact</span>
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            Investigation Report
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Standardized forensic intelligence document prepared for LEA coordination and legal proceedings.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleExportCSV}
            className="px-3 py-2 bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 rounded-xl text-xs font-semibold shadow-subtle transition-colors flex items-center gap-1.5"
          >
            <FileCode className="w-3.5 h-3.5 text-slate-500" />
            <span>EXPORT CSV</span>
          </button>
          <button
            onClick={handleExportJSON}
            className="px-3 py-2 bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 rounded-xl text-xs font-semibold shadow-subtle transition-colors flex items-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5 text-slate-500" />
            <span>EXPORT JSON</span>
          </button>
          <button
            onClick={handleExportPDF}
            className="px-4 py-2 bg-navy-900 hover:bg-navy-800 text-white rounded-xl text-xs font-bold shadow-sm transition-all flex items-center gap-1.5"
          >
            <Printer className="w-3.5 h-3.5 text-cyan-400" />
            <span>EXPORT PDF</span>
          </button>
        </div>
      </div>

      {/* Formal Paper Report Sheet */}
      <div className="print-page bg-white rounded-3xl border border-slate-200 shadow-card p-8 md:p-12 space-y-8 text-slate-800 text-xs">
        {/* Document Header with Government / LEA Styling */}
        <div className="border-b-2 border-slate-900 pb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-xl bg-navy-900 text-white flex items-center justify-center font-bold">
              <Shield className="w-7 h-7 text-cyan-400" />
            </div>
            <div>
              <div className="text-[11px] font-mono tracking-widest text-slate-500 font-bold uppercase">
                CYBER FINANCIAL CRIME INVESTIGATION DIVISION
              </div>
              <h1 className="text-xl font-extrabold text-slate-950 tracking-tight">
                TRACEX BLOCKCHAIN INVESTIGATION REPORT
              </h1>
              <div className="text-[11px] text-slate-500 font-medium">
                SIH26183 • Problem ID: Automated Blockchain Analytics • Sixth Gear
              </div>
            </div>
          </div>

          <div className="text-left md:text-right font-mono space-y-1">
            <div className="text-xs">
              <span className="text-slate-400">CASE FILE: </span>
              <strong className="text-navy-900 font-bold">{REPORT_DATA.caseId}</strong>
            </div>
            <div className="text-[11px] text-slate-500">DATE: {REPORT_DATA.generatedDate}</div>
            <div className="inline-flex items-center gap-1 text-[10px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 font-bold">
              <CheckCircle2 className="w-3 h-3" />
              <span>STATUS: {REPORT_DATA.status}</span>
            </div>
          </div>
        </div>

        {/* Executive Summary */}
        <div className="space-y-2">
          <h3 className="text-sm font-extrabold text-navy-900 uppercase tracking-wider font-mono border-b border-slate-200 pb-1">
            1. Executive Summary & Case Overview
          </h3>
          <p className="text-xs text-slate-700 leading-relaxed font-medium pt-1">
            {REPORT_DATA.executiveSummary}
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
              <span className="text-[10px] font-bold text-slate-400 block">INVESTIGATING OFFICER</span>
              <span className="font-bold text-slate-900">{REPORT_DATA.investigatorName}</span>
              <span className="block text-[10px] text-slate-500">{REPORT_DATA.investigatorBadge}</span>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
              <span className="text-[10px] font-bold text-slate-400 block">LEDGER NETWORK</span>
              <span className="font-bold text-slate-900">{CURRENT_CASE.network}</span>
              <span className="block text-[10px] text-slate-500">Standard Gas Model</span>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
              <span className="text-[10px] font-bold text-slate-400 block">ANALYZED VOLUME</span>
              <span className="font-bold text-slate-900">1,284 Transactions</span>
              <span className="block text-[10px] text-slate-500">Across 87 Wallets</span>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
              <span className="text-[10px] font-bold text-slate-400 block">OBSERVABLE HOPS</span>
              <span className="font-bold text-slate-900">5 Hops Scanned</span>
              <span className="block text-[10px] text-slate-500">To Service Exit Gate</span>
            </div>
          </div>
        </div>

        {/* Section 2: Reported Wallet */}
        <div className="space-y-2">
          <h3 className="text-sm font-extrabold text-navy-900 uppercase tracking-wider font-mono border-b border-slate-200 pb-1">
            2. Reported Suspect Wallet Profile
          </h3>
          <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 font-mono space-y-1">
            <div className="flex justify-between">
              <span className="text-slate-500">Reported Address:</span>
              <strong className="text-navy-900 break-all">{CURRENT_CASE.reportedWallet}</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Complaint Filing Timestamp:</span>
              <span>{CURRENT_CASE.victimReportedAt}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Initial Outflow Velocity:</span>
              <span className="text-red-700 font-bold">120 seconds post victim transfer</span>
            </div>
          </div>
        </div>

        {/* Section 3: Suspicious Behaviour Indicators */}
        <div className="space-y-2">
          <h3 className="text-sm font-extrabold text-navy-900 uppercase tracking-wider font-mono border-b border-slate-200 pb-1">
            3. Observable Suspicious Behaviour Indicators
          </h3>
          <div className="space-y-2 pt-1">
            {BEHAVIOURAL_PATTERNS.map((p, idx) => (
              <div key={p.id} className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <div className="flex justify-between items-center mb-1">
                  <strong className="text-slate-900 font-bold">
                    3.{idx + 1} {p.title}
                  </strong>
                  <span className="text-[10px] font-mono font-bold text-red-700 bg-red-50 px-2 py-0.5 rounded border border-red-200">
                    SEVERITY: {p.severity}
                  </span>
                </div>
                <p className="text-slate-600 leading-relaxed">{p.observedActivity}</p>
                <div className="text-[11px] text-purple-900 mt-1 font-medium">
                  <strong>Forensic Significance: </strong>
                  {p.investigationSignificance}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Section 4: Potential VASP Touchpoints & Recommendations */}
        <div className="space-y-2">
          <h3 className="text-sm font-extrabold text-navy-900 uppercase tracking-wider font-mono border-b border-slate-200 pb-1">
            4. Potential VASP Touchpoint & Action Recommendations
          </h3>
          <div className="p-4 bg-purple-50/70 border border-purple-200 rounded-2xl space-y-2">
            <div className="flex justify-between items-center">
              <div className="font-bold text-purple-950 text-sm">{VASP_ENDPOINT.name}</div>
              <span className="font-mono text-[10px] bg-purple-200/80 text-purple-900 font-bold px-2 py-0.5 rounded">
                POTENTIAL SERVICE ENDPOINT
              </span>
            </div>
            <div className="font-mono text-[11px] text-purple-900">
              Address: {VASP_ENDPOINT.address} (Interactions: {VASP_ENDPOINT.observedInteractions})
            </div>
            <p className="text-slate-700 text-xs leading-relaxed pt-1">
              <strong>Recommended Operational Action: </strong>
              {REPORT_DATA.vaspActionRecommended}
            </p>
          </div>
        </div>

        {/* Section 5: Prioritized Investigation Targets */}
        <div className="space-y-2">
          <h3 className="text-sm font-extrabold text-navy-900 uppercase tracking-wider font-mono border-b border-slate-200 pb-1">
            5. Recommended Subpoena & Trace Targets
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 font-mono text-xs">
            {REPORT_DATA.subpoenaTargetAddresses.map((target, i) => (
              <div key={i} className="p-2.5 bg-slate-50 rounded-xl border border-slate-200 text-slate-800">
                <span className="text-cyan-700 font-bold mr-2">Target 0{i + 1}:</span>
                <span>{target}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Digital Evidence Hash & Officer Signature */}
        <div className="pt-6 border-t-2 border-slate-900 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6 text-[11px]">
          <div className="space-y-1 font-mono">
            <div className="text-slate-400 font-bold">DIGITAL EVIDENCE SHA-256 HASH:</div>
            <div className="text-slate-700 break-all">{REPORT_DATA.digitalEvidenceHash}</div>
            <div className="text-slate-400 text-[10px]">
              Cryptographically verified for submission under judicial evidence acts.
            </div>
          </div>

          <div className="text-left sm:text-right space-y-1 border-t sm:border-t-0 pt-3 sm:pt-0">
            <div className="font-bold text-slate-900">Inspector R. Sharma</div>
            <div className="text-slate-500">Lead Forensic Officer, CFC-04</div>
            <div className="font-mono text-slate-400 text-[10px]">DIGITALLY VERIFIED PROTOTYPE</div>
          </div>
        </div>
      </div>
    </div>
  );
};
