export type RefArchMode = 'process' | 'data' | 'security';
export type HueKey = 'blue' | 'purple' | 'pink' | 'green' | 'yellow' | 'cyan' | 'orange' | 'gray';

export const HUE_COLORS: Record<HueKey, string> = {
  blue: '#2563eb',
  purple: '#7c3aed',
  pink: '#db2777',
  green: '#16a34a',
  yellow: '#ca8a04',
  cyan: '#0891b2',
  orange: '#ea580c',
  gray: '#64748b',
};

export interface ArchComponentDetail {
  name: string;
  role: string;
  note: string;
  tags: string[];
}

export interface ArchChipItem {
  id: string;
  label: string;
  hue: HueKey;
}

export const ARCH_DETAILS: Record<string, ArchComponentDetail> = {
  m365: {
    name: 'Microsoft 365',
    role: 'Experience',
    note: 'Productivity surface where people collaborate and act on business context without leaving the flow of work.',
    tags: ['Productivity', 'Embedded apps'],
  },
  teams: {
    name: 'Microsoft Teams',
    role: 'Experience',
    note: 'Collaboration and meeting hub. Business applications and agents surface here as tabs, chats, and notifications.',
    tags: ['Collaboration', 'Meetings'],
  },
  outlook: {
    name: 'Microsoft Outlook',
    role: 'Experience',
    note: 'Mail and calendar engagement. Approvals, case updates, and seller actions reach people where they already work.',
    tags: ['Mail', 'Calendar'],
  },
  d365exp: {
    name: 'Dynamics 365 experiences',
    role: 'Experience',
    note: 'Role-based Dynamics 365 workspaces for sellers, service agents, project managers, and operations staff.',
    tags: ['Role UX', 'Model-driven'],
  },
  web: {
    name: 'Web',
    role: 'Experience',
    note: 'Browser experiences for employees, customers, and partners, including Power Pages and first-party web apps.',
    tags: ['Browser'],
  },
  mobile: {
    name: 'Mobile',
    role: 'Experience',
    note: 'Phone and tablet experiences for field work, approvals, and customer engagement.',
    tags: ['iOS', 'Android'],
  },
  voice: {
    name: 'Voice',
    role: 'Experience',
    note: 'Voice entry into service and contact-center processes. Conversation context returns to the operational record.',
    tags: ['Contact center'],
  },
  digital: {
    name: 'Digital Channels',
    role: 'Experience',
    note: 'Chat, messaging, and portal channels. They capture engagement; they do not replace the system of process.',
    tags: ['Chat', 'Portals'],
  },
  sales: {
    name: 'Dynamics 365 Sales',
    role: 'Customer & Revenue',
    note: 'Pipeline, opportunity, and revenue execution on Dataverse.',
    tags: ['CRM', 'Revenue'],
  },
  ci_data: {
    name: 'Dynamics 365 Customer Insights - Data',
    role: 'Customer & Revenue',
    note: 'Customer profiles and unified data. Operational profiles stay in the business app; analytics can use the Fabric link.',
    tags: ['Profiles', 'Data'],
  },
  ci_journeys: {
    name: 'Dynamics 365 Customer Insights - Journeys',
    role: 'Customer & Revenue',
    note: 'Customer journeys and orchestration. Engages audiences across channels from the shared customer profile.',
    tags: ['Journeys', 'Orchestration'],
  },
  service: {
    name: 'Dynamics 365 Customer Service',
    role: 'Service',
    note: 'Case management and service operations on the shared Dataverse model.',
    tags: ['Cases'],
  },
  contact: {
    name: 'Dynamics 365 Contact Center',
    role: 'Service',
    note: 'Digital and voice contact center. Conversations write back to the operational service record.',
    tags: ['Voice', 'Digital'],
  },
  field: {
    name: 'Dynamics 365 Field Service',
    role: 'Service',
    note: 'Work orders, scheduling, and frontline execution, including mobile.',
    tags: ['Work orders'],
  },
  projectops: {
    name: 'Dynamics 365 Project Operations',
    role: 'Projects',
    note: 'Project-to-cash: delivery, time, and project financials with Finance where that domain is in scope.',
    tags: ['Project to cash'],
  },
  finance: {
    name: 'Dynamics 365 Finance',
    role: 'Finance & Operations',
    note: 'Financial operations. Where Finance is deployed, it is the system of record for that domain.',
    tags: ['ERP', 'Ledger'],
  },
  scm: {
    name: 'Dynamics 365 Supply Chain Management',
    role: 'Finance & Operations',
    note: 'Inventory, warehousing, manufacturing, and supply execution.',
    tags: ['Supply chain'],
  },
  commerce: {
    name: 'Dynamics 365 Commerce',
    role: 'Finance & Operations',
    note: 'Retail and digital commerce operations connected to inventory and finance.',
    tags: ['Retail'],
  },
  hr: {
    name: 'Dynamics 365 Human Resources',
    role: 'Finance & Operations',
    note: 'HR operations. Employee engagement may still live in Microsoft 365.',
    tags: ['Workforce'],
  },
  bc: {
    name: 'Dynamics 365 Business Central',
    role: 'Business applications',
    note: 'SMB ERP. A peer business application, not a module inside Finance and Operations.',
    tags: ['SMB ERP'],
  },
  sustainability: {
    name: 'Microsoft Sustainability Manager',
    role: 'Business applications',
    note: 'Emissions and ESG operational record. Analytical reporting can link onward to Fabric.',
    tags: ['ESG'],
  },
  powerapps: {
    name: 'Microsoft Power Apps',
    role: 'Application platform',
    note: 'Model-driven and canvas apps on Dataverse, extending Dynamics 365 or standing alone.',
    tags: ['Low-code apps'],
  },
  powerpages: {
    name: 'Microsoft Power Pages',
    role: 'Application platform',
    note: 'External websites on the same Dataverse security and data model.',
    tags: ['External web'],
  },
  automate: {
    name: 'Microsoft Power Automate',
    role: 'Application platform',
    note: 'Cloud flows and business-process orchestration across Dataverse, Microsoft 365, and connectors.',
    tags: ['Workflow'],
  },
  copilotstudio: {
    name: 'Microsoft Copilot Studio',
    role: 'Application platform',
    note: 'Business agents for makers: topics, channels, and process orchestration. This is not Microsoft Foundry.',
    tags: ['Business agents'],
  },
  dataverse: {
    name: 'Microsoft Dataverse',
    role: 'Operational foundation',
    note: 'Operational business data, security, business logic, process, and API foundation for Dynamics 365 and Power Platform. It remains the operational store when analytics uses a link.',
    tags: ['Operational data', 'Security', 'API'],
  },
  fabriclink: {
    name: 'Link to Microsoft Fabric / OneLake',
    role: 'Governed analytical relationship',
    note: 'A link or shortcut exposes selected Dataverse data to OneLake for analytics. It is not a requirement to copy every operational table into a lakehouse.',
    tags: ['Shortcut', 'No bulk copy'],
  },
  onelake: {
    name: 'OneLake',
    role: 'Enterprise data',
    note: 'Single data lake for Fabric. Shortcuts can point at Dataverse and at other enterprise sources that stay where they are.',
    tags: ['Lake'],
  },
  lakehouse: {
    name: 'Lakehouse',
    role: 'Enterprise analytics',
    note: 'Analytical files and tables for engineering and science. Fed by design, not by mirroring the whole operational estate.',
    tags: ['Analytical'],
  },
  warehouse: {
    name: 'Data Warehouse',
    role: 'Enterprise analytics',
    note: 'SQL analytics warehouse for governed, modeled analytical workloads.',
    tags: ['SQL analytics'],
  },
  engineering: {
    name: 'Data Engineering',
    role: 'Enterprise analytics',
    note: 'Spark and pipeline engineering over analytical data in OneLake.',
    tags: ['Spark'],
  },
  factory: {
    name: 'Data Factory',
    role: 'Enterprise analytics',
    note: 'Intentional ingestion and orchestration into Fabric. Separate from the Dataverse link.',
    tags: ['Ingestion'],
  },
  rti: {
    name: 'Real-Time Intelligence',
    role: 'Enterprise analytics',
    note: 'Event streams and real-time analytical insight. Operational transactions still commit in Dataverse or the system of record.',
    tags: ['Streams'],
  },
  science: {
    name: 'Data Science',
    role: 'Enterprise analytics',
    note: 'Models and experiments on analytical data. Distinct from Foundry application models.',
    tags: ['ML'],
  },
  semantic: {
    name: 'Semantic models',
    role: 'Enterprise analytics',
    note: 'Governed business metrics over analytical data, consumed by Power BI and other experiences.',
    tags: ['Metrics'],
  },
  powerbi: {
    name: 'Microsoft Power BI',
    role: 'Enterprise analytics',
    note: 'Analytics and visualization experience on semantic models. Not the operational application database.',
    tags: ['Visualization'],
  },
  graph: {
    name: 'Microsoft Graph',
    role: 'Integration',
    note: 'API to Microsoft 365 people, mail, files, and collaboration. Identity context, not the business system of record.',
    tags: ['Microsoft 365 API'],
  },
  dvapi: {
    name: 'Dataverse APIs',
    role: 'Integration',
    note: 'OData, events, and elastic/API access to operational data and business logic.',
    tags: ['Operational API'],
  },
  connectors: {
    name: 'Power Platform Connectors',
    role: 'Integration',
    note: 'Maker-ready connectivity from Power Apps, Power Automate, and Copilot Studio to external services.',
    tags: ['Connectors'],
  },
  virtualtables: {
    name: 'Virtual Tables',
    role: 'Integration',
    note: 'Project external data into Dataverse without copying it into operational tables.',
    tags: ['Virtualization'],
  },
  integrationboundary: {
    name: 'Integration boundary',
    role: 'System-of-record boundary',
    note: 'SAP, Oracle, legacy, on-premises, industry, external, and partner systems stay authoritative for their domains. Connect, virtualize, or stream changes. A pipeline into Fabric is a separate analytics decision, not the default path for operational data.',
    tags: ['Boundary', 'No assumed copy'],
  },
  apim: {
    name: 'Azure API Management',
    role: 'Integration',
    note: 'Governed API front door for enterprise and partner interfaces.',
    tags: ['API gateway'],
  },
  logicapps: {
    name: 'Azure Logic Apps',
    role: 'Integration',
    note: 'Enterprise integration workflows at the Azure boundary, alongside Power Automate rather than instead of it.',
    tags: ['Integration workflow'],
  },
  servicebus: {
    name: 'Azure Service Bus',
    role: 'Integration',
    note: 'Reliable messaging between business applications and enterprise systems.',
    tags: ['Messaging'],
  },
  functions: {
    name: 'Azure Functions',
    role: 'Integration',
    note: 'Event-driven extension code when a connector or low-code step is not enough.',
    tags: ['Compute'],
  },
  eventgrid: {
    name: 'Azure Event Grid',
    role: 'Integration',
    note: 'Event distribution across applications, Dataverse, and Azure subscribers.',
    tags: ['Events'],
  },
  sap: {
    name: 'SAP',
    role: 'System of record',
    note: 'Remains authoritative for the SAP domains in scope. Integrate through APIs, events, or virtual tables; do not assume a full copy into Dataverse or Fabric.',
    tags: ['SoR'],
  },
  oracle: {
    name: 'Oracle',
    role: 'System of record',
    note: 'Remains authoritative for the Oracle domains in scope. Same integration boundary as other enterprise systems.',
    tags: ['SoR'],
  },
  legacy: {
    name: 'Legacy applications',
    role: 'Enterprise source',
    note: 'Older applications connected at the edge. Retire, wrap, or virtualize per domain — not a blanket migration.',
    tags: ['Legacy'],
  },
  onprem: {
    name: 'On-premises platforms',
    role: 'Enterprise source',
    note: 'On-premises systems reached through gateways, APIs, or messaging. Data residency stays a design choice.',
    tags: ['On-premises'],
  },
  industry: {
    name: 'Industry systems',
    role: 'Enterprise source',
    note: 'Vertical platforms that often remain the system of record for specialized transactions.',
    tags: ['Industry'],
  },
  external: {
    name: 'External services',
    role: 'Enterprise source',
    note: 'SaaS and external APIs consumed through connectors, API Management, or events.',
    tags: ['SaaS'],
  },
  partners: {
    name: 'Partner ecosystems',
    role: 'Enterprise source',
    note: 'Partner solutions and marketplaces. Extend through supported APIs and managed connectors.',
    tags: ['Partners'],
  },
  models: {
    name: 'Foundry Models',
    role: 'Application intelligence',
    note: 'Model catalog used by application experiences. Separate from Copilot Studio, which orchestrates business agents.',
    tags: ['Models'],
  },
  agentservice: {
    name: 'Microsoft Foundry Agent Service',
    role: 'Application intelligence',
    note: 'Agent runtime for tool use and multi-step application intelligence. Copilot Studio remains the business-agent studio.',
    tags: ['Agent runtime'],
  },
  tools: {
    name: 'Tools',
    role: 'Application intelligence',
    note: 'Tools the agent service can call, including enterprise APIs. Tool calls cross the integration boundary; they do not move the system of record.',
    tags: ['Tools'],
  },
  evaluation: {
    name: 'Evaluation',
    role: 'Application intelligence',
    note: 'Quality evaluation for application agents and prompts before and after release.',
    tags: ['Quality'],
  },
  observability: {
    name: 'Observability',
    role: 'Application intelligence',
    note: 'Traces and operational insight for Foundry agents. Platform monitoring still covers the rest of the estate.',
    tags: ['Traces'],
  },
  entra: {
    name: 'Microsoft Entra ID',
    role: 'Trust control plane',
    note: 'Workforce, customer, and workload identity. Conditional access wraps every layer; it is not an architecture layer.',
    tags: ['Identity'],
  },
  purview: {
    name: 'Microsoft Purview',
    role: 'Trust control plane',
    note: 'Data governance, classification, and lineage across Dataverse, Fabric, and connected sources.',
    tags: ['Governance'],
  },
  security: {
    name: 'Security',
    role: 'Trust control plane',
    note: 'Defender and platform security controls applied to applications, data, and integration.',
    tags: ['Protection'],
  },
  compliance: {
    name: 'Compliance',
    role: 'Trust control plane',
    note: 'Regulatory and policy compliance across experiences, operational data, and analytics.',
    tags: ['Policy'],
  },
  dlp: {
    name: 'Data loss prevention',
    role: 'Trust control plane',
    note: 'DLP for Power Platform connectors and Microsoft 365, limiting where business data can flow.',
    tags: ['DLP'],
  },
  rbac: {
    name: 'RBAC',
    role: 'Trust control plane',
    note: 'Role-based access in Entra, Dataverse, Dynamics 365, Fabric, and Azure. One pattern, enforced in each plane.',
    tags: ['Access'],
  },
  managedenv: {
    name: 'Managed Environments',
    role: 'Trust control plane',
    note: 'Power Platform environment guardrails: sharing limits, solution checker, and usage insight.',
    tags: ['Power Platform'],
  },
  envstrategy: {
    name: 'Environment Strategy',
    role: 'Trust control plane',
    note: 'Dev, test, and production separation for Dataverse, Dynamics 365, and Fabric workspaces.',
    tags: ['Environments'],
  },
  alm: {
    name: 'ALM',
    role: 'Trust control plane',
    note: 'Solutions and release discipline for business applications and Power Platform assets.',
    tags: ['ALM'],
  },
  pipelines: {
    name: 'Pipelines',
    role: 'Trust control plane',
    note: 'Power Platform pipelines and deployment automation between environments.',
    tags: ['Release'],
  },
  git: {
    name: 'Git',
    role: 'Trust control plane',
    note: 'Source control for solutions, portals, and extension code.',
    tags: ['Source control'],
  },
  monitoring: {
    name: 'Azure Monitor',
    role: 'Trust control plane',
    note: 'Application, integration, and platform monitoring. Foundry observability covers agent traces only.',
    tags: ['Operations'],
  },
};

export const ARCH_GUIDES: Record<RefArchMode, { title: string; body: string }> = {
  process: {
    title: 'Operational process',
    body: 'Experiences, Dynamics 365, and Power Platform run on Dataverse. Fabric is outside this path. Enterprise systems are reached through integration and stay authoritative for their own domains.',
  },
  data: {
    title: 'Operational and analytical data',
    body: 'Dataverse holds operational business data. A governed link exposes selected data to OneLake. Pipelines and shortcuts are intentional. Nothing here requires every operational row to be copied into Fabric.',
  },
  security: {
    title: 'Trust controls',
    body: 'Identity, Purview, DLP, RBAC, managed environments, ALM, and monitoring surround the architecture. They are a control plane, not a numbered layer.',
  },
};

export const CHIPS_TRUST_TOP: ArchChipItem[] = [
  { id: 'entra', label: 'Microsoft Entra ID', hue: 'blue' },
  { id: 'purview', label: 'Microsoft Purview', hue: 'cyan' },
  { id: 'security', label: 'Security', hue: 'orange' },
  { id: 'compliance', label: 'Compliance', hue: 'green' },
  { id: 'dlp', label: 'DLP', hue: 'orange' },
  { id: 'rbac', label: 'RBAC', hue: 'blue' },
];

export const CHIPS_EXP: ArchChipItem[] = [
  { id: 'm365', label: 'Microsoft 365', hue: 'blue' },
  { id: 'teams', label: 'Microsoft Teams', hue: 'purple' },
  { id: 'outlook', label: 'Microsoft Outlook', hue: 'blue' },
  { id: 'd365exp', label: 'Dynamics 365 experiences', hue: 'purple' },
  { id: 'web', label: 'Web', hue: 'cyan' },
  { id: 'mobile', label: 'Mobile', hue: 'cyan' },
  { id: 'voice', label: 'Voice', hue: 'pink' },
  { id: 'digital', label: 'Digital Channels', hue: 'pink' },
];

export const GRP_CR: ArchChipItem[] = [
  { id: 'sales', label: 'Dynamics 365 Sales', hue: 'blue' },
  { id: 'ci_data', label: 'Dynamics 365 Customer Insights - Data', hue: 'blue' },
  { id: 'ci_journeys', label: 'Dynamics 365 Customer Insights - Journeys', hue: 'blue' },
];

export const GRP_SVC: ArchChipItem[] = [
  { id: 'service', label: 'Dynamics 365 Customer Service', hue: 'cyan' },
  { id: 'contact', label: 'Dynamics 365 Contact Center', hue: 'cyan' },
  { id: 'field', label: 'Dynamics 365 Field Service', hue: 'cyan' },
];

export const GRP_PROJ: ArchChipItem[] = [
  { id: 'projectops', label: 'Dynamics 365 Project Operations', hue: 'purple' },
];

export const GRP_FO: ArchChipItem[] = [
  { id: 'finance', label: 'Dynamics 365 Finance', hue: 'green' },
  { id: 'scm', label: 'Dynamics 365 Supply Chain Management', hue: 'green' },
  { id: 'commerce', label: 'Dynamics 365 Commerce', hue: 'green' },
  { id: 'hr', label: 'Dynamics 365 Human Resources', hue: 'green' },
];

export const CHIPS_BC: ArchChipItem[] = [
  { id: 'bc', label: 'Dynamics 365 Business Central', hue: 'green' },
  { id: 'sustainability', label: 'Microsoft Sustainability Manager', hue: 'green' },
];

export const CHIPS_PLAT: ArchChipItem[] = [
  { id: 'powerapps', label: 'Microsoft Power Apps', hue: 'pink' },
  { id: 'powerpages', label: 'Microsoft Power Pages', hue: 'pink' },
  { id: 'automate', label: 'Microsoft Power Automate', hue: 'pink' },
  { id: 'copilotstudio', label: 'Microsoft Copilot Studio', hue: 'pink' },
];

export const CHIPS_DV: ArchChipItem[] = [
  { id: 'dataverse', label: 'Microsoft Dataverse', hue: 'blue' },
];

export const CHIPS_ANALYTICS: ArchChipItem[] = [
  { id: 'onelake', label: 'OneLake', hue: 'yellow' },
  { id: 'lakehouse', label: 'Lakehouse', hue: 'yellow' },
  { id: 'warehouse', label: 'Data Warehouse', hue: 'yellow' },
  { id: 'engineering', label: 'Data Engineering', hue: 'yellow' },
  { id: 'factory', label: 'Data Factory', hue: 'yellow' },
  { id: 'rti', label: 'Real-Time Intelligence', hue: 'yellow' },
  { id: 'science', label: 'Data Science', hue: 'yellow' },
  { id: 'semantic', label: 'Semantic models', hue: 'yellow' },
  { id: 'powerbi', label: 'Microsoft Power BI', hue: 'yellow' },
];

export const CHIPS_INT: ArchChipItem[] = [
  { id: 'graph', label: 'Microsoft Graph', hue: 'orange' },
  { id: 'dvapi', label: 'Dataverse APIs', hue: 'orange' },
  { id: 'connectors', label: 'Power Platform Connectors', hue: 'orange' },
  { id: 'virtualtables', label: 'Virtual Tables', hue: 'orange' },
  { id: 'apim', label: 'Azure API Management', hue: 'orange' },
  { id: 'logicapps', label: 'Azure Logic Apps', hue: 'orange' },
  { id: 'servicebus', label: 'Azure Service Bus', hue: 'orange' },
  { id: 'functions', label: 'Azure Functions', hue: 'orange' },
  { id: 'eventgrid', label: 'Azure Event Grid', hue: 'orange' },
];

export const CHIPS_SYS: ArchChipItem[] = [
  { id: 'sap', label: 'SAP', hue: 'gray' },
  { id: 'oracle', label: 'Oracle', hue: 'gray' },
  { id: 'legacy', label: 'Legacy applications', hue: 'gray' },
  { id: 'onprem', label: 'On-premises platforms', hue: 'gray' },
  { id: 'industry', label: 'Industry systems', hue: 'gray' },
  { id: 'external', label: 'External services', hue: 'gray' },
  { id: 'partners', label: 'Partner ecosystems', hue: 'gray' },
];

export const CHIPS_FOUNDRY: ArchChipItem[] = [
  { id: 'models', label: 'Foundry Models', hue: 'pink' },
  { id: 'agentservice', label: 'Microsoft Foundry Agent Service', hue: 'pink' },
  { id: 'tools', label: 'Tools', hue: 'pink' },
  { id: 'evaluation', label: 'Evaluation', hue: 'pink' },
  { id: 'observability', label: 'Observability', hue: 'pink' },
];

export const CHIPS_TRUST_BOTTOM: ArchChipItem[] = [
  { id: 'managedenv', label: 'Managed Environments', hue: 'gray' },
  { id: 'envstrategy', label: 'Environment Strategy', hue: 'gray' },
  { id: 'alm', label: 'ALM', hue: 'gray' },
  { id: 'pipelines', label: 'Pipelines', hue: 'gray' },
  { id: 'git', label: 'Git', hue: 'gray' },
  { id: 'monitoring', label: 'Azure Monitor', hue: 'gray' },
];

const MODE_SETS: Record<RefArchMode, { primary: Set<string>; secondary: Set<string> }> = {
  process: {
    primary: new Set([
      'm365', 'teams', 'outlook', 'd365exp', 'web', 'mobile', 'voice', 'digital',
      'sales', 'ci_data', 'ci_journeys', 'service', 'contact', 'field', 'projectops',
      'finance', 'scm', 'commerce', 'hr', 'bc', 'sustainability',
      'powerapps', 'powerpages', 'automate', 'copilotstudio', 'dataverse',
      'models', 'agentservice', 'tools',
    ]),
    secondary: new Set([
      'graph', 'dvapi', 'connectors', 'virtualtables', 'apim', 'logicapps',
      'servicebus', 'functions', 'eventgrid', 'integrationboundary',
      'sap', 'oracle', 'legacy', 'onprem', 'industry', 'external', 'partners',
      'evaluation', 'observability',
    ]),
  },
  data: {
    primary: new Set([
      'dataverse', 'fabriclink', 'onelake', 'lakehouse', 'warehouse',
      'engineering', 'factory', 'rti', 'science', 'semantic', 'powerbi', 'purview',
    ]),
    secondary: new Set([
      'ci_data', 'ci_journeys', 'dvapi', 'virtualtables', 'integrationboundary',
      'connectors', 'sap', 'oracle', 'legacy', 'onprem', 'industry', 'external', 'partners',
    ]),
  },
  security: {
    primary: new Set([
      'entra', 'purview', 'security', 'compliance', 'dlp', 'rbac',
      'managedenv', 'envstrategy', 'alm', 'pipelines', 'git', 'monitoring', 'dataverse',
    ]),
    secondary: new Set(['observability', 'dvapi', 'apim']),
  },
};

export function emphasisFor(id: string, mode: RefArchMode): 'primary' | 'secondary' | 'out' {
  const { primary, secondary } = MODE_SETS[mode];
  if (primary.has(id)) return 'primary';
  if (secondary.has(id)) return 'secondary';
  return 'out';
}
