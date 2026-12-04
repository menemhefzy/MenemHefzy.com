import React from 'react';
import { ArrowRight, Award, Star } from 'lucide-react';
import { NavigateFn, WorkloadSlug } from '../types/navigation';

interface CaseStudiesPageProps {
  onNavigate: NavigateFn;
}

const CASE_STUDIES: {
  sector: string;
  scale: string;
  title: string;
  summary: string;
  solution: string;
  metrics: { val: string; label: string }[];
  stackLabel: string;
  slug: WorkloadSlug;
}[] = [
  {
    sector: 'Banking & FinTech',
    scale: '12,000 Users',
    title: 'Omnichannel CCaaS & Fraud Telemetry for Regional Bank',
    summary:
      'Architected the complete migration from legacy on-premises Cisco telephony to Dynamics 365 Contact Center and Azure Communication Services (ACS). Integrated Nuance Gatekeeper voice biometrics and Fawry payment gateway connectors.',
    solution:
      'Active-active SIP Direct Routing SBC peering with AudioCodes, real-time Arabic speech-to-text models, and automated fraud scorecard generation.',
    metrics: [
      { val: '-42%', label: 'Hold Duration' },
      { val: '< 3 sec', label: 'Voice Auth' },
    ],
    stackLabel: 'D365 CCaaS + Nuance',
    slug: 'contact-center',
  },
  {
    sector: 'Retail & Distribution',
    scale: '450+ Stores',
    title: 'Dynamics 365 SCM & Commerce Omnichannel Scale',
    summary:
      'Led the enterprise Solution Blueprint Review (SBR) for a retail conglomerate operating across 450 stores. Implemented Commerce Scale Units (CSU) in regional Azure clusters with Store Commerce offline local SQL Express failover.',
    solution:
      'Advanced Warehouse Management (WMS) wave picking, Planning Optimization microservice for MRP, and headless React BOPIS e-commerce integration.',
    metrics: [
      { val: '100%', label: 'Store Uptime' },
      { val: '< 120 ms', label: 'POS Latency' },
    ],
    stackLabel: 'D365 SCM + Commerce',
    slug: 'commerce',
  },
  {
    sector: 'Education & Enterprise Services',
    scale: '1.2M Students',
    title: 'Unified Customer Insights & Real-Time Journeys',
    summary:
      'Architected sovereign customer data platform (CDP) consolidating student admissions, course evaluations, and mobile app interactions from fragmented legacy SQL systems into Microsoft Fabric OneLake Delta Parquet tables.',
    solution:
      'Map-Match-Merge identity stitching unifying 1.2M profiles, point-in-time GDPR consent matrix, and sub-second event triggers for course registrations.',
    metrics: [
      { val: '96.8%', label: 'Match Precision' },
      { val: 'Zero ETL', label: 'Fabric OneLake' },
    ],
    stackLabel: 'Customer Insights + Fabric',
    slug: 'customer-insights',
  },
];

export const CaseStudiesPage: React.FC<CaseStudiesPageProps> = ({ onNavigate }) => {
  return (
    <div className="bg-brand-offwhite min-h-screen">
      {/* Hero */}
      <section className="border-b border-slate-200 bg-white pt-10 pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-purple mb-3">
                <Award className="h-4 w-4" />
                <span>Real-World Implementations · Proven Enterprise Scale</span>
              </div>
              <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-brand-navy tracking-tight leading-tight">
                Enterprise Scale &amp; <br />
                <span className="text-brand-purple">Customer Success Stories.</span>
              </h1>
              <p className="mt-4 text-sm sm:text-base text-brand-muted leading-relaxed">
                Real-world architectural transformation case studies led and governed across financial services, telecom, retail, real estate, and education. Explore how FastTrack Success by Design engineering eliminated project risks and unified multi-cloud ecosystems.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 shrink-0 tabular-nums">
              <div className="rounded-2xl border border-slate-200 bg-brand-offwhite p-4">
                <span className="text-[10px] font-bold uppercase tracking-wider text-brand-muted block mb-0.5">
                  Enterprise Users Deployed
                </span>
                <span className="font-heading text-xl font-bold text-brand-navy block">35,000+ Seats</span>
                <span className="text-[11px] font-semibold text-brand-teal mt-1 block">Across 14 Countries</span>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-brand-offwhite p-4">
                <span className="text-[10px] font-bold uppercase tracking-wider text-brand-muted block mb-0.5">
                  Peak Concurrency SLA
                </span>
                <span className="font-heading text-xl font-bold text-brand-purple block">99.98% Uptime</span>
                <span className="text-[11px] font-semibold text-emerald-700 mt-1 block">Zero Outage Wave Updates</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 space-y-14">
        {/* 3 Case Studies */}
        <section id="case-studies">
          <div className="mb-8">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-purple block mb-1">
              Flagship Engagements
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-brand-navy">
              Enterprise Architectural Case Studies
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {CASE_STUDIES.map((cs) => (
              <article
                key={cs.title}
                className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-7 shadow-xs hover:shadow-md transition-all"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-brand-purple">
                      {cs.sector}
                    </span>
                    <span className="text-xs font-semibold text-slate-400 tabular-nums">{cs.scale}</span>
                  </div>
                  <h3 className="font-heading text-xl font-bold text-brand-navy mb-2">{cs.title}</h3>
                  <p className="text-xs text-brand-muted leading-relaxed mb-5">{cs.summary}</p>

                  <div className="space-y-3 mb-6">
                    <div className="rounded-xl border border-slate-100 bg-slate-50 p-3.5">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-brand-navy block mb-0.5">
                        Architecture Solution
                      </span>
                      <p className="text-[11px] text-slate-600 leading-relaxed">{cs.solution}</p>
                    </div>
                    <div className="grid grid-cols-2 gap-2.5 text-center tabular-nums">
                      {cs.metrics.map((m) => (
                        <div key={m.label} className="rounded-xl border border-slate-200 bg-brand-offwhite p-2.5">
                          <span className="font-mono text-base font-bold text-brand-navy block">{m.val}</span>
                          <span className="text-[10px] font-semibold uppercase text-brand-muted">{m.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-slate-100 pt-4">
                  <span className="font-mono text-[11px] text-slate-500">{cs.stackLabel}</span>
                  <button
                    type="button"
                    onClick={() => onNavigate('deep-dive', { workload: cs.slug })}
                    className="inline-flex items-center gap-1 text-xs font-bold text-brand-purple hover:text-brand-navy"
                  >
                    <span>Inspect Blueprint</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Audited Metrics Wall */}
        <section id="scale-metrics" className="rounded-3xl bg-brand-navy p-8 sm:p-12 text-white shadow-xl tabular-nums">
          <div className="max-w-3xl mb-8">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-brand-babyblue block mb-1">
              Architecture Proven at Scale
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold">Audited Enterprise Production Metrics</h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
              Every reference blueprint designed by Menem Hefzy adheres to Microsoft FastTrack benchmark tolerances, ensuring continuous high availability and sub-second transaction processing.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {[
              { title: 'Daily Transactions', value: '4.5M+', sub: 'Dual-Write & Service Bus' },
              { title: 'Cutover Rehearsal SLA', value: '< 8 Hours', sub: 'Full Production Mock Runs' },
              { title: 'Voice Concurrency', value: '1,500 Ports', sub: 'Active-Active ACS SIP' },
              { title: 'Regression Risk', value: 'Zero Blocker', sub: 'Clean-Core ALM Extensions' },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <span className="font-mono text-xs font-bold uppercase text-brand-babyblue block mb-1">
                  {item.title}
                </span>
                <span className="font-heading text-2xl sm:text-3xl font-extrabold text-white block">{item.value}</span>
                <span className="text-[11px] text-teal-300 block mt-1">{item.sub}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Testimonials */}
        <section id="testimonials">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-teal block mb-1">
            Client Validations
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-brand-navy mb-6">
            What Business Leaders &amp; CTOs Say
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                quote:
                  '"Menem Hefzy\'s Solution Blueprint Review fundamentally saved our multi-country Dynamics 365 rollout from disastrous data synchronization deadlocks. His deep command of Dual-Write boundaries, Azure Service Bus decoupling, and FastTrack methodology gave our executive committee complete confidence to execute production cutover."',
                role: 'Chief Information Officer (CIO)',
                org: 'Tier-1 Regional Financial Group',
                domain: 'Banking Transformation',
              },
              {
                quote:
                  '"The architecture design for our 450-store omnichannel retail network exceeded all expectations. With CSU edge caching and local SQL Express failover, our physical registers have zero dependency on internet connectivity. We experienced record holiday sales volume without a single second of store downtime."',
                role: 'VP of Retail Technology & Operations',
                org: 'Multinational Retail & Commerce Chain',
                domain: 'Retail & WMS Scale',
              },
            ].map((t) => (
              <div
                key={t.role}
                className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-7 shadow-xs"
              >
                <div>
                  <div className="flex items-center gap-1 text-amber-400 mb-4">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-sm italic text-slate-700 leading-relaxed mb-6">{t.quote}</p>
                </div>
                <div className="flex items-center justify-between border-t border-slate-100 pt-4">
                  <div>
                    <h4 className="font-heading text-sm font-bold text-brand-navy">{t.role}</h4>
                    <span className="text-xs text-brand-muted">{t.org}</span>
                  </div>
                  <span className="font-mono text-[10px] font-bold text-brand-purple">{t.domain}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="rounded-3xl bg-gradient-to-r from-brand-navy via-brand-purple to-brand-teal p-8 sm:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-lg">
          <div>
            <h3 className="font-heading text-2xl font-bold mb-2">
              Ready to Transform Your Enterprise Architecture?
            </h3>
            <p className="text-sm text-white/85 max-w-xl">
              Engage Menem Hefzy for strategic technology advisory, FastTrack Solution Blueprint Reviews (SBR), and enterprise solution delivery.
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
              href="mailto:contact@menemhefzy.com?subject=Strategic%20Enterprise%20Advisory"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-xs font-bold text-brand-navy hover:bg-slate-100"
            >
              <span>Schedule Executive Session</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </section>
      </div>
    </div>
  );
};
