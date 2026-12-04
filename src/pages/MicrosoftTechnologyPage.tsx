import React from 'react';
import {
  Activity,
  ArrowRight,
  BookOpen,
  Calendar,
  Cloud,
  Cpu,
  Headset,
  Layers,
  Link2,
  Mail,
  MessageSquare,
  RefreshCw,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { NavigateFn } from '../types/navigation';

interface MicrosoftTechnologyPageProps {
  onNavigate: NavigateFn;
}

const ENTERPRISE_DOMAINS = [
  {
    title: 'Business Applications',
    desc: 'Support core business capabilities and operational processes through CRM, ERP, service management, field operations, finance, supply chain, projects, and workforce solutions.',
    stack: 'Microsoft Dynamics 365 | Power Platform',
    accent: 'text-brand-purple',
    Icon: Layers,
  },
  {
    title: 'Customer Experience & Service',
    desc: 'Connect customer engagement across service, contact center, digital channels, knowledge, case management, field operations, and customer information.',
    stack: 'Customer Service | Contact Center | Field Service | Customer Insights',
    accent: 'text-brand-teal',
    Icon: Headset,
  },
  {
    title: 'Digital Workplace & Productivity',
    desc: 'Connect people, information, collaboration, documents, business processes, and organizational knowledge across the digital workplace.',
    stack: 'Microsoft 365 | Microsoft Teams | SharePoint Online | Copilot',
    accent: 'text-brand-purple',
    Icon: Users,
  },
  {
    title: 'Data & Intelligence',
    desc: 'Create governed access to enterprise data for reporting, analytics, operational insight, and informed decision-making without creating another disconnected data silo.',
    stack: 'Microsoft Dataverse | Microsoft Fabric | Power BI | Azure Data Services',
    accent: 'text-brand-teal',
    Icon: Activity,
  },
  {
    title: 'Integration',
    desc: 'Connect cloud platforms, ERP, telephony, payments, APIs, legacy applications, and external services while maintaining clear system-of-record and data-ownership boundaries.',
    stack: 'Azure Integration Services | APIs | Events | Dataverse',
    accent: 'text-brand-purple',
    Icon: Link2,
  },
  {
    title: 'Cloud & Platform Services',
    desc: 'Provide the platform foundation for applications, integrations, identity, security, monitoring, extensibility, and enterprise services.',
    stack: 'Microsoft Azure | Microsoft Entra | Azure DevOps',
    accent: 'text-brand-teal',
    Icon: Cloud,
  },
];

const REQUIREMENT_CHAIN = [
  { step: '01', title: 'Business Outcome', desc: 'What does the organization need to achieve?' },
  { step: '02', title: 'Business Process', desc: 'How should the organization operate to achieve that outcome?' },
  { step: '03', title: 'Business Capability', desc: 'What capability is required?' },
  { step: '04', title: 'Solution Architecture', desc: 'Which applications, data, integration, security, and platform responsibilities are needed?' },
  { step: '05', title: 'Technology Selection', desc: 'Which standard capabilities and platforms best satisfy the architecture?' },
  { step: '06', title: 'Controlled Delivery', desc: 'How will the solution be configured, integrated, tested, governed, and transitioned?' },
  { step: '07', title: 'Business Value', desc: 'How will the result be measured and continuously improved?' },
];

const CAPABILITY_CARDS = [
  {
    title: 'Enterprise Applications',
    desc: 'Connect CRM, ERP, workflow, case management, field operations, finance, supply chain, projects, and enterprise processes without creating isolated systems.',
    focus: 'Business Process Architecture | Dynamics 365 | Power Platform | Dataverse',
    Icon: Layers,
  },
  {
    title: 'Customer Experience & Contact Center',
    desc: 'Create consistent service experiences across customer service, voice, digital channels, knowledge, routing, case management, customer information, and field operations.',
    focus: 'Customer Service | Contact Center | Customer Insights | Field Service | Telephony Integration',
    Icon: Headset,
  },
  {
    title: 'Enterprise Integration',
    desc: 'Connect platforms without losing control of ownership, security, master data, transactional responsibilities, or system-of-record boundaries.',
    focus: 'Azure Integration Services | APIs | Events | Dataverse | ERP Integration | Telephony | External Services',
    Icon: Link2,
  },
  {
    title: 'Data & Analytics',
    desc: 'Turn operational information into governed enterprise insight while keeping data ownership, security, lineage, integration, and consumption responsibilities clear.',
    focus: 'Microsoft Fabric | Power BI | Dataverse | Azure Data Services',
    Icon: Activity,
  },
  {
    title: 'Digital Workplace',
    desc: 'Connect people, collaboration, documents, knowledge, communications, and business processes through a governed digital workplace.',
    focus: 'Microsoft 365 | Teams | SharePoint Online | Power Platform',
    Icon: Users,
  },
  {
    title: 'Architecture & Governance',
    desc: 'Establish the principles and controls needed to keep complex technology environments secure, manageable, scalable, and supportable.',
    focus: 'Enterprise Architecture | Solution Architecture | Security | Data | ALM | Integration | Governance',
    Icon: ShieldCheck,
  },
];

const GOVERNANCE_QUESTIONS = [
  { domain: 'Business', q: 'Are we still solving the right business problem?' },
  { domain: 'Architecture', q: 'Does the solution remain aligned with the agreed architecture?' },
  { domain: 'Security', q: 'Are identity, access, privacy, compliance, and security requirements built into the design?' },
  { domain: 'Data', q: 'Is ownership clear, and are we avoiding unnecessary duplication?' },
  { domain: 'Integration', q: 'Are system responsibilities and boundaries still clear?' },
  { domain: 'Lifecycle', q: 'Can the solution be deployed, maintained, upgraded, monitored, and supported effectively?' },
  { domain: 'Adoption', q: 'Are people, processes, operating procedures, and support models ready for the change?' },
  { domain: 'Value', q: 'Are the expected business outcomes actually being achieved?' },
];

export const MicrosoftTechnologyPage: React.FC<MicrosoftTechnologyPageProps> = ({ onNavigate }) => {
  return (
    <div className="bg-brand-offwhite min-h-screen py-10">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8 space-y-12">
        {/* 01 Hero */}
        <section className="rounded-3xl border border-slate-200 bg-white p-7 sm:p-11 shadow-xs">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-purple block mb-3">
            Enterprise Technology Architecture
          </span>
          <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-brand-navy tracking-tight leading-tight max-w-4xl mb-4">
            Turn Business Challenges into Governed Technology Solutions
          </h1>
          <p className="text-sm sm:text-base text-brand-muted leading-relaxed max-w-3xl mb-6">
            Connect business processes, enterprise applications, data, integration, customer experience, and cloud services through an architecture designed around business outcomes.
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate('reference-arch')}
              className="inline-flex items-center gap-2 rounded-xl bg-brand-purple px-5 py-3 text-xs font-bold text-white shadow-sm hover:bg-brand-navy transition-all"
            >
              <Cpu className="h-4 w-4" />
              <span>Explore the Architecture</span>
            </button>
            <a
              href="mailto:contact@menemhefzy.com"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-xs font-bold text-brand-navy hover:border-brand-purple transition-all"
            >
              <Mail className="h-4 w-4 text-brand-teal" />
              <span>Discuss a Technology Challenge</span>
            </a>
          </div>
        </section>

        {/* 02 Philosophy */}
        <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-teal block mb-1">
            Architecture Philosophy
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-brand-navy mb-3">
            Technology Should Start with the Business
          </h2>
          <p className="text-sm sm:text-base text-brand-muted leading-relaxed max-w-4xl mb-3">
            Modern transformation rarely fails because organizations lack technology. The challenge is connecting business priorities, processes, applications, data, integrations, security, and delivery decisions into one coherent technology direction.
          </p>
          <p className="text-sm sm:text-base text-brand-muted leading-relaxed max-w-4xl mb-6">
            The approach starts with the business problem, identifies the capabilities required to solve it, establishes clear architecture boundaries, and then selects the right technology.
          </p>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
            <div className="flex flex-wrap items-center justify-center gap-2.5 text-xs sm:text-sm font-bold text-brand-navy">
              {['Business Outcomes', 'Processes', 'Capabilities', 'Architecture', 'Technology', 'Delivery', 'Measurable Value'].map(
                (item, i, arr) => (
                  <React.Fragment key={item}>
                    <span
                      className={`rounded-lg border px-3 py-1.5 ${
                        item === 'Measurable Value'
                          ? 'bg-brand-navy border-brand-navy text-white'
                          : item === 'Architecture'
                          ? 'bg-teal-50 border-brand-teal/30 text-brand-teal'
                          : item === 'Business Outcomes'
                          ? 'bg-purple-50 border-brand-purple/30 text-brand-purple'
                          : 'bg-white border-slate-200 text-brand-navy'
                      }`}
                    >
                      {item}
                    </span>
                    {i < arr.length - 1 && <span className="text-brand-muted">→</span>}
                  </React.Fragment>
                )
              )}
            </div>
            <p className="mt-3 text-center text-xs font-medium text-brand-muted">
              Technology becomes an enabler of the solution, not the starting point.
            </p>
          </div>
        </section>

        {/* 03 One Connected View of the Enterprise */}
        <section>
          <div className="mb-6 max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-purple block mb-1">
              An Enterprise Technology Architecture
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-brand-navy mb-2">
              One Connected View of the Enterprise
            </h2>
            <p className="text-sm sm:text-base text-brand-muted leading-relaxed">
              Enterprise solutions should not be designed as isolated applications. CRM, ERP, customer experience, productivity, data, integration, cloud services, and operational platforms need clear responsibilities while working together as one enterprise architecture.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
            {ENTERPRISE_DOMAINS.map((d) => {
              const Icon = d.Icon;
              return (
                <div
                  key={d.title}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
                >
                  <div>
                    <div className="flex items-center gap-2.5 mb-3">
                      <Icon className={`h-5 w-5 ${d.accent}`} />
                      <h3 className="font-heading text-base font-bold text-brand-navy">{d.title}</h3>
                    </div>
                    <p className="text-xs text-brand-muted leading-relaxed mb-4">{d.desc}</p>
                  </div>
                  <div className={`border-t border-slate-100 pt-3 text-[11px] font-semibold ${d.accent}`}>{d.stack}</div>
                </div>
              );
            })}
          </div>

          {/* Cross-Cutting Bar */}
          <div className="rounded-2xl bg-brand-navy p-6 text-white flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-brand-babyblue block mb-1">
                Cross-Cutting Foundation
              </span>
              <h3 className="font-heading text-lg font-bold text-white mb-1">Governance, Security &amp; Lifecycle</h3>
              <p className="text-xs text-white/80 max-w-2xl leading-relaxed">
                Apply architecture governance across the entire technology landscape rather than treating governance as a final implementation activity.
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5 shrink-0">
              {['Architecture', 'Security', 'Data', 'Integration', 'Compliance', 'ALM', 'Quality', 'Operations'].map(
                (pill) => (
                  <span key={pill} className="rounded-md border border-white/15 bg-white/10 px-2.5 py-1 text-[11px] font-semibold">
                    {pill}
                  </span>
                )
              )}
            </div>
          </div>
        </section>

        {/* 04 From Requirement to Enterprise Solution */}
        <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-purple block mb-1">
            From Requirement to Enterprise Solution
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-brand-navy mb-2">
            Architecture Before Products
          </h2>
          <p className="text-sm text-brand-muted max-w-3xl mb-6">
            A technology decision should answer a business requirement and fit within the wider enterprise architecture. The solution is developed through a connected chain:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-3">
            {REQUIREMENT_CHAIN.map((item) => (
              <div
                key={item.step}
                className={`rounded-xl border p-4 ${
                  item.step === '01'
                    ? 'border-purple-200 bg-purple-50'
                    : item.step === '04'
                    ? 'border-sky-200 bg-sky-50'
                    : item.step === '07'
                    ? 'border-emerald-200 bg-emerald-50'
                    : 'border-slate-200 bg-slate-50'
                }`}
              >
                <span className="text-[10px] font-bold uppercase tracking-wider text-brand-purple block mb-1">
                  {item.step}
                </span>
                <h3 className="font-heading text-sm font-bold text-brand-navy mb-1">{item.title}</h3>
                <p className="text-xs text-brand-muted leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 05 Capability-Driven Design */}
        <section>
          <span className="text-xs font-bold uppercase tracking-wider text-brand-teal block mb-1">
            Capability-Driven Design
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-brand-navy mb-6">
            Solve the Business Capability, Not Just the Application
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {CAPABILITY_CARDS.map((card) => {
              const Icon = card.Icon;
              return (
                <div
                  key={card.title}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
                >
                  <div>
                    <Icon className="h-7 w-7 text-brand-purple mb-3" />
                    <h3 className="font-heading text-base font-bold text-brand-navy mb-2">{card.title}</h3>
                    <p className="text-xs text-brand-muted leading-relaxed mb-4">{card.desc}</p>
                  </div>
                  <div className="rounded-xl border border-slate-200/80 bg-slate-50 p-3 text-[11px] text-brand-muted">
                    <span className="font-bold text-brand-navy block mb-0.5">Architecture focus:</span>
                    {card.focus}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 06 Standard First, Extend with Purpose */}
        <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-purple block mb-1">
            Solution Extensibility Discipline
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-brand-navy mb-2">
            Standard First. Extend with Purpose.
          </h2>
          <p className="text-sm text-brand-muted max-w-3xl mb-6">
            Enterprise platforms already provide significant capabilities. Custom development should solve a genuine business or architecture gap, not recreate capabilities that already exist.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 mb-4">
            {[
              { n: '01 — Standard Capability', d: 'Can the requirement be satisfied effectively using the platform as designed?', tone: 'border-emerald-200 bg-emerald-50/70' },
              { n: '02 — Configuration', d: 'Can the platform be configured without changing its core behavior?', tone: 'border-sky-200 bg-sky-50/70' },
              { n: '03 — Governed Low-Code', d: 'Can the gap be addressed through a maintainable low-code solution?', tone: 'border-purple-200 bg-purple-50/70' },
              { n: '04 — Integration', d: 'Does the responsibility properly belong to another enterprise system?', tone: 'border-slate-300 bg-slate-50' },
              { n: '05 — Custom Development', d: 'Is custom development justified by a genuine business, technical, regulatory, or experience requirement?', tone: 'border-amber-200 bg-amber-50/70' },
            ].map((l) => (
              <div key={l.n} className={`rounded-xl border p-4 ${l.tone}`}>
                <span className="font-heading text-xs font-extrabold text-brand-navy block mb-1.5">{l.n}</span>
                <p className="text-xs text-brand-muted leading-relaxed">{l.d}</p>
              </div>
            ))}
          </div>
          <p className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs sm:text-sm font-medium text-brand-navy">
            This approach reduces unnecessary complexity while improving maintainability, upgradeability, governance, and long-term supportability.
          </p>
        </section>

        {/* 07 4D Transformation Model */}
        <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-purple block mb-1">
            The 4D Transformation Model
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-brand-navy mb-2">
            From Business Need to Measurable Value
          </h2>
          <p className="text-sm text-brand-muted max-w-3xl mb-6">
            A practical approach for moving from an identified business need to a governed technology solution and measurable business value.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
            {[
              {
                tag: '01 · DISCOVER',
                sub: 'Understand before designing.',
                chain: 'Business Outcomes → Processes → Capabilities → Requirements → Fit-to-Standard → Priorities',
                res: 'A validated transformation baseline and prioritized business outcomes.',
                tone: 'border-purple-200 bg-purple-50',
              },
              {
                tag: '02 · DESIGN',
                sub: 'Architect before building.',
                chain: 'Future-State Processes → Solution Architecture → Data → Integration → Security → ALM → Operating Model',
                res: 'A governed solution blueprint and delivery roadmap.',
                tone: 'border-sky-200 bg-sky-50',
              },
              {
                tag: '03 · DELIVER',
                sub: 'Implement with control.',
                chain: 'Configure → Extend → Integrate → Migrate → Test → Train → Cutover → Transition',
                res: 'A validated, production-ready solution.',
                tone: 'border-emerald-200 bg-emerald-50',
              },
              {
                tag: '04 · DRIVE VALUE',
                sub: 'Measure, improve, and evolve.',
                chain: 'Operate → Measure → Learn → Prioritize → Improve',
                res: 'Sustainable and measurable business value.',
                tone: 'border-purple-200 bg-purple-50',
              },
            ].map((p) => (
              <div key={p.tag} className={`flex flex-col justify-between rounded-xl border p-5 ${p.tone}`}>
                <div>
                  <span className="font-heading text-sm font-extrabold text-brand-navy block mb-1">{p.tag}</span>
                  <p className="text-xs font-semibold text-brand-purple mb-2">{p.sub}</p>
                  <p className="text-[11px] text-brand-muted leading-relaxed mb-3">{p.chain}</p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-white p-2.5 text-[11px] text-brand-muted">
                  <strong className="text-brand-navy block">Result:</strong>
                  {p.res}
                </div>
              </div>
            ))}
          </div>
          <div className="text-center">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-purple">
              <RefreshCw className="h-3.5 w-3.5" />
              Operational insight feeds the next Discover cycle.
            </span>
          </div>
        </section>

        {/* 08 Continuous Governance */}
        <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-teal block mb-1">
            Continuous Assurance
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-brand-navy mb-2">
            Governance Runs Through Everything
          </h2>
          <p className="text-sm text-brand-muted max-w-3xl mb-6">
            Architecture governance should not appear only at a design review or before go-live. It should continuously challenge the decisions being made across the transformation.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {GOVERNANCE_QUESTIONS.map((item) => (
              <div key={item.domain} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <span className="font-heading text-sm font-bold text-brand-navy block mb-1">{item.domain}</span>
                <p className="text-xs text-brand-muted leading-relaxed">{item.q}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 09 Traceability + 10 Building Blocks + 11 Frameworks */}
        <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs space-y-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-brand-purple block mb-1">
              End-to-End Traceability
            </span>
            <h2 className="font-heading text-2xl font-extrabold text-brand-navy mb-4">
              Architecture with Full Traceability
            </h2>
            <div className="space-y-3">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <span className="text-xs font-bold uppercase tracking-wider text-brand-purple block mb-1">
                  Business &amp; Solution Traceability
                </span>
                <p className="text-xs sm:text-sm font-semibold text-brand-navy">
                  Business Outcome → Business Process → Requirement → Architecture Decision → Solution Component → Test Case → KPI → Business Value
                </p>
              </div>
              <div className="rounded-xl border border-sky-200 bg-sky-50/70 p-4">
                <span className="text-xs font-bold uppercase tracking-wider text-brand-teal block mb-1">
                  Microsoft Business Process Catalog Alignment
                </span>
                <p className="text-xs sm:text-sm font-semibold text-brand-navy">
                  End-to-End Process → Business Process Area → Business Process → Scenario → System Process → Test Case
                </p>
              </div>
            </div>
          </div>

          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-brand-teal block mb-1">
              Microsoft Ecosystem Building Blocks
            </span>
            <h2 className="font-heading text-2xl font-extrabold text-brand-navy mb-4">
              Microsoft Technology, Applied as an Architecture
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
              {[
                { name: 'Dynamics 365', desc: 'Enterprise CRM and ERP capabilities.' },
                { name: 'Power Platform', desc: 'Applications, workflow, data, and extensibility.' },
                { name: 'Microsoft 365', desc: 'Productivity, collaboration, content, and the modern workplace.' },
                { name: 'Microsoft Fabric', desc: 'Enterprise data, analytics, and insight.' },
                { name: 'Microsoft Azure', desc: 'Cloud, integration, application, and platform services.' },
                { name: 'Microsoft Entra', desc: 'Identity and access foundation.' },
                { name: 'Azure DevOps', desc: 'Application lifecycle and controlled delivery.', spanTwo: true },
              ].map((b) => (
                <div
                  key={b.name}
                  className={`rounded-xl border border-slate-200 bg-slate-50 p-4 ${b.spanTwo ? 'sm:col-span-2' : ''}`}
                >
                  <h3 className="font-heading text-sm font-bold text-brand-navy mb-1">{b.name}</h3>
                  <p className="text-xs text-brand-muted">{b.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-brand-purple block mb-1">
              Established Frameworks &amp; Controls
            </span>
            <h2 className="font-heading text-2xl font-extrabold text-brand-navy mb-4">
              Architecture Guidance for Microsoft Transformations
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { name: 'Microsoft Success by Design', desc: 'Structured implementation guidance for Dynamics 365 transformation programs.' },
                { name: 'Microsoft Business Process Catalog', desc: 'Business-process structures supporting process-led solution design.' },
                { name: 'Power Platform Well-Architected', desc: 'Architecture guidance for reliable, secure, operationally efficient, and maintainable workloads.' },
                { name: 'Microsoft Cloud Adoption Framework', desc: 'Guidance supporting cloud strategy, planning, readiness, adoption, governance, and management.' },
              ].map((fw) => (
                <div key={fw.name} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <h3 className="font-heading text-sm font-bold text-brand-purple mb-1.5">{fw.name}</h3>
                  <p className="text-xs text-brand-muted leading-relaxed">{fw.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 12 Explore Cards */}
        <section>
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-brand-navy mb-5">
            Explore the Architecture
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                title: 'Business Applications',
                desc: 'CRM, ERP, Power Platform, business processes, and enterprise application architecture.',
                page: 'business-apps' as const,
                Icon: Layers,
              },
              {
                title: 'Reference Architecture',
                desc: 'Explore how applications, data, integration, security, and cloud services connect.',
                page: 'reference-arch' as const,
                Icon: Cpu,
              },
              {
                title: 'Direct Advisory & Copilot',
                desc: 'Interactive advisory console powered by Microsoft Copilot Studio and tenant agents.',
                page: 'agent-console' as const,
                Icon: Cloud,
              },
              {
                title: 'Dynamics 365 Directory',
                desc: 'Browse all 12 CRM & ERP workloads, Dual-Write specs, and deep-dive blueprints.',
                page: 'dynamics-directory' as const,
                Icon: BookOpen,
              },
            ].map((card) => {
              const Icon = card.Icon;
              return (
                <button
                  key={card.title}
                  type="button"
                  onClick={() => onNavigate(card.page)}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 text-left shadow-xs hover:border-brand-purple hover:shadow-md transition-all"
                >
                  <div>
                    <Icon className="h-6 w-6 text-brand-purple mb-3" />
                    <h3 className="font-heading text-base font-bold text-brand-navy mb-1.5">{card.title}</h3>
                    <p className="text-xs text-brand-muted leading-relaxed">{card.desc}</p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-brand-purple">
                    Explore <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="rounded-3xl bg-brand-navy p-8 sm:p-11 text-center text-white shadow-lg">
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold mb-4">
            Start with the Challenge, Not the Product
          </h2>
          <p className="mx-auto max-w-2xl text-sm text-white/80 mb-6">
            Start with the business problem. Then determine the processes, capabilities, architecture, platforms, and delivery approach required to solve it.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href="mailto:contact@menemhefzy.com"
              className="inline-flex items-center gap-2 rounded-xl bg-brand-purple px-5 py-3 text-xs font-bold text-white hover:bg-white hover:text-brand-navy transition-all"
            >
              <Calendar className="h-4 w-4" />
              <span>Discuss a Technology Challenge</span>
            </a>
            <a
              href="https://wa.me/201222255883"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-3 text-xs font-bold text-white hover:bg-white/20 transition-all"
            >
              <MessageSquare className="h-4 w-4" />
              <span>WhatsApp Menem</span>
            </a>
          </div>
        </section>
      </div>
    </div>
  );
};
