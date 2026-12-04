import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import { DYNAMICS_WORKLOADS, getWorkloadBySlug } from '../data/dynamicsWorkloads';
import { Dynamics365Icon, WorkloadIconMap } from '../components/MicrosoftIcons';
import { NavigateFn, WorkloadSlug } from '../types/navigation';

interface DeepDivePageProps {
  slug: WorkloadSlug;
  onNavigate: NavigateFn;
}

export const DeepDivePage: React.FC<DeepDivePageProps> = ({ slug, onNavigate }) => {
  const [copiedCode, setCopiedCode] = useState(false);

  const workload = getWorkloadBySlug(slug);
  const currentIdx = DYNAMICS_WORKLOADS.findIndex((w) => w.slug === workload.slug);
  const prevWorkload = DYNAMICS_WORKLOADS[(currentIdx - 1 + DYNAMICS_WORKLOADS.length) % DYNAMICS_WORKLOADS.length];
  const nextWorkload = DYNAMICS_WORKLOADS[(currentIdx + 1) % DYNAMICS_WORKLOADS.length];
  const Icon = WorkloadIconMap[workload.slug] ?? Dynamics365Icon;

  const handleCopyCode = async () => {
    if (!workload.deepDive.codeSnippet) return;
    try {
      await navigator.clipboard.writeText(workload.deepDive.codeSnippet);
      setCopiedCode(true);
      window.setTimeout(() => setCopiedCode(false), 2000);
    } catch {
      // Fallback ignored safely in restricted iframes
    }
  };

  return (
    <div className="bg-brand-offwhite min-h-screen">
      {/* Top 12-Workload Switcher Strip */}
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-2 overflow-x-auto">
          <button
            type="button"
            onClick={() => onNavigate('dynamics-directory')}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-[11px] font-bold text-brand-navy hover:border-brand-purple shrink-0 whitespace-nowrap cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Directory</span>
          </button>
          <span className="text-slate-300">|</span>
          {DYNAMICS_WORKLOADS.map((item) => {
            const active = item.slug === workload.slug;
            return (
              <button
                key={item.slug}
                type="button"
                onClick={() => onNavigate('deep-dive', { workload: item.slug })}
                className={`rounded-lg px-3 py-1.5 text-[11px] font-bold whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                  active
                    ? 'bg-brand-navy text-white shadow-xs'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-brand-navy'
                }`}
              >
                {item.shortName}
              </button>
            );
          })}
        </div>
      </div>

      {/* Hero Section */}
      <section className="border-b border-slate-200 bg-white pt-10 pb-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-3xl">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-12 w-12 rounded-2xl border border-slate-200 bg-slate-50 flex items-center justify-center shrink-0">
                  <Icon className="h-8 w-8" />
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-brand-purple block">
                    {workload.suite} Reference Blueprint · {workload.badge}
                  </span>
                  <span className="text-xs font-semibold text-brand-muted">{workload.name}</span>
                </div>
              </div>
              <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-brand-navy tracking-tight leading-tight">
                {workload.deepDive.heroTitle}
              </h1>
              <p className="mt-3 text-sm sm:text-base text-brand-muted leading-relaxed">
                {workload.deepDive.heroSubtitle}
              </p>
            </div>

            {/* SLA Highlights 2x2 */}
            <div className="grid grid-cols-2 gap-3 shrink-0 lg:w-96 tabular-nums">
              {workload.deepDive.slaHighlights.map((s) => (
                <div key={s.label} className="rounded-2xl border border-slate-200 bg-brand-offwhite p-4">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-brand-muted block mb-0.5">
                    {s.label}
                  </span>
                  <span className="font-heading text-lg font-extrabold text-brand-navy">{s.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        {/* 3 Architectural Pillars */}
        <section>
          <span className="text-xs font-bold uppercase tracking-wider text-brand-teal block mb-1">
            Core Architectural Pillars
          </span>
          <h2 className="font-heading text-2xl font-extrabold text-brand-navy mb-6">
            Solution Design &amp; Technical Capabilities
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {workload.deepDive.pillars.map((p, idx) => (
              <div key={p.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-brand-purple block mb-1">
                  Pillar 0{idx + 1}
                </span>
                <h3 className="font-heading text-lg font-bold text-brand-navy mb-2">{p.title}</h3>
                <p className="text-xs text-brand-muted leading-relaxed mb-4">{p.summary}</p>
                <ul className="space-y-2 border-t border-slate-100 pt-4 text-xs text-slate-700 leading-relaxed">
                  {p.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2">
                      <CheckCircle2 className="h-3.5 w-3.5 text-brand-teal shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Logical Topology Stack */}
        <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
          <div className="flex items-center gap-2 mb-1">
            <Layers className="h-4 w-4 text-brand-purple" />
            <span className="text-xs font-bold uppercase tracking-wider text-brand-purple">End-to-End Flow</span>
          </div>
          <h2 className="font-heading text-2xl font-extrabold text-brand-navy mb-6">
            Workload Topology &amp; Data Boundaries
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {workload.deepDive.topologyBlocks.map((b) => (
              <div key={b.layer} className="rounded-2xl border border-slate-200 bg-brand-offwhite p-5">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-brand-teal block mb-1">
                  {b.layer}
                </span>
                <h3 className="font-heading text-sm font-bold text-brand-navy mb-1.5">{b.title}</h3>
                <p className="text-xs text-brand-muted leading-relaxed">{b.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Optional Code Contract / Telemetry Sample */}
        {workload.deepDive.codeSnippet && (
          <section className="rounded-3xl bg-slate-950 p-6 sm:p-8 text-white shadow-lg">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-brand-teal block">
                  Implementation Reference Artifact
                </span>
                <h3 className="font-heading text-lg font-bold text-white mt-0.5">
                  {workload.deepDive.codeTitle ?? 'Technical Schema & Contract Specification'}
                </h3>
              </div>
              <button
                type="button"
                onClick={handleCopyCode}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/20 transition-all"
              >
                {copiedCode ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copiedCode ? 'Copied' : 'Copy Spec'}</span>
              </button>
            </div>
            <pre className="overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900 p-4 font-mono text-xs text-emerald-300 leading-relaxed">
              <code>{workload.deepDive.codeSnippet}</code>
            </pre>
          </section>
        )}

        {/* FastTrack SBR Guardrail Checklist */}
        <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <ShieldCheck className="h-4 w-4 text-brand-purple" />
                <span className="text-xs font-bold uppercase tracking-wider text-brand-purple">
                  FastTrack Success by Design
                </span>
              </div>
              <h2 className="font-heading text-2xl font-extrabold text-brand-navy">
                Solution Blueprint Review (SBR) Checklist
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('sxd-toolkit')}
              className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-bold text-brand-navy hover:border-brand-purple transition-all"
            >
              Open Full Audit Toolkit →
            </button>
          </div>

          <div className="divide-y divide-slate-200/80">
            {workload.deepDive.sbrChecklist.map((item) => (
              <div key={item.gate + item.rule} className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-4">
                <div className="flex items-start gap-3">
                  <AlertTriangle
                    className={`h-4 w-4 shrink-0 mt-0.5 ${
                      item.severity === 'Critical'
                        ? 'text-rose-600'
                        : item.severity === 'High'
                        ? 'text-amber-600'
                        : 'text-brand-teal'
                    }`}
                  />
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block">
                      Gate · {item.gate}
                    </span>
                    <p className="text-sm font-medium text-brand-navy mt-0.5">{item.rule}</p>
                  </div>
                </div>
                <span
                  className={`self-start sm:self-center rounded-md px-2.5 py-1 text-[10px] font-mono font-bold uppercase ${
                    item.severity === 'Critical'
                      ? 'bg-rose-50 text-rose-700 border border-rose-200'
                      : item.severity === 'High'
                      ? 'bg-amber-50 text-amber-800 border border-amber-200'
                      : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                  }`}
                >
                  {item.severity}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom Prev/Next Navigation */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 border-t border-slate-200 pt-6">
          <button
            type="button"
            onClick={() => onNavigate('deep-dive', { workload: prevWorkload.slug })}
            className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-5 py-3.5 text-left hover:border-brand-purple transition-all"
          >
            <ArrowLeft className="h-4 w-4 text-brand-muted shrink-0" />
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-brand-muted block">Previous</span>
              <span className="font-heading text-sm font-bold text-brand-navy">{prevWorkload.shortName}</span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('deep-dive', { workload: nextWorkload.slug })}
            className="inline-flex items-center justify-end gap-2 rounded-2xl border border-slate-200 bg-white px-5 py-3.5 text-right hover:border-brand-purple transition-all"
          >
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-brand-muted block">Next Workload</span>
              <span className="font-heading text-sm font-bold text-brand-navy">{nextWorkload.shortName}</span>
            </div>
            <ArrowRight className="h-4 w-4 text-brand-purple shrink-0" />
          </button>
        </div>
      </div>
    </div>
  );
};
