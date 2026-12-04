import React from 'react';
import {
  ArrowRight,
  Calendar,
  ExternalLink,
  Layers,
  MessageSquare,
  Workflow,
} from 'lucide-react';
import {
  CopilotStudioIcon,
  CustomerInsightsIcon,
  CustomerServiceIcon,
  DataverseIcon,
  Dynamics365Icon,
  FabricIcon,
  FinanceIcon,
  FoundryIcon,
  Microsoft365Icon,
  PowerAppsIcon,
  PowerAutomateIcon,
  PowerPagesIcon,
  SalesIcon,
  WorkloadIconMap,
} from '../components/MicrosoftIcons';
import { NavigateFn, WorkloadSlug } from '../types/navigation';

interface BusinessApplicationsPageProps {
  onNavigate: NavigateFn;
}

interface CapabilityCard {
  name: string;
  desc: string;
  learnUrl: string;
  slug?: WorkloadSlug;
  Icon: React.ComponentType<{ className?: string }>;
}

const CUSTOMER_REVENUE: CapabilityCard[] = [
  {
    name: 'Dynamics 365 Sales',
    desc: 'Lead and opportunity management, accounts, pipeline, forecasting and revenue operations.',
    learnUrl: 'https://learn.microsoft.com/en-us/dynamics365/sales/',
    slug: 'sales',
    Icon: SalesIcon,
  },
  {
    name: 'Dynamics 365 Customer Insights - Data',
    desc: 'Unified customer profiles, segmentation and customer intelligence.',
    learnUrl: 'https://learn.microsoft.com/en-us/dynamics365/customer-insights/',
    slug: 'customer-insights',
    Icon: CustomerInsightsIcon,
  },
  {
    name: 'Dynamics 365 Customer Insights - Journeys',
    desc: 'Real-time customer journeys and personalized engagement.',
    learnUrl: 'https://learn.microsoft.com/en-us/dynamics365/customer-insights/',
    slug: 'customer-insights',
    Icon: CustomerInsightsIcon,
  },
];

const SERVICE_ENGAGEMENT: CapabilityCard[] = [
  {
    name: 'Dynamics 365 Customer Service',
    desc: 'Case-to-resolution, knowledge, SLA management and service operations.',
    learnUrl: 'https://learn.microsoft.com/en-us/dynamics365/customer-service/',
    slug: 'customer-service',
    Icon: CustomerServiceIcon,
  },
  {
    name: 'Dynamics 365 Contact Center',
    desc: 'Voice and digital engagement, intelligent routing, self-service and integrated agent experiences.',
    learnUrl: 'https://learn.microsoft.com/en-us/dynamics365/contact-center/',
    slug: 'contact-center',
    Icon: WorkloadIconMap['contact-center'],
  },
  {
    name: 'Dynamics 365 Field Service',
    desc: 'Work orders, scheduling, dispatch, mobile service, assets and field operations.',
    learnUrl: 'https://learn.microsoft.com/en-us/dynamics365/field-service/',
    slug: 'field-service',
    Icon: WorkloadIconMap['field-service'],
  },
];

const FINANCE_OPERATIONS: CapabilityCard[] = [
  {
    name: 'Dynamics 365 Finance',
    desc: 'Financial management, accounting, budgeting, cash and financial governance.',
    learnUrl: 'https://learn.microsoft.com/en-us/dynamics365/finance/',
    slug: 'finance',
    Icon: FinanceIcon,
  },
  {
    name: 'Dynamics 365 Supply Chain Management',
    desc: 'Planning, procurement, inventory, manufacturing, warehouse and asset operations.',
    learnUrl: 'https://learn.microsoft.com/en-us/dynamics365/supply-chain/',
    slug: 'scm',
    Icon: WorkloadIconMap.scm,
  },
  {
    name: 'Dynamics 365 Commerce',
    desc: 'Connected retail, stores, digital commerce and order experiences.',
    learnUrl: 'https://learn.microsoft.com/en-us/dynamics365/commerce/',
    slug: 'commerce',
    Icon: WorkloadIconMap.commerce,
  },
  {
    name: 'Dynamics 365 Human Resources',
    desc: 'Core HR, personnel administration, leave, benefits and workforce processes.',
    learnUrl: 'https://learn.microsoft.com/en-us/dynamics365/human-resources/',
    slug: 'human-resources',
    Icon: WorkloadIconMap['human-resources'],
  },
];

const FIT_TO_STANDARD = [
  {
    step: '01 · Standard Capability',
    accent: 'text-brand-teal',
    desc: 'Use standard Dynamics 365 and Microsoft platform capabilities wherever they satisfy the business requirement.',
  },
  {
    step: '02 · Configuration',
    accent: 'text-brand-purple',
    desc: 'Configure processes, forms, views, security, business rules and application behavior before introducing development.',
  },
  {
    step: '03 · Governed Low Code',
    accent: 'text-brand-teal',
    desc: 'Use Microsoft Power Platform to extend business capabilities where standard functionality and configuration are insufficient, within defined governance, security and ALM controls.',
  },
  {
    step: '04 · Integration',
    accent: 'text-brand-purple',
    desc: 'Connect enterprise applications through governed APIs, events, connectors and reusable integration patterns while preserving clearly defined system-of-record ownership.',
  },
  {
    step: '05 · Custom Development',
    accent: 'text-brand-navy',
    desc: 'Introduce custom code when the requirement cannot be met sustainably through standard capabilities, configuration, governed low-code solutions or integration.',
  },
];

const PRINCIPLES = [
  {
    title: 'Business Value Before Technology',
    desc: 'Start with the outcome the organization needs to achieve.',
  },
  {
    title: 'Standard Before Customization',
    desc: 'Use standard Microsoft capabilities wherever they meet the requirement sustainably.',
  },
  {
    title: 'Configuration Before Development',
    desc: 'Prefer configuration before introducing custom development.',
  },
  {
    title: 'Governed Low Code',
    desc: 'Use Power Platform where it provides a maintainable and governed extension model.',
  },
  {
    title: 'Clear Data Ownership',
    desc: 'Define authoritative systems and ownership before designing integrations.',
  },
  {
    title: 'Dataverse for Operational Business Data',
    desc: 'Use Dataverse as the operational data and process foundation where appropriate.',
  },
  {
    title: 'Fabric for Enterprise Analytics',
    desc: 'Separate analytical workloads from operational transaction processing.',
  },
  {
    title: 'API and Event-First Integration',
    desc: 'Favor governed, reusable integration patterns over point-to-point interfaces.',
  },
  {
    title: 'Security & Governance by Design',
    desc: 'Treat identity, security, data protection, compliance and governance as architecture requirements from the start.',
  },
  {
    title: 'ALM from the Beginning',
    desc: 'Design environment, solution, deployment and release governance before development scales.',
  },
  {
    title: 'Design for Change',
    desc: 'Create solutions that can evolve with business processes, organizational priorities and platform capabilities.',
    spanTwo: true,
  },
  {
    title: 'Well-Architected Design',
    desc: 'Apply Microsoft Power Platform and Copilot Studio Architecture Center guidance, Power Platform Well-Architected principles and established architecture patterns when designing enterprise workloads.',
  },
  {
    title: 'Measure Value',
    desc: 'Connect architecture and technology decisions to operational and business KPIs.',
  },
];

export const BusinessApplicationsPage: React.FC<BusinessApplicationsPageProps> = ({ onNavigate }) => {
  const renderCapCard = (card: CapabilityCard) => {
    const IconComp = card.Icon;
    return (
      <div
        key={card.name}
        className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs hover:border-brand-purple/45 hover:shadow-md transition-all"
      >
        <div>
          <div className="h-11 w-11 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-center mb-3">
            <IconComp className="h-7 w-7" />
          </div>
          <h4 className="font-heading text-sm font-bold text-brand-navy mb-1.5">{card.name}</h4>
          <p className="text-xs text-brand-muted leading-relaxed">{card.desc}</p>
        </div>
        <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
          <a
            href={card.learnUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[11px] font-semibold text-brand-purple hover:text-brand-navy"
          >
            <span>MS Learn</span>
            <ExternalLink className="h-3 w-3" />
          </a>
          {card.slug && (
            <button
              type="button"
              onClick={() => onNavigate('deep-dive', { workload: card.slug })}
              className="text-[11px] font-bold text-brand-teal hover:text-brand-navy"
            >
              Deep Dive →
            </button>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="bg-brand-offwhite min-h-screen py-10">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Hero */}
        <section className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-7 sm:p-11 shadow-sm">
          <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-brand-navy via-brand-purple to-brand-teal" />
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-purple mb-4">
            <Dynamics365Icon className="h-4 w-4" />
            <span>Microsoft Business Applications</span>
          </div>
          <h1 className="font-heading text-3xl sm:text-5xl font-extrabold tracking-tight text-brand-navy max-w-4xl leading-tight mb-4">
            Microsoft Business Applications Architecture
          </h1>
          <p className="font-heading text-base sm:text-lg font-bold text-brand-purple max-w-3xl mb-3">
            From Business Processes to Connected Enterprise Applications
          </p>
          <p className="text-sm sm:text-base text-brand-muted max-w-3xl leading-relaxed mb-7">
            Enterprise applications should start with the business processes and outcomes the organization needs to achieve, not with product selection. I design connected Microsoft Business Applications architectures across Dynamics 365, Power Platform, Dataverse, Microsoft Fabric, Azure integration services and the wider enterprise landscape, with clear ownership, architectural boundaries, governance and measurable business value.
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate('reference-arch')}
              className="inline-flex items-center gap-2 rounded-xl bg-brand-purple px-5 py-3 text-xs font-bold text-white shadow-sm hover:bg-brand-navy transition-all"
            >
              <Layers className="h-4 w-4" />
              <span>Explore the Reference Architecture</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('dynamics-directory')}
              className="inline-flex items-center gap-2 rounded-xl bg-brand-navy px-5 py-3 text-xs font-bold text-white shadow-sm hover:bg-brand-purple transition-all"
            >
              <Workflow className="h-4 w-4 text-brand-babyblue" />
              <span>Dynamics 365 Applications Directory</span>
            </button>
            <a
              href="mailto:contact@menemhefzy.com"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-xs font-bold text-brand-navy hover:border-brand-purple transition-all"
            >
              <MessageSquare className="h-4 w-4 text-brand-teal" />
              <span>Discuss Your Business Applications Strategy</span>
            </a>
          </div>
        </section>

        {/* 1. Business Capabilities First */}
        <section>
          <span className="text-xs font-bold uppercase tracking-wider text-brand-teal block mb-1">01 · Capability Map</span>
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-brand-navy mb-2">
            1. Business Capabilities First
          </h2>
          <p className="text-sm text-brand-muted mb-6">
            Microsoft Business Applications should be organized around the capabilities they enable across the enterprise.
          </p>

          <h3 className="text-xs font-extrabold uppercase tracking-wider text-brand-purple mb-3">
            Customer &amp; Revenue
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            {CUSTOMER_REVENUE.map(renderCapCard)}
          </div>

          <h3 className="text-xs font-extrabold uppercase tracking-wider text-brand-teal mb-3">
            Service &amp; Engagement
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            {SERVICE_ENGAGEMENT.map(renderCapCard)}
          </div>

          <h3 className="text-xs font-extrabold uppercase tracking-wider text-brand-navy mb-3">
            Finance &amp; Operations
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {FINANCE_OPERATIONS.map(renderCapCard)}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-brand-purple mb-3">
                Project &amp; Professional Services
              </h3>
              {renderCapCard({
                name: 'Dynamics 365 Project Operations',
                desc: 'Project planning, resourcing, delivery, time, expenses and project financial management.',
                learnUrl: 'https://learn.microsoft.com/en-us/dynamics365/project-operations/',
                slug: 'project-operations',
                Icon: WorkloadIconMap['project-operations'],
              })}
            </div>
            <div>
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-brand-teal mb-3">
                Business Management
              </h3>
              {renderCapCard({
                name: 'Dynamics 365 Business Central',
                desc: 'Integrated business management capabilities spanning finance, operations, sales and service for small and midsize organizations.',
                learnUrl: 'https://learn.microsoft.com/en-us/dynamics365/business-central/',
                slug: 'business-central',
                Icon: WorkloadIconMap['business-central'],
              })}
            </div>
          </div>
        </section>

        {/* 2. Business Process-Led Transformation */}
        <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-purple block mb-1">02 · Process Governance</span>
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-brand-navy mb-2">
            2. Business Process-Led Transformation
          </h2>
          <p className="text-sm text-brand-muted mb-5">
            Technology selection should follow an understanding of the business process and the outcome it is expected to achieve.
          </p>

          <div className="rounded-2xl border border-slate-200 bg-brand-offwhite p-4 mb-4">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-2.5">
              Process-to-Value Chain
            </span>
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
              {[
                'Business Outcome',
                'Business Process',
                'Requirement',
                'Fit-to-Standard Assessment',
                'Application Capability',
                'Validation & Testing',
                'KPI',
                'Business Value',
              ].map((step, i, arr) => (
                <React.Fragment key={step}>
                  <span
                    className={`rounded-lg border px-3 py-1.5 ${
                      step === 'Business Value'
                        ? 'bg-brand-navy border-brand-navy text-white'
                        : step === 'Application Capability'
                        ? 'bg-purple-100 border-purple-300 text-brand-purple'
                        : 'bg-white border-slate-300 text-brand-navy'
                    }`}
                  >
                    {step}
                  </span>
                  {i < arr.length - 1 && <span className="text-brand-teal font-extrabold">→</span>}
                </React.Fragment>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-sky-200 bg-sky-50/70 p-4 mb-4">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
              <strong className="text-xs text-brand-navy">
                Use the Microsoft Business Process Catalog as a structured process reference where applicable:
              </strong>
              <a
                href="https://learn.microsoft.com/en-us/dynamics365/guidance/business-processes/about"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-bold text-brand-purple hover:text-brand-navy"
              >
                Microsoft Learn <ExternalLink className="h-3 w-3" />
              </a>
            </div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
              {['End-to-End Process', 'Business Process Area', 'Business Process', 'Scenario', 'System Process', 'Test Case'].map(
                (item, i, arr) => (
                  <React.Fragment key={item}>
                    <span className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-brand-navy">{item}</span>
                    {i < arr.length - 1 && <span className="text-brand-teal font-extrabold">→</span>}
                  </React.Fragment>
                )
              )}
            </div>
          </div>

          <p className="text-sm text-slate-600 leading-relaxed">
            The objective is not to implement every available application capability. It is to determine which standard capabilities support the required process, where configuration is sufficient, where Power Platform provides an appropriate extension model, where integration with another authoritative system is required, and where custom development is genuinely justified.
          </p>
        </section>

        {/* 3. Fit-to-Standard Before Customization */}
        <section>
          <span className="text-xs font-bold uppercase tracking-wider text-brand-teal block mb-1">
            03 · Extension Decision Hierarchy
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-brand-navy mb-5">
            3. Fit-to-Standard Before Customization
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-4">
            {FIT_TO_STANDARD.map((item) => (
              <div key={item.step} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
                <span className={`text-xs font-extrabold block mb-2 ${item.accent}`}>{item.step}</span>
                <p className="text-xs text-brand-muted leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
          <div className="rounded-xl bg-brand-navy px-5 py-3.5 text-center font-heading text-xs sm:text-sm font-bold text-white">
            Standard <span className="text-brand-teal mx-2">→</span> Configure{' '}
            <span className="text-brand-teal mx-2">→</span> Low Code{' '}
            <span className="text-brand-teal mx-2">→</span> Integrate{' '}
            <span className="text-brand-teal mx-2">→</span> Custom
          </div>
          <p className="mt-2.5 text-center text-xs italic text-brand-muted">
            Customization should be an architectural decision, not the default implementation approach.
          </p>
        </section>

        {/* 4. Business Application Platform */}
        <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-purple block mb-1">
            04 · Low-Code &amp; Data Foundation
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-brand-navy mb-2">
            4. Business Application Platform
          </h2>
          <p className="text-sm text-brand-muted mb-5">
            Dynamics 365 operates as part of a broader application and process platform.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
            {[
              {
                name: 'Microsoft Power Apps',
                desc: 'Business applications and governed extensions.',
                url: 'https://learn.microsoft.com/en-us/power-apps/',
                Icon: PowerAppsIcon,
              },
              {
                name: 'Microsoft Power Pages',
                desc: 'Secure external, customer and partner experiences.',
                url: 'https://learn.microsoft.com/en-us/power-pages/',
                Icon: PowerPagesIcon,
              },
              {
                name: 'Microsoft Power Automate',
                desc: 'Workflow, approvals and process orchestration.',
                url: 'https://learn.microsoft.com/en-us/power-automate/',
                Icon: PowerAutomateIcon,
              },
              {
                name: 'Microsoft Copilot Studio',
                desc: 'Conversational and agent-based experiences connected to enterprise knowledge, applications, actions and business processes.',
                url: 'https://learn.microsoft.com/en-us/microsoft-copilot-studio/',
                Icon: CopilotStudioIcon,
              },
            ].map((item) => {
              const Icon = item.Icon;
              return (
                <div key={item.name} className="rounded-2xl border border-slate-200 bg-slate-50 p-5 flex flex-col justify-between">
                  <div>
                    <div className="h-10 w-10 rounded-xl border border-slate-200 bg-white flex items-center justify-center mb-3">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h4 className="font-heading text-sm font-bold text-brand-navy mb-1.5">{item.name}</h4>
                    <p className="text-xs text-brand-muted leading-relaxed">{item.desc}</p>
                  </div>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1 text-[11px] font-semibold text-brand-purple hover:text-brand-navy"
                  >
                    MS Learn <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              );
            })}
          </div>

          <div className="rounded-2xl border border-purple-200 bg-purple-50/70 p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex items-start gap-4 max-w-2xl">
              <div className="h-11 w-11 rounded-xl border border-purple-200 bg-white flex items-center justify-center shrink-0">
                <DataverseIcon className="h-7 w-7" />
              </div>
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-brand-purple block">
                  Operational Business Data &amp; Process Foundation
                </span>
                <h3 className="font-heading text-lg font-extrabold text-brand-navy mt-0.5 mb-1">
                  Microsoft Dataverse
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Operational business data and process platform supporting Dynamics 365 customer engagement applications and Power Platform solutions. Provides governed business data, security, business logic, APIs and extensibility for applications and processes built on Dataverse.
                </p>
              </div>
            </div>
            <div className="inline-flex items-center gap-2 rounded-xl bg-brand-navy px-4 py-2.5 text-xs font-bold text-white shrink-0">
              <Dynamics365Icon className="h-4 w-4" />
              <span>Dynamics 365 + Power Platform</span>
              <span className="text-brand-teal">→</span>
              <DataverseIcon className="h-4 w-4" />
              <span>Dataverse</span>
            </div>
          </div>
        </section>

        {/* 5. Layered Reference Architecture Preview */}
        <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
          <p className="text-xs italic text-brand-muted mb-4">
            This blueprint represents logical architecture domains and relationships rather than a mandatory runtime or dependency sequence. Individual workloads use the services appropriate to their business, data, integration, security and operational requirements.
          </p>
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-brand-teal block mb-1">05 · Layered Blueprint</span>
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-brand-navy">
                5. Enterprise Business Applications Reference Architecture
              </h2>
              <p className="text-sm text-brand-muted mt-1">
                The business application architecture extends beyond individual Dynamics 365 products.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('reference-arch')}
              className="inline-flex items-center gap-2 rounded-xl bg-brand-purple px-5 py-3 text-xs font-bold text-white hover:bg-brand-navy transition-all"
            >
              <span>Explore the Interactive Reference Architecture</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            <div className="lg:col-span-8 space-y-2">
              {[
                {
                  title: 'Experience & Engagement',
                  bg: 'bg-brand-offwhite border-slate-200',
                  color: 'text-brand-teal',
                  chips: ['Microsoft 365', 'Microsoft Teams', 'Microsoft Outlook', 'Web', 'Mobile', 'Voice', 'Digital Channels'],
                },
                {
                  title: 'Business Applications',
                  bg: 'bg-purple-50/70 border-purple-200',
                  color: 'text-brand-purple',
                  chips: ['Dynamics 365 applications organized by business capability'],
                },
                {
                  title: 'Application & Process Platform',
                  bg: 'bg-sky-50/70 border-sky-200',
                  color: 'text-sky-700',
                  chips: ['Microsoft Power Apps', 'Microsoft Power Pages', 'Microsoft Power Automate', 'Microsoft Copilot Studio'],
                },
                {
                  title: 'Business Data & Process Foundation',
                  bg: 'bg-purple-50/70 border-purple-200',
                  color: 'text-brand-purple',
                  chips: ['Microsoft Dataverse'],
                },
                {
                  title: 'Enterprise Data & Analytics',
                  bg: 'bg-emerald-50/70 border-emerald-200',
                  color: 'text-emerald-700',
                  chips: ['Microsoft Fabric', 'OneLake', 'Microsoft Power BI'],
                },
                {
                  title: 'Integration & Extensibility',
                  bg: 'bg-amber-50/70 border-amber-200',
                  color: 'text-amber-700',
                  chips: ['Microsoft Graph', 'Dataverse APIs', 'Power Platform Connectors', 'Azure Integration Services'],
                },
                {
                  title: 'Enterprise Systems & Data Sources',
                  bg: 'bg-slate-100 border-slate-300',
                  color: 'text-slate-700',
                  chips: ['SAP', 'Oracle', 'Legacy Applications', 'On-Premises Platforms', 'Industry Systems', 'External Services'],
                },
              ].map((layer) => (
                <div key={layer.title} className={`rounded-xl border p-3.5 ${layer.bg}`}>
                  <span className={`text-[10px] font-extrabold uppercase tracking-wider block mb-2 ${layer.color}`}>
                    {layer.title}
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {layer.chips.map((c) => (
                      <span
                        key={c}
                        className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-brand-navy"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-4 flex flex-col gap-4">
              <div className="flex-1 rounded-2xl bg-brand-navy p-5 text-white">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-brand-babyblue block">
                  Cross-Cutting Control Plane
                </span>
                <h3 className="font-heading text-base font-extrabold text-white mt-1.5 mb-3">
                  Cross-Cutting Enterprise Trust &amp; Governance
                </h3>
                <ul className="space-y-2 text-xs text-white/90">
                  <li>· Microsoft Entra ID</li>
                  <li>· Microsoft Purview</li>
                  <li>· Security &amp; Compliance</li>
                  <li>· Environment Strategy</li>
                  <li>· ALM &amp; Managed Environments</li>
                  <li>· Azure Monitor Telemetry</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-pink-200 bg-pink-50/70 p-5">
                <div className="flex items-center gap-2 mb-1.5">
                  <FoundryIcon className="h-5 w-5" />
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-pink-700">
                    Intelligent Application Services
                  </span>
                </div>
                <h3 className="font-heading text-base font-extrabold text-brand-navy mb-1">Microsoft Foundry</h3>
                <p className="text-xs text-brand-muted leading-relaxed">
                  Models · Agent capabilities · Evaluation · Observability · Enterprise application integration
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Operational Data, Analytics & Integration Boundaries */}
        <section>
          <span className="text-xs font-bold uppercase tracking-wider text-brand-purple block mb-1">
            06 · Architectural Boundaries
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-brand-navy mb-2">
            6. Operational Data, Analytics and Enterprise Integration
          </h2>
          <p className="text-sm text-brand-muted mb-5">
            A sustainable architecture maintains clear boundaries between operational applications, analytical platforms and enterprise systems.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
              <div className="h-11 w-11 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-center mb-3">
                <DataverseIcon className="h-7 w-7" />
              </div>
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-brand-purple block mb-1">
                Operational Business Data
              </span>
              <h4 className="font-heading text-base font-bold text-brand-navy mb-2">Microsoft Dataverse</h4>
              <p className="text-xs text-brand-muted leading-relaxed">
                Supports transactional business applications and operational processes.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
              <div className="h-11 w-11 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-center mb-3">
                <FabricIcon className="h-7 w-7" />
              </div>
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-brand-teal block mb-1">
                Enterprise Analytics
              </span>
              <h4 className="font-heading text-base font-bold text-brand-navy mb-2">
                Microsoft Fabric + OneLake + Microsoft Power BI
              </h4>
              <p className="text-xs text-brand-muted leading-relaxed">
                Provides governed analytics, historical analysis, cross-system reporting and enterprise data products. Operational workloads remain in Dataverse; Fabric provides the governed analytical foundation across Microsoft and non-Microsoft data sources where appropriate.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
              <div className="h-11 w-11 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-center mb-3">
                <Microsoft365Icon className="h-7 w-7" />
              </div>
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-brand-navy block mb-1">
                Enterprise Integration
              </span>
              <h4 className="font-heading text-sm font-bold text-brand-navy mb-2">
                Graph · APIs · Virtual Tables · Connectors · APIM · Logic Apps · Service Bus · Event Grid
              </h4>
              <p className="text-xs text-brand-muted leading-relaxed">
                Integration should preserve authoritative systems of record, avoid unnecessary data replication, prefer governed reusable interfaces, and use synchronous, asynchronous or event-driven patterns according to business and technical requirements.
              </p>
            </div>
          </div>
        </section>

        {/* 7. 4D Transformation Model Summary */}
        <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-brand-teal block mb-1">
                07 · Delivery Methodology
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-brand-navy">
                7. From Business Need to Business Value — 4D Transformation Model
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('home', { anchor: 'four-d-model' })}
              className="inline-flex items-center gap-1.5 rounded-xl bg-brand-navy px-4 py-2.5 text-xs font-bold text-white hover:bg-brand-purple transition-all"
            >
              <span>Explore Full 4D Model</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { phase: 'Phase 01', title: 'Discover', chain: 'Business outcomes → Processes → Requirements → Fit-to-Standard', color: 'text-brand-purple' },
              { phase: 'Phase 02', title: 'Design', chain: 'Future state → Architecture → Data → Integration → Security → Governance', color: 'text-brand-teal' },
              { phase: 'Phase 03', title: 'Deliver', chain: 'Configure → Integrate → Migrate → Test → Train → Transition', color: 'text-brand-purple' },
              { phase: 'Phase 04', title: 'Drive Value', chain: 'Operate → Measure → Optimize → Improve', color: 'text-brand-teal' },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <span className={`text-[10px] font-extrabold uppercase tracking-wider block ${item.color}`}>
                  {item.phase}
                </span>
                <h4 className="font-heading text-lg font-extrabold text-brand-navy mt-1 mb-2">{item.title}</h4>
                <p className="text-xs font-semibold text-slate-700 leading-relaxed">{item.chain}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 8. 13 Architecture Principles */}
        <section>
          <span className="text-xs font-bold uppercase tracking-wider text-brand-purple block mb-1">
            08 · Governance Guardrails
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-brand-navy mb-5">
            8. Architecture Principles
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {PRINCIPLES.map((p) => (
              <div
                key={p.title}
                className={`rounded-2xl border border-slate-200 bg-white p-5 shadow-xs ${
                  p.spanTwo ? 'md:col-span-2' : ''
                }`}
              >
                <h4 className="font-heading text-sm font-bold text-brand-navy mb-1.5">{p.title}</h4>
                <p className="text-xs text-brand-muted leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Closing CTA */}
        <section className="rounded-3xl bg-brand-navy p-8 sm:p-12 text-center text-white shadow-lg">
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold mb-3">
            Planning a Microsoft Business Applications Transformation?
          </h2>
          <p className="mx-auto max-w-3xl text-sm sm:text-base text-white/80 leading-relaxed mb-5">
            Whether the priority is modernizing CRM or ERP, transforming customer service, introducing Power Platform, connecting complex enterprise systems, strengthening platform governance or establishing a scalable application architecture, the solution should start with the business outcome and work backward into processes, capabilities and technology.
          </p>
          <p className="text-xs font-semibold text-brand-babyblue mb-7">
            Business Outcomes → Processes → Architecture → Microsoft Platform → Governance → Delivery → Measurable Value
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href="mailto:contact@menemhefzy.com"
              className="inline-flex items-center gap-2 rounded-xl bg-brand-purple px-5 py-3 text-xs font-bold text-white hover:bg-white hover:text-brand-navy transition-all"
            >
              <MessageSquare className="h-4 w-4" />
              <span>Discuss Your Architecture</span>
            </a>
            <a
              href="https://wa.me/201222255883"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-3 text-xs font-bold text-white hover:bg-white/20 transition-all"
            >
              <Calendar className="h-4 w-4" />
              <span>Schedule a Review</span>
            </a>
          </div>
        </section>
      </div>
    </div>
  );
};
