export type PageId =
  | 'home'
  | 'master-index'
  | 'reference-arch'
  | 'reference-arch-2026'
  | 'business-apps'
  | 'microsoft-tech'
  | 'dynamics-directory'
  | 'deep-dive'
  | 'integration-matrix'
  | 'sxd-toolkit'
  | 'sizing-calculator'
  | 'case-studies'
  | 'portfolio'
  | 'study-studio'
  | 'agent-console'
  | 'odoo-manual';

export type WorkloadSlug =
  | 'customer-service'
  | 'sales'
  | 'field-service'
  | 'customer-insights'
  | 'contact-center'
  | 'customer-voice'
  | 'finance'
  | 'scm'
  | 'business-central'
  | 'project-operations'
  | 'commerce'
  | 'human-resources';

export interface NavigateOptions {
  anchor?: string;
  workload?: WorkloadSlug;
  refMode?: 'process' | 'data' | 'security';
}

export type NavigateFn = (page: PageId, options?: NavigateOptions) => void;
