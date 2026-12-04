import { WorkloadSlug } from '../types/navigation';

export interface WorkloadCardInfo {
  slug: WorkloadSlug;
  suite: 'CRM' | 'ERP';
  name: string;
  shortName: string;
  badge: string;
  category: string;
  summary: string;
  impact: string;
  tags: string[];
  accentBg: string;
  accentText: string;
  accentBorder: string;
  blueprintSummary: string;
  deepDive: {
    heroTitle: string;
    heroSubtitle: string;
    slaHighlights: { label: string; value: string }[];
    pillars: { title: string; summary: string; bullets: string[] }[];
    topologyBlocks: { layer: string; title: string; detail: string }[];
    codeTitle?: string;
    codeSnippet?: string;
    sbrChecklist: { gate: string; rule: string; severity: 'Critical' | 'High' | 'Standard' }[];
  };
}

export const DYNAMICS_WORKLOADS: WorkloadCardInfo[] = [
  // ============ CRM WORKLOADS (6) ============
  {
    slug: 'customer-service',
    suite: 'CRM',
    name: 'Dynamics 365 Customer Service',
    shortName: 'Customer Service',
    badge: 'Omnichannel Support',
    category: 'Service Operations',
    summary:
      'Unifies AI-assisted case routing, SLA entitlement governance, multi-session agent workspaces, and knowledge search on a single Dataverse operational core.',
    impact: '35% faster first-contact resolution with automated Unified Routing and live Copilot case summaries.',
    tags: ['Unified Routing', 'SLA Entitlements', 'Agent Workspace', 'Copilot Assist'],
    accentBg: 'bg-purple-50',
    accentText: 'text-purple-800',
    accentBorder: 'border-purple-200',
    blueprintSummary:
      'Multi-session agent workspace, ML-driven Unified Routing classification, SLA pause/resume timers, and Knowledge Article RAG grounding.',
    deepDive: {
      heroTitle: 'Customer Service & CCaaS Enterprise Architecture Blueprint',
      heroSubtitle:
        'Architectural reference blueprint for multi-session agent workspaces, machine-learning unified routing, Azure Communication Services (ACS) telemetry, and knowledge-grounded Copilot assist.',
      slaHighlights: [
        { label: 'Routing Latency', value: '< 800 ms' },
        { label: 'First Contact Lift', value: '+35% FCR' },
        { label: 'Workspace Concurrency', value: 'Multi-Session' },
        { label: 'Compliance', value: 'SOC2 / ISO 27001' },
      ],
      pillars: [
        {
          title: 'Intelligent Unified Routing (UR) Pipeline',
          summary: 'Three-stage deterministic + ML triage separating intake classification from capacity-aware agent assignment.',
          bullets: [
            'Intake & Classification: AI sentiment scoring, intent tagging, and priority extraction before queue entry.',
            'Dynamic Queuing: Business-hour calendars, SLA tier prioritization, and spillover rules.',
            'Skill & Capacity Matching: Exact vs. relaxed skill matching with agent presence sync across Teams.',
          ],
        },
        {
          title: 'Cloud-Native Voice & Omnichannel Workspace',
          summary: 'Single browser session orchestrating case timeline, KB retrieval, and live transcript assist.',
          bullets: [
            'Contextual Customer 360 pane bound directly to Dataverse contact and entitlement tables.',
            'Live Copilot draft replies grounded against approved SharePoint & Dataverse Knowledge Articles.',
            'Zero-code macro execution and Agent Scripts enforcing regulatory call compliance.',
          ],
        },
        {
          title: 'Copilot for Service Topology',
          summary: 'Grounded generative AI without copying proprietary KB stores outside tenant boundaries.',
          bullets: [
            'Real-time conversation summarization written directly back to case resolution notes.',
            'Plug-in connectors federating external ERP order lookup via Dataverse Virtual Tables.',
            'DLP enforcement blocking PII exfiltration to unauthorized connectors.',
          ],
        },
      ],
      topologyBlocks: [
        { layer: '01 Intake', title: 'Email, Portal, Chat & Voice', detail: 'Authenticated Power Pages & omnichannel messaging streams' },
        { layer: '02 Triage', title: 'Unified Routing Engine', detail: 'ML effort estimation, sentiment models & queue rulesets' },
        { layer: '03 Core', title: 'Dataverse Case & SLA Model', detail: 'Entitlements, parent-child cases, swarm Teams escalation' },
        { layer: '04 Analytics', title: 'Omnichannel Insights & Fabric', detail: 'CSAT, AHT, and queue backlog telemetry in Power BI' },
      ],
      sbrChecklist: [
        { gate: 'Routing', rule: 'Cap classification rulesets at <= 15 predicates per workstream to avoid routing timeouts.', severity: 'Critical' },
        { gate: 'Entitlements', rule: 'Enforce SLA KPI timer suspension on "Waiting for Customer" status transitions.', severity: 'High' },
        { gate: 'Knowledge', rule: 'Version and publish KB articles through lifecycle approval before Copilot indexing.', severity: 'Standard' },
      ],
    },
  },
  {
    slug: 'sales',
    suite: 'CRM',
    name: 'Dynamics 365 Sales',
    shortName: 'Sales',
    badge: 'Revenue Operations',
    category: 'Pipeline Engine',
    summary:
      'Accelerates enterprise deal velocity through predictive AI lead and opportunity scoring, automated sales execution sequences, and Microsoft 365 Copilot seller integration.',
    impact: '28% pipeline conversion velocity acceleration, real-time deal health visibility across enterprise tiers.',
    tags: ['Predictive Scoring', 'Sales Sequences', 'Conversation Intel', 'M365 Copilot'],
    accentBg: 'bg-blue-50',
    accentText: 'text-blue-800',
    accentBorder: 'border-blue-200',
    blueprintSummary:
      'Predictive machine learning models for account scoring, multi-touch automated seller sequences, and Outlook / Teams collaborative CRM sync.',
    deepDive: {
      heroTitle: 'Dynamics 365 Sales Revenue Operations Architecture',
      heroSubtitle:
        'Architectural reference blueprint for predictive machine learning lead and opportunity scoring, automated sales execution sequences, Conversation Intelligence (CI) call telemetry, and ERP quote-to-cash bridges.',
      slaHighlights: [
        { label: 'Velocity Lift', value: '+28% Win Rate' },
        { label: 'ERP Quote Sync', value: 'Dual-Write <350ms' },
        { label: 'Scoring Refresh', value: 'Near Real-Time' },
        { label: 'Surface', value: 'Teams & Outlook' },
      ],
      pillars: [
        {
          title: 'Machine Learning Lead & Deal Health Architecture',
          summary: 'Historical signal mining across won/lost opportunities generating explainable propensity scores.',
          bullets: [
            'Evaluates email response cadence, stakeholder seniority, and stage stagnation duration.',
            'Weighted grading A–D surfaced directly in pipeline accelerator workspaces.',
            'Retrains incrementally with custom Dataverse attributes without custom Python hosting.',
          ],
        },
        {
          title: 'Sales Execution Sequences Engine',
          summary: 'Deterministic cadence designer guiding sellers through regulated B2B qualification stages.',
          bullets: [
            'Conditional branching on email opens, call outcomes, and linked Marketing triggers.',
            'Automatic worklist prioritization inside Up Next widget.',
            'Native enforcement of mandatory qualification exit criteria per BPF stage.',
          ],
        },
        {
          title: 'Conversation Intelligence (CI) & Copilot',
          summary: 'Automated call transcription, competitor keyword tracking, and ERP pricing lookup.',
          bullets: [
            'Teams meeting transcripts extract action items and auto-update CRM next steps.',
            'Quote-to-Order Dual-Write integration validates real-time ERP credit limits and inventory ATP.',
            'Forecast hierarchies roll up territory quotas by fiscal calendar.',
          ],
        },
      ],
      topologyBlocks: [
        { layer: '01 Seller UX', title: 'Sales Accelerator & M365', detail: 'Outlook sidecar, Teams deal rooms, mobile pipeline' },
        { layer: '02 Intelligence', title: 'Predictive Scoring & CI', detail: 'Opportunity scoring models & sentiment call extraction' },
        { layer: '03 Core', title: 'Lead → Opportunity → Quote', detail: 'Unified Dataverse schema & business process flows' },
        { layer: '04 ERP Boundary', title: 'Dual-Write Order Sync', detail: 'Synchronous pricing, credit hold & invoice write-back' },
      ],
      sbrChecklist: [
        { gate: 'Pricing', rule: 'Designate D365 Finance/SCM as master of SKU pricing tiers when Dual-Write is active.', severity: 'Critical' },
        { gate: 'Security', rule: 'Restrict Territory & Forecast read depth to Parent:Child BU rather than Org-wide.', severity: 'High' },
        { gate: 'Automation', rule: 'Prefer declarative Sales Sequences over synchronous plugins on Opportunity updates.', severity: 'Standard' },
      ],
    },
  },
  {
    slug: 'field-service',
    suite: 'CRM',
    name: 'Dynamics 365 Field Service',
    shortName: 'Field Service',
    badge: 'Connected Operations',
    category: 'Field Logistics & IoT',
    summary:
      'Delivers predictive, on-site service operations through IoT device telemetry, automated route & skill dispatching via Resource Scheduling Optimization (RSO), and offline-first mobile empowerment.',
    impact: '40% reduction in technician dispatch travel overhead, 89% first-time fix rate validation.',
    tags: ['Azure IoT Hub', 'RSO AI Scheduling', 'Offline Mobile', 'Remote Assist'],
    accentBg: 'bg-amber-50',
    accentText: 'text-amber-800',
    accentBorder: 'border-amber-200',
    blueprintSummary:
      'Work order lifecycle management, IoT device telemetry ingesting directly into incident models, and offline mobile synchronization.',
    deepDive: {
      heroTitle: 'Dynamics 365 Field Service Connected Dispatch & Telemetry',
      heroSubtitle:
        'Architectural reference blueprint for Universal Resource Scheduling (URS), Resource Schedule Optimization (RSO) heuristics, Connected Field Service IoT Hub alert ingestion, and governed offline mobile sync.',
      slaHighlights: [
        { label: 'Travel Savings', value: '-40% Miles' },
        { label: 'First-Time Fix', value: '89% FTFR' },
        { label: 'IoT Ingestion', value: 'Azure Stream' },
        { label: 'Field App', value: 'Offline-First SQLite' },
      ],
      pillars: [
        {
          title: 'Connected Field Service (CFS) Telemetry Pipeline',
          summary: 'Continuous edge anomaly detection converting machine threshold breaches into automated work orders.',
          bullets: [
            'Azure IoT Hub ingests equipment sensor streams at sub-second intervals.',
            'Azure Stream Analytics evaluates rolling time-window aggregates before alerting Dataverse.',
            'Auto-remediation attempts remote device reset commands prior to dispatching a truck roll.',
          ],
        },
        {
          title: 'Universal Resource Scheduling (URS) & RSO',
          summary: 'Constraint-based optimization pairing territory, certifications, tools, and travel traffic heuristics.',
          bullets: [
            'Organizational Unit & Territory matching prevents cross-jurisdiction scheduling violations.',
            'Requirement groups pair lead technicians with specialized diagnostic trucks.',
            'Overnight batch + intra-day single-resource RSO re-optimization on cancellation events.',
          ],
        },
        {
          title: 'Mobile Offline Sync Profile Architecture',
          summary: 'Scoped SQLite payload synchronization keeping rural technicians productive without cellular signal.',
          bullets: [
            'Strict sync filters download only next 7 days of assigned Work Orders and related Customer Assets.',
            'Optimistic concurrency with conflict resolution policies for technician notes and parts consumed.',
            'Warehouse truck-stock van inventory reconciliation synced with SCM transfers.',
          ],
        },
      ],
      topologyBlocks: [
        { layer: '01 Edge', title: 'Azure IoT Hub & Edge Assets', detail: 'Bi-directional MQTT telemetry & remote reset commands' },
        { layer: '02 Stream', title: 'Azure Stream Analytics', detail: 'Tumbling window threshold aggregation & anomaly detection' },
        { layer: '03 Dispatch', title: 'URS & RSO Optimization', detail: 'Skill, territory & drive-time constraint solver' },
        { layer: '04 Execution', title: 'Field Service Mobile', detail: 'Governed offline profile & signature/inspection capture' },
      ],
      codeTitle: 'Azure Stream Analytics — Anomaly Alert Query',
      codeSnippet: `SELECT
    deviceId,
    AVG(temperature) AS AvgTemp,
    MAX(vibrationScore) AS PeakVibration,
    System.Timestamp() AS AlertTime
FROM
    [IoTHubInputStream]
TIMESTAMP BY EventEnqueuedUtcTime
GROUP BY
    deviceId, TumblingWindow(minute, 5)
HAVING
    AVG(temperature) > 85.0 OR MAX(vibrationScore) > 4.2`,
      sbrChecklist: [
        { gate: 'Mobile Offline', rule: 'Keep offline sync payload <= 50,000 rows per technician to prevent initial sync timeouts.', severity: 'Critical' },
        { gate: 'RSO', rule: 'Run full-fleet RSO schedules off-peak; use single-resource micro-schedules for emergencies.', severity: 'High' },
        { gate: 'IoT', rule: 'Aggregate noisy telemetry in Azure Stream Analytics before writing IoT Alert rows to Dataverse.', severity: 'Critical' },
      ],
    },
  },
  {
    slug: 'customer-insights',
    suite: 'CRM',
    name: 'Dynamics 365 Customer Insights',
    shortName: 'Customer Insights',
    badge: 'Customer Data Platform',
    category: 'Data Fabric & Journeys',
    summary:
      'Unifies disparate enterprise customer signals into real-time 360-degree profiles (Data + Journeys), triggering event-driven, hyper-personalized engagement orchestrated across channels.',
    impact: 'Single source of customer truth across 100+ endpoints, zero-ETL delta sharing with Microsoft Fabric.',
    tags: ['Real-Time Unification', 'Microsoft Fabric Link', 'Consent Governance', 'AI Churn'],
    accentBg: 'bg-cyan-50',
    accentText: 'text-cyan-800',
    accentBorder: 'border-cyan-200',
    blueprintSummary:
      'Delta Lake sharing with Microsoft Fabric, unified customer identity stitching, real-time behavioral event triggers, and GDPR/consent boundaries.',
    deepDive: {
      heroTitle: 'Dynamics 365 Customer Insights Unified Real-Time CDP Architecture',
      heroSubtitle:
        'Architectural reference blueprint for multi-source customer identity resolution (Map, Match, Merge), zero-copy Microsoft Fabric OneLake Delta Lake synchronization, and point-in-time consent orchestration.',
      slaHighlights: [
        { label: 'Event Trigger', value: '< 1 sec' },
        { label: 'Data Copy', value: 'Zero-ETL Fabric' },
        { label: 'Match Model', value: 'M3 Probabilistic' },
        { label: 'Compliance', value: 'Point-in-Time Consent' },
      ],
      pillars: [
        {
          title: 'Map, Match & Merge (M3) Identity Stitching Engine',
          summary: 'Deterministic + fuzzy ML deduplication across POS, web, ERP, and CRM sources.',
          bullets: [
            '1. Map & Semantic Typing: Aligns schemas to Common Data Model semantic types (Person.Email, Phone).',
            '2. Match Rule Order Hierarchy: Exact National ID / Email match followed by normalized fuzzy name+DOB.',
            '3. Merge & Golden Record: Survivorship rules resolve conflicting master fields into unified profiles.',
          ],
        },
        {
          title: 'Zero-Copy Microsoft Fabric OneLake Link',
          summary: 'Exposes golden profiles and behavioral activities directly as OneLake shortcuts without ETL pipelines.',
          bullets: [
            'Direct Delta Parquet tables readable by Fabric Spark, Data Warehouse, and Power BI Direct Lake.',
            'Eliminates costly storage duplication and stale nightly CSV exports.',
            'AI churn and Customer Lifetime Value (CLV) models train natively on unified lakehouse history.',
          ],
        },
        {
          title: 'Real-Time Journeys & Point-in-Time Consent',
          summary: 'Event-driven orchestration honoring channel, topic, and purpose consent at exact send millisecond.',
          bullets: [
            'Sub-second custom event triggers fire from e-commerce carts, mobile apps, or Azure Event Grid.',
            'Frequency capping prevents customer message fatigue across Email, SMS, WhatsApp, and Push.',
            'Dual-channel compliance separates Transactional (exempt) vs. Commercial marketing communications.',
          ],
        },
      ],
      topologyBlocks: [
        { layer: '01 Ingest', title: '100+ Connectors & Events', detail: 'POS, Web telemetry, Dataverse, Azure Data Lake' },
        { layer: '02 Unify', title: 'M3 Identity Resolution', detail: 'Probabilistic stitching into Golden Customer Profile' },
        { layer: '03 Lakehouse', title: 'Microsoft Fabric OneLake', detail: 'Zero-copy Delta shortcuts & Direct Lake semantic models' },
        { layer: '04 Act', title: 'Real-Time Journeys', detail: 'Event triggers, quiet hours, & multi-channel consent gates' },
      ],
      codeTitle: 'Microsoft Fabric PySpark — Reading OneLake Golden Profiles',
      codeSnippet: `# Read unified customer golden profiles from OneLake shortcut
df_customers = spark.read.format("delta") \\
    .load("abfss://OneLake@onelake.dfs.fabric.microsoft.com/CI_Workspace/Tables/Customer")

df_high_value = df_customers.filter("LifetimeValue > 25000 AND ChurnRiskScore < 0.35")
display(df_high_value.select("CustomerId", "FullName", "PrimarySegment", "LifetimeValue"))`,
      sbrChecklist: [
        { gate: 'Consent', rule: 'Enforce Contact Point Consent records per brand/channel rather than legacy Boolean flags.', severity: 'Critical' },
        { gate: 'Unification', rule: 'Define explicit source survivorship hierarchy before enabling bi-directional CRM profile writes.', severity: 'High' },
        { gate: 'Analytics', rule: 'Use OneLake shortcuts instead of scheduled Data Export jobs into Azure SQL.', severity: 'Standard' },
      ],
    },
  },
  {
    slug: 'contact-center',
    suite: 'CRM',
    name: 'Dynamics 365 Contact Center',
    shortName: 'Contact Center',
    badge: 'Copilot-First CCaaS',
    category: 'Voice & Conversational AI',
    summary:
      'Microsoft’s sovereign cloud Contact Center-as-a-Service (CCaaS), natively integrating Nuance conversational IVR, generative AI across voice/digital channels, and non-CRM-locked grounding.',
    impact: 'Sub-second routing handoffs, real-time sentiment telemetry, zero-latency agent assist during live calls.',
    tags: ['Nuance Voice IVR', 'Azure Comm Services', 'Voice Biometrics', 'Multi-CRM'],
    accentBg: 'bg-indigo-50',
    accentText: 'text-indigo-800',
    accentBorder: 'border-indigo-200',
    blueprintSummary:
      'Cloud-native SIP trunking via Azure Communication Services, bidirectional generative AI call summaries, and low-latency voice telemetry.',
    deepDive: {
      heroTitle: 'Dynamics 365 Contact Center Standalone CCaaS Architecture',
      heroSubtitle:
        'Architectural reference blueprint for the standalone Contact Center as a Service (CCaaS) platform, Azure Communication Services (ACS) carrier SIP trunking, Nuance conversational IVR, and multi-CRM agent shell.',
      slaHighlights: [
        { label: 'Voice Backbone', value: 'Azure ACS SIP' },
        { label: 'Biometrics', value: 'Nuance Gatekeeper' },
        { label: 'Scale Proven', value: '1,500+ Ports' },
        { label: 'CRM Agnostic', value: 'D365 / Salesforce' },
      ],
      pillars: [
        {
          title: 'Standalone CCaaS vs. Monolithic CRM',
          summary: 'Deploy enterprise Copilot-first contact center without ripping and replacing existing CRM records.',
          bullets: [
            'Supports native Dataverse grounding as well as external ServiceNow, Salesforce, or core banking CRMs.',
            'Embedded agent shell delivers screen-pop, live transcript, and real-time next-best-action hints.',
            'Separates voice/channel orchestration from system-of-record case storage.',
          ],
        },
        {
          title: 'ACS Carrier SIP Direct Routing & Nuance IVR',
          summary: 'Carrier-grade PSTN connectivity and natural-language Arabic/English voice self-service.',
          bullets: [
            'Microsoft Calling Plans in 35+ countries or Direct Routing via certified Session Border Controllers (SBCs).',
            'Active-active multi-region SIP trunking with automatic millisecond carrier failover.',
            'Nuance Mix conversational IVR resolves routine balance, PIN, and order status queries before queuing.',
          ],
        },
        {
          title: 'Nuance Gatekeeper Voice Biometrics',
          summary: 'Passive voiceprint authentication replacing frustrating knowledge-based security questions.',
          bullets: [
            'Authenticates caller identity within first 3–5 seconds of natural conversation.',
            'Synthetic voice / deepfake fraud detection flags suspicious spoofing attempts in real time.',
            'Copilot automatically summarizes call outcome and wrap-up reason codes upon disconnect.',
          ],
        },
      ],
      topologyBlocks: [
        { layer: '01 Carrier', title: 'PSTN & Certified SBCs', detail: 'Dual active SIP direct routing into Azure Communication Services' },
        { layer: '02 AI Front', title: 'Nuance Mix & Gatekeeper', detail: 'Conversational NLU IVR + passive biometric fraud checks' },
        { layer: '03 Routing', title: 'Omnichannel Supervisor Grid', detail: 'Real-time sentiment, barge-in, whisper & skill routing' },
        { layer: '04 System', title: 'Multi-CRM Connector Layer', detail: 'Bi-directional screen-pop to D365, SAP, or Core Banking' },
      ],
      sbrChecklist: [
        { gate: 'Telephony', rule: 'Validate regional SBC latency (< 150ms RTT) and QoS DSCP markings before cutover.', severity: 'Critical' },
        { gate: 'Compliance', rule: 'Configure automated PCI-DSS DTMF suppression & call recording pause APIs on payment steps.', severity: 'Critical' },
        { gate: 'Continuity', rule: 'Maintain secondary SIP trunk route and overflow PSTN queue for ISP outages.', severity: 'High' },
      ],
    },
  },
  {
    slug: 'customer-voice',
    suite: 'CRM',
    name: 'Dynamics 365 Customer Voice',
    shortName: 'Customer Voice',
    badge: 'Feedback & Sentiment',
    category: 'VoC Telemetry',
    summary:
      'Enterprise feedback management platform continuously capturing real-time customer sentiment across digital milestones, triggering automated remediation workflows and Power Automate escalations.',
    impact: 'Immediate closed-loop remediation on detractor scores, automated CSAT & Net Promoter Score metrics.',
    tags: ['Multichannel Triggers', 'Sentiment NLP', 'Power Automate', 'FastTrack Audit'],
    accentBg: 'bg-teal-50',
    accentText: 'text-teal-800',
    accentBorder: 'border-teal-200',
    blueprintSummary:
      'Event-driven survey distribution, NLP sentiment analytics, and closed-loop service case auto-escalation.',
    deepDive: {
      heroTitle: 'Dynamics 365 Customer Voice Closed-Loop Sentiment Architecture',
      heroSubtitle:
        'Architectural reference blueprint for automated event-driven feedback distribution (CSAT, NPS, CES), Azure Cognitive Services sentiment and key phrase extraction NLP, and survey fatigue governance.',
      slaHighlights: [
        { label: 'NLP Languages', value: '120+ Auto' },
        { label: 'Fatigue Guard', value: '30-Day Window' },
        { label: 'Escalation SLA', value: '< 2 min Detractor' },
        { label: 'Data Store', value: 'Dataverse Native' },
      ],
      pillars: [
        {
          title: 'Event-Driven Closed-Loop Remediation',
          summary: 'Translates transactional completions directly into personalized surveys and instant recovery cases.',
          bullets: [
            '1. Transactional Event Hook: Case resolution, field visit, or retail checkout fires Power Automate.',
            '2. Responsive Survey Submission: Multilingual RTL/LTR survey embedded cleanly in email or SMS.',
            '3. Cognitive Sentiment NLP: Scores free-text comments as Positive, Neutral, or Negative.',
            '4. Auto Escalation: NPS <= 6 creates high-priority Detractor Recovery Task assigned to supervisor.',
          ],
        },
        {
          title: 'Azure Cognitive Services Sentiment & Key Phrases',
          summary: 'Structured topic extraction across qualitative verbatim customer responses.',
          bullets: [
            'Extracts salient themes ("delayed delivery", "helpful technician", "checkout friction").',
            'Automatic detection and translation across 120+ languages including Gulf/Egyptian Arabic.',
            'Consolidated Satisfaction Metrics roll up into Power BI Executive Experience dashboards.',
          ],
        },
        {
          title: 'Dataverse Schema & Survey Fatigue Governance',
          summary: 'Over-surveying destroys response rates; enforce tenant-wide invitation throttling.',
          bullets: [
            'Queries `msfp_surveyinvites` within rolling 30-day window prior to issuing new invitations.',
            'Links responses natively to Account, Contact, and Case via polymorphic `regardingobjectid`.',
            'Retains longitudinal NPS trends directly inside Dataverse Customer 360 timeline.',
          ],
        },
      ],
      topologyBlocks: [
        { layer: '01 Trigger', title: 'Case Close / Order Complete', detail: 'Power Automate checks opt-out & 30-day fatigue threshold' },
        { layer: '02 Capture', title: 'Localized Survey Surface', detail: 'Arabic RTL / English branded Customer Voice forms' },
        { layer: '03 Analyze', title: 'Azure AI Language NLP', detail: 'Sentiment polarity & key-phrase theme tagging' },
        { layer: '04 Recover', title: 'Closed-Loop Remediation', detail: 'Teams adaptive card & auto-case escalation for detractors' },
      ],
      codeTitle: 'Dataverse OData — 30-Day Survey Fatigue Guard',
      codeSnippet: `// Check if customer received survey invite in last 30 days
{
  "entity": "msfp_surveyinvites",
  "$filter": "_regardingobjectid_value eq '@{triggerBody()?['contactid']}' and createdon ge @{addDays(utcNow(), -30)}"
}`,
      sbrChecklist: [
        { gate: 'Governance', rule: 'Enforce mandatory 30-day cooldown check on `msfp_surveyinvites` across all flows.', severity: 'Critical' },
        { gate: 'Security', rule: 'Store personal survey tokens in Customer Voice managed entities with restricted read roles.', severity: 'High' },
        { gate: 'Scalability', rule: 'Batch bulk post-campaign survey invites via Customer Insights Journeys rather than loops.', severity: 'Standard' },
      ],
    },
  },

  // ============ ERP WORKLOADS (6) ============
  {
    slug: 'finance',
    suite: 'ERP',
    name: 'Dynamics 365 Finance',
    shortName: 'Finance',
    badge: 'Financial Governance',
    category: 'General Ledger & Tax',
    summary:
      'Automates complex multi-entity, multi-currency financial processes, sovereign e-invoicing/tax compliance, AI predictive cash-flow forecasting, and accelerated month-end ledger closures.',
    impact: '50% reduction in month-end financial close duration, 100% sovereign regulatory tax compliance across jurisdictions.',
    tags: ['Predictive Cash Flow', 'Electronic Reporting', 'Multi-GAAP / IFRS', 'Dual-Write GL'],
    accentBg: 'bg-emerald-50',
    accentText: 'text-emerald-800',
    accentBorder: 'border-emerald-200',
    blueprintSummary:
      'Subledger journal architecture, Global Tax Engine (GTE), Electronic Reporting (ER), and multi-currency consolidation topologies.',
    deepDive: {
      heroTitle: 'Dynamics 365 Finance Enterprise Architecture Blueprint',
      heroSubtitle:
        'Architectural reference blueprint for multi-entity, multi-GAAP general ledgers, sovereign Global Tax Engine (GTE) e-invoicing pipelines (Egypt ETA & KSA ZATCA Phase 2), Electronic Reporting (ER), and synchronous Dual-Write boundaries.',
      slaHighlights: [
        { label: 'Close Cycle', value: '-50% Duration' },
        { label: 'Tax Standards', value: 'ETA / ZATCA Ph2' },
        { label: 'Dual-Write SLA', value: '< 350 ms' },
        { label: 'Accounting', value: 'Multi-GAAP / IFRS' },
      ],
      pillars: [
        {
          title: 'Multi-Tier Finance Topology & Boundary Matrix',
          summary: 'Clean separation between operational subledgers, statutory general ledgers, and consolidated group reporting.',
          bullets: [
            'Legal-entity isolation with shared Global Address Book (GAB) and shared chart of accounts structures.',
            'Multi-posting layers (Current, Operations, Tax) supporting simultaneous IFRS and local GAAP.',
            'Subscription Billing & Revenue Recognition schedules compliant with IFRS 15 / ASC 606.',
          ],
        },
        {
          title: 'Electronic Reporting & Sovereign E-Invoicing',
          summary: 'Zero-code statutory tax formatting for Egypt ETA UBL/JSON and Saudi ZATCA Phase 2 clearance.',
          bullets: [
            'Configurable Electronic Reporting (ER) models decouple regulatory schema changes from X++ code.',
            'Cryptographic digital signing (ECDSA secp256k1 / HSM token) via Electronic Invoicing microservice.',
            'Real-time clearance UUID & QR stamping stored directly on posted customer invoice journals.',
          ],
        },
        {
          title: 'Dual-Write Synchronous Ledger Boundaries',
          summary: 'Real-time master synchronization without turning Dataverse into an accounting subledger.',
          bullets: [
            'Syncs Customer, Vendor, Currency, Payment Terms, and Sales Orders bidirectionally.',
            'Financial journal postings and Inventory Costing remain strictly authoritative inside F&O.',
            'Async fallback pause/resume queue protects user UX during planned ERP maintenance windows.',
          ],
        },
      ],
      topologyBlocks: [
        { layer: '01 Legal Core', title: 'Multi-Entity Ledger & Dimensions', detail: 'Chart of Accounts, Financial Dimensions, Intercompany' },
        { layer: '02 Tax & ER', title: 'Global Tax & E-Invoicing', detail: 'Egypt ETA, KSA ZATCA Phase 2, UAE FTA VAT compliance' },
        { layer: '03 Treasury', title: 'Cash Flow & Bank Automation', detail: 'ISO 20022 payment files, AI cash forecasting & matching' },
        { layer: '04 Analytics', title: 'Fabric OneLake Shortcut', detail: 'Direct Trial Balance & subledger drill-down in Power BI' },
      ],
      sbrChecklist: [
        { gate: 'Dimensions', rule: 'Limit active Financial Dimensions per Account Structure to <= 7 to protect posting throughput.', severity: 'Critical' },
        { gate: 'Batching', rule: 'Isolate high-volume invoicing and Ledger Settlement jobs into dedicated off-peak Batch Groups.', severity: 'High' },
        { gate: 'Tax', rule: 'Use Electronic Reporting (ER) & Tax Calculation Service instead of hardcoded X++ tax modifications.', severity: 'Critical' },
      ],
    },
  },
  {
    slug: 'scm',
    suite: 'ERP',
    name: 'Dynamics 365 Supply Chain Management',
    shortName: 'Supply Chain Mgmt',
    badge: 'Logistics & Manufacturing',
    category: 'Manufacturing & Distribution',
    summary:
      'Builds agile, resilient manufacturing and logistics operations with in-memory Planning Optimization, Advanced Warehouse Management (WMS), IoT sensor telemetry, and asset maintenance.',
    impact: '30% inventory carrying cost reduction, near-zero shop floor downtime via predictive asset maintenance.',
    tags: ['Planning Optimization', 'Advanced WMS', 'Sensor Data Intel', 'Asset Maint'],
    accentBg: 'bg-blue-50',
    accentText: 'text-blue-800',
    accentBorder: 'border-blue-200',
    blueprintSummary:
      'Microservice Planning Optimization architecture, high-throughput warehouse barcode scanning, and shop-floor manufacturing execution.',
    deepDive: {
      heroTitle: 'Supply Chain & WMS Enterprise Architecture Blueprint',
      heroSubtitle:
        'Architectural reference blueprint for high-frequency Planning Optimization microservices, Advanced Warehouse Management (WMS) wave execution, Warehouse Execution Systems (WES), and IoT shop-floor telemetry.',
      slaHighlights: [
        { label: 'MRP Run Time', value: 'Hours → Minutes' },
        { label: 'Inventory Cost', value: '-30% Carrying' },
        { label: 'WMS Mobile', value: 'Sub-200ms Scan' },
        { label: 'Scale Pattern', value: 'Microservice MRP' },
      ],
      pillars: [
        {
          title: 'Planning Optimization Architecture & Flow',
          summary: 'Offloads heavy MRP BOM explosion from the F&O SQL tier to dedicated in-memory Azure microservices.',
          bullets: [
            'Master Planning Delta Ingestion streams only changed inventory transactions and demand forecasts.',
            'In-Memory Bill-of-Materials Explode runs multi-level MRP in minutes during business hours.',
            'Planned Order Write-Back pushes firm purchase/production orders back with zero SQL blocking.',
          ],
        },
        {
          title: 'Advanced WMS & Wave Execution',
          summary: 'High-throughput directed put-away, picking waves, containerization, and automated WES integration.',
          bullets: [
            'Mobile Warehouse App runs lightweight RF scanning workflows optimized for sub-second bay latency.',
            'Wave template parallel batching distributes high-volume picking across concurrent threads.',
            'Outbound load building integrates carrier label APIs and Dock Appointment Scheduling.',
          ],
        },
        {
          title: 'IoT Sensor Data Intelligence & Asset Maintenance',
          summary: 'Monitors CNC vibration, cold-chain temperature, and preventive maintenance schedules.',
          bullets: [
            'Real-time Azure IoT anomalies auto-create Maintenance Requests linked to spare parts.',
            'Costing & Inventory Visibility service exposes real-time ATP across omni-channel warehouses.',
            'Clean separation of shop-floor MES/PLC signals from financial inventory valuation.',
          ],
        },
      ],
      topologyBlocks: [
        { layer: '01 Planning', title: 'Planning Optimization Service', detail: 'In-memory multi-level MRP microservice' },
        { layer: '02 Shop Floor', title: 'Discrete / Process Mfg', detail: 'MES job card terminals & IoT quality signals' },
        { layer: '03 Warehouse', title: 'Advanced WMS & Waves', detail: 'RF Directed pick/put, LP tracking & carrier integration' },
        { layer: '04 Visibility', title: 'Inventory Visibility Add-in', detail: 'High-concurrency ATP API for e-commerce & POS' },
      ],
      sbrChecklist: [
        { gate: 'MRP', rule: 'Always enable Planning Optimization microservice instead of legacy built-in X++ Master Planning.', severity: 'Critical' },
        { gate: 'Inventory', rule: 'Activate Inventory Visibility microservice for high-frequency e-commerce ATP stock checks.', severity: 'High' },
        { gate: 'WMS', rule: 'Tune Wave batch parallelization helper threads matching warehouse order volume peaks.', severity: 'Standard' },
      ],
    },
  },
  {
    slug: 'business-central',
    suite: 'ERP',
    name: 'Dynamics 365 Business Central',
    shortName: 'Business Central',
    badge: 'Mid-Market Cloud ERP',
    category: 'All-in-One Cloud ERP',
    summary:
      'Unified all-in-one cloud ERP connecting financials, sales, purchasing, inventory, and operations into a single scalable platform, extended cleanly via AL extensions.',
    impact: 'Rapid 60-day enterprise deployment cadence, 100% unified multi-company ledger with native Power Platform sync.',
    tags: ['AL Extensions', 'Intercompany', 'Bank Recon', 'Dataverse Sync'],
    accentBg: 'bg-teal-50',
    accentText: 'text-teal-800',
    accentBorder: 'border-teal-200',
    blueprintSummary:
      'AL extension architecture preventing core code modifications, multi-tenant cloud telemetry, and out-of-the-box Power BI semantic models.',
    deepDive: {
      heroTitle: 'Dynamics 365 Business Central Modern Cloud ERP Architecture',
      heroSubtitle:
        'Architectural reference blueprint for modern AL extension packaging, Azure Application Insights telemetry monitoring, Dataverse bidirectional synchronization, and clean-core SaaS upgrade readiness.',
      slaHighlights: [
        { label: 'Rollout Cadence', value: '60 Days Core' },
        { label: 'Extension Model', value: '100% Event AL' },
        { label: 'Observability', value: 'App Insights KQL' },
        { label: 'Upgrade Path', value: 'Zero-Touch SaaS' },
      ],
      pillars: [
        {
          title: 'AL Extension Packaging & Clean-Core Topology',
          summary: 'Zero base-application modification; all customizations live inside isolated Per-Tenant Extensions (PTEs).',
          bullets: [
            'Subscribe strictly to published Integration Events rather than modifying standard posting codeunits.',
            'Automated AL-Go for GitHub CI/CD compiles, runs automated test suites, and validates AppSource rules.',
            'Isolated Table Extensions prevent lock contention on core `Item` and `G/L Entry` tables.',
          ],
        },
        {
          title: 'Azure Application Insights Telemetry',
          summary: 'Proactive performance monitoring catching long-running SQL queries and lock timeouts before users notice.',
          bullets: [
            'Streams AL execution traces, web service API latency, and extension lifecycle errors via Instrumentation Key.',
            'KQL alert rules notify operations teams when deadlock count or report execution > 5 seconds.',
            'Zero-impact telemetry built natively into SaaS admin center.',
          ],
        },
        {
          title: 'Dataverse Synchronization Bridge',
          summary: 'Seamless peer integration connecting Business Central financials to Dynamics 365 Sales or Power Apps.',
          bullets: [
            'Integration Table Mappings synchronize Accounts, Contacts, Items, and Sales Orders.',
            'Supports Virtual Tables in Dataverse to expose BC ledger balances without storage cost.',
            'Multi-company intercompany journals eliminate manual subsidiary reconciliations.',
          ],
        },
      ],
      topologyBlocks: [
        { layer: '01 Clean Core', title: 'SaaS Tenant & Sandboxes', detail: 'Managed major/minor waves with automated telemetry checks' },
        { layer: '02 Extensions', title: 'Modular AL PTE Packages', detail: 'Event-driven customizations & OData v4 REST APIs' },
        { layer: '03 Telemetry', title: 'Azure Application Insights', detail: 'Real-time SQL lock tracking & AL execution diagnostics' },
        { layer: '04 Bridge', title: 'Dataverse & Power BI', detail: 'Native CRM sync + prebuilt Financial/Inventory semantic apps' },
      ],
      sbrChecklist: [
        { gate: 'Telemetry', rule: 'Connect Production & Sandbox tenants to Azure Application Insights prior to UAT.', severity: 'Critical' },
        { gate: 'Performance', rule: 'Use `SetLoadFields()` on AL `Record` loops to prevent expensive `SELECT *` table scans.', severity: 'Critical' },
        { gate: 'DevOps', rule: 'Enforce AL-Go automated pipeline checks and Permission Set Least-Privilege definitions.', severity: 'High' },
      ],
    },
  },
  {
    slug: 'project-operations',
    suite: 'ERP',
    name: 'Dynamics 365 Project Operations',
    shortName: 'Project Operations',
    badge: 'Project Economy',
    category: 'Professional Services',
    summary:
      'Unifies project-centric teams across sales, resourcing, project delivery, and billing by harmonizing Microsoft Project for the Web, Dataverse, and Finance subledger accounting.',
    impact: '18% billable resource utilization lift, instantaneous revenue recognition against milestone criteria.',
    tags: ['Universal Scheduling', 'Work Breakdown WBS', 'Dual-Write Billing', 'Time & Expense'],
    accentBg: 'bg-rose-50',
    accentText: 'text-rose-800',
    accentBorder: 'border-rose-200',
    blueprintSummary:
      'Dual-deployment topology linking Project for the Web interactive Gantt schedules in Dataverse with Finance revenue recognition subledgers.',
    deepDive: {
      heroTitle: 'Dynamics 365 Project Operations Enterprise Project Governance',
      heroSubtitle:
        'Architectural reference blueprint for Resource/Non-Stocked Integrated deployments, Project for the Web (P4W) WBS scheduling, Dual-Write actuals pipelines, and ASC 606 / IFRS 15 revenue recognition.',
      slaHighlights: [
        { label: 'Utilization Lift', value: '+18% Billable' },
        { label: 'WBS Engine', value: 'Project for Web' },
        { label: 'Billing Modes', value: 'T&M + Milestone' },
        { label: 'Accounting', value: 'IFRS 15 / ASC 606' },
      ],
      pillars: [
        {
          title: 'Deployment Architecture Topologies',
          summary: 'Selecting the right deployment topology (Integrated vs. Lite vs. Stocked) at Initiate phase.',
          bullets: [
            'Integrated with ERP (Resource/Non-Stocked): Opportunity-to-WBS in Dataverse; Actuals & Invoicing in Finance.',
            'Lite Deployment: Stand-alone Dataverse CRM + WBS + Proforma invoicing for boutique firms.',
            'Dual-Write Pipeline maps Project Contract Lines, Milestones, and Journal Actuals automatically.',
          ],
        },
        {
          title: 'Work Breakdown Structure (WBS) & Resourcing',
          summary: 'Interactive Project Scheduling Service (PSS) calculating critical path and resource contours.',
          bullets: [
            'Critical Path Method (CPM) calculates lead, lag, SS, and FS dependencies dynamically.',
            'Effort-Driven Contouring spreads hours across resource regional holiday calendars.',
            'Generic-to-Named fulfillment lets Resource Managers staff skills across practices cleanly.',
          ],
        },
        {
          title: 'Revenue Recognition & Subledger Posting',
          summary: 'Real-time WIP tracking, Not-To-Exceed (NTE) caps, and automated milestone invoicing.',
          bullets: [
            'Time & Expense approvals generate unbilled sales and cost actuals immediately.',
            'Fixed-price percentage-of-completion estimates automate WIP accruals at period close.',
            'NTE validation blocks accidental over-billing against contract ceiling limits.',
          ],
        },
      ],
      topologyBlocks: [
        { layer: '01 Deal', title: 'Project Quotes & Price Lists', detail: 'Role-based bill/cost rates & contract NTE ceilings' },
        { layer: '02 Plan', title: 'Project for the Web (PSS)', detail: 'Interactive WBS Gantt & Universal Resource Scheduling' },
        { layer: '03 Track', title: 'Time, Expense & Approvals', detail: 'Mobile timesheet capture & PM approval workflows' },
        { layer: '04 Finance', title: 'Dual-Write Actuals & Ledger', detail: 'Project Invoice Proposals, WIP & IFRS 15 recognition' },
      ],
      sbrChecklist: [
        { gate: 'Topology', rule: 'Freeze Deployment Type (Lite vs. Integrated) during Initiate—cannot migrate post-go-live.', severity: 'Critical' },
        { gate: 'PSS Limits', rule: 'Enforce Project Scheduling Service limits (<= 1,000 tasks per project) for responsive Gantt saves.', severity: 'High' },
        { gate: 'Dual-Write', rule: 'Run Integration Journal batch posting in Finance every 15 mins to clear WIP queues.', severity: 'Standard' },
      ],
    },
  },
  {
    slug: 'commerce',
    suite: 'ERP',
    name: 'Dynamics 365 Commerce',
    shortName: 'Commerce',
    badge: 'Omnichannel Commerce',
    category: 'Retail & E-Commerce',
    summary:
      'Delivers unified commerce across physical Point-of-Sale (POS), digital storefronts, call centers, and social channels with real-time stock availability and AI merchandising.',
    impact: 'Unified cart & stock visibility across physical and online channels, zero stockout sync guarantee.',
    tags: ['Commerce Scale Unit', 'Headless APIs', 'Offline POS', 'Fraud Protection'],
    accentBg: 'bg-orange-50',
    accentText: 'text-orange-800',
    accentBorder: 'border-orange-200',
    blueprintSummary:
      'Commerce Scale Unit (CSU) distributed edge caching, headless e-commerce API gateways, and point-of-sale offline resilience.',
    deepDive: {
      heroTitle: 'Dynamics 365 Commerce Headless Retail & POS Scale Units',
      heroSubtitle:
        'Architectural reference blueprint for Commerce Scale Unit (CSU) multi-region deployment, Store Commerce app with local offline SQL Express resiliency, headless CRT APIs, and AI Fraud Protection.',
      slaHighlights: [
        { label: 'POS Checkout', value: '< 400 ms CRT' },
        { label: 'Offline Failover', value: 'Local SQL Express' },
        { label: 'Scale Proven', value: '450+ Stores' },
        { label: 'Architecture', value: 'Headless API' },
      ],
      pillars: [
        {
          title: 'Commerce Scale Unit (CSU) Multi-Region Topology',
          summary: 'Stateless retail runtime engineered for ultra-low latency store checkouts and Black Friday bursts.',
          bullets: [
            'Commerce Runtime (CRT) executes pricing, discounts, tax, and loyalty calculations at the edge.',
            'Commerce Data Exchange (CDX) asynchronously replicates master assortments from HQ (F&O Core).',
            'P-Jobs pull store sales transactions back into Commerce HQ for automated statement posting.',
          ],
        },
        {
          title: 'Store Commerce App & Offline SQL Resiliency',
          summary: 'Zero downtime in brick-and-mortar lanes even during total store fiber/ISP blackouts.',
          bullets: [
            'Shared Network Hardware Station lets mobile iOS/Android handhelds share stationary receipt/fiscal printers.',
            'Automatic seamless failover to local SQL Express offline DB, syncing transactions upon reconnect.',
            'Non-intrusive Commerce SDK extensions preserve cloud zero-downtime updates.',
          ],
        },
        {
          title: 'Headless E-Commerce & Fraud Protection',
          summary: 'Decoupled REST APIs powering custom web/mobile storefronts with sub-second fraud scoring.',
          bullets: [
            'Supports BOPIS (Buy Online, Pickup In Store) and endless-aisle ship-from-store.',
            'Dynamics 365 Fraud Protection evaluates device fingerprint & velocity rules before payment capture.',
            'Inventory Visibility real-time reservation prevents overselling hot SKUs across channels.',
          ],
        },
      ],
      topologyBlocks: [
        { layer: '01 Channels', title: 'Store POS, Web & Call Center', detail: 'Omnichannel carts, loyalty & BOPIS fulfillment' },
        { layer: '02 Runtime', title: 'Commerce Scale Unit (CSU)', detail: 'Geo-distributed CRT engine & channel databases' },
        { layer: '03 Sync', title: 'Commerce Data Exchange', detail: 'Async N-Jobs push assortments / P-Jobs pull receipts' },
        { layer: '04 Core ERP', title: 'Commerce HQ (F&O Core)', detail: 'Statement posting, GL vouchers & replenishment' },
      ],
      codeTitle: 'Headless CRT — Fraud Protection Checkout Payload',
      codeSnippet: `{
  "cartId": "CRT-CART-89401",
  "channelId": "68719478204",
  "deviceFingerprintSessionId": "dfp_sess_90a8f7c1",
  "paymentTender": {
    "tenderType": "CreditCard",
    "amount": 1450.00,
    "currency": "SAR"
  }
}`,
      sbrChecklist: [
        { gate: 'Scale Unit', rule: 'Pin regional CSUs geographically close to stores; deploy Store Commerce offline DB for critical lanes.', severity: 'Critical' },
        { gate: 'Statements', rule: 'Schedule batch statement calculation & posting hourly per store group to avoid ledger contention.', severity: 'High' },
        { gate: 'Extensibility', rule: 'Package all POS/CRT extensions cleanly using Modern Commerce SDK Sealed Packages.', severity: 'Standard' },
      ],
    },
  },
  {
    slug: 'human-resources',
    suite: 'ERP',
    name: 'Dynamics 365 Human Resources',
    shortName: 'Human Resources',
    badge: 'Workforce Architecture',
    category: 'People Operations',
    summary:
      'Optimizes workforce compensation schemes, global benefits, absence management, and organizational charts harmonized directly inside the Finance & Operations shared infrastructure.',
    impact: '45% reduction in administrative employee queries, automated worker master synchronization into corporate payroll.',
    tags: ['F&O Unified Schema', 'Teams Self-Service', 'Compensation Matrix', 'Payroll Bridge'],
    accentBg: 'bg-purple-50',
    accentText: 'text-purple-800',
    accentBorder: 'border-purple-200',
    blueprintSummary:
      'Unified F&O worker model, compensation matrix planning, and employee self-service via Teams apps.',
    deepDive: {
      heroTitle: 'Dynamics 365 Human Resources Enterprise Workforce Architecture',
      heroSubtitle:
        'Architectural reference blueprint for the unified Finance and Operations worker data schema (merged infrastructure), zero-copy Dataverse virtual entities, global payroll integration APIs, and Microsoft Teams ESS.',
      slaHighlights: [
        { label: 'Infrastructure', value: 'Merged F&O Core' },
        { label: 'HR Query Drop', value: '-45% Tickets' },
        { label: 'Employee UX', value: 'Microsoft Teams' },
        { label: 'Payroll API', value: 'Certified Webhooks' },
      ],
      pillars: [
        {
          title: 'Unified Worker Model & Dataverse Virtual Entities',
          summary: 'Single merged F&O infrastructure eliminating fragile HR-to-Finance worker sync connectors.',
          bullets: [
            'Global Address Book (GAB) maintains one canonical Worker ID across HR, Finance, and Project Ops.',
            'Position vs. Worker decoupling supports historical org charts, matrix reporting, and headcount budgeting.',
            'Zero-Copy Dataverse Virtual Entities expose Leave, Benefits, and Compensation tables to Power Apps securely.',
          ],
        },
        {
          title: 'Global Payroll Export & Subledger Integration',
          summary: 'Standardized bi-directional payroll contract bridging local GCC/Egypt payroll engines and GL.',
          bullets: [
            'Exports worker master deltas, fixed allowances, overtime, and unpaid leave deductions.',
            'Imports finalized payroll cost journals cleanly back into Dynamics 365 Finance cost centers.',
            'Auditable BatchRunId reconciliation guarantees zero discrepancy between bank disbursement and GL.',
          ],
        },
        {
          title: 'Microsoft Teams ESS & Copilot Bot',
          summary: 'Frictionless leave requests, manager approvals, and HR policy Q&A without leaving Microsoft Teams.',
          bullets: [
            'Automated Leave Accrual & Carryover engine respects country-specific labor laws.',
            'Copilot Studio HR Assistant answers leave balance and policy handbook questions 24/7.',
            'Field-level security protects sensitive compensation bands and disciplinary records.',
          ],
        },
      ],
      topologyBlocks: [
        { layer: '01 Workplace', title: 'Teams ESS & Copilot HR Bot', detail: 'Leave requests, balances & org chart lookup' },
        { layer: '02 Workforce', title: 'Unified Worker & Positions', detail: 'Merged F&O database + Dataverse Virtual Entities' },
        { layer: '03 Payroll', title: 'Global Payroll Integration API', detail: 'Certified outbound earnings & inbound GL summary vouchers' },
        { layer: '04 Governance', title: 'Compensation & Security', detail: 'GDPR/Sovereign PII masking & role-scoped hierarchies' },
      ],
      codeTitle: 'Payroll Integration API — Outbound Earnings Contract',
      codeSnippet: `{
  "BatchRunId": "PAYROLL-2026-W48",
  "PersonnelNumber": "EMP-108942",
  "LegalEntityId": "EG01",
  "Compensation": {
    "AnnualSalary": 145000.00,
    "Currency": "EGP",
    "EffectiveDate": "2026-12-01"
  }
}`,
      sbrChecklist: [
        { gate: 'Infrastructure', rule: 'Deploy D365 HR exclusively on unified Finance & Operations infrastructure—avoid legacy standalone HR.', severity: 'Critical' },
        { gate: 'Privacy', rule: 'Restrict Employee SSN, Passport, and Salary tables via Legal Entity & Field Security Roles.', severity: 'Critical' },
        { gate: 'Payroll', rule: 'Use idempotent `BatchRunId` reconciliation keys on all third-party payroll API imports.', severity: 'High' },
      ],
    },
  },
];

export const getWorkloadBySlug = (slug: WorkloadSlug): WorkloadCardInfo =>
  DYNAMICS_WORKLOADS.find((w) => w.slug === slug) ?? DYNAMICS_WORKLOADS[0];
