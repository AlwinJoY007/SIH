export type NetworkType = 'Ethereum' | 'Polygon' | 'Arbitrum' | 'BSC';

export type CaseStatus = 'ANALYSIS_COMPLETE' | 'ANALYZING' | 'IN_PROGRESS' | 'PENDING_REVIEW';
export type PriorityLevel = 'HIGH' | 'MEDIUM' | 'LOW';

export interface InvestigationCase {
  id: string;
  reportedWallet: string;
  victimReportedAt: string;
  network: NetworkType;
  status: CaseStatus;
  priority: PriorityLevel;
  lastUpdated: string;
  transactionsAnalyzed: number;
  connectedWallets: number;
  priorityLeads: number;
  traceDepth: number;
  investigator: string;
  assignedUnit: string;
}

export type WalletRole = 
  | 'VICTIM' 
  | 'REPORTED_SUSPECT' 
  | 'INTERMEDIATE' 
  | 'PRIORITY_LEAD' 
  | 'POTENTIAL_VASP';

export interface WalletNode {
  id: string;
  label: string;
  address: string;
  role: WalletRole;
  balanceETH: number;
  incomingETH: number;
  outgoingETH: number;
  txCount: number;
  firstSeen: string;
  lastSeen: string;
  priority: PriorityLevel;
  flaggedReason?: string;
  isVaspEndpoint?: boolean;
  vaspName?: string;
  hopLevel: number;
  x: number;
  y: number;
}

export type IndicatorType = 'NORMAL' | 'RAPID' | 'SPLIT' | 'CONSOLIDATION' | 'ENDPOINT_DEPOSIT';

export interface FlowEdge {
  id: string;
  from: string;
  to: string;
  amountETH: number;
  txHash: string;
  timestamp: string;
  blockNumber: number;
  indicator: IndicatorType;
  indicatorLabel?: string;
  gasUsedGwei?: number;
}

export interface BehaviouralPattern {
  id: string;
  title: string;
  status: 'Detected' | 'Under Review';
  severity: PriorityLevel;
  description: string;
  observedActivity: string;
  behaviouralPattern: string;
  investigationSignificance: string;
  affectedAddresses: string[];
  evidenceTxIds: string[];
  timeframe: string;
}

export interface PriorityLead {
  rank: string; // '01', '02', '03', '04'
  targetTitle: string;
  targetAddress: string;
  targetType: 'Wallet' | 'Transaction' | 'Potential VASP';
  priority: PriorityLevel;
  reason: string;
  actionLabel: string;
  actionView: string;
  relatedNodeId?: string;
}

export interface VaspTouchpoint {
  id: string;
  name: string;
  label: string; // "POTENTIAL VASP"
  address: string;
  observedInteractions: number;
  incomingValueETH: number;
  outgoingValueETH: number;
  lastObserved: string;
  firstObserved: string;
  riskRating: string;
  whyItMatters: string;
  jurisdictionNote: string;
  recommendedAction: string;
}

export interface TimelineEvent {
  id: string;
  timestamp: string;
  timeUTC: string;
  title: string;
  wallet: string;
  walletLabel: string;
  txHash: string;
  amountETH: number;
  behaviourTag: string;
  severity: 'HIGH' | 'MEDIUM' | 'NORMAL' | 'SUCCESS';
  description: string;
  graphNodeId: string;
}

export interface InvestigationReportData {
  caseId: string;
  title: string;
  generatedDate: string;
  investigatorName: string;
  investigatorBadge: string;
  department: string;
  reportedWallet: string;
  network: string;
  traceDepth: string;
  status: string;
  executiveSummary: string;
  digitalEvidenceHash: string;
  vaspActionRecommended: string;
  subpoenaTargetAddresses: string[];
}
