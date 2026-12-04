import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Calendar,
  CloudCog,
  KeyRound,
  MailCheck,
  Network,
  RefreshCw,
  Search,
  Table2,
} from 'lucide-react';
import { NavigateFn } from '../types/navigation';

interface IntegrationMatrixPageProps {
  onNavigate: NavigateFn;
}

const ARCHETYPES = [
  {
    tag: 'Archetype 1',
    title: 'Dual-Write (Near-Realtime)',
    desc: 'Out-of-the-box infrastructure coupling Dataverse and Finance & Operations via transactional plugins with bidirectional change tracking.',
    latency: '< 500 ms (Sub-second)',
    bestFor: 'Customers, Vendors, Products, Orders',
    limit: '< 50,000 records/hr (Not for bulk)',
    footer: 'Tightly Coupled / Two-Way',
    Icon: RefreshCw,
    accent: 'text-brand-purple',
  },
  {
    tag: 'Archetype 2',
    title: 'Virtual Entities (Zero-ETL)',
    desc: 'Real-time OData proxy exposing F&O and Business Central entities natively inside Dataverse with zero data replication lag.',
    latency: 'Zero (Direct Proxy Read)',
    bestFor: 'On-hand stock lookups, Worker masters',
    limit: 'Read-heavy queries, low write volume',
    footer: 'Zero-Data Duplication',
    Icon: CloudCog,
    accent: 'text-blue-700',
  },
  {
    tag: 'Archetype 3',
    title: 'Service Bus (Pub-Sub Async)',
    desc: 'Decoupled event messaging queues guaranteeing at-least-once delivery, dead-lettering, and automatic retry buffers across systems.',
    latency: '1–5 seconds (Async)',
    bestFor: 'High-volume telemetry, POS transactions',
    limit: '10,000+ msgs/sec sustained',
    footer: 'Decoupled / Resilient Buffering',
    Icon: MailCheck,
    accent: 'text-brand-teal',
  },
  {
    tag: 'Archetype 4',
    title: 'DMF Recurring Batch & Fabric',
    desc: 'High-throughput Data Management Framework (DMF) package APIs and Microsoft Fabric OneLake Delta Parquet shortcuts for analytical loads.',
    latency: '5–60 minutes (Scheduled / Delta)',
    bestFor: 'Payroll ledger runs, General Ledger rollups',
    limit: 'Millions of rows per execution slice',
    footer: 'High-Volume Batch & Analytics',
    Icon: Table2,
    accent: 'text-amber-700',
  },
];

const MATRIX_ROWS = [
  {
    origin: 'D365 Sales',
    target: 'D365 Finance',
    pattern: 'Dual-Write (Live Map)',
    entities: 'Accounts ↔ Customers V3, Quotes ↔ Sales Orders',
    sla: '< 1 sec (Bi-directional)',
    resilience: 'Dual-Write Catch-up Queue & Alert Notifications',
  },
  {
    origin: 'D365 Customer Service',
    target: 'D365 SCM',
    pattern: 'Virtual Entities (OData)',
    entities: 'On-hand Inventory (mserp_inventonhandentity), Serial Track',
    sla: 'Real-Time Proxy',
    resilience: 'Circuit Breaker Pattern with Cached Fallback',
  },
  {
    origin: 'D365 Field Service',
    target: 'D365 SCM / Finance',
    pattern: 'Dual-Write + Async Bus',
    entities: 'Truck Warehouses, Work Order Actuals → Item Journals',
    sla: 'Near-Realtime / 15m Batch',
    resilience: 'Integration Journal Validation Exception Queue',
  },
  {
    origin: 'D365 Project Operations',
    target: 'D365 Finance',
    pattern: 'Dual-Write Financial Bridge',
    entities: 'Project Contracts → Sales Orders, Actuals → WIP Journal',
    sla: 'Near-Realtime (15 min batch post)',
    resilience: 'Project Staging Table Reprocessing Batch',
  },
  {
    origin: 'D365 Business Central',
    target: 'Dataverse / D365 Sales',
    pattern: 'Dataverse Sync Bridge',
    entities: 'Customer ↔ Account, Item ↔ Product, Sales Invoice sync',
    sla: '30–60 sec Scheduled Delta',
    resilience: 'Integration Synchronization Job Queue Log',
  },
  {
    origin: 'D365 Commerce (CSU)',
    target: 'Commerce HQ (F&O)',
    pattern: 'CDX Scheduler + RTS',
    entities: '1040 (Products), 1020 (Prices), P-Job (Transactions Pull)',
    sla: '10 min Trickle / RTS Realtime',
    resilience: 'Offline Local SQL Express + Re-upload Engine',
  },
  {
    origin: 'D365 Customer Insights',
    target: 'Microsoft Fabric OneLake',
    pattern: 'Zero-Copy Fabric Shortcut',
    entities: 'Unified Golden CustomerProfile.delta, Segment Members',
    sla: 'Zero-Latency Shortcut',
    resilience: 'Immutable Delta Lake ACID Transaction Log',
  },
  {
    origin: 'D365 Contact Center',
    target: 'Salesforce / ServiceNow',
    pattern: 'Open CTI Adapter + Event Bus',
    entities: 'Screen Pop Payload, Copilot Call Transcript & Summary',
    sla: '< 300 ms (Live Audio Stream)',
    resilience: 'Client-side Local Event Buffer & Re-pop',
  },
  {
    origin: 'D365 Customer Voice',
    target: 'Dataverse / Customer Service',
    pattern: 'Native CDM & Event Trigger',
    entities: 'Survey Invites, Responses, Sentiment Polarity → Escalation Case',
    sla: '< 1 sec Write SLA',
    resilience: 'Power Automate Flow Run History & Dead-Letter Alert',
  },
  {
    origin: 'D365 Human Resources',
    target: 'ADP / Ceridian Dayforce',
    pattern: 'DMF Recurring Export / SFTP',
    entities: 'Worker Compensation, Benefits, Deductions → Payroll GL Journal',
    sla: 'Pay Period Batch (Scheduled)',
    resilience: 'Pre-Flight DMF Validation Report & Azure Key Vault PGP',
  },
];

const GUARDRAILS = [
  {
    domain: 'Dual-Write Volume Boundary',
    checkpoint: 'Never use Dual-Write for historical migrations or mass daily bulk data dumps',
    risk: 'Synchronous plugin lock deadlocks and Dataverse 429 throttling',
    standard: 'Cap at < 50k updates/hr; shift bulk loads to DMF package APIs',
  },
  {
    domain: 'Virtual Entity Indexing',
    checkpoint: 'Ensure target F&O data entities have clustered indexes on filterable columns',
    risk: 'Full table scans in F&O SQL degrading production ERP performance',
    standard: 'Mandatory Company dataAreaId scoping on all queries',
  },
  {
    domain: 'Service Bus Idempotency',
    checkpoint: 'Design all message handlers with unique business key deduplication checks',
    risk: 'Duplicate order processing and accidental double charges during network retry',
    standard: 'Service Bus RequiresDuplicateDetection=true (10-min window)',
  },
  {
    domain: 'Secret Management',
    checkpoint: 'Prohibit plain-text connection strings or API keys in Logic Apps / Power Automate',
    risk: 'Credential leakage in source control, run history logs, and dev exports',
    standard: 'Azure Key Vault Managed Identities (MSI) Only',
  },
];

export const IntegrationMatrixPage: React.FC<IntegrationMatrixPageProps> = ({ onNavigate }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const rows = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return MATRIX_ROWS;
    return MATRIX_ROWS.filter(
      (r) =>
        r.origin.toLowerCase().includes(q) ||
        r.target.toLowerCase().includes(q) ||
        r.pattern.toLowerCase().includes(q) ||
        r.entities.toLowerCase().includes(q)
    );
  }, [searchTerm]);

  return (
    <div className="bg-brand-offwhite min-h-screen">
      {/* Hero */}
      <section className="border-b border-slate-200 bg-white pt-10 pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-purple mb-3">
                <Network className="h-4 w-4" />
                <span>Enterprise Integration Architecture · Global Workload Connectivity</span>
              </div>
              <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-brand-navy tracking-tight leading-tight">
                Microsoft Ecosystem{' '}
                <span className="text-brand-purple">Enterprise Integration Matrix.</span>
              </h1>
              <p className="mt-4 text-sm sm:text-base text-brand-muted leading-relaxed">
                Architectural reference taxonomy and decision framework governing cross-workload connectivity across Microsoft Dynamics 365, Power Platform, Azure Integration Services, and Fabric workloads.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 shrink-0 tabular-nums">
              <div className="rounded-2xl border border-slate-200 bg-brand-offwhite p-4">
                <span className="text-[10px] font-bold uppercase tracking-wider text-brand-muted block mb-0.5">
                  Dual-Write Maps
                </span>
                <span className="font-heading text-xl font-bold text-brand-purple block">120+ Active</span>
                <span className="text-[11px] font-semibold text-emerald-700 mt-1 block">Bi-Directional Schema Sync</span>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-brand-offwhite p-4">
                <span className="text-[10px] font-bold uppercase tracking-wider text-brand-muted block mb-0.5">
                  Asynchronous Peak
                </span>
                <span className="font-heading text-xl font-bold text-brand-navy block">100M+ Msgs/Day</span>
                <span className="text-[11px] font-semibold text-brand-teal mt-1 block">Azure Service Bus Premium</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 space-y-14">
        {/* 4 Integration Archetypes */}
        <section id="integration-patterns">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-purple block mb-1">
            Architecture Decision Guide
          </span>
          <h2 className="font-heading text-2xl font-extrabold text-brand-navy mb-6">
            The 4 Enterprise Integration Archetypes
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {ARCHETYPES.map((a) => {
              const Icon = a.Icon;
              return (
                <div
                  key={a.tag}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
                >
                  <div>
                    <div className="h-10 w-10 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center mb-4">
                      <Icon className={`h-5 w-5 ${a.accent}`} />
                    </div>
                    <span className={`text-[10px] font-mono font-bold uppercase tracking-wider block mb-1 ${a.accent}`}>
                      {a.tag}
                    </span>
                    <h3 className="font-heading text-base font-bold text-brand-navy mb-2">{a.title}</h3>
                    <p className="text-xs text-brand-muted leading-relaxed mb-4">{a.desc}</p>
                    <div className="space-y-1.5 text-[11px] text-slate-700">
                      <div>
                        <strong className="text-brand-navy">Latency:</strong> {a.latency}
                      </div>
                      <div>
                        <strong className="text-brand-navy">Best For:</strong> {a.bestFor}
                      </div>
                      <div>
                        <strong className="text-brand-navy">Boundary:</strong> {a.limit}
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 border-t border-slate-100 pt-3">
                    <span className="text-[10px] font-mono font-semibold text-brand-purple">{a.footer}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Cross-Workload Matrix Table */}
        <section id="matrix-table">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-brand-purple block mb-1">
                Ecosystem Interoperability
              </span>
              <h2 className="font-heading text-2xl font-extrabold text-brand-navy">
                Comprehensive Cross-Workload Integration Matrix
              </h2>
            </div>
            <div className="relative w-full sm:w-72">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search workload, pattern, entity..."
                className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-9 pr-4 text-xs font-medium text-brand-navy focus:border-brand-purple focus:outline-none"
              />
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs tabular-nums">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 font-heading text-[11px] font-semibold uppercase tracking-wider text-slate-700">
                    <th className="px-4 py-3.5">Originating Workload</th>
                    <th className="px-4 py-3.5">Target Workload</th>
                    <th className="px-4 py-3.5">Primary Integration Architecture</th>
                    <th className="px-4 py-3.5">Synchronized Data Entities</th>
                    <th className="px-4 py-3.5">Latency &amp; SLA</th>
                    <th className="px-4 py-3.5">Failure Handling / Resilience</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/80 text-[11px]">
                  {rows.map((r) => (
                    <tr key={r.origin + r.target} className="hover:bg-slate-50/70 transition-colors">
                      <td className="px-4 py-3 font-bold text-brand-navy">{r.origin}</td>
                      <td className="px-4 py-3 text-slate-700">{r.target}</td>
                      <td className="px-4 py-3 font-mono font-semibold text-brand-purple">{r.pattern}</td>
                      <td className="px-4 py-3 font-mono text-slate-600">{r.entities}</td>
                      <td className="px-4 py-3 font-mono font-semibold text-emerald-700">{r.sla}</td>
                      <td className="px-4 py-3 text-slate-600">{r.resilience}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Azure Service Bus Topology */}
        <section id="service-bus-topology" className="rounded-3xl bg-brand-navy p-6 sm:p-9 text-white shadow-lg">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-brand-teal block mb-1">
                Decoupled Resilience
              </span>
              <h2 className="font-heading text-2xl font-extrabold mb-3">
                Azure Service Bus &amp; Event Grid Asynchronous Topology
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-5">
                Direct point-to-point REST API integrations between ERP, CRM, and eCommerce create tight coupling and cascading failures. An asynchronous event mesh allows publishers to emit CloudEvents to Event Grid and Service Bus topics so downstream subscribers consume at their governed pace.
              </p>
              <div className="space-y-3 font-mono text-xs">
                <div className="rounded-xl border border-slate-700 bg-slate-900/70 p-3.5">
                  <span className="font-bold text-teal-400 block mb-1">Azure Event Grid (Lightweight Telemetry)</span>
                  <p className="text-[11px] text-slate-300">
                    Sub-second routing of state change events (OrderCreated, CaseEscalated, SensorHeatAlert) across serverless Azure Functions.
                  </p>
                </div>
                <div className="rounded-xl border border-slate-700 bg-slate-900/70 p-3.5">
                  <span className="font-bold text-purple-300 block mb-1">Azure Service Bus Premium (High-Value Payloads)</span>
                  <p className="text-[11px] text-slate-300">
                    FIFO message sessions, duplicate detection windows, and transactional dead-letter queues (DLQ) for financial ledgers and purchase orders.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-950 p-5 font-mono text-xs space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
                <span className="font-bold text-teal-400">Event-Driven Pub-Sub Flow Pipeline</span>
                <span className="text-[10px] text-slate-400">Cloud Event Schema</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-xl border border-slate-800 bg-slate-900 p-3.5">
                <div>
                  <span className="font-bold text-blue-300 block">Publisher: D365 Commerce CSU</span>
                  <span className="text-[10px] text-slate-400">POS Checkout Completed Event</span>
                </div>
                <ArrowRight className="h-4 w-4 text-slate-500 shrink-0" />
                <div>
                  <span className="font-bold text-purple-300 block">Azure Service Bus Topic</span>
                  <span className="text-[10px] text-slate-400">Topic: orders/retail-v1</span>
                </div>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-900 p-3.5 space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                  Parallel Independent Subscribers
                </span>
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-teal-300">1. D365 SCM Warehouse</span>
                  <span className="text-slate-400">Allocates batch stock (Sub-second)</span>
                </div>
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-purple-300">2. D365 Customer Insights</span>
                  <span className="text-slate-400">Updates customer RFM score</span>
                </div>
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-amber-300">3. Corporate Data Lake</span>
                  <span className="text-slate-400">Appends Delta event to Fabric</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FastTrack SBR Integration Guardrails */}
        <section>
          <span className="text-xs font-bold uppercase tracking-wider text-brand-purple block mb-1">
            Architecture Guardrails
          </span>
          <h2 className="font-heading text-2xl font-extrabold text-brand-navy mb-5">
            FastTrack Solution Blueprint Review (SBR) Integration Guardrails
          </h2>
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 font-heading text-[11px] font-semibold uppercase tracking-wider text-slate-700">
                    <th className="px-4 py-3.5">Domain</th>
                    <th className="px-4 py-3.5">FastTrack Review Checkpoint</th>
                    <th className="px-4 py-3.5">Risk Mitigated</th>
                    <th className="px-4 py-3.5">Governance Standard</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/80">
                  {GUARDRAILS.map((g) => (
                    <tr key={g.domain} className="hover:bg-slate-50/70">
                      <td className="px-4 py-3.5 font-bold text-brand-navy flex items-center gap-2">
                        <KeyRound className="h-3.5 w-3.5 text-brand-purple shrink-0" />
                        <span>{g.domain}</span>
                      </td>
                      <td className="px-4 py-3.5 text-slate-700">{g.checkpoint}</td>
                      <td className="px-4 py-3.5 font-medium text-rose-700">{g.risk}</td>
                      <td className="px-4 py-3.5 font-mono text-[11px] text-slate-600">{g.standard}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* CTA Banner */}
        <section className="rounded-3xl bg-gradient-to-r from-brand-navy via-brand-purple to-brand-teal p-8 sm:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-lg">
          <div>
            <h3 className="font-heading text-2xl font-bold mb-2">
              Need an Architectural Review of Your Integration Topology?
            </h3>
            <p className="text-sm text-white/85 max-w-xl">
              Evaluate Dual-Write mappings, Dataverse Virtual Entity performance, and Azure Service Bus decoupling with Menem Hefzy.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('dynamics-directory')}
              className="rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-xs font-semibold text-white hover:bg-white/20"
            >
              Explore Directory
            </button>
            <a
              href="mailto:contact@menemhefzy.com?subject=Enterprise%20Integration%20Matrix%20Review"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-xs font-bold text-brand-navy hover:bg-slate-100"
            >
              <Calendar className="h-4 w-4 text-brand-purple" />
              <span>Book Integration SBR</span>
            </a>
          </div>
        </section>
      </div>
    </div>
  );
};
