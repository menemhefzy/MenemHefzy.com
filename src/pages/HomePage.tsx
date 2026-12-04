import React, { useState } from 'react';
import {
  Map,
  UserCheck,
  LayoutGrid,
  ArrowRight,
  Layers,
  Headset,
  RefreshCw,
  ShieldCheck,
  Landmark,
  HeartPulse,
  GraduationCap,
  Calendar,
  Mail,
  Download,
  BookOpen,
  X,
  RotateCcw,
} from 'lucide-react';
import { NavigateFn } from '../types/navigation';
import {
  MsLogoIcon,
  CopilotStudioIcon,
  Dynamics365Icon,
  PowerAppsIcon,
  DataverseIcon,
  FabricIcon,
  AzureIcon,
  EntraIcon,
} from '../components/MicrosoftIcons';

interface HomePageProps {
  onNavigate: NavigateFn;
}

interface InsightArticle {
  id: string;
  category: string;
  readTime: string;
  title: string;
  summary: string;
  body: string[];
  recommendedPage: { label: string; page: Parameters<NavigateFn>[0]; anchor?: string };
}

const INSIGHTS_ARTICLES: InsightArticle[] = [
  {
    id: 'process-first',
    category: 'Business Process Architecture',
    readTime: '6 min read',
    title: 'Why Dynamics 365 Implementations Should Start with Business Processes',
    summary: 'Moving from product-led implementation to business process-led solution design.',
    body: [
      'Most troubled ERP and CRM programs do not fail because Dynamics 365 lacks features—they fail because teams configure software screens before aligning end-to-end business processes.',
      'By decomposing Lead-to-Cash, Case-to-Resolution, and Procure-to-Pay against the Microsoft Business Process Catalog during Discover, architects anchor every requirement directly to a measurable business KPI.',
      'When Fit-to-Standard gaps arise, process-first governance makes it immediately clear whether the gap represents true competitive differentiation or legacy habit that should adopt platform standards.',
    ],
    recommendedPage: { label: 'Explore Business Applications Architecture', page: 'business-apps' },
  },
  {
    id: 'sxd-governance',
    category: 'Implementation Governance',
    readTime: '7 min read',
    title: 'Success by Design: From Guidance to Delivery Governance',
    summary: 'Using structured implementation guidance to identify risks before they become production problems.',
    body: [
      'Microsoft Success by Design works best when embedded into delivery stage gates—Business Alignment, Architecture Approval, Production Readiness, and Value Realization—rather than treated as a one-off review.',
      'Reviewing Solution Blueprints, ALM pipelines, Data Migration cutover runbooks, and Integration throttling quotas during Initiate and Implement eliminates high-severity production incidents before UAT.',
      'Structured Go/No-Go readiness checks ensure security, supportability, and operational monitoring are proven before go-live.',
    ],
    recommendedPage: { label: 'Open Success by Design Toolkit', page: 'sxd-toolkit' },
  },
  {
    id: 'extensibility-ladder',
    category: 'Solution Engineering',
    readTime: '5 min read',
    title: 'Configuration, Low-Code or Custom Development?',
    summary: 'A practical decision framework for selecting the right implementation approach.',
    body: [
      'Every customization introduces ongoing upgrade, testing, and regression overhead across Microsoft One Version and Power Platform release waves.',
      'Enforcing a five-tier extensibility discipline—Standard Capability → Configuration → Governed Low-Code → Managed Integration → Isolated Pro-Code—preserves clean-core agility while still supporting genuine enterprise specialization.',
      'Architecture review boards should require explicit total-cost-of-ownership justification whenever requirements escalate above configuration.',
    ],
    recommendedPage: { label: 'View Technology Decision Framework', page: 'microsoft-tech' },
  },
  {
    id: 'crm-erp-boundary',
    category: 'Enterprise Integration',
    readTime: '8 min read',
    title: 'Designing CRM and ERP Integration Without Creating Another Data Silo',
    summary: 'How system-of-record boundaries, integration patterns, and data ownership influence sustainable architecture.',
    body: [
      'Connecting Dynamics 365 CRM and ERP fails when teams replicate every ERP ledger table into Dataverse or treat Operational Dataverse storage as an enterprise analytics warehouse.',
      'Clean boundary architecture keeps customer engagement and workflow state in Dataverse, financial postings and inventory costing authoritative in Finance & Supply Chain, synchronous Dual-Write strictly for shared transactional masters, and analytical consolidation inside Microsoft Fabric OneLake.',
      'Using Azure Service Bus and API Management for asynchronous domain events prevents tightly coupled point-to-point fragility.',
    ],
    recommendedPage: { label: 'Inspect Enterprise Integration Matrix', page: 'integration-matrix' },
  },
  {
    id: 'four-d-model-essay',
    category: 'Transformation Methodology',
    readTime: '6 min read',
    title: 'The 4D Enterprise Architecture Model',
    summary: 'Connecting business, applications, data and integration, and intelligent action within one governed architecture approach.',
    body: [
      'Enterprise transformation requires one coherent loop across Discover, Design, Deliver, and Drive Value—so executive intent never degrades into disconnected technical workstreams.',
      'Each stage ends with a concrete governance gate verifying alignment, architectural integrity, production readiness, and post-go-live KPI realization.',
      'Because operational telemetry in Drive Value feeds straight back into Discover, the architecture evolves deliberately quarter after quarter.',
    ],
    recommendedPage: { label: 'Jump to 4D Model Breakdown', page: 'home', anchor: 'four-d-model' },
  },
];

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const [activeArticle, setActiveArticle] = useState<InsightArticle | null>(null);
  const [activeStageIndex, setActiveStageIndex] = useState<number>(0);

  const stages = [
    {
      code: '01 · DISCOVER',
      title: 'Understand the business before designing the solution.',
      flow: 'Business Outcomes → Processes → Capabilities → Requirements → Fit-to-Standard → Transformation Priorities',
      outcome: 'Transformation Baseline & Prioritized Business Outcomes',
      gate: 'Gate 1 · Business Alignment',
      gateDesc:
        'Confirm the problem, scope, priorities, ownership, value hypothesis and success measures before solution design begins.',
      sxd: 'Strategize + early Initiate',
      tone: 'border-t-brand-purple bg-purple-50/70',
      labelColor: 'text-brand-purple',
    },
    {
      code: '02 · DESIGN',
      title: 'Architect the operating solution before building it.',
      flow: 'Future-State Processes → Solution Architecture → Data → Integration → Security → ALM → Operating Model',
      outcome: 'Governed Solution Blueprint & Delivery Roadmap',
      gate: 'Gate 2 · Architecture Approval',
      gateDesc:
        'Confirm that the proposed solution is fit-to-standard, secure, scalable, supportable and ready to move into controlled implementation.',
      sxd: 'Initiate + early Implement',
      tone: 'border-t-brand-teal bg-sky-50/70',
      labelColor: 'text-brand-teal',
    },
    {
      code: '03 · DELIVER',
      title: 'Build, validate and transition with control.',
      flow: 'Configure → Extend → Integrate → Migrate → Test → Train → Cutover → Transition to Operations',
      outcome: 'Validated, Production-Ready Solution',
      gate: 'Gate 3 · Production Readiness',
      gateDesc:
        'Confirm quality, security, data, performance, adoption, support and operational readiness before go-live.',
      sxd: 'Implement + Prepare + transition to Operate',
      tone: 'border-t-emerald-600 bg-emerald-50/70',
      labelColor: 'text-emerald-700',
    },
    {
      code: '04 · DRIVE VALUE',
      title: 'Operate, measure, optimize and evolve.',
      flow: 'Measure → Learn → Prioritize → Improve',
      outcome: 'Measurable & Sustainable Business Value',
      gate: 'Gate 4 · Value Realization',
      gateDesc:
        'Confirm that expected outcomes are being achieved and feed lessons, opportunities and changing priorities into the next transformation cycle.',
      sxd: 'Operate + continuous improvement',
      tone: 'border-t-brand-purple bg-purple-50/70',
      labelColor: 'text-brand-purple',
    },
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-14 sm:py-20 hero-glow border-b border-slate-200/70 bg-white">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-8 flex flex-col justify-center">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-brand-purple mb-4">
                <span>Enterprise Applications &amp; Solution Architecture</span>
                <span className="text-slate-300" aria-hidden="true">·</span>
                <span className="text-brand-teal">Cairo · Riyadh · Dubai · London</span>
              </div>

              <h1
                className="font-heading font-extrabold text-brand-navy tracking-tight leading-[1.1] mb-5 max-w-2xl"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)', textWrap: 'balance' }}
              >
                Governed Microsoft Enterprise Architecture from Strategy to Production
              </h1>

              <p className="font-body text-base sm:text-lg text-brand-muted leading-relaxed max-w-2xl mb-7">
                I turn complex business requirements into governed, scalable enterprise solutions across Dynamics 365, Power Platform, customer experience, integration, data, and cloud platforms.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('master-index')}
                  className="px-5 py-3 rounded-xl bg-brand-purple hover:bg-brand-navy text-white font-semibold text-sm shadow-sm transition-colors inline-flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Map className="w-4 h-4" />
                  <span>Explore Master Index</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('dynamics-directory')}
                  className="px-5 py-3 rounded-xl bg-brand-teal hover:bg-brand-navy text-white font-semibold text-sm shadow-sm transition-colors inline-flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <LayoutGrid className="w-4 h-4" />
                  <span>Dynamics 365 Directory (12 Apps)</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('portfolio')}
                  className="px-5 py-3 rounded-xl bg-white hover:bg-slate-50 text-brand-navy border border-slate-200 font-semibold text-sm transition-colors inline-flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <UserCheck className="w-4 h-4 text-brand-purple" />
                  <span>Executive Portfolio &amp; CV</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-4 bg-brand-navy text-white rounded-2xl p-6 sm:p-7 flex flex-col justify-between border border-slate-800">
              <div>
                <p className="text-xs font-semibold text-brand-babyblue mb-1">Principal Practice Snapshot</p>
                <h2 className="font-heading text-xl font-bold text-white mb-4">Menem Hefzy | عبد المنعم حفظي</h2>
                <div className="space-y-3 text-xs text-slate-300 border-t border-white/10 pt-4">
                  <div className="flex items-center justify-between gap-2">
                    <span>Enterprise Experience</span>
                    <span className="font-mono font-bold text-white tabular-nums">17+ Years</span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span>Delivery Governance</span>
                    <span className="font-semibold text-brand-teal">Success by Design</span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span>Core Practice</span>
                    <span className="font-semibold text-white">D365 · Fabric · Azure</span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span>Regional Focus</span>
                    <span className="font-semibold text-white">Egypt, KSA, UAE &amp; EMEA</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => onNavigate('sxd-toolkit')}
                  className="text-xs font-semibold text-brand-babyblue hover:text-white inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <span>Run FastTrack SBR Audit</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('sizing-calculator')}
                  className="text-xs font-semibold text-emerald-300 hover:text-white cursor-pointer"
                >
                  Sizing Estimator
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* From Business Challenge to Enterprise Solution */}
      <section className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200">
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-brand-navy tracking-tight mb-3">
            From Business Challenge to Enterprise Solution
          </h2>
          <p className="font-body text-base text-brand-muted leading-relaxed max-w-4xl">
            Technology works best when it starts with the business. I work with organizations to translate transformation priorities into practical enterprise architectures, connecting business processes, applications, data, integrations, security, governance, and delivery into one coherent solution direction. My approach favors standard capabilities before customization, configuration before development, and architecture decisions that remain supportable long after implementation.
          </p>
        </div>
      </section>

      {/* Microsoft Business Applications Reference Architecture Overview */}
      <section className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-brand-teal mb-1">Microsoft Business Applications</p>
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-brand-navy tracking-tight mb-2">
                Reference Architecture Overview
              </h2>
              <p className="text-sm text-brand-muted leading-relaxed">
                An integrated view of Dynamics 365, Power Platform, Microsoft 365, Copilot, Fabric and Azure — the landscape I design and govern for enterprise transformations.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('reference-arch')}
              className="px-4 py-2.5 rounded-xl bg-brand-purple hover:bg-brand-navy text-white font-semibold text-xs sm:text-sm transition-colors inline-flex items-center gap-2 shrink-0 cursor-pointer whitespace-nowrap"
            >
              <Layers className="w-4 h-4" />
              <span>Interactive Architecture</span>
            </button>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 sm:p-8">
            <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-6">
              <div className="w-12 h-12 rounded-2xl bg-brand-navy text-white flex items-center justify-center mb-3">
                <MsLogoIcon className="w-6 h-6" />
              </div>
              <h3 className="font-heading text-lg font-bold text-brand-navy mb-1">
                7-Layer Enterprise Reference Architecture
              </h3>
              <p className="text-xs text-brand-muted max-w-lg">
                Governed solution topology connecting modern workplace, business applications, intelligent low-code, common data plane, and enterprise cloud integration.
              </p>
            </div>

            {/* 7 Microsoft Ecosystem Stack Tiles */}
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 mb-6">
              <button
                type="button"
                onClick={() => onNavigate('reference-arch', { refMode: 'process' })}
                className="p-3.5 rounded-xl bg-white border border-slate-200 hover:border-brand-purple transition-colors flex flex-col items-center text-center group cursor-pointer"
              >
                <div className="w-9 h-9 rounded-lg bg-purple-50 flex items-center justify-center mb-2">
                  <CopilotStudioIcon className="w-5 h-5" />
                </div>
                <span className="text-xs font-bold text-brand-navy">Copilot</span>
                <span className="text-[11px] text-brand-muted">Experiences</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('dynamics-directory')}
                className="p-3.5 rounded-xl bg-white border border-slate-200 hover:border-brand-purple transition-colors flex flex-col items-center text-center group cursor-pointer"
              >
                <div className="w-9 h-9 rounded-lg bg-blue-50 flex items-center justify-center mb-2">
                  <Dynamics365Icon className="w-5 h-5" />
                </div>
                <span className="text-xs font-bold text-brand-navy">Dynamics 365</span>
                <span className="text-[11px] text-brand-muted">Core Apps</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('business-apps')}
                className="p-3.5 rounded-xl bg-white border border-slate-200 hover:border-brand-purple transition-colors flex flex-col items-center text-center group cursor-pointer"
              >
                <div className="w-9 h-9 rounded-lg bg-fuchsia-50 flex items-center justify-center mb-2">
                  <PowerAppsIcon className="w-5 h-5" />
                </div>
                <span className="text-xs font-bold text-brand-navy">Power Platform</span>
                <span className="text-[11px] text-brand-muted">Low-Code</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('reference-arch', { refMode: 'data' })}
                className="p-3.5 rounded-xl bg-white border border-slate-200 hover:border-brand-purple transition-colors flex flex-col items-center text-center group cursor-pointer"
              >
                <div className="w-9 h-9 rounded-lg bg-emerald-50 flex items-center justify-center mb-2">
                  <DataverseIcon className="w-5 h-5" />
                </div>
                <span className="text-xs font-bold text-brand-navy">Dataverse</span>
                <span className="text-[11px] text-brand-muted">Single Schema</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('reference-arch', { refMode: 'data' })}
                className="p-3.5 rounded-xl bg-white border border-slate-200 hover:border-brand-purple transition-colors flex flex-col items-center text-center group cursor-pointer"
              >
                <div className="w-9 h-9 rounded-lg bg-teal-50 flex items-center justify-center mb-2">
                  <FabricIcon className="w-5 h-5" />
                </div>
                <span className="text-xs font-bold text-brand-navy">MS Fabric</span>
                <span className="text-[11px] text-brand-muted">Analytics</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('integration-matrix')}
                className="p-3.5 rounded-xl bg-white border border-slate-200 hover:border-brand-purple transition-colors flex flex-col items-center text-center group cursor-pointer"
              >
                <div className="w-9 h-9 rounded-lg bg-sky-50 flex items-center justify-center mb-2">
                  <AzureIcon className="w-5 h-5" />
                </div>
                <span className="text-xs font-bold text-brand-navy">Azure Services</span>
                <span className="text-[11px] text-brand-muted">Integration</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('reference-arch', { refMode: 'security' })}
                className="p-3.5 rounded-xl bg-white border border-slate-200 hover:border-brand-purple transition-colors flex flex-col items-center text-center group col-span-2 sm:col-span-2 lg:col-span-1 cursor-pointer"
              >
                <div className="w-9 h-9 rounded-lg bg-indigo-50 flex items-center justify-center mb-2">
                  <EntraIcon className="w-5 h-5" />
                </div>
                <span className="text-xs font-bold text-brand-navy">Entra ID</span>
                <span className="text-[11px] text-brand-muted">Trust &amp; Security</span>
              </button>
            </div>

            {/* Quick-Jump Actions */}
            <div className="flex flex-wrap gap-2 justify-center pt-4 border-t border-slate-200/70">
              <button
                type="button"
                onClick={() => onNavigate('reference-arch', { refMode: 'process' })}
                className="px-3.5 py-2 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-brand-navy hover:bg-brand-purple hover:text-white hover:border-brand-purple transition-colors cursor-pointer"
              >
                Process Flows (7-Layer)
              </button>
              <button
                type="button"
                onClick={() => onNavigate('reference-arch', { refMode: 'data' })}
                className="px-3.5 py-2 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-brand-navy hover:bg-brand-teal hover:text-white hover:border-brand-teal transition-colors cursor-pointer"
              >
                Data Flows &amp; OneLake
              </button>
              <button
                type="button"
                onClick={() => onNavigate('reference-arch-2026')}
                className="px-3.5 py-2 rounded-lg bg-brand-purple/10 border border-brand-purple/25 text-xs font-semibold text-brand-purple hover:bg-brand-purple hover:text-white transition-colors cursor-pointer"
              >
                2026 Full Architecture Map
              </button>
              <button
                type="button"
                onClick={() => onNavigate('dynamics-directory')}
                className="px-3.5 py-2 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-brand-navy hover:bg-brand-navy hover:text-white transition-colors cursor-pointer"
              >
                D365 Applications Directory
              </button>
              <button
                type="button"
                onClick={() => onNavigate('master-index', { anchor: 'regional-gcc-section' })}
                className="px-3.5 py-2 rounded-lg bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-800 hover:bg-emerald-700 hover:text-white transition-colors cursor-pointer"
              >
                Egypt &amp; GCC Sovereign Cloud
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* What I Do */}
      <section className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="mb-6">
          <p className="text-xs font-semibold text-brand-purple mb-1">Core Capabilities</p>
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-brand-navy tracking-tight">
            What I Do Across Enterprise Programs
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-2xl p-6 border border-slate-200 flex flex-col justify-between">
            <div>
              <LayoutGrid className="w-7 h-7 text-brand-purple mb-3" />
              <h3 className="font-heading text-base font-bold text-brand-navy mb-2">Enterprise Applications</h3>
              <p className="text-xs text-brand-muted leading-relaxed mb-3">
                Design connected CRM and ERP solutions around real business processes, clear ownership, and measurable outcomes.
              </p>
            </div>
            <p className="text-[11px] text-slate-600 pt-3 border-t border-slate-100">
              Dynamics 365 · Power Platform · Business Process Architecture
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200 flex flex-col justify-between">
            <div>
              <Headset className="w-7 h-7 text-brand-teal mb-3" />
              <h3 className="font-heading text-base font-bold text-brand-navy mb-2">
                Customer Experience &amp; Contact Center
              </h3>
              <p className="text-xs text-brand-muted leading-relaxed mb-3">
                Connect customer service, contact center, digital channels, knowledge, routing, field operations, and customer information into a consistent service experience.
              </p>
            </div>
            <p className="text-[11px] text-slate-600 pt-3 border-t border-slate-100">
              D365 Customer Service · Contact Center · Customer Insights · Field Service
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200 flex flex-col justify-between">
            <div>
              <RefreshCw className="w-7 h-7 text-brand-purple mb-3" />
              <h3 className="font-heading text-base font-bold text-brand-navy mb-2">Enterprise Integration</h3>
              <p className="text-xs text-brand-muted leading-relaxed mb-3">
                Connect Microsoft platforms with ERP, telephony, payments, line-of-business applications, APIs, events, and external services while preserving system-of-record boundaries.
              </p>
            </div>
            <p className="text-[11px] text-slate-600 pt-3 border-t border-slate-100">
              Azure Integration Services · Dataverse · Dual-Write · Service Bus
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200 flex flex-col justify-between">
            <div>
              <ShieldCheck className="w-7 h-7 text-brand-teal mb-3" />
              <h3 className="font-heading text-base font-bold text-brand-navy mb-2">
                Architecture &amp; Governance
              </h3>
              <p className="text-xs text-brand-muted leading-relaxed mb-3">
                Establish the architecture principles, implementation controls, security boundaries, data ownership, lifecycle practices, and governance needed for sustainable transformation.
              </p>
            </div>
            <p className="text-[11px] text-slate-600 pt-3 border-t border-slate-100">
              Success by Design · ALM · Architecture Governance · Fit-to-Standard
            </p>
          </div>
        </div>
      </section>

      {/* 4D Transformation Model */}
      <section id="four-d-model" className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200">
          <p className="text-xs font-semibold text-brand-purple mb-1">The 4D Transformation Model</p>
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-brand-navy tracking-tight mb-2">
            From Business Need to Measurable Business Value
          </h2>
          <p className="font-body text-sm sm:text-base text-brand-muted leading-relaxed max-w-3xl mb-6">
            A business-led, process-driven and governance-by-design approach that connects strategic outcomes to solution architecture, controlled delivery, operational adoption and measurable business value.
          </p>

          {/* 4 Interactive Stage Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
            {stages.map((st, idx) => (
              <button
                key={st.code}
                type="button"
                onClick={() => setActiveStageIndex(idx)}
                className={`text-left p-4 rounded-xl border border-slate-200 border-t-4 transition-colors cursor-pointer flex flex-col justify-between ${
                  st.tone
                } ${activeStageIndex === idx ? 'ring-2 ring-brand-purple/30' : ''}`}
              >
                <div>
                  <span className={`font-heading text-sm font-bold block mb-1 ${st.labelColor}`}>{st.code}</span>
                  <p className="text-xs text-brand-navy font-semibold mb-2">{st.title}</p>
                  <p className="text-[11px] text-slate-700 font-medium leading-relaxed mb-2">{st.flow}</p>
                  <p className="text-[11px] text-brand-muted mb-3">
                    <strong className="text-brand-navy">Outcome:</strong> {st.outcome}
                  </p>
                </div>
                <div className="p-2.5 rounded-lg bg-white border border-slate-200/80">
                  <p className={`text-[11px] font-bold ${st.labelColor}`}>{st.gate}</p>
                  <p className="text-[11px] text-brand-muted mt-0.5 leading-snug">{st.gateDesc}</p>
                </div>
              </button>
            ))}
          </div>

          {/* Feedback Loop Indicator */}
          <div className="flex items-center justify-center gap-2 py-2 text-xs text-brand-muted">
            <RotateCcw className="w-3.5 h-3.5 text-brand-purple" />
            <span>Operational Insight &amp; Improvement Priorities feed back into Discover</span>
          </div>

          {/* Microsoft Success by Design 5-Phase Alignment */}
          <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-5">
            <p className="text-xs font-bold text-brand-teal mb-3 text-center">
              Alignment with Microsoft Success by Design
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2 mb-3">
              {['Strategize', 'Initiate', 'Implement', 'Prepare', 'Operate'].map((phase, idx, arr) => (
                <React.Fragment key={phase}>
                  <span className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-brand-navy">
                    {phase}
                  </span>
                  {idx < arr.length - 1 && <ArrowRight className="w-3.5 h-3.5 text-slate-400" />}
                </React.Fragment>
              ))}
            </div>
            <p className="text-[11px] text-brand-muted text-center mb-3">
              Microsoft’s five-phase Success by Design implementation lifecycle
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 text-xs text-brand-muted">
              {stages.map((st, idx) => (
                <div
                  key={st.code}
                  className={`p-2.5 rounded-lg bg-white border ${
                    activeStageIndex === idx ? 'border-brand-purple' : 'border-slate-200'
                  }`}
                >
                  <span className={`font-semibold ${st.labelColor}`}>{st.code.split('·')[1].trim()}</span> → {st.sxd}
                </div>
              ))}
            </div>
            <p className="text-[11px] text-brand-muted mt-3 text-center">
              This is a practical alignment, not an official Microsoft mapping. The 4D Transformation Model does not replace or rename Microsoft Success by Design.
            </p>
          </div>

          {/* Continuous Governance & Assurance */}
          <div className="mt-4 rounded-2xl bg-brand-navy p-5 text-white text-center">
            <p className="text-xs font-bold text-brand-babyblue mb-2">Continuous Governance &amp; Assurance</p>
            <p className="text-xs text-white/90 font-medium leading-relaxed">
              Architecture · Security · Data · Integration · Compliance · ALM · Quality · Adoption · Operations · Value
            </p>
            <p className="text-[11px] text-slate-300 mt-2 leading-relaxed max-w-3xl mx-auto">
              The 4D Transformation Model is technology-independent by design. For Microsoft-based transformations, it operates alongside Microsoft Success by Design, the Microsoft Business Process Catalog, Power Platform Well-Architected, and the Cloud Adoption Framework.
            </p>
          </div>

          {/* End-to-End Traceability */}
          <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-5 text-center">
            <p className="text-xs font-bold text-brand-purple mb-2">End-to-End Traceability</p>
            <p className="text-xs text-brand-navy font-medium leading-relaxed">
              Business Outcome → End-to-End Process → Process Area → Business Process → Scenario → System Process → Requirement → Solution Component → Test Case → KPI → Business Value
            </p>
            <p className="text-[11px] text-brand-muted mt-1.5">
              Every cycle uses operational insight and measurable outcomes to inform the next business priority.
            </p>
          </div>
        </div>
      </section>

      {/* Sectors and Capabilities */}
      <section className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="mb-6">
          <p className="text-xs font-semibold text-brand-teal mb-1">Experience Across Complex Environments</p>
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-brand-navy tracking-tight">
            Sectors and Capabilities
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="bg-white rounded-2xl p-5 border border-slate-200 text-center flex flex-col items-center">
            <Landmark className="w-7 h-7 text-brand-purple mb-2.5" />
            <p className="text-xs font-semibold text-brand-navy">Government &amp; Public Sector</p>
          </div>
          <div className="bg-white rounded-2xl p-5 border border-slate-200 text-center flex flex-col items-center">
            <Headset className="w-7 h-7 text-brand-teal mb-2.5" />
            <p className="text-xs font-semibold text-brand-navy">Customer Experience</p>
          </div>
          <div className="bg-white rounded-2xl p-5 border border-slate-200 text-center flex flex-col items-center">
            <HeartPulse className="w-7 h-7 text-brand-purple mb-2.5" />
            <p className="text-xs font-semibold text-brand-navy">Healthcare</p>
          </div>
          <div className="bg-white rounded-2xl p-5 border border-slate-200 text-center flex flex-col items-center">
            <RefreshCw className="w-7 h-7 text-brand-teal mb-2.5" />
            <p className="text-xs font-semibold text-brand-navy">Enterprise Integration</p>
          </div>
          <div className="bg-white rounded-2xl p-5 border border-slate-200 text-center flex flex-col items-center">
            <GraduationCap className="w-7 h-7 text-brand-purple mb-2.5" />
            <p className="text-xs font-semibold text-brand-navy">Capability Development</p>
          </div>
        </div>
      </section>

      {/* How I Work — 6 Principles */}
      <section className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200">
          <p className="text-xs font-semibold text-brand-purple mb-1">How I Work</p>
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-brand-navy tracking-tight mb-5">
            Six Operating Principles
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              [
                'Business Value First',
                'Start with the outcome the organization needs to achieve, not the technology it wants to deploy.',
              ],
              [
                'Standard Before Customization',
                'Use standard platform capabilities wherever they can meet the requirement effectively and sustainably.',
              ],
              [
                'Configuration Before Development',
                'Favor configuration and governed low-code approaches before introducing custom development.',
              ],
              [
                'Governance by Design',
                'Treat security, data ownership, integration, architecture, ALM, compliance, and supportability as design requirements from the beginning.',
              ],
              [
                'Success by Design',
                'Apply Microsoft’s Success by Design implementation guidance to identify risks early and establish stronger implementation controls.',
              ],
              [
                'Build for Change',
                'Design solutions that can evolve as the organization, technology landscape, and business processes change.',
              ],
            ].map(([title, desc]) => (
              <div key={title} className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <h3 className="font-heading text-sm font-bold text-brand-purple mb-1">{title}</h3>
                <p className="text-xs text-brand-muted leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Menem */}
      <section className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200">
          <p className="text-xs font-semibold text-brand-purple mb-2">About Menem</p>
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            <div className="w-24 h-24 rounded-full border-2 border-brand-navy bg-slate-50 flex items-center justify-center shrink-0">
              <span className="font-heading font-extrabold text-brand-navy text-2xl">MH</span>
            </div>
            <div className="flex-1">
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-brand-navy mb-2">
                Enterprise Architecture with a Delivery Mindset
              </h2>
              <p className="text-sm text-brand-muted leading-relaxed mb-4">
                I am a Senior Manager in Enterprise Applications, working across enterprise architecture, solution design, implementation governance, presales, delivery oversight, and digital transformation. My specialization spans Microsoft Dynamics 365, Power Platform, Microsoft 365, Copilot Studio, Microsoft Fabric, Azure services, customer experience platforms, contact center solutions, enterprise integration, and business process architecture. I also invest heavily in capability development through mentoring, intern training, architecture reviews, and knowledge transfer.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('portfolio')}
                className="px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 text-brand-navy border border-slate-200 font-semibold text-xs sm:text-sm transition-colors inline-flex items-center gap-2 cursor-pointer"
              >
                <UserCheck className="w-4 h-4 text-brand-purple" />
                <span>Learn More About Menem</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Insights with Interactive Reader Modal */}
      <section className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-5">
            <div>
              <p className="text-xs font-semibold text-brand-teal mb-1">Insights</p>
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-brand-navy mb-1">
                Architecture Thinking, Applied
              </h2>
              <p className="text-sm text-brand-muted">
                Practical perspectives on enterprise applications, solution architecture, implementation governance, customer experience, and digital transformation.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActiveArticle(INSIGHTS_ARTICLES[0])}
              className="px-4 py-2.5 rounded-xl bg-brand-purple hover:bg-brand-navy text-white font-semibold text-xs sm:text-sm transition-colors inline-flex items-center gap-2 shrink-0 cursor-pointer whitespace-nowrap"
            >
              <BookOpen className="w-4 h-4" />
              <span>Read Featured Brief</span>
            </button>
          </div>

          <div className="space-y-3">
            {INSIGHTS_ARTICLES.map((art) => (
              <button
                key={art.id}
                type="button"
                onClick={() => setActiveArticle(art)}
                className="w-full text-left p-4 rounded-xl bg-slate-50 hover:bg-purple-50/40 border border-slate-200 hover:border-brand-purple/40 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
                    <span className="font-medium text-brand-teal">{art.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{art.readTime}</span>
                  </div>
                  <h3 className="font-heading text-sm sm:text-base font-bold text-brand-navy">{art.title}</h3>
                  <p className="text-xs text-brand-muted mt-1">{art.summary}</p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-brand-purple whitespace-nowrap shrink-0">
                  <span>Read Brief</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="bg-brand-navy rounded-2xl p-8 sm:p-10 text-center text-white">
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold mb-3">
            Let’s Discuss Your Architecture Challenge
          </h2>
          <p className="text-sm text-slate-300 mb-6 max-w-xl mx-auto leading-relaxed">
            Planning an enterprise application transformation, modernizing customer experience, integrating complex business platforms, or strengthening implementation governance? Let’s start with the business problem and work backward to the right architecture.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <button
              type="button"
              onClick={() => onNavigate('master-index', { anchor: 'export-packages' })}
              className="px-5 py-3 rounded-xl bg-brand-purple hover:bg-purple-700 text-white font-semibold text-xs sm:text-sm transition-colors inline-flex items-center gap-2 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Executive Architecture Decks &amp; Exports</span>
            </button>
            <a
              href="mailto:contact@menemhefzy.com?subject=Architecture%20Discussion"
              className="px-5 py-3 rounded-xl bg-white hover:bg-slate-100 text-brand-navy font-semibold text-xs sm:text-sm transition-colors inline-flex items-center gap-2"
            >
              <Calendar className="w-4 h-4" />
              <span>Schedule a Discussion</span>
            </a>
            <a
              href="mailto:menem.hefzy@gmail.com"
              className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/25 font-semibold text-xs sm:text-sm transition-colors inline-flex items-center gap-2"
            >
              <Mail className="w-4 h-4" />
              <span>Contact Menem</span>
            </a>
          </div>
        </div>
      </section>

      {/* Interactive Insight Reader Modal */}
      {activeArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="insight-modal-title"
          className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-2xl max-w-2xl w-full border border-slate-200 shadow-2xl overflow-hidden">
            <div className="px-6 py-4 bg-brand-navy text-white flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs text-brand-babyblue">
                <span>{activeArticle.category}</span>
                <span aria-hidden="true">·</span>
                <span>{activeArticle.readTime}</span>
              </div>
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                aria-label="Close reader"
                className="p-1.5 rounded-lg hover:bg-white/10 text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 sm:p-8 space-y-4">
              <h3 id="insight-modal-title" className="font-heading text-xl sm:text-2xl font-bold text-brand-navy leading-snug">
                {activeArticle.title}
              </h3>
              <p className="text-sm font-medium text-brand-purple">{activeArticle.summary}</p>
              <div className="space-y-3 text-sm text-slate-700 leading-relaxed pt-2 border-t border-slate-100">
                {activeArticle.body.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </div>
            <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  const target = activeArticle.recommendedPage;
                  setActiveArticle(null);
                  onNavigate(target.page, target.anchor ? { anchor: target.anchor } : undefined);
                }}
                className="px-4 py-2 rounded-xl bg-brand-purple hover:bg-brand-navy text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <span>{activeArticle.recommendedPage.label}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                className="px-4 py-2 rounded-xl bg-white border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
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
