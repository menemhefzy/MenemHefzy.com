import React, { useState } from 'react';
import {
  FileCode2,
  Layers,
  CheckCircle2,
  ArrowRight,
  Users,
  ShieldAlert,
  CalendarClock,
  Receipt,
  ClipboardList,
  LifeBuoy,
  Briefcase,
  Search,
} from 'lucide-react';
import { NavigateFn } from '../types/navigation';

interface OdooManualPageProps {
  onNavigate: NavigateFn;
}

interface CoreModule {
  code: string;
  name: string;
  screensCount: number;
  ownerRole: string;
  summary: string;
  keyScreens: string[];
  icon: React.ReactNode;
}

interface DeliveryStep {
  step: string;
  title: string;
  moduleCode: string;
  actor: string;
  recordState: string;
  description: string;
  exitCriteria: string;
}

const CORE_MODULES: CoreModule[] = [
  {
    code: '01',
    name: 'Demand & Requests',
    screensCount: 4,
    ownerRole: 'Engagement Lead / PMO',
    summary:
      'Centralizes incoming client transformation requests, architectural triage, scope classification, and priority scoring.',
    keyScreens: ['Request Intake Form', 'Triage Queue Kanban', 'Sizing Estimation Sheet', 'Demand Approval Log'],
    icon: <ClipboardList className="w-5 h-5 text-brand-teal" />,
  },
  {
    code: '02',
    name: 'Proposals & SOWs',
    screensCount: 4,
    ownerRole: 'Solution Architect / Commercial',
    summary:
      'Translates sized demands into commercial proposals, rate-card margin calculators, and signed Statements of Work.',
    keyScreens: ['Proposal Builder', 'Rate & Margin Matrix', 'Commercial Sign-Off Gate', 'SOW Contract Vault'],
    icon: <Briefcase className="w-5 h-5 text-brand-babyblue" />,
  },
  {
    code: '03',
    name: 'Resource Assignments',
    screensCount: 3,
    ownerRole: 'Resource Manager',
    summary:
      'Matches certified Dynamics 365, Power Platform, and Azure specialists against funded SOW roles and billable capacity.',
    keyScreens: ['Role Demand Roster', 'Consultant Bench Availability', 'Named Allocation Ledger'],
    icon: <Users className="w-5 h-5 text-emerald-400" />,
  },
  {
    code: '04',
    name: 'Coverage Planning',
    screensCount: 3,
    ownerRole: 'Delivery Operations',
    summary:
      'Tracks multi-timezone Egypt/GCC shift coverage, holiday calendars, and backup architect shadowing.',
    keyScreens: ['Regional Coverage Calendar', 'Leave & Backfill Planner', 'Utilization Heatmap'],
    icon: <CalendarClock className="w-5 h-5 text-amber-400" />,
  },
  {
    code: '05',
    name: 'Project Delivery',
    screensCount: 4,
    ownerRole: 'Delivery Manager',
    summary:
      'Executes milestone WBS, sprint velocity tracking, UAT traceability, and production cutover checklists.',
    keyScreens: ['Milestone WBS Tree', 'Sprint Execution Board', 'Weekly Status Scorecard', 'Cutover Readiness Gate'],
    icon: <Layers className="w-5 h-5 text-brand-teal" />,
  },
  {
    code: '06',
    name: 'Delivery Finance',
    screensCount: 4,
    ownerRole: 'Finance Controller',
    summary:
      'Automates milestone invoicing triggers, timesheet-to-revenue recognition, and change request budget variance.',
    keyScreens: ['Milestone Billing Schedule', 'Approved Timesheet Batch', 'Margin Variance Dashboard', 'Invoice Release Queue'],
    icon: <Receipt className="w-5 h-5 text-sky-400" />,
  },
  {
    code: '07',
    name: 'RAID Governance',
    screensCount: 3,
    ownerRole: 'Program Governance Lead',
    summary:
      'Manages Risks, Assumptions, Issues, and Dependencies with escalation SLAs and executive steering visibility.',
    keyScreens: ['RAID Register Matrix', 'Mitigation Action Tracker', 'Executive Steering Pack'],
    icon: <ShieldAlert className="w-5 h-5 text-rose-400" />,
  },
  {
    code: '08',
    name: 'Hypercare & Warranty',
    screensCount: 3,
    ownerRole: 'Service Transition Lead',
    summary:
      'Governs post-go-live stabilization SLA windows, Sev-1 defect triage, BAU handover, and formal project closure.',
    keyScreens: ['Hypercare Incident Console', 'BAU Knowledge Handover', 'Final Closure Sign-off'],
    icon: <LifeBuoy className="w-5 h-5 text-emerald-400" />,
  },
];

const DELIVERY_FLOW_STEPS: DeliveryStep[] = [
  {
    step: '01',
    title: '01. Request Intake',
    moduleCode: '01',
    actor: 'Client Sponsor / Account Lead',
    recordState: 'demand.request -> Draft',
    description: 'Capture business problem statement, target Microsoft/ERP workloads, and target go-live quarter.',
    exitCriteria: 'Mandatory scope fields & sponsor contact validated.',
  },
  {
    step: '02',
    title: '02. Triage & Sizing',
    moduleCode: '01',
    actor: 'Enterprise Solution Architect',
    recordState: 'demand.request -> Sized',
    description: 'Estimate effort by domain (CRM, ERP, Data, Azure Integrations) and assign architectural complexity.',
    exitCriteria: 'T-shirt sizing and effort hours logged across all tracks.',
  },
  {
    step: '03',
    title: '03. Proposal Draft',
    moduleCode: '02',
    actor: 'Solution Architect',
    recordState: 'delivery.proposal -> Drafting',
    description: 'Assemble technical approach, 4D phase schedule, team mix, and assumptions register.',
    exitCriteria: 'Technical annex & WBS effort aligned with sizing.',
  },
  {
    step: '04',
    title: '04. Cost & Rate Approval',
    moduleCode: '02',
    actor: 'Practice Director / Finance',
    recordState: 'delivery.proposal -> Margin Approved',
    description: 'Validate blended daily rates, regional travel allowances, and minimum gross margin thresholds.',
    exitCriteria: 'Commercial rate card sign-off recorded in audit trail.',
  },
  {
    step: '05',
    title: '05. SOW Contract Sign',
    moduleCode: '02',
    actor: 'Legal & Client Procurement',
    recordState: 'delivery.sow -> Active',
    description: 'Lock payment milestones, acceptance criteria, and change-control governance in the executed SOW.',
    exitCriteria: 'Signed PDF SOW attached & baseline budget frozen.',
  },
  {
    step: '06',
    title: '06. Project Setup',
    moduleCode: '05',
    actor: 'PMO / Delivery Manager',
    recordState: 'project.project -> Initiated',
    description: 'Auto-provision Odoo project container, analytic accounting tags, and Success by Design gates.',
    exitCriteria: 'Analytic account linked to SOW payment milestones.',
  },
  {
    step: '07',
    title: '07. Team Staffing',
    moduleCode: '03',
    actor: 'Resource Manager',
    recordState: 'resource.allocation -> Confirmed',
    description: 'Assign named functional consultants, X++/C# developers, and QA engineers to SOW roles.',
    exitCriteria: '100% of Wave 1 roles staffed with confirmed start dates.',
  },
  {
    step: '08',
    title: '08. Coverage Roster',
    moduleCode: '04',
    actor: 'Delivery Operations',
    recordState: 'coverage.plan -> Published',
    description: 'Synchronize Sun–Thu GCC working calendars with Egypt engineering hubs and backup coverage.',
    exitCriteria: 'Zero single-point-of-failure gaps across critical paths.',
  },
  {
    step: '09',
    title: '09. Sprint / Milestone WBS',
    moduleCode: '05',
    actor: 'Delivery Manager & Leads',
    recordState: 'project.task -> In Progress',
    description: 'Decompose SOW deliverables into 2-week sprints, Fit-to-Standard workshops, and CRP demos.',
    exitCriteria: 'Sprint backlog baselined with story points & owners.',
  },
  {
    step: '10',
    title: '10. RAID Log Inception',
    moduleCode: '07',
    actor: 'Program Governance Lead',
    recordState: 'governance.raid -> Monitored',
    description: 'Initialize dual-write latency, data quality, and external dependency risks before build begins.',
    exitCriteria: 'Every High/Critical risk assigned an owner & mitigation date.',
  },
  {
    step: '11',
    title: '11. Weekly Progress Review',
    moduleCode: '05',
    actor: 'Steering Committee',
    recordState: 'status.report -> RAG Published',
    description: 'Publish automated RAG health status combining burn rate, milestone slippage, and open Sev-1 blockers.',
    exitCriteria: 'Executive steering notes & action items acknowledged.',
  },
  {
    step: '12',
    title: '12. Milestone Invoicing',
    moduleCode: '06',
    actor: 'Finance Controller',
    recordState: 'account.move -> Posted',
    description: 'Trigger Odoo invoice generation directly from signed deliverable acceptance certificates.',
    exitCriteria: 'Approved milestone certificate linked to posted invoice.',
  },
  {
    step: '13',
    title: '13. UAT Sign-off',
    moduleCode: '05',
    actor: 'Client Business Owners',
    recordState: 'uat.cycle -> Accepted',
    description: 'Verify end-to-end E2E business scenarios, security roles, and localized ETA/ZATCA compliance.',
    exitCriteria: 'Zero open Sev-1/Sev-2 defects and formal UAT sign-off.',
  },
  {
    step: '14',
    title: '14. Cutover Execution',
    moduleCode: '05',
    actor: 'Cutover Commander',
    recordState: 'cutover.runbook -> Completed',
    description: 'Execute hour-by-hour data migration load, opening balance reconciliation, and production DNS switch.',
    exitCriteria: 'GL trial balance reconciled 100% in Production.',
  },
  {
    step: '15',
    title: '15. Hypercare Launch',
    moduleCode: '08',
    actor: 'Service Transition Lead',
    recordState: 'hypercare.window -> Active',
    description: 'Activate dedicated war-room SLA triage with daily batch monitoring and user adoption clinics.',
    exitCriteria: '7 consecutive days without Sev-1 production disruption.',
  },
  {
    step: '16',
    title: '16. BAU Transition',
    moduleCode: '08',
    actor: 'Support Operations / Managed Services',
    recordState: 'support.handover -> Signed',
    description: 'Transfer runbooks, ALM pipeline credentials, and known-error KBs to BAU managed support.',
    exitCriteria: 'BAU operations lead signs formal transition checklist.',
  },
  {
    step: '17',
    title: '17. Final Project Closure',
    moduleCode: '08',
    actor: 'PMO & Executive Sponsor',
    recordState: 'project.project -> Closed',
    description: 'Complete final financial reconciliation, archive lessons learned, and release warranty retention.',
    exitCriteria: '100% SOW milestones billed & closure certificate archived.',
  },
];

export const OdooManualPage: React.FC<OdooManualPageProps> = ({ onNavigate }) => {
  const [selectedModuleCode, setSelectedModuleCode] = useState<string>('all');
  const [activeStepNum, setActiveStepNum] = useState<string>('01');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredModules = CORE_MODULES.filter((mod) => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return true;
    return (
      mod.name.toLowerCase().includes(q) ||
      mod.summary.toLowerCase().includes(q) ||
      mod.keyScreens.some((s) => s.toLowerCase().includes(q))
    );
  });

  const activeStep =
    DELIVERY_FLOW_STEPS.find((s) => s.step === activeStepNum) || DELIVERY_FLOW_STEPS[0];

  const activeModuleForStep =
    CORE_MODULES.find((m) => m.code === activeStep.moduleCode) || CORE_MODULES[0];

  return (
    <div className="bg-[#091330] text-white min-h-screen">
      {/* Hero Banner */}
      <section className="bg-[#0F1E4A] border-b border-white/10">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
            <div className="space-y-4 max-w-3xl">
              <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-widest text-brand-teal">
                <FileCode2 className="w-4 h-4" />
                <span>Odoo 20.0 Ready · 28 Screen Specifications</span>
              </div>
              <h1 className="font-heading text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
                Delivery Tracker User Manual
              </h1>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                End-to-end operational specification governing enterprise IT &amp; ERP delivery from initial Request Intake through SOW Finance, Coverage Planning, RAID Governance, and Hypercare Closure.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3 shrink-0">
              <div className="bg-[#091330] border border-white/10 rounded-xl px-4 py-3">
                <p className="font-heading text-2xl font-extrabold text-brand-teal tabular-nums">8</p>
                <p className="text-[11px] text-slate-400 font-medium">Core Modules</p>
              </div>
              <div className="bg-[#091330] border border-white/10 rounded-xl px-4 py-3">
                <p className="font-heading text-2xl font-extrabold text-brand-babyblue tabular-nums">28</p>
                <p className="text-[11px] text-slate-400 font-medium">Screen Specs</p>
              </div>
              <div className="bg-[#091330] border border-white/10 rounded-xl px-4 py-3">
                <p className="font-heading text-2xl font-extrabold text-emerald-400 tabular-nums">17</p>
                <p className="text-[11px] text-slate-400 font-medium">E2E Flow Steps</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8 Core Modules Grid */}
      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-brand-teal">
              Functional Architecture
            </p>
            <h2 className="font-heading text-2xl font-extrabold text-white mt-0.5">
              8 Core Delivery Modules
            </h2>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Filter modules or screens..."
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-[#0F1E4A] border border-white/15 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-brand-teal"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {filteredModules.map((mod) => {
            const isSelected = selectedModuleCode === mod.code;
            return (
              <button
                key={mod.code}
                type="button"
                onClick={() => {
                  setSelectedModuleCode(isSelected ? 'all' : mod.code);
                  const matchingStep = DELIVERY_FLOW_STEPS.find((s) => s.moduleCode === mod.code);
                  if (matchingStep) setActiveStepNum(matchingStep.step);
                }}
                className={`text-left rounded-2xl p-5 border transition-all cursor-pointer flex flex-col justify-between gap-4 ${
                  isSelected
                    ? 'bg-[#152861] border-brand-teal shadow-lg'
                    : 'bg-[#0F1E4A] border-white/10 hover:border-brand-babyblue/40'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-[#091330] border border-white/10 flex items-center justify-center">
                      {mod.icon}
                    </div>
                    <span className="text-xs font-mono font-bold text-brand-babyblue tabular-nums">
                      M{mod.code} · {mod.screensCount} Screens
                    </span>
                  </div>
                  <div>
                    <h3 className="font-heading text-base font-bold text-white">{mod.name}</h3>
                    <p className="text-[11px] font-semibold text-brand-teal mt-0.5">{mod.ownerRole}</p>
                    <p className="text-xs text-slate-300 leading-relaxed mt-2">{mod.summary}</p>
                  </div>
                </div>

                <div className="pt-3 border-t border-white/10 space-y-1.5">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Key Screen Specifications
                  </p>
                  <ul className="space-y-1">
                    {mod.keyScreens.map((scr) => (
                      <li key={scr} className="text-[11px] text-slate-200 flex items-center gap-1.5">
                        <span className="w-1 h-1 rounded-full bg-brand-teal shrink-0" />
                        <span className="truncate">{scr}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Interactive 17-Step End-to-End Delivery Flow */}
      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 pb-16 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-brand-babyblue">
              Lifecycle Execution Blueprint
            </p>
            <h2 className="font-heading text-2xl font-extrabold text-white mt-0.5">
              17-Step End-to-End Delivery Flow
            </h2>
          </div>
          {selectedModuleCode !== 'all' && (
            <button
              type="button"
              onClick={() => setSelectedModuleCode('all')}
              className="text-xs font-semibold text-brand-teal hover:underline self-start sm:self-auto cursor-pointer"
            >
              Show All 17 Steps (Reset Module Filter)
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Step Index Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {DELIVERY_FLOW_STEPS.map((step) => {
              const isSelected = step.step === activeStepNum;
              const isHighlightedModule =
                selectedModuleCode === 'all' || selectedModuleCode === step.moduleCode;
              return (
                <button
                  key={step.step}
                  type="button"
                  onClick={() => setActiveStepNum(step.step)}
                  className={`px-4 py-3 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between gap-3 ${
                    isSelected
                      ? 'bg-brand-teal text-brand-navy border-brand-teal font-bold shadow-md'
                      : isHighlightedModule
                      ? 'bg-[#0F1E4A] border-white/15 text-slate-100 hover:border-brand-babyblue/50'
                      : 'bg-[#0F1E4A]/40 border-white/5 text-slate-500'
                  }`}
                >
                  <span className="text-xs font-semibold truncate">{step.title}</span>
                  <span
                    className={`text-[10px] font-mono px-1.5 py-0.5 rounded shrink-0 ${
                      isSelected ? 'bg-brand-navy text-white' : 'bg-[#091330] text-brand-babyblue'
                    }`}
                  >
                    M{step.moduleCode}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Selected Step Inspector Card */}
          <div className="lg:col-span-5 bg-[#0F1E4A] border border-brand-teal/40 rounded-2xl p-6 space-y-5 sticky top-24">
            <div className="flex items-center justify-between gap-3 pb-4 border-b border-white/10">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-brand-teal">
                  Module {activeModuleForStep.code} · {activeModuleForStep.name}
                </span>
                <h3 className="font-heading text-xl font-extrabold text-white mt-1">
                  {activeStep.title}
                </h3>
              </div>
              <span className="px-2.5 py-1 rounded-lg bg-[#091330] border border-white/15 font-mono text-xs text-brand-babyblue shrink-0">
                Step {activeStep.step}/17
              </span>
            </div>

            <div className="space-y-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Primary Owner / Gatekeeper
                </p>
                <p className="text-sm font-semibold text-white mt-0.5">{activeStep.actor}</p>
              </div>

              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Odoo State Transition
                </p>
                <p className="mt-1 inline-block px-3 py-1 rounded-lg bg-[#091330] border border-white/10 font-mono text-xs text-brand-teal">
                  {activeStep.recordState}
                </p>
              </div>

              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Operational Specification
                </p>
                <p className="text-sm text-slate-200 leading-relaxed mt-1">{activeStep.description}</p>
              </div>

              <div className="p-4 rounded-xl bg-[#091330] border border-emerald-500/30 flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-400">
                    Stage Gate Exit Criteria
                  </p>
                  <p className="text-xs text-slate-200 mt-0.5 leading-relaxed">
                    {activeStep.exitCriteria}
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-2">
              <button
                type="button"
                disabled={activeStep.step === '01'}
                onClick={() => {
                  const idx = DELIVERY_FLOW_STEPS.findIndex((s) => s.step === activeStepNum);
                  if (idx > 0) setActiveStepNum(DELIVERY_FLOW_STEPS[idx - 1].step);
                }}
                className="px-3.5 py-2 rounded-lg bg-white/5 hover:bg-white/10 disabled:opacity-40 text-xs font-semibold text-white transition-colors cursor-pointer"
              >
                Previous Step
              </button>
              <button
                type="button"
                disabled={activeStep.step === '17'}
                onClick={() => {
                  const idx = DELIVERY_FLOW_STEPS.findIndex((s) => s.step === activeStepNum);
                  if (idx < DELIVERY_FLOW_STEPS.length - 1) {
                    setActiveStepNum(DELIVERY_FLOW_STEPS[idx + 1].step);
                  }
                }}
                className="px-3.5 py-2 rounded-lg bg-brand-teal hover:bg-teal-400 disabled:opacity-40 text-xs font-bold text-brand-navy inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <span>Next Step</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Cross-Portal Footer CTA */}
        <div className="mt-8 bg-[#0F1E4A] border border-white/10 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h3 className="font-heading text-lg font-extrabold text-white">
              Compare with Microsoft Success by Design Governance
            </h3>
            <p className="text-xs text-slate-300 mt-1">
              Run live 5-domain Solution Blueprint Reviews or explore the 7-Layer Microsoft Reference Architecture.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('sxd-toolkit')}
              className="px-4 py-2.5 rounded-xl bg-brand-teal hover:bg-teal-400 text-brand-navy text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <span>Open SxD Toolkit</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('master-index')}
              className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs font-semibold cursor-pointer transition-colors"
            >
              Back to Master Index
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
