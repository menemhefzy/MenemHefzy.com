import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  ChevronRight,
  Compass,
  Eye,
  Focus,
  Layers,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import {
  ARCH_DETAILS,
  ARCH_GUIDES,
  ArchChipItem,
  CHIPS_ANALYTICS,
  CHIPS_BC,
  CHIPS_DV,
  CHIPS_EXP,
  CHIPS_FOUNDRY,
  CHIPS_INT,
  CHIPS_PLAT,
  CHIPS_SYS,
  CHIPS_TRUST_BOTTOM,
  CHIPS_TRUST_TOP,
  GRP_CR,
  GRP_FO,
  GRP_PROJ,
  GRP_SVC,
  HUE_COLORS,
  RefArchMode,
  emphasisFor,
} from '../data/referenceArchData';
import {
  CopilotStudioIcon,
  CustomerInsightsIcon,
  CustomerServiceIcon,
  DataverseIcon,
  Dynamics365Icon,
  FabricIcon,
  FinanceIcon,
  FoundryIcon,
  PowerAppsIcon,
  PowerAutomateIcon,
  PowerPagesIcon,
  SalesIcon,
  WorkloadIconMap,
} from '../components/MicrosoftIcons';
import { NavigateFn } from '../types/navigation';

interface ReferenceArchitecturePageProps {
  onNavigate: NavigateFn;
  mode: RefArchMode;
  onModeChange: (mode: RefArchMode) => void;
  is2026Edition?: boolean;
}

const CHIP_ICON_OVERRIDE: Record<string, React.ComponentType<{ className?: string }>> = {
  m365: Dynamics365Icon,
  sales: SalesIcon,
  ci_data: CustomerInsightsIcon,
  ci_journeys: CustomerInsightsIcon,
  service: CustomerServiceIcon,
  contact: WorkloadIconMap['contact-center'],
  field: WorkloadIconMap['field-service'],
  projectops: WorkloadIconMap['project-operations'],
  finance: FinanceIcon,
  scm: WorkloadIconMap.scm,
  commerce: WorkloadIconMap.commerce,
  hr: WorkloadIconMap['human-resources'],
  bc: WorkloadIconMap['business-central'],
  sustainability: FabricIcon,
  powerapps: PowerAppsIcon,
  powerpages: PowerPagesIcon,
  automate: PowerAutomateIcon,
  copilotstudio: CopilotStudioIcon,
  dataverse: DataverseIcon,
  dvapi: DataverseIcon,
  onelake: FabricIcon,
  lakehouse: FabricIcon,
  warehouse: FabricIcon,
  engineering: FabricIcon,
  factory: FabricIcon,
  rti: FabricIcon,
  science: FabricIcon,
  semantic: FabricIcon,
  powerbi: FabricIcon,
  models: FoundryIcon,
  agentservice: FoundryIcon,
  tools: FoundryIcon,
  evaluation: FoundryIcon,
  observability: FoundryIcon,
};

export const ReferenceArchitecturePage: React.FC<ReferenceArchitecturePageProps> = ({
  onNavigate,
  mode,
  onModeChange,
  is2026Edition = false,
}) => {
  const [selectedId, setSelectedId] = useState<string>('dataverse');
  const [focusMode, setFocusMode] = useState<boolean>(false);
  const [drawerOpen, setDrawerOpen] = useState<boolean>(false);

  // Sync mode, component, and focus with URL hash when navigating here
  useEffect(() => {
    try {
      const raw = window.location.hash.replace(/^#/, '');
      if (raw && (raw.includes('mode=') || raw.includes('component=') || raw.includes('focus='))) {
        const params = new URLSearchParams(raw);
        const hMode = params.get('mode');
        const hComp = params.get('component');
        const hFocus = params.get('focus');
        if (hMode === 'process' || hMode === 'data' || hMode === 'security') {
          onModeChange(hMode);
        }
        if (hComp && ARCH_DETAILS[hComp]) {
          setSelectedId(hComp);
          setDrawerOpen(true);
        }
        if (hFocus === '1') {
          setFocusMode(true);
        }
      }
    } catch {
      // Ignore hash parse issues in sandboxed frames
    }
  }, [onModeChange]);

  const updateHash = (nextMode: RefArchMode, nextComp: string, nextFocus: boolean) => {
    try {
      const p = new URLSearchParams();
      p.set('mode', nextMode);
      if (nextComp) p.set('component', nextComp);
      if (nextFocus) p.set('focus', '1');
      window.history.replaceState(null, '', '#' + p.toString());
    } catch {
      // Ignore in restricted environments
    }
  };

  const handleSelectChip = (id: string) => {
    setSelectedId(id);
    setDrawerOpen(true);
    updateHash(mode, id, focusMode);
  };

  const handleSetMode = (m: RefArchMode) => {
    onModeChange(m);
    updateHash(m, selectedId, focusMode);
  };

  const handleToggleFocus = () => {
    const next = !focusMode;
    setFocusMode(next);
    updateHash(mode, selectedId, next);
  };

  const selectedDetail = ARCH_DETAILS[selectedId] ?? ARCH_DETAILS.dataverse;
  const guide = ARCH_GUIDES[mode];

  const renderChip = (item: ArchChipItem) => {
    const emph = emphasisFor(item.id, mode);
    const isSelected = selectedId === item.id;
    const dimOut = focusMode && emph === 'out' && !isSelected;
    const secondaryFade = !focusMode && emph === 'out';
    const IconComp = CHIP_ICON_OVERRIDE[item.id];
    const dotColor = HUE_COLORS[item.hue];

    return (
      <button
        key={item.id}
        type="button"
        onClick={() => handleSelectChip(item.id)}
        className={`inline-flex items-center gap-2 rounded-lg border px-2.5 py-1.5 text-left text-xs font-semibold transition-all ${
          isSelected
            ? 'border-brand-purple bg-brand-purple/10 text-brand-navy ring-2 ring-brand-purple/25 shadow-sm'
            : 'border-slate-200 bg-white text-brand-navy hover:border-brand-purple/50 hover:shadow-xs'
        } ${dimOut ? 'opacity-25 scale-[0.98]' : secondaryFade ? 'opacity-65' : 'opacity-100'}`}
      >
        {IconComp ? (
          <IconComp className="h-4 w-4 shrink-0" />
        ) : (
          <span
            className="h-2.5 w-2.5 shrink-0 rounded-full"
            style={{ backgroundColor: dotColor }}
          />
        )}
        <span className="truncate">{item.label}</span>
      </button>
    );
  };

  const editionChips2026 = [
    {
      layer: '01 Experience & Channels',
      tone: 'border-sky-200 bg-sky-50/60',
      labelColor: 'text-sky-800',
      summary: 'M365 Copilot · Teams · Outlook · Dynamics 365 Workspaces · Web & Mobile · Voice · Digital Channels',
    },
    {
      layer: '02 Connected Business Applications',
      tone: 'border-purple-200 bg-purple-50/60',
      labelColor: 'text-brand-purple',
      summary: 'Sales, CI-Data/Journeys · Customer Service, Contact Center, Field Service · Project Operations · Finance, SCM, Commerce, HR · Business Central',
    },
    {
      layer: '03 Low-Code & Agentic Process Platform',
      tone: 'border-pink-200 bg-pink-50/50',
      labelColor: 'text-pink-800',
      summary: 'Power Apps · Power Pages · Power Automate · Copilot Studio Agents · Governed Makers & CoE ALM',
    },
    {
      layer: '04 Operational Data & Process Core',
      tone: 'border-emerald-300 bg-emerald-50/70',
      labelColor: 'text-emerald-800',
      summary: 'Microsoft Dataverse — Authoritative operational ledger for CE & Power Platform, RBAC, Business Units, Virtual Tables, and APIs',
    },
    {
      layer: '05 Analytical Foundation (Decoupled)',
      tone: 'border-amber-200 bg-amber-50/60',
      labelColor: 'text-amber-800',
      summary: 'OneLake · Fabric Link (Shortcuts) · Lakehouse · Warehouse · Real-Time Intelligence · Semantic Models · Power BI',
    },
    {
      layer: '06 Enterprise Integration Boundary',
      tone: 'border-orange-200 bg-orange-50/60',
      labelColor: 'text-orange-800',
      summary: 'Microsoft Graph · Dataverse APIs · Connectors · Virtual Tables · Azure APIM · Logic Apps · Service Bus · Functions · Event Grid',
    },
    {
      layer: '07 External & Legacy Systems of Record',
      tone: 'border-slate-300 bg-slate-100/80',
      labelColor: 'text-slate-700',
      summary: 'SAP · Oracle · Legacy Platforms · On-Premises Systems · Payment Rails (Fawry / Mada) · Industry & Partner Ecosystems',
    },
  ];

  return (
    <div className="bg-brand-offwhite min-h-screen">
      {/* Top Hero & Edition Switcher */}
      <section className="border-b border-slate-200 bg-white pt-10 pb-8">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-teal mb-2">
                <Layers className="h-4 w-4" />
                <span>Microsoft Enterprise Blueprint · {is2026Edition ? '2026 Layered Edition' : 'Interactive System Map'}</span>
              </div>
              <h1 className="font-heading text-3xl sm:text-4xl font-extrabold tracking-tight text-brand-navy">
                {is2026Edition
                  ? 'Enterprise Reference Architecture (2026 Edition)'
                  : 'Microsoft Business Applications Reference Architecture'}
              </h1>
              <p className="mt-2.5 text-sm sm:text-base text-brand-muted leading-relaxed">
                {is2026Edition
                  ? 'Clean layered view detailing strict architectural boundaries between Operational Dataverse, Analytical OneLake/Fabric, Azure Event Mesh Integration, and Microsoft Foundry AI Services.'
                  : 'Click any workload, platform service, connector, or governance node to inspect ownership boundaries, data residency, and architectural rationale across three viewing lenses.'}
              </p>
            </div>

            {/* Edition Switcher + Focus Controls */}
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <div className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1">
                <button
                  type="button"
                  onClick={() => onNavigate('reference-arch')}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-all ${
                    !is2026Edition ? 'bg-white text-brand-navy shadow-xs' : 'text-slate-600 hover:text-brand-navy'
                  }`}
                >
                  Interactive Map (2025)
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('reference-arch-2026')}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-all ${
                    is2026Edition ? 'bg-white text-brand-purple shadow-xs' : 'text-slate-600 hover:text-brand-navy'
                  }`}
                >
                  Compare 2026 Edition
                </button>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('master-index')}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-brand-navy hover:border-brand-purple transition-all"
              >
                <Compass className="h-3.5 w-3.5 text-brand-purple" />
                Master Index
              </button>
            </div>
          </div>

          {/* Mode Selector + Focus Toggle (Interactive View) */}
          {!is2026Edition && (
            <div className="mt-6 flex flex-col md:flex-row md:items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-brand-offwhite p-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-brand-muted mr-1">View Mode:</span>
                {(['process', 'data', 'security'] as RefArchMode[]).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => handleSetMode(m)}
                    className={`rounded-lg px-3.5 py-1.5 text-xs font-bold capitalize transition-all whitespace-nowrap ${
                      mode === m
                        ? 'bg-brand-navy text-white shadow-xs'
                        : 'bg-white text-slate-700 border border-slate-200 hover:border-brand-purple'
                    }`}
                  >
                    {m === 'process' ? '01 · Operational Process' : m === 'data' ? '02 · Data & Analytics' : '03 · Trust & Governance'}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleToggleFocus}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold transition-all whitespace-nowrap ${
                    focusMode
                      ? 'border-brand-purple bg-brand-purple text-white'
                      : 'border-slate-200 bg-white text-brand-navy hover:border-brand-purple'
                  }`}
                >
                  <Focus className="h-3.5 w-3.5" />
                  Focus Mode: {focusMode ? 'ON' : 'OFF'}
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Main Content */}
      <section className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 py-8">
        {is2026Edition ? (
          /* ================= 2026 LAYERED ARCHITECTURE VIEW ================= */
          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Main 7-Layer Stack */}
              <div className="lg:col-span-9 space-y-3">
                <div className="rounded-2xl bg-brand-navy px-5 py-4 text-white flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-brand-babyblue">Top Control Plane</span>
                    <p className="text-xs sm:text-sm font-semibold text-white mt-0.5">
                      Microsoft Entra ID · Microsoft Purview · Security · Compliance · DLP · Role-Based Access Control (RBAC)
                    </p>
                  </div>
                  <ShieldCheck className="h-5 w-5 text-brand-teal shrink-0" />
                </div>

                {editionChips2026.map((band) => (
                  <div key={band.layer} className={`rounded-2xl border p-5 ${band.tone}`}>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-1.5">
                      <span className={`text-xs font-extrabold uppercase tracking-wider ${band.labelColor}`}>
                        {band.layer}
                      </span>
                    </div>
                    <p className="text-sm font-medium text-brand-navy leading-relaxed">{band.summary}</p>
                  </div>
                ))}

                <div className="rounded-2xl border border-slate-300 bg-slate-900 px-5 py-4 text-white">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-brand-babyblue">Bottom Foundation Plane</span>
                  <p className="text-xs sm:text-sm font-medium text-slate-200 mt-0.5">
                    Managed Environments · Environment Strategy · ALM & CI/CD Pipelines · Git Source Control · Azure Monitor
                  </p>
                </div>
              </div>

              {/* Right Column: Microsoft Foundry & Principles */}
              <div className="lg:col-span-3 space-y-5">
                <div className="rounded-2xl border border-pink-200 bg-white p-5 shadow-xs">
                  <div className="flex items-center gap-2.5 mb-3">
                    <FoundryIcon className="h-7 w-7 shrink-0" />
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-pink-700 block">Adjacent AI Control Plane</span>
                      <h3 className="font-heading text-base font-extrabold text-brand-navy">Microsoft Foundry</h3>
                    </div>
                  </div>
                  <p className="text-xs text-brand-muted leading-relaxed mb-3">
                    Governs enterprise foundation models, agent evaluations, prompt flows, and GenAI telemetry without polluting core ERP transaction locks.
                  </p>
                  <ul className="space-y-1.5 text-xs text-brand-navy font-medium">
                    <li>· Foundry Models & Routers</li>
                    <li>· Agent Service & Grounded Tools</li>
                    <li>· Offline Evaluation Suites</li>
                    <li>· OpenTelemetry Agent Traces</li>
                  </ul>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-brand-purple block mb-2">2026 Design Positioning</span>
                  <p className="text-xs text-brand-muted leading-relaxed mb-4">
                    Keep operational transactions lean in Dataverse, stream analytical telemetry via Fabric shortcuts without ETL copies, and isolate third-party ERPs behind Azure Service Bus & API Management.
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigate('reference-arch')}
                    className="w-full rounded-xl bg-brand-navy px-4 py-2.5 text-xs font-bold text-white hover:bg-brand-purple transition-all"
                  >
                    Open Interactive Clickable Diagram
                  </button>
                </div>
              </div>
            </div>

            {/* Architecture Decision Principles Row */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-teal block mb-1">Architectural Constitution</span>
              <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-brand-navy mb-5">
                6 Non-Negotiable 2026 Decision Principles
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  {
                    t: '1. Operational vs Analytical Split',
                    d: 'Dataverse runs operational transactions; Microsoft Fabric OneLake serves analytics without taxing live CRM/ERP SQL.',
                  },
                  {
                    t: '2. Zero-Copy Fabric Shortcuts',
                    d: 'Use governed Link to Fabric instead of custom nightly ETL CSV dumps or unindexed OData scraping.',
                  },
                  {
                    t: '3. Integration Boundary First',
                    d: 'Cross-system traffic passes through Azure APIM, Service Bus, or Virtual Tables with explicit idempotency keys.',
                  },
                  {
                    t: '4. Authoritative System of Record',
                    d: 'Finance balances reside in ERP; pipeline/service reside in Dataverse; never allow dual-master record drift.',
                  },
                  {
                    t: '5. Clean-Core & Standard First',
                    d: 'Adopt Fit-to-Standard and managed low-code before writing custom C# plugins or X++ extensions.',
                  },
                  {
                    t: '6. Surrounded by Trust Planes',
                    d: 'Entra ID, Purview, DLP, Managed Environments, and ALM enclose every workload from Day 1.',
                  },
                ].map((p) => (
                  <div key={p.t} className="rounded-xl border border-slate-200 bg-brand-offwhite p-4">
                    <h3 className="font-heading text-sm font-bold text-brand-navy mb-1">{p.t}</h3>
                    <p className="text-xs text-brand-muted leading-relaxed">{p.d}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          /* ================= INTERACTIVE CLICKABLE 2025 DIAGRAM ================= */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Diagram Canvas */}
            <div className="lg:col-span-8 space-y-3">
              {/* Guide Callout */}
              <div className="rounded-2xl border border-brand-purple/20 bg-white p-4 shadow-xs flex items-start gap-3">
                <div className="h-8 w-8 rounded-lg bg-brand-purple/10 text-brand-purple flex items-center justify-center shrink-0 mt-0.5">
                  <Eye className="h-4 w-4" />
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-brand-purple">{guide.title}</span>
                  <p className="text-xs text-brand-muted leading-relaxed mt-0.5">{guide.body}</p>
                </div>
              </div>

              {/* TOP TRUST CONTROL PLANE */}
              <div className="rounded-2xl border border-brand-navy/20 bg-brand-navy p-4 text-white">
                <div className="flex items-center justify-between mb-2.5">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-brand-babyblue">
                    Control Plane · Identity, Data Governance, Security & Policy
                  </span>
                  <span className="text-[10px] text-white/70">Click any node</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {CHIPS_TRUST_TOP.map((item) => {
                    const emph = emphasisFor(item.id, mode);
                    const selected = selectedId === item.id;
                    const dim = focusMode && emph === 'out' && !selected;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleSelectChip(item.id)}
                        className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-all ${
                          selected
                            ? 'border-brand-babyblue bg-white text-brand-navy'
                            : 'border-white/20 bg-white/10 text-white hover:bg-white/20'
                        } ${dim ? 'opacity-30' : 'opacity-100'}`}
                      >
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: HUE_COLORS[item.hue] }}
                        />
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Layer 1: Experience & Engagement */}
              <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
                <span className="text-[10px] font-bold uppercase tracking-wider text-sky-700 block mb-2.5">
                  Layer 01 · Experience &amp; Engagement
                </span>
                <div className="flex flex-wrap gap-2">{CHIPS_EXP.map(renderChip)}</div>
              </div>

              {/* Layer 2: Business Applications + Adjacent Microsoft Foundry */}
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-3">
                <div className="xl:col-span-8 rounded-2xl border border-purple-200 bg-purple-50/40 p-4 space-y-3">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-brand-purple block">
                    Layer 02 · Business Applications (Dynamics 365 Workloads)
                  </span>
                  <div>
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 block mb-1.5">
                      Customer &amp; Revenue
                    </span>
                    <div className="flex flex-wrap gap-2">{GRP_CR.map(renderChip)}</div>
                  </div>
                  <div>
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 block mb-1.5">
                      Service &amp; Omnichannel
                    </span>
                    <div className="flex flex-wrap gap-2">{GRP_SVC.map(renderChip)}</div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 block mb-1.5">
                        Projects
                      </span>
                      <div className="flex flex-wrap gap-2">{GRP_PROJ.map(renderChip)}</div>
                    </div>
                    <div>
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 block mb-1.5">
                        Business &amp; Sustainability
                      </span>
                      <div className="flex flex-wrap gap-2">{CHIPS_BC.map(renderChip)}</div>
                    </div>
                  </div>
                  <div>
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 block mb-1.5">
                      Finance &amp; Operations
                    </span>
                    <div className="flex flex-wrap gap-2">{GRP_FO.map(renderChip)}</div>
                  </div>
                </div>

                {/* Adjacent AI Aside: Microsoft Foundry */}
                <div className="xl:col-span-4 rounded-2xl border border-pink-200 bg-pink-50/50 p-4 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <FoundryIcon className="h-5 w-5" />
                      <span className="text-[10px] font-bold uppercase tracking-wider text-pink-800">
                        Adjacent · Microsoft Foundry
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-600 leading-relaxed mb-3">
                      Model orchestration, evaluations, and agent telemetry connected via governed tools.
                    </p>
                    <div className="flex flex-wrap gap-2">{CHIPS_FOUNDRY.map(renderChip)}</div>
                  </div>
                </div>
              </div>

              {/* Layer 3: Application & Process Platform */}
              <div className="rounded-2xl border border-pink-200 bg-white p-4 shadow-xs">
                <span className="text-[10px] font-bold uppercase tracking-wider text-pink-700 block mb-2.5">
                  Layer 03 · Application &amp; Process Platform (Power Platform &amp; Agents)
                </span>
                <div className="flex flex-wrap gap-2">{CHIPS_PLAT.map(renderChip)}</div>
              </div>

              {/* Layer 4: Operational Core (Dataverse) + Governed Fabric Link */}
              <div className="rounded-2xl border border-emerald-300 bg-emerald-50/50 p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800">
                    Layer 04 · Business Data &amp; Process Foundation
                  </span>
                  <button
                    type="button"
                    onClick={() => handleSelectChip('fabriclink')}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-bold transition-all ${
                      selectedId === 'fabriclink'
                        ? 'border-brand-purple bg-brand-purple text-white'
                        : 'border-emerald-300 bg-white text-emerald-800 hover:border-brand-purple'
                    }`}
                  >
                    <Sparkles className="h-3 w-3" />
                    Governed Link to Fabric
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">{CHIPS_DV.map(renderChip)}</div>
              </div>

              {/* Layer 5: Enterprise Data & Analytics */}
              <div className="rounded-2xl border border-amber-200 bg-amber-50/40 p-4">
                <span className="text-[10px] font-bold uppercase tracking-wider text-amber-800 block mb-2.5">
                  Layer 05 · Enterprise Data &amp; Analytics (Microsoft Fabric &amp; BI)
                </span>
                <div className="flex flex-wrap gap-2">{CHIPS_ANALYTICS.map(renderChip)}</div>
              </div>

              {/* Layer 6: Integration & Extensibility */}
              <div className="rounded-2xl border border-orange-200 bg-orange-50/40 p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-orange-800">
                    Layer 06 · Integration &amp; Extensibility
                  </span>
                  <button
                    type="button"
                    onClick={() => handleSelectChip('integrationboundary')}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-bold transition-all ${
                      selectedId === 'integrationboundary'
                        ? 'border-brand-purple bg-brand-purple text-white'
                        : 'border-orange-300 bg-white text-orange-800 hover:border-brand-purple'
                    }`}
                  >
                    Integration Boundary Rule
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">{CHIPS_INT.map(renderChip)}</div>
              </div>

              {/* Layer 7: Enterprise Systems & Data Sources */}
              <div className="rounded-2xl border border-slate-300 bg-white p-4 shadow-xs">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-600 block mb-2.5">
                  Layer 07 · Enterprise Systems &amp; External Data Sources
                </span>
                <div className="flex flex-wrap gap-2">{CHIPS_SYS.map(renderChip)}</div>
              </div>

              {/* BOTTOM PLATFORM GOVERNANCE PLANE */}
              <div className="rounded-2xl border border-slate-700 bg-slate-900 p-4 text-white">
                <div className="flex items-center justify-between mb-2.5">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-brand-babyblue">
                    Foundation Plane · Managed Environments, ALM &amp; Telemetry
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {CHIPS_TRUST_BOTTOM.map((item) => {
                    const emph = emphasisFor(item.id, mode);
                    const selected = selectedId === item.id;
                    const dim = focusMode && emph === 'out' && !selected;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleSelectChip(item.id)}
                        className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-all ${
                          selected
                            ? 'border-brand-teal bg-white text-brand-navy'
                            : 'border-white/15 bg-white/10 text-slate-200 hover:bg-white/20'
                        } ${dim ? 'opacity-30' : 'opacity-100'}`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Sticky Component Inspector Drawer */}
            <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-brand-purple block">
                      {selectedDetail.role}
                    </span>
                    <h2 className="font-heading text-lg font-extrabold text-brand-navy mt-0.5">
                      {selectedDetail.name}
                    </h2>
                  </div>
                  {drawerOpen && (
                    <button
                      type="button"
                      onClick={() => setDrawerOpen(false)}
                      className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-brand-navy lg:hidden"
                      aria-label="Close inspector"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>

                <p className="mt-4 text-sm text-brand-muted leading-relaxed">{selectedDetail.note}</p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {selectedDetail.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-brand-navy"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-5 rounded-xl border border-slate-200 bg-brand-offwhite p-3.5 text-xs">
                  <span className="font-bold text-brand-navy block mb-1">
                    Relevance in {mode === 'process' ? 'Operational Process' : mode === 'data' ? 'Data & Analytics' : 'Trust Controls'} mode:
                  </span>
                  <span className="text-brand-muted">
                    {emphasisFor(selectedId, mode) === 'primary'
                      ? 'Primary active component in this architectural lens.'
                      : emphasisFor(selectedId, mode) === 'secondary'
                      ? 'Supporting interface or boundary dependency in this lens.'
                      : 'Outside primary runtime scope for this lens; remains governed by platform boundaries.'}
                  </span>
                </div>

                <div className="mt-5 flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={() => onNavigate('dynamics-directory')}
                    className="inline-flex items-center justify-between rounded-xl bg-brand-navy px-4 py-2.5 text-xs font-bold text-white hover:bg-brand-purple transition-all"
                  >
                    <span>Explore 12 Dynamics Workloads</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('integration-matrix')}
                    className="inline-flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-brand-navy hover:border-brand-purple transition-all"
                  >
                    <span>Open Integration Matrix</span>
                    <ArrowRight className="h-4 w-4 text-brand-teal" />
                  </button>
                </div>
              </div>
            </aside>
          </div>
        )}
      </section>
    </div>
  );
};
