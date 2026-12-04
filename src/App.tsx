import { useState, useEffect, useCallback } from 'react';
import { PageId, WorkloadSlug, NavigateFn } from './types/navigation';
import { RefArchMode } from './data/referenceArchData';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { MasterIndexPage } from './pages/MasterIndexPage';
import { ReferenceArchitecturePage } from './pages/ReferenceArchitecturePage';
import { BusinessApplicationsPage } from './pages/BusinessApplicationsPage';
import { MicrosoftTechnologyPage } from './pages/MicrosoftTechnologyPage';
import { DynamicsDirectoryPage } from './pages/DynamicsDirectoryPage';
import { DeepDivePage } from './pages/DeepDivePage';
import { IntegrationMatrixPage } from './pages/IntegrationMatrixPage';
import { SuccessByDesignToolkitPage } from './pages/SuccessByDesignToolkitPage';
import { SizingCalculatorPage } from './pages/SizingCalculatorPage';
import { CaseStudiesPage } from './pages/CaseStudiesPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { StudyStudioPage } from './pages/StudyStudioPage';
import { AgentConsolePage } from './pages/AgentConsolePage';
import { OdooManualPage } from './pages/OdooManualPage';

function resolveInitialRoute(): {
  page: PageId;
  anchor?: string;
} {
  if (typeof window === 'undefined') return { page: 'home' };
  const rawHash = window.location.hash.replace(/^#/, '').trim();
  if (!rawHash) return { page: 'home' };

  if (rawHash === 'regional-gcc-section') {
    return { page: 'master-index', anchor: 'regional-gcc-section' };
  }
  if (rawHash === 'four-d-model') {
    return { page: 'home', anchor: 'four-d-model' };
  }

  const validPages: PageId[] = [
    'home',
    'master-index',
    'reference-arch',
    'reference-arch-2026',
    'business-apps',
    'microsoft-tech',
    'dynamics-directory',
    'deep-dive',
    'integration-matrix',
    'sxd-toolkit',
    'sizing-calculator',
    'case-studies',
    'portfolio',
    'study-studio',
    'agent-console',
    'odoo-manual',
  ];

  if (validPages.includes(rawHash as PageId)) {
    return { page: rawHash as PageId };
  }

  return { page: 'home' };
}

export default function App() {
  const initial = resolveInitialRoute();
  const [currentPage, setCurrentPage] = useState<PageId>(initial.page);
  const [selectedWorkload, setSelectedWorkload] = useState<WorkloadSlug>('customer-service');
  const [refArchMode, setRefArchMode] = useState<RefArchMode>('process');

  useEffect(() => {
    if (initial.anchor) {
      const timer = setTimeout(() => {
        document.getElementById(initial.anchor!)?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
      return () => clearTimeout(timer);
    }
  }, [initial.anchor]);

  const handleNavigate: NavigateFn = useCallback((page, options) => {
    setCurrentPage(page);
    if (options?.workload) {
      setSelectedWorkload(options.workload);
    }
    if (options?.refMode) {
      setRefArchMode(options.refMode);
    }

    if (options?.anchor) {
      setTimeout(() => {
        const el = document.getElementById(options.anchor!);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={handleNavigate} />;
      case 'master-index':
        return <MasterIndexPage onNavigate={handleNavigate} />;
      case 'reference-arch':
        return (
          <ReferenceArchitecturePage
            onNavigate={handleNavigate}
            mode={refArchMode}
            onModeChange={setRefArchMode}
            is2026Edition={false}
          />
        );
      case 'reference-arch-2026':
        return (
          <ReferenceArchitecturePage
            onNavigate={handleNavigate}
            mode={refArchMode}
            onModeChange={setRefArchMode}
            is2026Edition={true}
          />
        );
      case 'business-apps':
        return <BusinessApplicationsPage onNavigate={handleNavigate} />;
      case 'microsoft-tech':
        return <MicrosoftTechnologyPage onNavigate={handleNavigate} />;
      case 'dynamics-directory':
        return <DynamicsDirectoryPage onNavigate={handleNavigate} />;
      case 'deep-dive':
        return <DeepDivePage slug={selectedWorkload} onNavigate={handleNavigate} />;
      case 'integration-matrix':
        return <IntegrationMatrixPage onNavigate={handleNavigate} />;
      case 'sxd-toolkit':
        return <SuccessByDesignToolkitPage onNavigate={handleNavigate} />;
      case 'sizing-calculator':
        return <SizingCalculatorPage onNavigate={handleNavigate} />;
      case 'case-studies':
        return <CaseStudiesPage onNavigate={handleNavigate} />;
      case 'portfolio':
        return <PortfolioPage onNavigate={handleNavigate} />;
      case 'study-studio':
        return <StudyStudioPage onNavigate={handleNavigate} />;
      case 'agent-console':
        return <AgentConsolePage onNavigate={handleNavigate} />;
      case 'odoo-manual':
        return <OdooManualPage onNavigate={handleNavigate} />;
      default:
        return <HomePage onNavigate={handleNavigate} />;
    }
  };

  return (
    <Layout
      currentPage={currentPage}
      onNavigate={handleNavigate}
      darkHeader={currentPage === 'odoo-manual'}
    >
      {renderPage()}
    </Layout>
  );
}
