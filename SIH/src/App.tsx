import React, { useState } from 'react';
import { Sidebar } from './components/layout/Sidebar';
import { Topbar } from './components/layout/Topbar';
import { GuidedDemoBar, DEMO_STEPS } from './components/presentation/GuidedDemoBar';
import { ToastProvider } from './components/common/Toast';

// Views
import { DashboardView } from './views/DashboardView';
import { NewInvestigationView } from './views/NewInvestigationView';
import { AnalysisProgressView } from './views/AnalysisProgressView';
import { InvestigationOverviewView } from './views/InvestigationOverviewView';
import { FundFlowView } from './views/FundFlowView';
import { TransactionDetailsView } from './views/TransactionDetailsView';
import { RiskPatternsView } from './views/RiskPatternsView';
import { WhyFlaggedView } from './views/WhyFlaggedView';
import { WhatNextView } from './views/WhatNextView';
import { VaspEndpointView } from './views/VaspEndpointView';
import { EvidenceTimelineView } from './views/EvidenceTimelineView';
import { InvestigationReportView } from './views/InvestigationReportView';
import { CaseManagementView } from './views/CaseManagementView';
import { WhoUsesTracexView } from './views/WhoUsesTracexView';
import { ImpactBenefitsView } from './views/ImpactBenefitsView';
import { PhilosophyView } from './views/PhilosophyView';

import { CURRENT_CASE } from './data/mockInvestigation';

export const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<string>('dashboard');
  const [activeCaseId, setActiveCaseId] = useState<string>(CURRENT_CASE.id);
  const [isDemoBarOpen, setIsDemoBarOpen] = useState<boolean>(true); // Open by default for SIH demo ease
  const [highlightedEdgeId, setHighlightedEdgeId] = useState<string | null>(null);

  // Simulated analysis session config
  const [analysisConfig, setAnalysisConfig] = useState<{
    wallet: string;
    network: string;
    depth: number;
    options: Record<string, boolean>;
  }>({
    wallet: CURRENT_CASE.reportedWallet,
    network: 'Ethereum',
    depth: 5,
    options: {
      txHistory: true,
      fundFlowMapping: true,
      behaviouralPatterns: true,
      vaspIdentification: true,
    },
  });

  const handleStartAnalysis = (config: {
    wallet: string;
    network: string;
    depth: number;
    options: Record<string, boolean>;
  }) => {
    setAnalysisConfig(config);
    setCurrentView('analysis-progress');
  };

  const handleAnalysisComplete = () => {
    setCurrentView('overview');
  };

  const handleSelectCase = (caseId: string) => {
    setActiveCaseId(caseId);
    setCurrentView('overview');
  };

  const handleTraceAddress = (_address: string) => {
    // Return to graph with updated focus
    setCurrentView('fund-flow');
  };

  // View Title lookup
  const getViewTitle = () => {
    switch (currentView) {
      case 'dashboard':
        return 'Investigation Dashboard';
      case 'new-investigation':
        return 'Start New Investigation';
      case 'analysis-progress':
        return 'Forensic Analytics Engine';
      case 'overview':
        return 'Investigation Overview';
      case 'fund-flow':
        return 'Fund-Flow Investigation';
      case 'transactions':
        return 'Transaction Activity';
      case 'risk-patterns':
        return 'Behavioural Pattern Analysis';
      case 'why-flagged':
        return 'Why Was This Flagged?';
      case 'what-next':
        return 'What Next? (Prioritized Leads)';
      case 'vasp-endpoint':
        return 'Potential Service Endpoint';
      case 'evidence-timeline':
        return 'Evidence Timeline';
      case 'report':
        return 'Formal Investigation Report';
      case 'case-management':
        return 'Case Management';
      case 'who-uses-tracex':
        return 'Who Uses TRACEX?';
      case 'impact-benefits':
        return 'Impact & Benefits';
      case 'philosophy':
        return 'WHERE • WHY • WHAT NEXT';
      default:
        return 'TRACEX Forensics';
    }
  };

  return (
    <ToastProvider>
      <div className="flex h-screen w-full bg-[#F8FAFC] overflow-hidden">
        {/* Left Sidebar */}
        <Sidebar currentView={currentView} onNavigate={setCurrentView} />

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col h-screen overflow-hidden">
          {/* Top Bar */}
          <Topbar
            currentViewTitle={getViewTitle()}
            activeCaseId={activeCaseId}
            onOpenDemoBar={() => setIsDemoBarOpen((prev) => !prev)}
            isDemoBarOpen={isDemoBarOpen}
          />

          {/* Scrollable Page Body */}
          <main className="flex-1 overflow-y-auto px-6 py-6 sm:px-8">
            {currentView === 'dashboard' && (
              <DashboardView
                onNavigate={setCurrentView}
                onSelectCase={handleSelectCase}
              />
            )}

            {currentView === 'new-investigation' && (
              <NewInvestigationView onStartAnalysis={handleStartAnalysis} />
            )}

            {currentView === 'analysis-progress' && (
              <AnalysisProgressView
                wallet={analysisConfig.wallet}
                network={analysisConfig.network}
                depth={analysisConfig.depth}
                onComplete={handleAnalysisComplete}
              />
            )}

            {currentView === 'overview' && (
              <InvestigationOverviewView onNavigate={setCurrentView} />
            )}

            {currentView === 'fund-flow' && (
              <FundFlowView
                onNavigate={setCurrentView}
                onTraceAddress={handleTraceAddress}
              />
            )}

            {currentView === 'transactions' && (
              <TransactionDetailsView
                onNavigate={setCurrentView}
                onHighlightInGraph={(edgeId) => {
                  setHighlightedEdgeId(edgeId);
                  setCurrentView('fund-flow');
                }}
              />
            )}

            {currentView === 'risk-patterns' && (
              <RiskPatternsView
                onNavigate={setCurrentView}
                onViewEvidenceForPattern={(_patId) => setCurrentView('evidence-timeline')}
              />
            )}

            {currentView === 'why-flagged' && (
              <WhyFlaggedView onNavigate={setCurrentView} />
            )}

            {currentView === 'what-next' && (
              <WhatNextView
                onNavigate={setCurrentView}
                onSelectLead={(lead) => {
                  if (lead.actionView === 'fund-flow') setCurrentView('fund-flow');
                  else if (lead.actionView === 'transactions') setCurrentView('transactions');
                  else if (lead.actionView === 'vasp-endpoint') setCurrentView('vasp-endpoint');
                  else setCurrentView('fund-flow');
                }}
              />
            )}

            {currentView === 'vasp-endpoint' && (
              <VaspEndpointView onNavigate={setCurrentView} />
            )}

            {currentView === 'evidence-timeline' && (
              <EvidenceTimelineView
                onNavigate={setCurrentView}
                onSelectEventInGraph={(_nodeId) => setCurrentView('fund-flow')}
              />
            )}

            {currentView === 'report' && <InvestigationReportView />}

            {currentView === 'case-management' && (
              <CaseManagementView
                onNavigate={setCurrentView}
                onSelectCase={handleSelectCase}
              />
            )}

            {currentView === 'who-uses-tracex' && (
              <WhoUsesTracexView onNavigate={setCurrentView} />
            )}

            {currentView === 'impact-benefits' && (
              <ImpactBenefitsView onNavigate={setCurrentView} />
            )}

            {currentView === 'philosophy' && (
              <PhilosophyView onNavigate={setCurrentView} />
            )}
          </main>
        </div>

        {/* Floating Guided Demo Walkthrough Bar */}
        <GuidedDemoBar
          currentView={currentView}
          onNavigate={setCurrentView}
          isOpen={isDemoBarOpen}
          onClose={() => setIsDemoBarOpen(false)}
        />
      </div>
    </ToastProvider>
  );
};

export default App;
