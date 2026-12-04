import React, { useState, useMemo } from 'react';
import {
  Search,
  ArrowRight,
  Download,
  Globe,
  Layers,
  ShieldCheck,
  Database,
  X,
  FileJson,
  FileText,
  Check,
} from 'lucide-react';
import { NavigateFn, PageId, WorkloadSlug } from '../types/navigation';
import {
  Dynamics365Icon,
  SalesIcon,
  CustomerServiceIcon,
  FieldServiceIcon,
  CustomerInsightsIcon,
  ContactCenterIcon,
  CustomerVoiceIcon,
  FinanceIcon,
  ScmIcon,
  ProjectOpsIcon,
  CommerceIcon,
  HrIcon,
  BusinessCentralIcon,
  AzureIcon,
  FabricIcon,
  EntraIcon,
  PowerAppsIcon,
  FoundryIcon,
} from '../components/MicrosoftIcons';

interface MasterIndexPageProps {
  onNavigate: NavigateFn;
  initialExportOpen?: boolean;
}

type CategoryId = 'all' | 'strategic' | 'customer-exp' | 'erp-ops' | 'governance' | 'regional-gcc';
type GccFilterMode = 'all' | 'cloud' | 'onprem' | 'hybrid';

interface MasterCardItem {
  id: string;
  pillar: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  meta: string;
  title: string;
  summary: string;
  footerLabel: string;
  actionLabel: string;
  targetPage: PageId;
  targetWorkload?: WorkloadSlug;
  refMode?: 'process' | 'data' | 'security';
  searchKeywords: string;
  icon: React.ReactNode;
}

const MASTER_CARDS: MasterCardItem[] = [
  // Pillar 1: Strategic Foundations & Reference Maps
  {
    id: 'p1-home',
    pillar: 'strategic',
    categoryLabel: 'Platform Foundation',
    meta: 'Enterprise Core',
    title: 'Menem Hefzy Enterprise Hub',
    summary: '4D Transformation Model, Microsoft stack architecture overview, principles, and applied insights.',
    footerLabel: 'Landing Blueprint',
    actionLabel: 'Open Screen',
    targetPage: 'home',
    searchKeywords: 'home landing strategic overview architecture portfolio',
    icon: <Dynamics365Icon className="w-6 h-6" />,
  },
  {
    id: 'p1-ref-process',
    pillar: 'strategic',
    categoryLabel: 'Process Blueprint',
    meta: '7-Layer Map',
    title: 'Reference Architecture (Process Mode)',
    summary: 'Interactive diagram tracing L2/L3 business processes, triggers, and handoffs across systems.',
    footerLabel: 'Process Swimlanes',
    actionLabel: 'Open Screen',
    targetPage: 'reference-arch',
    refMode: 'process',
    searchKeywords: 'reference architecture process mode l2 l3 workflow erp crm',
    icon: <Layers className="w-6 h-6 text-indigo-600" />,
  },
  {
    id: 'p1-ref-data',
    pillar: 'strategic',
    categoryLabel: 'Data Blueprint',
    meta: 'Dataverse + Fabric',
    title: 'Reference Architecture (Data Mode)',
    summary: 'Unified CDM schema, Dataverse tables, OneLake shortcuts, and bi-directional integration stores.',
    footerLabel: 'Dataverse / OneLake',
    actionLabel: 'Open Screen',
    targetPage: 'reference-arch',
    refMode: 'data',
    searchKeywords: 'reference architecture data mode cdm dataverse fabric synapse',
    icon: <FabricIcon className="w-6 h-6" />,
  },
  {
    id: 'p1-ref-2026',
    pillar: 'strategic',
    categoryLabel: '2026 Edition',
    meta: 'Agentic Fabric',
    title: 'Reference Architecture 2026',
    summary: 'Autonomous Copilots, Microsoft Foundry separation, Fabric Lakehouse shortcuts, and sovereign controls.',
    footerLabel: 'Agentic Fabric',
    actionLabel: 'Open Screen',
    targetPage: 'reference-arch-2026',
    searchKeywords: 'reference architecture 2026 copilot studio foundry fabric autonomous agents',
    icon: <FoundryIcon className="w-6 h-6" />,
  },
  {
    id: 'p1-portfolio',
    pillar: 'strategic',
    categoryLabel: 'Executive CV',
    meta: '17+ Years',
    title: 'Executive Portfolio & Credentials',
    summary: 'Leadership history, FastTrack governance track record, strategic impact, and certifications.',
    footerLabel: 'Solution Architect',
    actionLabel: 'Open Screen',
    targetPage: 'portfolio',
    searchKeywords: 'executive portfolio cv credentials menem hefzy certifications fasttrack',
    icon: <EntraIcon className="w-6 h-6" />,
  },
  {
    id: 'p1-directory',
    pillar: 'strategic',
    categoryLabel: 'Pillar Directory',
    meta: '12 Workloads',
    title: 'Dynamics 365 Architecture Directory',
    summary: 'Flagship catalog connecting all 6 CRM and 6 ERP workloads with Dual-Write bridge and SBR workshops.',
    footerLabel: 'Central Hub',
    actionLabel: 'Open Screen',
    targetPage: 'dynamics-directory',
    searchKeywords: 'dynamics directory hub workloads crm erp fasttrack review',
    icon: <Dynamics365Icon className="w-6 h-6" />,
  },

  // Pillar 2: Customer Engagement (CRM & CCaaS)
  {
    id: 'p2-sales',
    pillar: 'customer-exp',
    categoryLabel: 'Sales Intelligence',
    meta: 'B2B Pipeline',
    title: 'Dynamics 365 Sales Deep-Dive',
    summary: 'Predictive deal scorecards, Sales Sequences, Conversation Intelligence, and CPQ quote-to-cash handoffs.',
    footerLabel: 'Revenue Operations',
    actionLabel: 'Deep-Dive',
    targetPage: 'deep-dive',
    targetWorkload: 'sales',
    searchKeywords: 'dynamics sales crm predictive pipeline copilot teams quotation',
    icon: <SalesIcon className="w-6 h-6" />,
  },
  {
    id: 'p2-cs',
    pillar: 'customer-exp',
    categoryLabel: 'Customer Care',
    meta: 'Unified Routing',
    title: 'Customer Service Deep-Dive',
    summary: 'Unified routing engine, skill matching, Copilot case summaries, and SLA entitlement timers.',
    footerLabel: 'Omnichannel Support',
    actionLabel: 'Deep-Dive',
    targetPage: 'deep-dive',
    targetWorkload: 'customer-service',
    searchKeywords: 'dynamics customer service omnichannel case routing sla knowledge base copilot',
    icon: <CustomerServiceIcon className="w-6 h-6" />,
  },
  {
    id: 'p2-fs',
    pillar: 'customer-exp',
    categoryLabel: 'Field Operations',
    meta: 'RSO + IoT Hub',
    title: 'Dynamics 365 Field Service',
    summary: 'Resource Scheduling Optimization (RSO), IoT telemetry alerts, and offline-first mobile work orders.',
    footerLabel: 'Connected Field',
    actionLabel: 'Deep-Dive',
    targetPage: 'deep-dive',
    targetWorkload: 'field-service',
    searchKeywords: 'dynamics field service rso schedule board iot alerts mobile work orders',
    icon: <FieldServiceIcon className="w-6 h-6" />,
  },
  {
    id: 'p2-ci',
    pillar: 'customer-exp',
    categoryLabel: 'Unified CDP',
    meta: 'Zero-ETL OneLake',
    title: 'Customer Insights & CDP',
    summary: 'Map/Match/Merge identity resolution rules, 360-degree unified profiles, and real-time journeys.',
    footerLabel: 'Data & Journeys',
    actionLabel: 'Deep-Dive',
    targetPage: 'deep-dive',
    targetWorkload: 'customer-insights',
    searchKeywords: 'dynamics customer insights cdp identity merge real-time journeys triggers',
    icon: <CustomerInsightsIcon className="w-6 h-6" />,
  },
  {
    id: 'p2-cc',
    pillar: 'customer-exp',
    categoryLabel: 'Conversational AI',
    meta: 'ACS + Nuance',
    title: 'Contact Center (Copilot CCaaS)',
    summary: 'Standalone CCaaS powered by Azure Communication Services, Nuance IVR, and live sentiment assist.',
    footerLabel: 'Voice Telemetry',
    actionLabel: 'Deep-Dive',
    targetPage: 'deep-dive',
    targetWorkload: 'contact-center',
    searchKeywords: 'dynamics contact center voice acs nuance biometrics sbc routing ccaas',
    icon: <ContactCenterIcon className="w-6 h-6" />,
  },
  {
    id: 'p2-cv',
    pillar: 'customer-exp',
    categoryLabel: 'Feedback Analytics',
    meta: '30-Day Guard',
    title: 'Dynamics 365 Customer Voice',
    summary: 'Automated CSAT/NPS survey dispatch, Azure AI sentiment analysis, and closed-loop case recovery.',
    footerLabel: 'Sentiment NLP',
    actionLabel: 'Deep-Dive',
    targetPage: 'deep-dive',
    targetWorkload: 'customer-voice',
    searchKeywords: 'dynamics customer voice survey nps csat sentiment feedback automation',
    icon: <CustomerVoiceIcon className="w-6 h-6" />,
  },

  // Pillar 3: ERP & Supply Chain
  {
    id: 'p3-fin',
    pillar: 'erp-ops',
    categoryLabel: 'Financial Core',
    meta: 'Multi-GAAP / Tax',
    title: 'Dynamics 365 Finance Deep-Dive',
    summary: 'Global Chart of Accounts, multi-currency consolidation, ASC 606 recognition, and Electronic Reporting.',
    footerLabel: 'GL & Tax Engine',
    actionLabel: 'Deep-Dive',
    targetPage: 'deep-dive',
    targetWorkload: 'finance',
    searchKeywords: 'dynamics finance erp general ledger tax zatca eta asc606 consolidation',
    icon: <FinanceIcon className="w-6 h-6" />,
  },
  {
    id: 'p3-scm',
    pillar: 'erp-ops',
    categoryLabel: 'Supply Chain',
    meta: 'In-Memory MRP',
    title: 'Supply Chain Management (SCM)',
    summary: 'Planning Optimization microservice, Advanced Warehouse Management (WMS), and edge scale units.',
    footerLabel: 'WMS & Planning',
    actionLabel: 'Deep-Dive',
    targetPage: 'deep-dive',
    targetWorkload: 'scm',
    searchKeywords: 'dynamics supply chain management scm wms warehouse planning optimization mrp',
    icon: <ScmIcon className="w-6 h-6" />,
  },
  {
    id: 'p3-po',
    pillar: 'erp-ops',
    categoryLabel: 'Project Economy',
    meta: 'WBS + IFRS 15',
    title: 'Dynamics 365 Project Operations',
    summary: 'Universal Resource Scheduling, Project for the Web WBS planning, and Dual-Write milestone invoicing.',
    footerLabel: 'Project-to-Cash',
    actionLabel: 'Deep-Dive',
    targetPage: 'deep-dive',
    targetWorkload: 'project-operations',
    searchKeywords: 'dynamics project operations wbs gantt resource scheduling dual-write billing',
    icon: <ProjectOpsIcon className="w-6 h-6" />,
  },
  {
    id: 'p3-com',
    pillar: 'erp-ops',
    categoryLabel: 'Omnichannel Retail',
    meta: 'Scale Unit POS',
    title: 'Dynamics 365 Commerce Deep-Dive',
    summary: 'Headless Commerce Runtime (CRT), offline Store Commerce POS, and fraud-protected checkout.',
    footerLabel: 'Commerce Scale Unit',
    actionLabel: 'Deep-Dive',
    targetPage: 'deep-dive',
    targetWorkload: 'commerce',
    searchKeywords: 'dynamics commerce retail pos csu scale unit headless ecommerce inventory',
    icon: <CommerceIcon className="w-6 h-6" />,
  },
  {
    id: 'p3-hr',
    pillar: 'erp-ops',
    categoryLabel: 'Talent & Payroll',
    meta: 'F&O Unified Schema',
    title: 'Dynamics 365 Human Resources',
    summary: 'Position hierarchies, compensation bands, certified payroll integration APIs, and Teams ESS.',
    footerLabel: 'People Operations',
    actionLabel: 'Deep-Dive',
    targetPage: 'deep-dive',
    targetWorkload: 'human-resources',
    searchKeywords: 'dynamics human resources hr payroll compensation ess benefits worker entity',
    icon: <HrIcon className="w-6 h-6" />,
  },
  {
    id: 'p3-bc',
    pillar: 'erp-ops',
    categoryLabel: 'Mid-Market Cloud',
    meta: 'Clean-Core AL',
    title: 'Dynamics 365 Business Central',
    summary: 'Cloud-native ERP with modular AL extensions, App Insights telemetry, and Dataverse sync.',
    footerLabel: 'All-in-One ERP',
    actionLabel: 'Deep-Dive',
    targetPage: 'deep-dive',
    targetWorkload: 'business-central',
    searchKeywords: 'dynamics business central erp al extensions smb cloud financials telemetry',
    icon: <BusinessCentralIcon className="w-6 h-6" />,
  },

  // Pillar 4: FastTrack Governance, Toolkits & Calculators
  {
    id: 'p4-matrix',
    pillar: 'governance',
    categoryLabel: 'Integration Patterns',
    meta: 'SLA Benchmarks',
    title: 'Enterprise Integration Matrix',
    summary: 'Comparison across Dual-Write, Virtual Tables, Azure Service Bus, Synapse Link, and Logic Apps.',
    footerLabel: 'Integration Guardrails',
    actionLabel: 'Open Matrix',
    targetPage: 'integration-matrix',
    searchKeywords: 'enterprise integration matrix dual-write service bus virtual entities fabric latency',
    icon: <AzureIcon className="w-6 h-6" />,
  },
  {
    id: 'p4-sxd',
    pillar: 'governance',
    categoryLabel: 'Success by Design',
    meta: 'Go/No-Go Gate',
    title: 'Success by Design Audit Toolkit',
    summary: '5-pillar Solution Blueprint Review questionnaire, risk heatmap matrix, and cutover gate check.',
    footerLabel: 'FastTrack SBR',
    actionLabel: 'Launch Toolkit',
    targetPage: 'sxd-toolkit',
    searchKeywords: 'success by design sbr audit toolkit readiness score risk heatmap fasttrack',
    icon: <ShieldCheck className="w-6 h-6 text-emerald-700" />,
  },
  {
    id: 'p4-sizing',
    pillar: 'governance',
    categoryLabel: 'Cloud Estimator',
    meta: 'Capacity & Licensing',
    title: 'Solution Estimator & Sizing Calculator',
    summary: 'Interactive seat sliders, Dataverse DB/File storage accrual, and FastTrack eligibility validation.',
    footerLabel: 'Seat & DB Sizing',
    actionLabel: 'Run Estimator',
    targetPage: 'sizing-calculator',
    searchKeywords: 'solution sizing calculator licenses costs dataverse storage estimation fasttrack',
    icon: <Database className="w-6 h-6 text-brand-purple" />,
  },
  {
    id: 'p4-cases',
    pillar: 'governance',
    categoryLabel: 'Production Proof',
    meta: 'Banking · Retail · Edu',
    title: 'Customer Case Studies & Success',
    summary: 'Production implementations across 35,000+ seats detailing business challenges and audited metrics.',
    footerLabel: 'Client Outcomes',
    actionLabel: 'Read Cases',
    targetPage: 'case-studies',
    searchKeywords: 'customer case studies success stories roi metrics banking retail education',
    icon: <Dynamics365Icon className="w-6 h-6" />,
  },
  {
    id: 'p4-console',
    pillar: 'governance',
    categoryLabel: 'AI Workbench',
    meta: '6 Agent Channels',
    title: 'Direct Advisory Suite & Console',
    summary: 'Multi-agent workspace for Copilot Studio KB queries, M365 advisory launchers, and Opal prototyping.',
    footerLabel: 'Advisor Console',
    actionLabel: 'Open Console',
    targetPage: 'agent-console',
    searchKeywords: 'agent console copilot studio advisory m365 bot framework',
    icon: <PowerAppsIcon className="w-6 h-6" />,
  },
  {
    id: 'p4-tech',
    pillar: 'governance',
    categoryLabel: 'Full Cloud Stack',
    meta: 'CAF + Well-Architected',
    title: 'Microsoft Technology Architecture',
    summary: 'Technical decomposition across Entra ID, Power Platform, Microsoft Fabric, and Azure integration.',
    footerLabel: 'Stack Deep-Dive',
    actionLabel: 'Open Screen',
    targetPage: 'microsoft-tech',
    searchKeywords: 'microsoft technology architecture azure entra fabric power platform stack',
    icon: <AzureIcon className="w-6 h-6" />,
  },
];

export const MasterIndexPage: React.FC<MasterIndexPageProps> = ({
  onNavigate,
  initialExportOpen = false,
}) => {
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [gccMode, setGccMode] = useState<GccFilterMode>('all');
  const [exportModalOpen, setExportModalOpen] = useState(initialExportOpen);
  const [downloadedTag, setDownloadedTag] = useState<string | null>(null);

  const filteredCards = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return MASTER_CARDS.filter((c) => {
      if (activeCategory !== 'all' && activeCategory !== 'regional-gcc' && c.pillar !== activeCategory) {
        return false;
      }
      if (!q) return true;
      return `${c.title} ${c.summary} ${c.categoryLabel} ${c.searchKeywords}`.toLowerCase().includes(q);
    });
  }, [activeCategory, searchTerm]);

  const showPillar = (p: Exclude<CategoryId, 'all'>) => {
    if (activeCategory === 'all') return true;
    return activeCategory === p;
  };

  const showGccCard = (types: GccFilterMode[]) => {
    if (gccMode === 'all') return true;
    return types.includes(gccMode);
  };

  const triggerDownload = (filename: string, content: string, mime: string, tag: string) => {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    setDownloadedTag(tag);
    setTimeout(() => setDownloadedTag(null), 2200);
  };

  const downloadJsonCatalog = () => {
    const payload = {
      portal: 'Menem Hefzy — Enterprise Applications & Solution Architecture',
      exportedAt: new Date().toISOString(),
      pillars: [
        'Strategic Foundations & Reference Maps',
        'Customer Engagement (CRM & CCaaS)',
        'Finance, Operations & Supply Chain (ERP)',
        'FastTrack Governance, Toolkits & Calculators',
        'Egypt & GCC Sovereign Deployments (Dec 2026)',
      ],
      workloads: MASTER_CARDS.map((c) => ({
        id: c.id,
        title: c.title,
        category: c.categoryLabel,
        summary: c.summary,
      })),
    };
    triggerDownload(
      'menem-hefzy-architecture-catalog.json',
      JSON.stringify(payload, null, 2),
      'application/json',
      'json'
    );
  };

  const downloadExecutiveBrief = () => {
    const md = `# Menem Hefzy — Enterprise Architecture Executive Brief\n\n## 4D Transformation Model\n1. Discover -> Gate 1 Business Alignment\n2. Design -> Gate 2 Architecture Approval\n3. Deliver -> Gate 3 Production Readiness\n4. Drive Value -> Gate 4 Value Realization\n\n## Included Architecture Pillars\n${MASTER_CARDS.map((c) => `- **${c.title}** (${c.categoryLabel}): ${c.summary}`).join('\n')}\n\n## Regional Sovereign Matrix (Dec 2026)\n- Egypt ETA E-Invoicing (UBL 2.1 / JSON v1.0, HSM Digital Signing)\n- KSA ZATCA Phase 2 & UAE FTA VAT (Saudi Central / UAE North)\n- Local Business Data (LBD) & Azure Arc Hybrid Topologies\n`;
    triggerDownload(
      'menem-hefzy-executive-architecture-brief.md',
      md,
      'text/markdown',
      'md'
    );
  };

  const filterButtons: { id: CategoryId; label: string }[] = [
    { id: 'all', label: 'All Architecture Modules' },
    { id: 'strategic', label: 'Strategic & Ref Maps' },
    { id: 'customer-exp', label: 'Customer Engagement (CRM)' },
    { id: 'erp-ops', label: 'ERP & Supply Chain' },
    { id: 'governance', label: 'Toolkits & Governance' },
    { id: 'regional-gcc', label: 'Egypt & GCC Deployments' },
  ];

  const renderPillarSection = (
    pillarId: Exclude<CategoryId, 'all' | 'regional-gcc'>,
    title: string,
    subtitle: string,
    iconBg: string,
    iconNode: React.ReactNode
  ) => {
    if (!showPillar(pillarId)) return null;
    const cards = filteredCards.filter((c) => c.pillar === pillarId);
    if (cards.length === 0 && searchTerm.trim()) return null;

    return (
      <section className="space-y-6">
        <div className="flex items-center gap-3 pb-3 border-b border-slate-200">
          <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${iconBg}`}>
            {iconNode}
          </div>
          <div>
            <h2 className="font-heading text-xl font-bold text-brand-navy">{title}</h2>
            <p className="text-xs text-brand-muted">{subtitle}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {cards.map((card) => (
            <div
              key={card.id}
              className="p-5 rounded-2xl bg-white border border-slate-200 flex flex-col justify-between hover:border-brand-purple/50 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-slate-500 mb-3">
                  <span className="font-semibold text-brand-purple">{card.categoryLabel}</span>
                  <span>{card.meta}</span>
                </div>
                <div className="flex items-center gap-2.5 mb-2">
                  <div className="shrink-0">{card.icon}</div>
                  <h3 className="font-heading text-base font-bold text-brand-navy">{card.title}</h3>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">{card.summary}</p>
              </div>
              <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[11px] font-medium text-slate-500">{card.footerLabel}</span>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate(card.targetPage, {
                      workload: card.targetWorkload,
                      refMode: card.refMode,
                    })
                  }
                  className="text-xs font-semibold text-brand-purple hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>{card.actionLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  };

  return (
    <div className="w-full py-12">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Hero Header */}
        <section className="space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <p className="text-xs font-semibold text-brand-purple mb-1.5">
                Unified Enterprise Architecture Catalog
              </p>
              <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-navy tracking-tight">
                Cloud Architecture Master Index
              </h1>
              <p className="text-sm sm:text-base text-brand-muted max-w-3xl mt-2 leading-relaxed">
                Search, filter, and launch any interactive reference diagram, Dynamics 365 workload blueprint, governance audit toolkit, or regional compliance model.
              </p>
            </div>

            <button
              id="export-packages"
              type="button"
              onClick={() => setExportModalOpen(true)}
              className="px-4 py-2.5 rounded-xl bg-brand-navy hover:bg-brand-purple text-white text-xs sm:text-sm font-semibold transition-colors inline-flex items-center gap-2 shrink-0 cursor-pointer whitespace-nowrap self-start lg:self-auto"
            >
              <Download className="w-4 h-4" />
              <span>Export Architecture Briefs</span>
            </button>
          </div>

          {/* Search & Category Filter Controls */}
          <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200 space-y-4">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search workloads, compliance standards (ETA, ZATCA), Dual-Write, Fabric, or toolkits..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-brand-purple"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {filterButtons.map((btn) => (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => setActiveCategory(btn.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    activeCategory === btn.id
                      ? 'bg-brand-navy text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {btn.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Empty Search State */}
        {activeCategory !== 'regional-gcc' && filteredCards.length === 0 && (
          <div className="bg-white rounded-2xl p-10 border border-slate-200 text-center space-y-3">
            <p className="font-heading text-lg font-bold text-brand-navy">
              No architecture modules matched “{searchTerm}”
            </p>
            <p className="text-xs text-brand-muted">
              Try searching for a Dynamics 365 workload, Dual-Write, OneLake, FastTrack, or clear filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchTerm('');
                setActiveCategory('all');
              }}
              className="px-4 py-2 rounded-lg bg-brand-purple text-white text-xs font-semibold cursor-pointer"
            >
              Reset Search &amp; Filters
            </button>
          </div>
        )}

        {/* Pillars 1 - 4 */}
        {renderPillarSection(
          'strategic',
          'Pillar 1: Strategic Foundations & Reference Maps',
          'Executive credentials, 7-layer process & data reference maps, 2026 edition, and application directory.',
          'bg-purple-100 text-brand-purple',
          <Layers className="w-5 h-5" />
        )}
        {renderPillarSection(
          'customer-exp',
          'Pillar 2: Customer Engagement (CRM & CCaaS)',
          'Omnichannel sales, real-time marketing journeys, field dispatch, voice CCaaS, and sentiment analytics.',
          'bg-teal-100 text-brand-teal',
          <CustomerServiceIcon className="w-5 h-5" />
        )}
        {renderPillarSection(
          'erp-ops',
          'Pillar 3: Finance, Operations & Supply Chain (ERP)',
          'Multi-entity financial ledger, warehouse automation, project accounting, retail scale units, and HR.',
          'bg-emerald-100 text-emerald-800',
          <FinanceIcon className="w-5 h-5" />
        )}
        {renderPillarSection(
          'governance',
          'Pillar 4: FastTrack Governance, Toolkits & Calculators',
          'Cross-workload integration patterns, FastTrack audit scorecards, sizing estimators, and client proof.',
          'bg-blue-100 text-blue-800',
          <ShieldCheck className="w-5 h-5" />
        )}

        {/* Pillar 5: Egypt & GCC Regional Deployments & Sovereign Localizations */}
        {(activeCategory === 'all' || activeCategory === 'regional-gcc') && (
          <section id="regional-gcc-section" className="space-y-6 scroll-mt-24">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-200">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-700 text-white flex items-center justify-center shrink-0">
                  <Globe className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-heading text-xl sm:text-2xl font-bold text-brand-navy">
                      Pillar 5: Egypt &amp; GCC Deployments &amp; Sovereign Localizations
                    </h2>
                    <span className="text-xs font-semibold text-emerald-700">· Dec 2026 Standards</span>
                  </div>
                  <p className="text-xs text-brand-muted mt-0.5">
                    Microsoft Sovereign Cloud, Local Business Data (LBD On-Premises), and Azure Arc Hybrid topologies for MEA &amp; Gulf.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold text-slate-500">Deployment Mode:</span>
                <div className="inline-flex rounded-lg p-1 bg-slate-100 border border-slate-200 text-xs">
                  {(
                    [
                      ['all', 'All Modes'],
                      ['cloud', 'Sovereign Cloud'],
                      ['onprem', 'On-Premises (LBD)'],
                      ['hybrid', 'Azure Arc Hybrid'],
                    ] as [GccFilterMode, string][]
                  ).map(([mode, label]) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setGccMode(mode)}
                      className={`px-2.5 py-1 rounded-md font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        gccMode === mode
                          ? 'bg-white text-brand-navy shadow-sm'
                          : 'text-slate-600 hover:text-brand-navy'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {showGccCard(['cloud', 'hybrid']) && (
                <div className="p-6 rounded-2xl bg-white border border-slate-200 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-xs text-slate-500 mb-3">
                      <span className="font-semibold text-amber-800">Egypt Localization</span>
                      <span className="font-mono">ETA / E-Receipt / CBE</span>
                    </div>
                    <div className="flex items-center gap-2.5 mb-2">
                      <FinanceIcon className="w-6 h-6 shrink-0" />
                      <h3 className="font-heading text-base font-bold text-brand-navy">
                        Egypt ETA E-Invoicing &amp; Tax Compliance
                      </h3>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Direct API integration with Egyptian Tax Authority (ETA) e-Invoicing &amp; e-Receipt portals via Dynamics 365 Electronic Invoicing, HSM hardware token signing, and CBE cloud security controls.
                    </p>
                    <div className="mt-4 p-3 rounded-xl bg-slate-50 border border-slate-100 space-y-1.5 text-xs">
                      <div className="flex justify-between gap-2">
                        <span className="text-slate-500">E-Invoicing Schema</span>
                        <span className="font-semibold text-brand-navy">ETA UBL 2.1 / JSON v1.0</span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span className="text-slate-500">Data Residency</span>
                        <span className="font-semibold text-emerald-700">Egypt In-Country / Vault</span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span className="text-slate-500">Supported D365</span>
                        <span className="font-semibold text-brand-purple">Finance, SCM, BC</span>
                      </div>
                    </div>
                  </div>
                  <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className="font-medium text-slate-500">Certified Localization</span>
                    <button
                      type="button"
                      onClick={() => onNavigate('deep-dive', { workload: 'finance' })}
                      className="font-semibold text-amber-800 hover:underline inline-flex items-center gap-1 cursor-pointer"
                    >
                      <span>Inspect Tax Architecture</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}

              {showGccCard(['cloud', 'hybrid']) && (
                <div className="p-6 rounded-2xl bg-white border border-slate-200 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-xs text-slate-500 mb-3">
                      <span className="font-semibold text-emerald-800">KSA &amp; UAE Hub</span>
                      <span className="font-mono">ZATCA Ph2 / FTA VAT</span>
                    </div>
                    <div className="flex items-center gap-2.5 mb-2">
                      <Dynamics365Icon className="w-6 h-6 shrink-0" />
                      <h3 className="font-heading text-base font-bold text-brand-navy">
                        GCC &amp; KSA ZATCA Phase 2 Integration
                      </h3>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Cryptographic stamp generation (ECDSA secp256k1), XML UBL 2.1 formatting, UUID clearance, and real-time Phase 2 reporting from Microsoft Saudi Central &amp; UAE North regions.
                    </p>
                    <div className="mt-4 p-3 rounded-xl bg-slate-50 border border-slate-100 space-y-1.5 text-xs">
                      <div className="flex justify-between gap-2">
                        <span className="text-slate-500">Cloud Data Centers</span>
                        <span className="font-semibold text-brand-navy">Saudi Central / UAE North</span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span className="text-slate-500">Security Controls</span>
                        <span className="font-semibold text-emerald-700">NCA ECC-1:2018 / NESA</span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span className="text-slate-500">Integration Plane</span>
                        <span className="font-semibold text-brand-purple">Azure Integration Services</span>
                      </div>
                    </div>
                  </div>
                  <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className="font-medium text-slate-500">Sovereign Compliant</span>
                    <button
                      type="button"
                      onClick={() => onNavigate('integration-matrix')}
                      className="font-semibold text-emerald-800 hover:underline inline-flex items-center gap-1 cursor-pointer"
                    >
                      <span>View AIS Topology</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}

              {showGccCard(['onprem', 'hybrid']) && (
                <div className="p-6 rounded-2xl bg-white border border-slate-200 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-xs text-slate-500 mb-3">
                      <span className="font-semibold text-indigo-800">On-Premises &amp; Hybrid</span>
                      <span className="font-mono">LBD + Azure Arc</span>
                    </div>
                    <div className="flex items-center gap-2.5 mb-2">
                      <AzureIcon className="w-6 h-6 shrink-0" />
                      <h3 className="font-heading text-base font-bold text-brand-navy">
                        Local Business Data (LBD) &amp; Azure Arc
                      </h3>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Air-gapped and hybrid deployment topologies for defense, central banking, and critical national infrastructure where databases remain on-premises with Azure Arc / Azure Stack HCI orchestration.
                    </p>
                    <div className="mt-4 p-3 rounded-xl bg-slate-50 border border-slate-100 space-y-1.5 text-xs">
                      <div className="flex justify-between gap-2">
                        <span className="text-slate-500">Database Plane</span>
                        <span className="font-semibold text-brand-navy">On-Prem SQL Always On</span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span className="text-slate-500">Air-Gap Mode</span>
                        <span className="font-semibold text-indigo-700">LBD Standalone Ready</span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span className="text-slate-500">Hybrid Control</span>
                        <span className="font-semibold text-brand-purple">Azure Arc K8s / HCI</span>
                      </div>
                    </div>
                  </div>
                  <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className="font-medium text-slate-500">Air-Gap Ready</span>
                    <button
                      type="button"
                      onClick={() => onNavigate('microsoft-tech')}
                      className="font-semibold text-indigo-800 hover:underline inline-flex items-center gap-1 cursor-pointer"
                    >
                      <span>Inspect Infrastructure</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Dec 2026 Decision Matrix Table */}
            <div className="p-6 rounded-2xl bg-white border border-slate-200 overflow-hidden">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                <div>
                  <h3 className="font-heading text-base font-bold text-brand-navy">
                    Dec 2026 Deployment Matrix: Sovereign Cloud vs. LBD On-Premises vs. Azure Arc Hybrid
                  </h3>
                  <p className="text-xs text-brand-muted">
                    Comparative guidance tailored for sovereign compliance across Egypt, Saudi Arabia, UAE, and Qatar.
                  </p>
                </div>
                <span className="text-xs font-semibold text-slate-500 whitespace-nowrap">FastTrack SBR Guidance</span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50 text-slate-700 font-bold">
                      <th className="py-3 px-4">Architecture Parameter</th>
                      <th className="py-3 px-4 text-emerald-800">1. SaaS Sovereign Cloud (Recommended)</th>
                      <th className="py-3 px-4 text-indigo-800">2. Local Business Data (LBD On-Premises)</th>
                      <th className="py-3 px-4 text-brand-purple">3. Azure Arc Hybrid Deployment</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700">
                    <tr>
                      <td className="py-3 px-4 font-semibold text-brand-navy">Target Regions &amp; Tenancies</td>
                      <td className="py-3 px-4">UAE Central/North, KSA Central, Qatar Central</td>
                      <td className="py-3 px-4">Egypt sovereign centers, Cairo / Alex On-Prem</td>
                      <td className="py-3 px-4">Connected Edge (Cairo, Riyadh, Abu Dhabi)</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-semibold text-brand-navy">Data Residency</td>
                      <td className="py-3 px-4 font-semibold text-emerald-800">100% In-Region Geo</td>
                      <td className="py-3 px-4 font-semibold text-indigo-800">100% On-Premises In-Country</td>
                      <td className="py-3 px-4 font-semibold text-brand-purple">Customer-Controlled Sharding</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-semibold text-brand-navy">Copilot &amp; Generative AI</td>
                      <td className="py-3 px-4">Native Copilot &amp; Azure OpenAI in-region</td>
                      <td className="py-3 px-4">Azure Arc bridge or local SLM</td>
                      <td className="py-3 px-4">Local SLM inference + Cloud RAG</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-semibold text-brand-navy">E-Invoicing (ETA &amp; ZATCA)</td>
                      <td className="py-3 px-4">Managed D365 Electronic Invoicing service</td>
                      <td className="py-3 px-4">Local microservice + physical HSM Token</td>
                      <td className="py-3 px-4">Local HSM edge signer + Azure APIM</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-semibold text-brand-navy">Service Update Cadence</td>
                      <td className="py-3 px-4">Continuous monthly One Version</td>
                      <td className="py-3 px-4">Customer-managed LCS / AD scheduling</td>
                      <td className="py-3 px-4">Azure Arc staged Kubernetes updates</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-semibold text-brand-navy">Best-Fit Sectors</td>
                      <td className="py-3 px-4">Enterprise, GCC banks, retail, telecom</td>
                      <td className="py-3 px-4">Defense, intelligence, strict air-gap</td>
                      <td className="py-3 px-4">Multi-site manufacturing, oil &amp; gas</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        )}

        {/* Executive Navigation Hierarchy */}
        <section className="p-8 rounded-2xl bg-brand-navy text-white">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-semibold text-brand-babyblue">Solution Topology Map</p>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold mt-1">
                Executive Navigation Hierarchy
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 mt-1">
                Recommended architectural review sequence for C-level and FastTrack review boards.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => onNavigate('dynamics-directory')}
                className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-semibold text-white transition-colors cursor-pointer"
              >
                Directory Overview
              </button>
              <button
                type="button"
                onClick={() => onNavigate('sxd-toolkit')}
                className="px-4 py-2 rounded-xl bg-brand-purple hover:bg-purple-700 text-xs font-semibold text-white transition-colors cursor-pointer"
              >
                Audit Checklist
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              ['Step 01 · Discover', 'Foundations & Portfolios', 'Align on executive architecture credentials, 4D Model principles, and target outcomes.'],
              ['Step 02 · Workloads', 'Workload Deep-Dives', 'Evaluate CRM & ERP pillars: Sales, Service, Contact Center, Finance, SCM, and Commerce.'],
              ['Step 03 · Integrate', 'Integration Matrix', 'Inspect Dual-Write, Virtual Tables, OneLake Fabric shortcuts, and Service Bus eventing.'],
              ['Step 04 · Validate', 'Sizing & FastTrack SBR', 'Run capacity calculations and the 5-domain Solution Blueprint Review readiness gate.'],
            ].map(([step, heading, desc]) => (
              <div key={step} className="p-4 rounded-xl bg-white/5 border border-white/10">
                <p className="text-[11px] font-bold text-brand-babyblue">{step}</p>
                <h3 className="font-heading text-sm font-bold text-white mt-1">{heading}</h3>
                <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Export Architecture Packages Modal */}
      {exportModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="export-modal-title"
          className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="bg-white w-full max-w-3xl rounded-2xl border border-slate-200 shadow-2xl overflow-hidden">
            <div className="p-6 bg-brand-navy text-white flex items-center justify-between">
              <div>
                <h3 id="export-modal-title" className="font-heading text-lg sm:text-xl font-bold">
                  Executive Architecture Export &amp; Deck Packages
                </h3>
                <p className="text-xs text-slate-300 mt-0.5">
                  Download machine-readable catalogs or launch interactive governance toolkits.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setExportModalOpen(false)}
                aria-label="Close export modal"
                className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-5 rounded-xl border border-slate-200 bg-slate-50 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-semibold text-brand-purple mb-1">JSON Catalog</p>
                    <h4 className="font-heading text-base font-bold text-brand-navy">
                      Architecture Inventory Schema (.json)
                    </h4>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      Structured JSON inventory of all 5 architectural pillars and 24 reference modules for documentation or EA repositories.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={downloadJsonCatalog}
                    className="mt-4 px-4 py-2 rounded-lg bg-brand-navy hover:bg-brand-purple text-white text-xs font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {downloadedTag === 'json' ? <Check className="w-4 h-4" /> : <FileJson className="w-4 h-4" />}
                    <span>{downloadedTag === 'json' ? 'Downloaded JSON' : 'Download Catalog JSON'}</span>
                  </button>
                </div>

                <div className="p-5 rounded-xl border border-slate-200 bg-slate-50 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-semibold text-brand-teal mb-1">Executive Brief</p>
                    <h4 className="font-heading text-base font-bold text-brand-navy">
                      Executive Architecture Summary (.md)
                    </h4>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      Markdown executive brief summarizing the 4D Model, CRM/ERP workloads, and Dec 2026 Egypt/GCC sovereign compliance matrix.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={downloadExecutiveBrief}
                    className="mt-4 px-4 py-2 rounded-lg bg-brand-purple hover:bg-brand-navy text-white text-xs font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {downloadedTag === 'md' ? <Check className="w-4 h-4" /> : <FileText className="w-4 h-4" />}
                    <span>{downloadedTag === 'md' ? 'Downloaded Markdown' : 'Download Executive Brief'}</span>
                  </button>
                </div>

                <div className="p-5 rounded-xl border border-slate-200 bg-slate-50 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-semibold text-emerald-700 mb-1">FastTrack Governance</p>
                    <h4 className="font-heading text-base font-bold text-brand-navy">
                      Solution Blueprint Review (SBR) Toolkit
                    </h4>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      Open the interactive 5-domain SBR readiness audit, risk heatmap, and production cutover gate.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setExportModalOpen(false);
                      onNavigate('sxd-toolkit');
                    }}
                    className="mt-4 px-4 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>Launch SxD Audit Toolkit</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="p-5 rounded-xl border border-slate-200 bg-slate-50 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-semibold text-indigo-700 mb-1">Regional Blueprint</p>
                    <h4 className="font-heading text-base font-bold text-brand-navy">
                      Egypt &amp; GCC Sovereign Architecture
                    </h4>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      Jump directly to Pillar 5 for ETA E-Invoicing, ZATCA Phase 2, Local Business Data (LBD), and Azure Arc topologies.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setExportModalOpen(false);
                      setActiveCategory('regional-gcc');
                      onNavigate('master-index', { anchor: 'regional-gcc-section' });
                    }}
                    className="mt-4 px-4 py-2 rounded-lg bg-indigo-700 hover:bg-indigo-800 text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>Filter Egypt &amp; GCC Section</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            <div className="px-6 py-3.5 bg-slate-100 border-t border-slate-200 flex items-center justify-between text-xs text-slate-600">
              <span>Menem Hefzy · Enterprise Architecture Suite</span>
              <button
                type="button"
                onClick={() => setExportModalOpen(false)}
                className="px-4 py-1.5 rounded-lg bg-white border border-slate-300 font-semibold hover:bg-slate-50 cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
