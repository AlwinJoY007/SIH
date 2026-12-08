import React, { useState } from 'react';
import {
  FolderGit2,
  Search,
  Filter,
  ArrowRight,
  FileText,
  Network,
  Plus,
  TrendingUp,
} from 'lucide-react';
import { RECENT_CASES } from '../data/mockInvestigation';
import { StatusBadge, PriorityBadge } from '../components/common/Badge';

interface CaseManagementViewProps {
  onNavigate: (viewId: string) => void;
  onSelectCase: (caseId: string) => void;
}

export const CaseManagementView: React.FC<CaseManagementViewProps> = ({
  onNavigate,
  onSelectCase,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');

  const filteredCases = RECENT_CASES.filter((c) => {
    const matchesSearch =
      c.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.reportedWallet.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.investigator.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'ALL' || c.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="max-w-7xl mx-auto space-y-6 pb-12 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-mono font-semibold text-cyan-600 bg-cyan-50 px-2.5 py-0.5 rounded-full border border-cyan-200">
              CASE DIRECTORY & RECORD VAULT
            </span>
            <span className="text-xs font-mono text-slate-400">• Cyber Taskforce</span>
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            Case Management
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Active and archived cryptocurrency investigation records under automated blockchain monitoring.
          </p>
        </div>

        <button
          onClick={() => onNavigate('new-investigation')}
          className="flex items-center gap-2 px-5 py-2.5 bg-navy-900 hover:bg-navy-800 text-white rounded-xl font-bold text-xs shadow-elevated transition-all flex-shrink-0"
        >
          <Plus className="w-4 h-4 text-cyan-400" />
          <span>START NEW CASE</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-subtle flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            placeholder="Search by Case ID, Wallet or Officer..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/30"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto">
          <span className="text-xs text-slate-500 font-medium mr-1 flex items-center gap-1">
            <Filter className="w-3.5 h-3.5" /> Status:
          </span>
          {['ALL', 'ANALYSIS_COMPLETE', 'ANALYZING', 'PENDING_REVIEW'].map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
                statusFilter === s
                  ? 'bg-navy-900 text-white'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
              }`}
            >
              {s === 'ALL'
                ? 'All Cases'
                : s === 'ANALYSIS_COMPLETE'
                ? 'Analyzed'
                : s === 'ANALYZING'
                ? 'Analyzing'
                : 'Pending'}
            </button>
          ))}
        </div>
      </div>

      {/* Cases Table */}
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50/80 text-slate-500 font-semibold border-b border-slate-100 uppercase text-[11px] tracking-wider">
              <tr>
                <th className="py-3.5 px-5">Case ID</th>
                <th className="py-3.5 px-5">Reported Wallet</th>
                <th className="py-3.5 px-5">Network</th>
                <th className="py-3.5 px-5">Investigator</th>
                <th className="py-3.5 px-5">Status</th>
                <th className="py-3.5 px-5">Priority</th>
                <th className="py-3.5 px-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
              {filteredCases.map((c) => (
                <tr
                  key={c.id}
                  onClick={() => onSelectCase(c.id)}
                  className="hover:bg-slate-50 cursor-pointer transition-colors"
                >
                  <td className="py-4 px-5">
                    <span className="font-mono font-bold text-navy-900">{c.id}</span>
                  </td>
                  <td className="py-4 px-5">
                    <span className="font-mono text-slate-600 bg-slate-100 px-2 py-1 rounded">
                      {c.reportedWallet.substring(0, 8)}...{c.reportedWallet.substring(c.reportedWallet.length - 4)}
                    </span>
                  </td>
                  <td className="py-4 px-5 font-medium text-slate-800">{c.network}</td>
                  <td className="py-4 px-5">
                    <div className="text-slate-900 font-semibold">{c.investigator}</div>
                    <div className="text-[10px] text-slate-400">{c.assignedUnit}</div>
                  </td>
                  <td className="py-4 px-5">
                    <StatusBadge status={c.status} />
                  </td>
                  <td className="py-4 px-5">
                    <PriorityBadge priority={c.priority} />
                  </td>
                  <td className="py-4 px-5 text-right">
                    <div className="inline-flex items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
                      <button
                        onClick={() => onSelectCase(c.id)}
                        className="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-navy-900 hover:text-white text-slate-700 font-semibold transition-colors"
                        title="Open Case Workflow"
                      >
                        Open
                      </button>
                      <button
                        onClick={() => {
                          onSelectCase(c.id);
                          onNavigate('fund-flow');
                        }}
                        className="p-1.5 rounded-lg bg-slate-100 hover:bg-navy-900 hover:text-white text-slate-700 transition-colors"
                        title="View Fund-Flow Graph"
                      >
                        <Network className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => {
                          onSelectCase(c.id);
                          onNavigate('report');
                        }}
                        className="p-1.5 rounded-lg bg-slate-100 hover:bg-navy-900 hover:text-white text-slate-700 transition-colors"
                        title="View Report"
                      >
                        <FileText className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
