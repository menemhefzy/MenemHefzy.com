import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Calculator,
  CheckCircle2,
  Compass,
  Layers,
  Network,
  Search,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { DYNAMICS_WORKLOADS, WorkloadCardInfo } from '../data/dynamicsWorkloads';
import { Dynamics365Icon, WorkloadIconMap } from '../components/MicrosoftIcons';
import { NavigateFn } from '../types/navigation';

interface DynamicsDirectoryPageProps {
  onNavigate: NavigateFn;
}

export const DynamicsDirectoryPage: React.FC<DynamicsDirectoryPageProps> = ({ onNavigate }) => {
  const [query, setQuery] = useState('');
  const [suiteFilter, setSuiteFilter] = useState<'ALL' | 'CRM' | 'ERP'>('ALL');
  const [blueprintModal, setBlueprintModal] = useState<WorkloadCardInfo | null>(null);

  useEffect(() => {
    if (!blueprintModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setBlueprintModal(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [blueprintModal]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DYNAMICS_WORKLOADS.filter((w) => {
      const suiteOk = suiteFilter === 'ALL' || w.suite === suiteFilter;
      if (!suiteOk) return false;
      if (!q) return true;
      return (
        w.name.toLowerCase().includes(q) ||
        w.shortName.toLowerCase().includes(q) ||
        w.badge.toLowerCase().includes(q) ||
        w.category.toLowerCase().includes(q) ||
        w.summary.toLowerCase().includes(q) ||
        w.impact.toLowerCase().includes(q) ||
        w.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [query, suiteFilter]);

  const crmWorkloads = filtered.filter((w) => w.suite === 'CRM');
  const erpWorkloads = filtered.filter((w) => w.suite === 'ERP');

  const renderCard = (w: WorkloadCardInfo) => {
    const Icon = WorkloadIconMap[w.slug] ?? Dynamics365Icon;
    const normalizedQuery = query.trim().toLowerCase();

    return (
      <article
        key={w.slug}
        className="group/card flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-all duration-200 ease-out hover:-translate-y-1 hover:scale-[1.01] hover:border-brand-purple/50 hover:shadow-lg"
      >
        <div>
          <div className="flex items-start justify-between gap-3 mb-4">
            <button
              type="button"
              onClick={() => onNavigate('deep-dive', { workload: w.slug })}
              className="flex items-center gap-3 text-left group cursor-pointer"
            >
              <div className="h-11 w-11 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-center shrink-0 transition-all duration-200 group-hover:border-brand-purple/40 group-hover/card:scale-105">
                <Icon className="h-7 w-7" />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-brand-teal block">
                  {w.category} · {w.suite}
                </span>
                <h3 className="font-heading text-base font-bold text-brand-navy leading-snug group-hover:text-brand-purple transition-colors">
                  {w.name}
                </h3>
              </div>
            </button>
          </div>

          <p className="text-xs text-brand-muted leading-relaxed mb-3">{w.summary}</p>
          <div className="rounded-xl border border-slate-200/80 bg-slate-50 p-3 text-[11px] font-medium text-brand-navy mb-4">
            <span className="font-bold text-brand-purple">Outcome:</span> {w.impact}
          </div>
          <div className="flex flex-wrap gap-1.5 mb-5">
            {w.tags.map((t) => {
              const isTagActive = normalizedQuery === t.toLowerCase();
              return (
                <button
                  key={t}
                  type="button"
                  onClick={() => setQuery(isTagActive ? '' : t)}
                  title={isTagActive ? `Clear filter "${t}"` : `Filter directory by "${t}"`}
                  className={`rounded-md border px-2 py-0.5 text-[10px] font-semibold transition-colors cursor-pointer ${
                    isTagActive
                      ? 'border-brand-purple bg-brand-purple/10 text-brand-purple'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-brand-purple/50 hover:text-brand-purple'
                  }`}
                >
                  {t}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 border-t border-slate-100 pt-4">
          <button
            type="button"
            onClick={() => setBlueprintModal(w)}
            className="text-xs font-semibold text-slate-600 hover:text-brand-purple transition-colors cursor-pointer"
          >
            Inspect Blueprint
          </button>
          <button
            type="button"
            onClick={() => onNavigate('deep-dive', { workload: w.slug })}
            className="inline-flex items-center gap-1 rounded-lg bg-brand-navy px-3 py-1.5 text-xs font-bold text-white hover:bg-brand-purple transition-all cursor-pointer"
          >
            <span>Architecture Deep Dive</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </article>
    );
  };

  const ModalIcon = blueprintModal ? WorkloadIconMap[blueprintModal.slug] ?? Dynamics365Icon : Dynamics365Icon;

  return (
    <div className="bg-brand-offwhite min-h-screen">
      {/* Hero & Search Controls */}
      <section className="border-b border-slate-200 bg-white pt-10 pb-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-brand-teal mb-3">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Enterprise Architectural Catalog · 12 Core Workloads</span>
              </div>
              <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-brand-navy tracking-tight leading-tight">
                Microsoft Dynamics 365{' '}
                <span className="text-brand-purple">Applications Directory.</span>
              </h1>
              <p className="mt-3 text-sm sm:text-base text-brand-muted leading-relaxed">
                A structured architectural taxonomy of enterprise Microsoft Dynamics 365 applications across Customer Engagement (CRM) and Finance &amp; Operations (ERP), governed by Microsoft FastTrack Success by Design quality gates.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('integration-matrix')}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-bold text-brand-navy hover:border-brand-purple transition-all cursor-pointer"
              >
                <Network className="h-4 w-4 text-brand-purple" />
                <span>Integration Matrix</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('sizing-calculator')}
                className="inline-flex items-center gap-2 rounded-xl bg-brand-purple px-4 py-2.5 text-xs font-bold text-white hover:bg-brand-navy transition-all cursor-pointer"
              >
                <Calculator className="h-4 w-4" />
                <span>Sizing Calculator</span>
              </button>
            </div>
          </div>

          {/* Search + Category Filter Bar */}
          <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 border-t border-slate-200 pt-5">
            <div className="flex flex-wrap items-center gap-2">
              {(['ALL', 'CRM', 'ERP'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setSuiteFilter(tab)}
                  className={`rounded-xl px-4 py-2 text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                    suiteFilter === tab
                      ? 'bg-brand-navy text-white shadow-xs'
                      : 'border border-slate-200 bg-white text-slate-600 hover:border-brand-purple'
                  }`}
                >
                  {tab === 'ALL'
                    ? 'All Workloads (12)'
                    : tab === 'CRM'
                    ? 'Customer Engagement CRM (6)'
                    : 'Finance & Operations ERP (6)'}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-96">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search applications by name or category"
                placeholder="Search applications by name, category, or capability..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-9 text-xs font-medium text-brand-navy transition-colors focus:border-brand-purple focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-purple/15"
              />
              {query.length > 0 && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search query"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-0.5 text-slate-400 hover:bg-slate-200 hover:text-brand-navy cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 space-y-14">
        {/* Empty Search State (shown immediately when 0 results) */}
        {filtered.length === 0 && (
          <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-xs">
            <p className="font-heading text-base font-bold text-brand-navy mb-2">
              No matching workloads found for &ldquo;{query.trim()}&rdquo;
            </p>
            <p className="text-xs text-brand-muted mb-4">
              Try clearing your filter query or switching back to All Workloads.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSuiteFilter('ALL');
              }}
              className="rounded-xl bg-brand-purple hover:bg-brand-navy px-4 py-2 text-xs font-bold text-white transition-colors cursor-pointer"
            >
              Reset Filter
            </button>
          </div>
        )}

        {/* CRM Section */}
        {crmWorkloads.length > 0 && (
          <section id="customer-engagement">
            <div className="flex items-center justify-between mb-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-brand-purple block mb-1">
                  Dataverse Operational Suite
                </span>
                <h2 className="font-heading text-2xl font-extrabold text-brand-navy">
                  Customer Engagement (CRM) Workloads
                </h2>
              </div>
              <span className="text-xs font-semibold text-brand-muted tabular-nums">
                Showing {crmWorkloads.length} {crmWorkloads.length === 1 ? 'app' : 'apps'}
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {crmWorkloads.map(renderCard)}
            </div>
          </section>
        )}

        {/* Dual-Write Architectural Bridge */}
        {filtered.length > 0 && (
          <section className="rounded-3xl bg-brand-navy p-7 sm:p-9 text-white shadow-lg">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-8">
                <span className="text-[11px] font-bold uppercase tracking-widest text-brand-babyblue block mb-1.5">
                  Cross-Suite Operational Bridge
                </span>
                <h2 className="font-heading text-2xl font-extrabold mb-2">
                  Dual-Write Synchronous Infrastructure &amp; Virtual Entities
                </h2>
                <p className="text-xs sm:text-sm text-white/80 leading-relaxed max-w-2xl">
                  Connects Customer Engagement (Dataverse) and Finance &amp; Operations (Azure SQL) tightly via bi-directional schema change tracking for Customers, Quotes, Orders, and Invoices—while keeping high-volume telemetry decoupled on Azure Service Bus.
                </p>
              </div>
              <div className="lg:col-span-4 grid grid-cols-2 gap-3 tabular-nums">
                <div className="rounded-2xl border border-white/15 bg-white/10 p-4 text-center">
                  <span className="font-heading text-xl font-extrabold text-brand-teal block">&lt; 350ms</span>
                  <span className="text-[11px] text-white/75">Transactional Sync</span>
                </div>
                <div className="rounded-2xl border border-white/15 bg-white/10 p-4 text-center">
                  <span className="font-heading text-xl font-extrabold text-brand-babyblue block">100% ACID</span>
                  <span className="text-[11px] text-white/75">Dual-Commit Ledger</span>
                </div>
              </div>
            </div>
            <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('integration-matrix')}
                className="inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-xs font-bold text-brand-navy hover:bg-brand-babyblue transition-all cursor-pointer"
              >
                <span>Inspect Integration Matrix</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('reference-arch', { refMode: 'data' })}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white hover:bg-white/20 transition-all cursor-pointer"
              >
                <Layers className="h-3.5 w-3.5 text-brand-teal" />
                <span>View Data &amp; Fabric Topology</span>
              </button>
            </div>
          </section>
        )}

        {/* ERP Section */}
        {erpWorkloads.length > 0 && (
          <section id="finance-operations">
            <div className="flex items-center justify-between mb-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-brand-teal block mb-1">
                  Enterprise Financial &amp; Operations Suite
                </span>
                <h2 className="font-heading text-2xl font-extrabold text-brand-navy">
                  Finance &amp; Operations (ERP) Workloads
                </h2>
              </div>
              <span className="text-xs font-semibold text-brand-muted tabular-nums">
                Showing {erpWorkloads.length} {erpWorkloads.length === 1 ? 'app' : 'apps'}
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {erpWorkloads.map(renderCard)}
            </div>
          </section>
        )}

        {/* FastTrack Success by Design Governance Block */}
        <section id="success-by-design" className="rounded-3xl border border-slate-200 bg-white p-7 sm:p-9 shadow-xs">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-brand-purple block mb-1">
                Microsoft FastTrack Engineering Methodology
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-brand-navy">
                Success by Design &amp; Implementation Portal
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('sxd-toolkit')}
              className="inline-flex items-center gap-2 rounded-xl bg-brand-navy px-4 py-2.5 text-xs font-bold text-white hover:bg-brand-purple transition-all cursor-pointer"
            >
              <ShieldCheck className="h-4 w-4 text-brand-teal" />
              <span>Launch Interactive SxD Audit Toolkit</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                num: '01 · Initiate',
                title: 'Solution Blueprint Review (SBR)',
                desc: 'Validates subscription topology, ALM strategy, security baseline, and Fit-to-Standard alignment before build.',
              },
              {
                num: '02 · Implement',
                title: 'Technical Workshops',
                desc: 'Deep reviews of Dual-Write volumes, batch indexing, custom X++/C# plugins, and security roles.',
              },
              {
                num: '03 · Prepare',
                title: 'Go-Live Readiness Review (GLR)',
                desc: 'Audits mock cutover runbooks, 150% load testing latencies, and Sev-1 rollback contingencies.',
              },
              {
                num: '04 · Operate',
                title: 'Post Go-Live & Waves',
                desc: 'Establishes Application Insights error budgets, monthly One Version regression packs, and capacity hygiene.',
              },
            ].map((phase) => (
              <button
                key={phase.num}
                type="button"
                onClick={() => onNavigate('sxd-toolkit')}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-5 text-left hover:border-brand-purple/50 hover:bg-white hover:shadow-xs transition-all cursor-pointer flex flex-col justify-between gap-3"
              >
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-brand-purple block mb-1">
                    {phase.num}
                  </span>
                  <h3 className="font-heading text-sm font-bold text-brand-navy mb-2">{phase.title}</h3>
                  <p className="text-xs text-brand-muted leading-relaxed">{phase.desc}</p>
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-brand-purple">
                  <span>Inspect in SxD Toolkit</span>
                  <ArrowRight className="h-3 w-3" />
                </span>
              </button>
            ))}
          </div>
        </section>
      </div>

      {/* Quick Blueprint Inspector Modal */}
      {blueprintModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="blueprint-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
          onClick={() => setBlueprintModal(null)}
        >
          <div
            className="w-full max-w-xl rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
              <div className="flex items-center gap-3">
                <div className="h-11 w-11 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-center shrink-0">
                  <ModalIcon className="h-7 w-7" />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-brand-teal block">
                    {blueprintModal.suite} Blueprint Summary · {blueprintModal.badge}
                  </span>
                  <h3 id="blueprint-modal-title" className="font-heading text-xl font-extrabold text-brand-navy mt-0.5">
                    {blueprintModal.name}
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setBlueprintModal(null)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-brand-navy cursor-pointer"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 space-y-4">
              <p className="text-sm text-brand-muted leading-relaxed">{blueprintModal.blueprintSummary}</p>

              <div className="grid grid-cols-2 gap-3">
                {blueprintModal.deepDive.slaHighlights.map((s) => (
                  <div key={s.label} className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
                      {s.label}
                    </span>
                    <span className="font-heading text-sm font-extrabold text-brand-navy tabular-nums">
                      {s.value}
                    </span>
                  </div>
                ))}
              </div>

              <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3.5 text-xs text-emerald-900 flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>{blueprintModal.impact}</span>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
              <button
                type="button"
                onClick={() => {
                  setBlueprintModal(null);
                  onNavigate('sizing-calculator');
                }}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-bold text-brand-navy hover:border-brand-purple cursor-pointer transition-colors"
              >
                <Calculator className="h-3.5 w-3.5 text-brand-purple" />
                <span>Model Licensing</span>
              </button>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setBlueprintModal(null)}
                  className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const target = blueprintModal.slug;
                    setBlueprintModal(null);
                    onNavigate('deep-dive', { workload: target });
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-brand-purple px-4 py-2 text-xs font-bold text-white hover:bg-brand-navy cursor-pointer transition-colors"
                >
                  <Compass className="h-3.5 w-3.5" />
                  <span>Open Full Deep-Dive Blueprint</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
