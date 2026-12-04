import React, { useState } from 'react';
import {
  ArrowRight,
  Check,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react';
import { NavigateFn } from '../types/navigation';

interface SuccessByDesignToolkitPageProps {
  onNavigate: NavigateFn;
}

type DomainKey = 'alm' | 'data' | 'integration' | 'perf' | 'security';
type ScoreValue = 10 | 5 | 0;

interface SbrQuestion {
  domain: DomainKey;
  tag: string;
  question: string;
  guidance: string;
}

const QUESTIONS: SbrQuestion[] = [
  {
    domain: 'alm',
    tag: 'ALM & DevOps',
    question: 'Are all custom solution packages unmanaged in Dev and strictly managed across Test/UAT/Prod?',
    guidance:
      'FastTrack requires automated CI/CD build pipelines (Azure DevOps / GitHub Actions) exporting solutions as source-controlled unmanaged assets and importing into upstream environments as managed only.',
  },
  {
    domain: 'data',
    tag: 'Data Architecture',
    question: 'Do high-volume tables (>1M records) have targeted alternate keys and filtered indexes?',
    guidance:
      'Unindexed FetchXML or OData queries cause full table scans in Azure SQL / Dataverse. FastTrack mandates composite indexes on high-frequency search and filter columns.',
  },
  {
    domain: 'integration',
    tag: 'Integration SLA',
    question: 'Are mass batch data loads decoupled into asynchronous DMF queues rather than Dual-Write?',
    guidance:
      'Running bulk batch migrations or end-of-day mass updates through synchronous Dual-Write causes SQL transactional deadlocks and API 429 throttling errors.',
  },
  {
    domain: 'perf',
    tag: 'Performance Load',
    question: 'Has a full-scale automated load test simulating 150% peak concurrency been completed?',
    guidance:
      'Load testing using Azure Load Testing or JMeter must validate API latency budgets (<1.2s at p95) and database compute health with realistic concurrent users.',
  },
  {
    domain: 'security',
    tag: 'Security & GRC',
    question: 'Is user access governed by Entra ID security group teams with least-privilege roles?',
    guidance:
      'FastTrack prohibits direct assignment of System Administrator or out-of-the-box global roles to standard end users. Custom granular security roles must be cloned and pruned.',
  },
];

const HEATMAP_DOMAINS: { key: DomainKey; title: string; desc: string }[] = [
  {
    key: 'alm',
    title: 'ALM & DevOps',
    desc: 'Automated deployment pipelines and zero unmanaged customization in Test/Prod environments.',
  },
  {
    key: 'data',
    title: 'Data Architecture',
    desc: 'Optimized entity indexing and Company scoping preventing cross-tenant SQL locking.',
  },
  {
    key: 'integration',
    title: 'Integration Bus',
    desc: 'Decoupled Azure Service Bus asynchronous messaging buffering peak transactional volume.',
  },
  {
    key: 'perf',
    title: 'Load & Concurrency',
    desc: 'Validated benchmark latencies under peak holiday and payroll period stress testing.',
  },
];

export const SuccessByDesignToolkitPage: React.FC<SuccessByDesignToolkitPageProps> = ({ onNavigate }) => {
  const [scores, setScores] = useState<Record<DomainKey, ScoreValue>>({
    alm: 10,
    data: 10,
    integration: 10,
    perf: 10,
    security: 10,
  });

  const total = scores.alm + scores.data + scores.integration + scores.perf + scores.security;
  const normalized = Math.round((total / 50) * 100);
  const hasZero = Object.values(scores).some((s) => s === 0);

  const readinessState =
    normalized >= 85 && !hasZero
      ? {
          statusLabel: 'GO FOR PRODUCTION',
          decisionTitle: 'GO FOR GO-LIVE',
          decisionDesc:
            'All Success by Design workshops completed. Architectural risks mitigated within acceptable enterprise tolerances.',
          defectText: '0 Blocks',
          badgeTone: 'bg-emerald-50 text-emerald-800 border-emerald-200',
          titleTone: 'text-emerald-400',
          defectTone: 'text-emerald-400',
        }
      : normalized >= 65 && !hasZero
      ? {
          statusLabel: 'CONDITIONAL PASS',
          decisionTitle: 'CONDITIONAL GO',
          decisionDesc:
            'Non-blocking architectural gaps identified. Requires mitigation plan sign-off prior to production cutover window.',
          defectText: 'Action Required',
          badgeTone: 'bg-amber-50 text-amber-800 border-amber-200',
          titleTone: 'text-amber-400',
          defectTone: 'text-amber-400',
        }
      : {
          statusLabel: 'NO-GO: CRITICAL RISKS',
          decisionTitle: 'NO-GO (BLOCKED)',
          decisionDesc:
            'Critical architectural antipattern detected. Production cutover blocked to prevent data corruption or outage.',
          defectText: 'Critical Flag Raised',
          badgeTone: 'bg-rose-50 text-rose-800 border-rose-200',
          titleTone: 'text-rose-400',
          defectTone: 'text-rose-400',
        };

  const resetAll = () =>
    setScores({
      alm: 10,
      data: 10,
      integration: 10,
      perf: 10,
      security: 10,
    });

  return (
    <div className="bg-brand-offwhite min-h-screen">
      {/* Hero */}
      <section className="border-b border-slate-200 bg-white pt-10 pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-purple mb-3">
                <ShieldCheck className="h-4 w-4" />
                <span>Official Microsoft FastTrack Methodology · Implementation Governance</span>
              </div>
              <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-brand-navy tracking-tight leading-tight">
                Success by Design <br />
                <span className="text-brand-purple">Workshop &amp; Audit Toolkit.</span>
              </h1>
              <p className="mt-4 text-sm sm:text-base text-brand-muted leading-relaxed">
                Evaluate live architectural risks across Initiate, Implement, Prepare, and Operate phases through interactive Solution Blueprint Reviews (SBR), automated Go/No-Go readiness scorecards, and multi-domain risk heatmaps.
              </p>
            </div>

            {/* Live Score Card */}
            <div className="w-full sm:w-72 shrink-0 rounded-3xl border border-slate-200 bg-brand-offwhite p-6 text-center shadow-sm tabular-nums">
              <span className="text-[11px] font-bold uppercase tracking-wider text-brand-muted block mb-1">
                Architecture Health Score
              </span>
              <div className="flex items-baseline justify-center gap-1 my-1">
                <span className="font-heading text-4xl font-extrabold text-brand-navy">{normalized}</span>
                <span className="font-bold text-slate-400">/ 100</span>
              </div>
              <span
                className={`mt-2 inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold ${readinessState.badgeTone}`}
              >
                {readinessState.statusLabel}
              </span>
              <span className="text-[10px] text-slate-500 block mt-2">
                Updated live based on questionnaire below
              </span>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 space-y-14">
        {/* 4 SxD Phases */}
        <section id="audit-phases">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-purple block mb-1">
            Governance Gates
          </span>
          <h2 className="font-heading text-2xl font-extrabold text-brand-navy mb-6">
            The 4 Success by Design Implementation Phases
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                num: '01',
                tag: 'Initiate',
                title: 'Solution Blueprint Review (SBR)',
                desc: 'Foundational architecture gate assessing business goals, tenant strategy, ALM pipelines, and license alignments before code development starts.',
                checks: ['Subscription & Tenant topology', 'Workload scoping boundary', 'Azure DevOps ALM branching'],
                gate: 'Gate: Discovery Sign-Off',
              },
              {
                num: '02',
                tag: 'Implement',
                title: 'Deep-Dive Technical Workshops',
                desc: 'Prescriptive architectural reviews conducted alongside sprints to eliminate antipatterns in custom code, security models, and batch processing.',
                checks: ['Data Model & Index Design', 'Integration & Dual-Write Review', 'Security & Role Segmentation'],
                gate: 'Gate: Sprint Architecture Check',
              },
              {
                num: '03',
                tag: 'Prepare',
                title: 'Go-Live Readiness Review (GLR)',
                desc: 'Rigorous pre-cutover audit verifying performance load testing, UAT, cutover runbooks, and disaster recovery procedures.',
                checks: ['Full-Volume Mock Cutover', 'Performance Benchmark vs SLA', '24/7 Hypercare Support Plan'],
                gate: 'Gate: Go / No-Go Executive Sign-Off',
              },
              {
                num: '04',
                tag: 'Operate',
                title: 'Post Go-Live & Wave Updates',
                desc: 'Continuous operational telemetry tracking, Application Insights error budgets, automated monthly wave release testing, and capacity governance.',
                checks: ['Telemetry Error Budget Monitoring', 'Wave 1 & Wave 2 Regression Testing', 'Tier-1 Support Escalation Handshake'],
                gate: 'Gate: Continuous Cloud Cadence',
              },
            ].map((p) => (
              <div
                key={p.num}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="h-9 w-9 rounded-xl bg-purple-50 text-brand-purple font-bold text-xs flex items-center justify-center">
                      {p.num}
                    </span>
                    <span className="rounded bg-slate-100 px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-brand-navy">
                      {p.tag}
                    </span>
                  </div>
                  <h3 className="font-heading text-base font-bold text-brand-navy mb-2">{p.title}</h3>
                  <p className="text-xs text-brand-muted leading-relaxed mb-4">{p.desc}</p>
                  <ul className="space-y-1.5 text-[11px] text-slate-700">
                    {p.checks.map((c) => (
                      <li key={c} className="flex items-center gap-1.5">
                        <Check className="h-3.5 w-3.5 text-brand-teal shrink-0" />
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-4 border-t border-slate-100 pt-3">
                  <span className="text-[10px] font-bold uppercase text-brand-purple">{p.gate}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Interactive SBR Questionnaire */}
        <section id="sbr-assessment">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-brand-purple block mb-1">
                Interactive Audit Assessment
              </span>
              <h2 className="font-heading text-2xl font-extrabold text-brand-navy">
                FastTrack Solution Blueprint Review (SBR) Questionnaire
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={resetAll}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset All</span>
              </button>
              <button
                type="button"
                onClick={resetAll}
                className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800 hover:bg-emerald-100"
              >
                Pass All (100%)
              </button>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs divide-y divide-slate-200/80">
            {QUESTIONS.map((q) => {
              const current = scores[q.domain];
              return (
                <div
                  key={q.domain}
                  className="p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:bg-slate-50/60 transition-colors"
                >
                  <div className="max-w-2xl">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="rounded bg-purple-100 px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-purple-800">
                        {q.tag}
                      </span>
                      <h4 className="font-heading text-sm font-bold text-brand-navy">{q.question}</h4>
                    </div>
                    <p className="text-xs text-brand-muted leading-relaxed">{q.guidance}</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    {(
                      [
                        { val: 10 as ScoreValue, label: 'Compliant (+10)', tone: 'emerald' },
                        { val: 5 as ScoreValue, label: 'Minor Risk (+5)', tone: 'amber' },
                        { val: 0 as ScoreValue, label: 'Critical Flag (0)', tone: 'rose' },
                      ] as const
                    ).map((opt) => {
                      const active = current === opt.val;
                      const styleMap = {
                        emerald: active
                          ? 'bg-emerald-600 text-white border-emerald-600 ring-2 ring-emerald-200'
                          : 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:border-emerald-400',
                        amber: active
                          ? 'bg-amber-600 text-white border-amber-600 ring-2 ring-amber-200'
                          : 'bg-amber-50 text-amber-800 border-amber-200 hover:border-amber-400',
                        rose: active
                          ? 'bg-rose-600 text-white border-rose-600 ring-2 ring-rose-200'
                          : 'bg-rose-50 text-rose-800 border-rose-200 hover:border-rose-400',
                      };
                      return (
                        <button
                          key={opt.val}
                          type="button"
                          onClick={() => setScores((prev) => ({ ...prev, [q.domain]: opt.val }))}
                          className={`rounded-xl border px-3 py-2 text-xs font-bold transition-all whitespace-nowrap ${
                            styleMap[opt.tone]
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Risk Heatmap */}
        <section id="risk-heatmap">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-teal block mb-1">
            Multi-Domain Diagnostic
          </span>
          <h2 className="font-heading text-2xl font-extrabold text-brand-navy mb-6">
            Architectural Risk Heatmap Matrix
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {HEATMAP_DOMAINS.map((d) => {
              const s = scores[d.key];
              const pct = s === 10 ? 100 : s === 5 ? 60 : 25;
              const barColor = s === 10 ? 'bg-emerald-500' : s === 5 ? 'bg-amber-500' : 'bg-rose-500';
              const badgeStyle =
                s === 10
                  ? 'bg-emerald-100 text-emerald-800'
                  : s === 5
                  ? 'bg-amber-100 text-amber-800'
                  : 'bg-rose-100 text-rose-800';
              const riskLabel = s === 10 ? 'LOW RISK' : s === 5 ? 'MEDIUM RISK' : 'CRITICAL RISK';
              return (
                <div key={d.key} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-heading text-sm font-bold text-brand-navy">{d.title}</span>
                    <span className={`rounded px-2 py-0.5 font-mono text-[10px] font-bold ${badgeStyle}`}>
                      {riskLabel}
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-slate-100 mb-3 overflow-hidden">
                    <div
                      className={`h-2 rounded-full transition-all duration-300 ${barColor}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <p className="text-[11px] text-slate-600 leading-relaxed">{d.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* FastTrack Go/No-Go Production Gate */}
        <section id="go-live-gate" className="rounded-3xl bg-brand-navy p-8 sm:p-11 text-white shadow-lg">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-brand-babyblue block mb-2">
                Final Cutover Milestone
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold mb-3">
                FastTrack Go / No-Go Production Gate
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-5">
                Production cutover authorization is granted only when all SBR and GLR gating criteria exceed the 85-point threshold with zero unresolved Critical Red Flags.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs">
                <div className="flex items-center justify-between rounded-xl border border-slate-700 bg-slate-900/70 p-3">
                  <span className="text-slate-300">Mock Cutover Rehearsal:</span>
                  <span className="font-bold text-emerald-400">100% Passed</span>
                </div>
                <div className="flex items-center justify-between rounded-xl border border-slate-700 bg-slate-900/70 p-3">
                  <span className="text-slate-300">Rollback Plan:</span>
                  <span className="font-bold text-emerald-400">Documented</span>
                </div>
                <div className="flex items-center justify-between rounded-xl border border-slate-700 bg-slate-900/70 p-3">
                  <span className="text-slate-300">Telemetry Alert Baselines:</span>
                  <span className="font-bold text-emerald-400">Active</span>
                </div>
                <div className="flex items-center justify-between rounded-xl border border-slate-700 bg-slate-900/70 p-3">
                  <span className="text-slate-300">Critical Defect Gate:</span>
                  <span className={`font-bold ${readinessState.defectTone}`}>{readinessState.defectText}</span>
                </div>
              </div>
            </div>

            <div className="w-full lg:w-80 shrink-0 rounded-2xl border border-white/15 bg-white/5 p-6 text-center">
              <span className="font-mono text-[11px] uppercase tracking-widest text-slate-400 block mb-1">
                Executive Recommendation
              </span>
              <div className={`font-heading text-2xl font-bold my-2 ${readinessState.titleTone}`}>
                {readinessState.decisionTitle}
              </div>
              <p className="text-xs text-slate-300 leading-relaxed mb-5">{readinessState.decisionDesc}</p>
              <a
                href="mailto:contact@menemhefzy.com?subject=FastTrack%20Go-Live%20Approval%20Sign-Off"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-purple py-3 text-xs font-bold text-white hover:bg-purple-600 transition-all"
              >
                <span>Issue Architectural Sign-Off</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </section>

        {/* Bottom Cross-Nav */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6">
          <button
            type="button"
            onClick={() => onNavigate('dynamics-directory')}
            className="text-xs font-bold text-brand-navy hover:text-brand-purple"
          >
            ← Back to Dynamics 365 Directory
          </button>
          <button
            type="button"
            onClick={() => onNavigate('sizing-calculator')}
            className="text-xs font-bold text-brand-purple hover:text-brand-navy"
          >
            Proceed to Sizing &amp; Capacity Calculator →
          </button>
        </div>
      </div>
    </div>
  );
};
