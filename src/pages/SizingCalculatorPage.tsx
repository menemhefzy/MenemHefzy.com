import React, { useState } from 'react';
import {
  ArrowRight,
  Calculator,
  Check,
  Copy,
  Database,
  FileText,
  HardDrive,
} from 'lucide-react';
import { NavigateFn } from '../types/navigation';

interface SizingCalculatorPageProps {
  onNavigate: NavigateFn;
}

export const SizingCalculatorPage: React.FC<SizingCalculatorPageProps> = ({ onNavigate }) => {
  const [sales, setSales] = useState(50);
  const [cs, setCs] = useState(40);
  const [erp, setErp] = useState(30);
  const [attach, setAttach] = useState(35);
  const [copiedBom, setCopiedBom] = useState(false);

  const subSales = sales * 95;
  const subCS = cs * 95;
  const subERP = erp * 180;
  const subAttach = attach * 30;
  const totalMonthly = subSales + subCS + subERP + subAttach;
  const totalAnnual = totalMonthly * 12;
  const fastTrackEligible = totalMonthly >= 8333;

  const totalCoreUsers = sales + cs + erp;
  const grantedDb = 10 + totalCoreUsers * 0.25;
  const grantedFile = 20 + totalCoreUsers * 2;
  const grantedLog = 2.0;

  const handleCopyBom = async () => {
    const bomText = [
      'MENEM HEFZY — DYNAMICS 365 SIZING & CAPACITY BOM',
      `Sales Enterprise: ${sales} seats ($95/mo) = $${subSales.toLocaleString()}/mo`,
      `Customer Service: ${cs} seats ($95/mo) = $${subCS.toLocaleString()}/mo`,
      `Finance & SCM: ${erp} seats ($180/mo) = $${subERP.toLocaleString()}/mo`,
      `Attached Cross-App: ${attach} seats ($30/mo) = $${subAttach.toLocaleString()}/mo`,
      `Total Monthly Run-Rate: $${totalMonthly.toLocaleString()}/mo ($${totalAnnual.toLocaleString()}/yr)`,
      `FastTrack Status: ${fastTrackEligible ? 'FASTTRACK ARCHITECT INCLUDED (>=$100K/yr)' : 'PARTNER-LED SCALE TIER'}`,
      `Dataverse Database Capacity: ${grantedDb.toFixed(1)} GB`,
      `Dataverse File Capacity: ${Math.round(grantedFile)} GB`,
      `Dataverse Audit Log Capacity: ${grantedLog.toFixed(1)} GB`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(bomText);
      setCopiedBom(true);
      window.setTimeout(() => setCopiedBom(false), 2000);
    } catch {
      // Clipboard fallback ignored safely
    }
  };

  return (
    <div className="bg-brand-offwhite min-h-screen">
      {/* Hero */}
      <section className="border-b border-slate-200 bg-white pt-10 pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-purple mb-3">
                <Calculator className="h-4 w-4" />
                <span>Enterprise Architecture Modeling · Capacity, Storage &amp; Licensing</span>
              </div>
              <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-brand-navy tracking-tight leading-tight">
                Dynamics 365 Architecture <br />
                <span className="text-brand-purple">Sizing &amp; Capacity Calculator.</span>
              </h1>
              <p className="mt-4 text-sm sm:text-base text-brand-muted leading-relaxed">
                Dynamically estimate Dataverse database, file, and log capacity growth, calculate multi-app attached license economics, evaluate FastTrack Solution Architect eligibility, and optimize total cost of ownership (TCO).
              </p>
            </div>

            {/* Live Monthly Run-Rate Card */}
            <div className="w-full sm:w-80 shrink-0 rounded-3xl border border-slate-200 bg-brand-offwhite p-6 text-center shadow-sm tabular-nums">
              <span className="text-[11px] font-bold uppercase tracking-wider text-brand-muted block mb-1">
                Estimated Monthly Run-Rate
              </span>
              <div className="flex items-baseline justify-center gap-1 my-1">
                <span className="font-bold text-slate-400">$</span>
                <span className="font-heading text-4xl font-extrabold text-brand-navy">
                  {totalMonthly.toLocaleString()}
                </span>
                <span className="font-mono text-xs font-bold text-slate-400">/ mo</span>
              </div>
              <span
                className={`mt-2 inline-flex items-center rounded-full border px-3 py-1 text-xs font-bold ${
                  fastTrackEligible
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                    : 'border-slate-200 bg-slate-100 text-slate-700'
                }`}
              >
                {fastTrackEligible ? 'FASTTRACK ARCHITECT INCLUDED' : 'PARTNER-LED SCALE TIER'}
              </span>
              <span className="text-[10px] text-slate-500 block mt-2">
                {fastTrackEligible
                  ? 'Exceeds $100K/yr FastTrack advisory threshold'
                  : 'Below $8,333/mo ($100K/yr) FastTrack threshold'}
              </span>
              <button
                type="button"
                onClick={handleCopyBom}
                className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-brand-navy px-4 py-2 text-xs font-bold text-white hover:bg-brand-purple transition-all"
              >
                {copiedBom ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copiedBom ? 'BOM Copied to Clipboard' : 'Copy Architecture BOM'}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 space-y-14">
        {/* Section 1: License Sliders */}
        <section id="licensing-calculator">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-brand-purple block mb-1">
                Workload Seat Modeling
              </span>
              <h2 className="font-heading text-2xl font-extrabold text-brand-navy">
                Enterprise User Licensing &amp; Attached App Economics
              </h2>
            </div>
            <span className="text-xs font-semibold text-slate-500 tabular-nums">
              Annualized Estimate: ${totalAnnual.toLocaleString()} / yr
            </span>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs tabular-nums">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  id: 'sales',
                  label: 'D365 Sales Enterprise',
                  rate: '$95 / seat',
                  desc: 'Pipeline management, Copilot seller assist, predictive lead scoring.',
                  val: sales,
                  setVal: setSales,
                  sub: subSales,
                  color: 'text-blue-700 accent-blue-600',
                },
                {
                  id: 'cs',
                  label: 'D365 Customer Service',
                  rate: '$95 / seat',
                  desc: 'Omnichannel unified routing, Copilot case summaries, SLA tracking.',
                  val: cs,
                  setVal: setCs,
                  sub: subCS,
                  color: 'text-purple-700 accent-purple-600',
                },
                {
                  id: 'erp',
                  label: 'D365 Finance & SCM',
                  rate: '$180 / seat',
                  desc: 'General Ledger, Accounts Payable, WMS warehouse, Planning Optimization.',
                  val: erp,
                  setVal: setErp,
                  sub: subERP,
                  color: 'text-teal-700 accent-teal-600',
                },
                {
                  id: 'attach',
                  label: 'Attached Cross-App Seats',
                  rate: '$30 / seat',
                  desc: 'Secondary workload discount: e.g. adding Field Service to a Sales user.',
                  val: attach,
                  setVal: setAttach,
                  sub: subAttach,
                  color: 'text-emerald-700 accent-emerald-600',
                },
              ].map((slider) => (
                <div
                  key={slider.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50 p-5"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold text-brand-navy">{slider.label}</span>
                      <span className={`font-mono text-[11px] font-bold ${slider.color.split(' ')[0]}`}>
                        {slider.rate}
                      </span>
                    </div>
                    <p className="text-[11px] text-brand-muted mb-4">{slider.desc}</p>
                    <div className="flex items-center justify-between gap-3">
                      <input
                        type="range"
                        min={0}
                        max={250}
                        value={slider.val}
                        onChange={(e) => slider.setVal(Number(e.target.value))}
                        aria-label={slider.label}
                        className={`w-full ${slider.color.split(' ')[1]}`}
                      />
                      <span className="w-12 text-right font-mono text-sm font-bold text-brand-navy">
                        {slider.val}
                      </span>
                    </div>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-slate-200 pt-3 text-xs">
                    <span className="text-slate-500">Subtotal:</span>
                    <span className="font-mono font-bold text-brand-navy">${slider.sub.toLocaleString()}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 2: Dataverse Storage Capacity Growth Model */}
        <section id="storage-calculator">
          <div className="mb-6">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-teal block mb-1">
              Capacity Planning
            </span>
            <h2 className="font-heading text-2xl font-extrabold text-brand-navy">
              Dataverse Storage Capacity &amp; Growth Engine
            </h2>
          </div>

          <div className="rounded-3xl bg-brand-navy p-7 sm:p-9 text-white shadow-lg tabular-nums">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Database */}
              <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-slate-900/70 p-6">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <Database className="h-4 w-4 text-purple-300" />
                      <span className="font-heading text-base font-bold">Database Capacity</span>
                    </div>
                    <span className="rounded bg-purple-500/20 px-2 py-0.5 font-mono text-[10px] text-purple-300">
                      $40 / GB / mo
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed mb-4">
                    Stores relational entities, user metadata, security roles, and business records (Accounts, Invoices, Work Orders).
                  </p>
                  <div className="space-y-2 font-mono text-xs text-slate-300">
                    <div className="flex justify-between">
                      <span>Tenant Default Grant:</span>
                      <span className="font-bold text-white">10 GB</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Accrual Per Core User:</span>
                      <span className="font-bold text-white">+250 MB / seat</span>
                    </div>
                    <div className="flex justify-between border-t border-slate-700 pt-2 font-bold text-emerald-400">
                      <span>Total Granted:</span>
                      <span>{grantedDb.toFixed(1)} GB</span>
                    </div>
                  </div>
                </div>
                <p className="mt-4 border-t border-slate-700/60 pt-3 text-[11px] text-slate-400">
                  Tip: Archive closed records to Fabric OneLake to avoid overage fees.
                </p>
              </div>

              {/* File */}
              <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-slate-900/70 p-6">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <HardDrive className="h-4 w-4 text-teal-300" />
                      <span className="font-heading text-base font-bold">File Capacity</span>
                    </div>
                    <span className="rounded bg-teal-500/20 px-2 py-0.5 font-mono text-[10px] text-teal-300">
                      $2 / GB / mo
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed mb-4">
                    Stores email attachments, PDF invoices, inspection photos, and technician service signatures in Azure Blob Storage.
                  </p>
                  <div className="space-y-2 font-mono text-xs text-slate-300">
                    <div className="flex justify-between">
                      <span>Tenant Default Grant:</span>
                      <span className="font-bold text-white">20 GB</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Accrual Per Core User:</span>
                      <span className="font-bold text-white">+2 GB / seat</span>
                    </div>
                    <div className="flex justify-between border-t border-slate-700 pt-2 font-bold text-teal-400">
                      <span>Total Granted:</span>
                      <span>{Math.round(grantedFile)} GB</span>
                    </div>
                  </div>
                </div>
                <p className="mt-4 border-t border-slate-700/60 pt-3 text-[11px] text-slate-400">
                  Economical Blob-backed tier designed for attachment volume.
                </p>
              </div>

              {/* Audit Log */}
              <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-slate-900/70 p-6">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <FileText className="h-4 w-4 text-amber-300" />
                      <span className="font-heading text-base font-bold">Audit Log Capacity</span>
                    </div>
                    <span className="rounded bg-amber-500/20 px-2 py-0.5 font-mono text-[10px] text-amber-300">
                      $10 / GB / mo
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed mb-4">
                    Tracks user logins, record modification history, plugin execution traces, and regulatory audit compliance trails.
                  </p>
                  <div className="space-y-2 font-mono text-xs text-slate-300">
                    <div className="flex justify-between">
                      <span>Tenant Default Grant:</span>
                      <span className="font-bold text-white">2 GB</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Accrual Per User:</span>
                      <span className="font-bold text-white">0 MB (Fixed)</span>
                    </div>
                    <div className="flex justify-between border-t border-slate-700 pt-2 font-bold text-amber-400">
                      <span>Total Granted:</span>
                      <span>2.0 GB (Tenant Base)</span>
                    </div>
                  </div>
                </div>
                <p className="mt-4 border-t border-slate-700/60 pt-3 text-[11px] text-slate-400">
                  Enforce audit log retention policies (&lt;90 days) to prevent log bloat.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Sizing Tiers */}
        <section id="tier-recs">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-purple block mb-1">
            Engagement Eligibility
          </span>
          <h2 className="font-heading text-2xl font-extrabold text-brand-navy mb-6">
            FastTrack &amp; Implementation Architecture Sizing Tiers
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-7 shadow-xs">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                  Standard Scale
                </span>
                <h3 className="font-heading text-xl font-bold text-brand-navy mb-2">Mid-Market Tier</h3>
                <span className="font-mono text-xs font-bold text-brand-purple block mb-4">20 – 75 Core Users</span>
                <p className="text-xs text-brand-muted leading-relaxed mb-5">
                  Ideal for Business Central or single-workload D365 Sales/Service deployments requiring rapid 60–90 day cycles.
                </p>
                <ul className="space-y-2 text-xs text-slate-700">
                  <li className="flex items-center gap-2">
                    <Check className="h-3.5 w-3.5 text-emerald-600" />
                    <span>Single production tenant environment</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-3.5 w-3.5 text-emerald-600" />
                    <span>Out-of-the-box Power Automate sync</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-3.5 w-3.5 text-emerald-600" />
                    <span>Standard ALM unmanaged-to-managed</span>
                  </li>
                </ul>
              </div>
              <div className="mt-6 border-t border-slate-100 pt-4 text-[11px] font-semibold text-slate-500">
                FastTrack: Partner-Led Deployment
              </div>
            </div>

            <div className="relative flex flex-col justify-between overflow-hidden rounded-3xl border-2 border-brand-purple bg-white p-7 shadow-md">
              <div className="absolute top-0 right-0 rounded-bl-xl bg-brand-purple px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                Recommended
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-brand-purple block mb-1">
                  Enterprise Scale
                </span>
                <h3 className="font-heading text-xl font-bold text-brand-navy mb-2">Strategic Enterprise Tier</h3>
                <span className="font-mono text-xs font-bold text-brand-purple block mb-4">75 – 500+ Core Users</span>
                <p className="text-xs text-brand-muted leading-relaxed mb-5">
                  Multi-workload integration spanning D365 Finance, SCM, Customer Service, and Field Service with Dual-Write and Service Bus messaging.
                </p>
                <ul className="space-y-2 text-xs text-slate-700">
                  <li className="flex items-center gap-2">
                    <Check className="h-3.5 w-3.5 text-brand-purple" />
                    <span>Qualified for Official Microsoft FastTrack</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-3.5 w-3.5 text-brand-purple" />
                    <span>Dedicated FastTrack Solution Architect (FTA)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-3.5 w-3.5 text-brand-purple" />
                    <span>Mandatory Solution Blueprint Review (SBR)</span>
                  </li>
                </ul>
              </div>
              <div className="mt-6 border-t border-slate-100 pt-4 text-[11px] font-bold text-brand-purple">
                FastTrack: Microsoft Engineering Gated
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-7 shadow-xs">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-brand-teal block mb-1">
                  Global Sovereign Scale
                </span>
                <h3 className="font-heading text-xl font-bold text-brand-navy mb-2">Global Sovereign Tier</h3>
                <span className="font-mono text-xs font-bold text-brand-teal block mb-4">500+ Users &amp; Multi-Geo</span>
                <p className="text-xs text-brand-muted leading-relaxed mb-5">
                  Multi-national organizations requiring sovereign geo-datacenter boundaries, Commerce Scale Units (CSU), and 24/7 SLAs.
                </p>
                <ul className="space-y-2 text-xs text-slate-700">
                  <li className="flex items-center gap-2">
                    <Check className="h-3.5 w-3.5 text-brand-teal" />
                    <span>Multi-Region Azure Scale Units</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-3.5 w-3.5 text-brand-teal" />
                    <span>Microsoft Fabric OneLake Direct Link</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-3.5 w-3.5 text-brand-teal" />
                    <span>Dedicated Cutover War Room Support</span>
                  </li>
                </ul>
              </div>
              <div className="mt-6 border-t border-slate-100 pt-4 text-[11px] font-semibold text-slate-500">
                FastTrack: Direct Executive Steering
              </div>
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="rounded-3xl bg-gradient-to-r from-brand-navy via-brand-purple to-brand-teal p-8 sm:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-lg">
          <div>
            <h3 className="font-heading text-2xl font-bold mb-2">
              Need a Validated Architecture Bill of Materials (BOM)?
            </h3>
            <p className="text-sm text-white/85 max-w-xl">
              Get an executive capacity forecast, license optimization review, and storage projection authored by Menem Hefzy.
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
              href="mailto:contact@menemhefzy.com?subject=Dynamics%20365%20BOM%20Sizing%20Review"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-xs font-bold text-brand-navy hover:bg-slate-100"
            >
              <span>Request Custom BOM Review</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </section>
      </div>
    </div>
  );
};
