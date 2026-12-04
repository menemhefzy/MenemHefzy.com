import React, { useState, useRef, useEffect } from 'react';
import {
  ChevronDown,
  Menu,
  X,
  Calendar,
  MessageSquare,
  RotateCcw,
  Send,
  ArrowRight,
  Map,
  Layers,
  Cpu,
  Briefcase,
  GitBranch,
  ClipboardCheck,
  Calculator,
  BookOpen,
  Terminal,
  FileCode2,
  Globe,
  Building2,
} from 'lucide-react';
import { PageId, NavigateFn } from '../types/navigation';
import { Dynamics365Icon, AzureIcon, EntraIcon } from './MicrosoftIcons';

interface LayoutProps {
  currentPage: PageId;
  onNavigate: NavigateFn;
  children: React.ReactNode;
  darkHeader?: boolean;
}

interface WidgetMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  action?: { label: string; page: PageId; anchor?: string };
}

const INITIAL_WIDGET_MESSAGES: WidgetMessage[] = [
  {
    id: 'w-init',
    sender: 'bot',
    text: 'Welcome to Menem Hefzy’s Enterprise Architecture workspace. Ask about Dynamics 365 workloads, the 4D Transformation Model, Egypt & GCC sovereign deployments, or FastTrack Success by Design.',
  },
];

export const Layout: React.FC<LayoutProps> = ({
  currentPage,
  onNavigate,
  children,
  darkHeader = false,
}) => {
  const [archOpen, setArchOpen] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Global Assistant Widget state
  const [chatOpen, setChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [messages, setMessages] = useState<WidgetMessage[]>(INITIAL_WIDGET_MESSAGES);
  const chatEndRef = useRef<HTMLDivElement | null>(null);
  const archRef = useRef<HTMLDivElement | null>(null);
  const toolsRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (archRef.current && !archRef.current.contains(e.target as Node)) {
        setArchOpen(false);
      }
      if (toolsRef.current && !toolsRef.current.contains(e.target as Node)) {
        setToolsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (chatOpen) {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, chatOpen]);

  const navigateAndClose = (page: PageId, anchor?: string) => {
    setArchOpen(false);
    setToolsOpen(false);
    setMobileOpen(false);
    onNavigate(page, anchor ? { anchor } : undefined);
  };

  const handleWidgetQuery = (queryText: string) => {
    const trimmed = queryText.trim();
    if (!trimmed) return;

    const userMsg: WidgetMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: trimmed,
    };

    const q = trimmed.toLowerCase();
    let reply =
      'Menem’s architecture practice connects business capability mapping, Microsoft Business Applications (Dynamics 365 & Power Platform), Dataverse governance, and Azure Integration Services under Success by Design controls.';
    let action: WidgetMessage['action'] = {
      label: 'Open Master Index',
      page: 'master-index',
    };

    if (q.includes('egypt') || q.includes('gcc') || q.includes('zatca') || q.includes('eta') || q.includes('lbd')) {
      reply =
        'Pillar 5 covers Egypt ETA e-invoicing, Saudi ZATCA Phase 2 clearance, Local Business Data (LBD) on-premises, and Azure Arc hybrid topologies across UAE North, Saudi Central, and Cairo data centers.';
      action = {
        label: 'View Egypt & GCC Standards',
        page: 'master-index',
        anchor: 'regional-gcc-section',
      };
    } else if (q.includes('4d') || q.includes('discover') || q.includes('design') || q.includes('gate')) {
      reply =
        'The 4D Transformation Model (Discover → Design → Deliver → Drive Value) pairs four governance gates with Microsoft’s five-phase Success by Design lifecycle for full requirement-to-KPI traceability.';
      action = {
        label: 'Inspect 4D Model',
        page: 'home',
        anchor: 'four-d-model',
      };
    } else if (q.includes('cost') || q.includes('licens') || q.includes('size') || q.includes('capacity')) {
      reply =
        'Use the Solution Estimator to model Sales, Customer Service, and Finance/SCM seats alongside Dataverse DB/File storage accrual and check the $8,333/mo FastTrack architect eligibility threshold.';
      action = {
        label: 'Open Sizing Calculator',
        page: 'sizing-calculator',
      };
    } else if (q.includes('sbr') || q.includes('audit') || q.includes('success by design') || q.includes('risk')) {
      reply =
        'Run the 5-domain Success by Design Solution Blueprint Review (ALM, Data, Integration, Performance, Security) to compute live readiness scores and production Go/No-Go gate status.';
      action = {
        label: 'Launch Audit Toolkit',
        page: 'sxd-toolkit',
      };
    } else if (q.includes('dual-write') || q.includes('integrat') || q.includes('service bus') || q.includes('fabric')) {
      reply =
        'Compare Dual-Write (< 350–500ms ACID sync), Dataverse Virtual Tables, Azure Service Bus Pub-Sub, and OneLake Fabric Link inside the Enterprise Integration Matrix.';
      action = {
        label: 'Inspect Integration Matrix',
        page: 'integration-matrix',
      };
    } else if (q.includes('study') || q.includes('flashcard') || q.includes('quiz') || q.includes('pl-600')) {
      reply =
        'Study Studio offers an SM-2 spaced repetition Dataverse Security flashcard deck, an 8-question architecture quiz with explanations, and an English/Arabic RTL switcher.';
      action = {
        label: 'Open Study Studio',
        page: 'study-studio',
      };
    } else if (q.includes('cv') || q.includes('portfolio') || q.includes('experience') || q.includes('contact')) {
      reply =
        'Menem Hefzy brings 17+ years of enterprise architecture leadership across banking, telecom, healthcare, retail, and public sector transformations in Egypt, GCC, and Europe.';
      action = {
        label: 'View Executive Portfolio',
        page: 'portfolio',
      };
    }

    const botMsg: WidgetMessage = {
      id: `b-${Date.now() + 1}`,
      sender: 'bot',
      text: reply,
      action,
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setChatInput('');
  };

  const isArchActive = [
    'master-index',
    'reference-arch',
    'reference-arch-2026',
    'business-apps',
    'microsoft-tech',
    'dynamics-directory',
    'deep-dive',
    'integration-matrix',
  ].includes(currentPage);

  const isToolsActive = [
    'sxd-toolkit',
    'sizing-calculator',
    'case-studies',
    'study-studio',
    'agent-console',
    'odoo-manual',
  ].includes(currentPage);

  return (
    <div className={`min-h-screen flex flex-col font-body ${darkHeader ? 'bg-[#091330] text-white' : 'bg-[#F7F9FC] text-brand-ink'}`}>
      {/* Clean 3-Zone Top Bar Contract */}
      <header
        className={`sticky top-0 z-50 backdrop-blur-md border-b transition-colors ${
          darkHeader
            ? 'bg-[#0F1E4A]/95 border-white/10 text-white'
            : 'bg-white/95 border-slate-200/80 text-brand-navy'
        }`}
      >
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line clean Brand wordmark */}
          <button
            type="button"
            onClick={() => navigateAndClose('home')}
            className="flex items-center gap-2.5 shrink-0 text-left group whitespace-nowrap cursor-pointer"
          >
            <span
              className={`w-9 h-9 rounded-full border-2 flex items-center justify-center font-heading font-bold text-xs tracking-tight transition-colors ${
                darkHeader
                  ? 'border-brand-teal bg-brand-navy text-white'
                  : 'border-brand-navy bg-white text-brand-navy group-hover:border-brand-purple group-hover:text-brand-purple'
              }`}
            >
              MH
            </span>
            <span
              className={`font-heading text-base font-bold tracking-tight whitespace-nowrap shrink-0 ${
                darkHeader ? 'text-white' : 'text-brand-navy'
              }`}
            >
              Menem Hefzy
            </span>
          </button>

          {/* Zone 2: Concise single-line desktop navigation (5 top-level items) */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium">
            <button
              type="button"
              onClick={() => navigateAndClose('home')}
              className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                currentPage === 'home'
                  ? darkHeader
                    ? 'border-brand-teal text-white font-semibold'
                    : 'border-brand-purple text-brand-navy font-semibold'
                  : darkHeader
                  ? 'border-transparent text-slate-300 hover:text-white'
                  : 'border-transparent text-slate-600 hover:text-brand-navy'
              }`}
            >
              Overview
            </button>

            {/* Architecture Dropdown */}
            <div className="relative" ref={archRef}>
              <button
                type="button"
                onClick={() => {
                  setArchOpen((o) => !o);
                  setToolsOpen(false);
                }}
                aria-expanded={archOpen}
                className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                  isArchActive
                    ? darkHeader
                      ? 'border-brand-teal text-white font-semibold'
                      : 'border-brand-purple text-brand-navy font-semibold'
                    : darkHeader
                    ? 'border-transparent text-slate-300 hover:text-white'
                    : 'border-transparent text-slate-600 hover:text-brand-navy'
                }`}
              >
                <span>Architecture</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${archOpen ? 'rotate-180' : ''}`} />
              </button>

              {archOpen && (
                <div className="absolute top-full left-0 mt-2 w-72 bg-white text-brand-ink border border-slate-200 rounded-2xl shadow-xl py-2 z-50">
                  <button
                    type="button"
                    onClick={() => navigateAndClose('master-index')}
                    className="w-full px-4 py-2 text-left text-xs font-semibold text-brand-purple hover:bg-purple-50 flex items-center gap-2.5 cursor-pointer"
                  >
                    <Map className="w-4 h-4 shrink-0" />
                    <span>Master Index &amp; Site Map</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateAndClose('reference-arch')}
                    className="w-full px-4 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-brand-purple flex items-center gap-2.5 cursor-pointer"
                  >
                    <Layers className="w-4 h-4 shrink-0 text-brand-teal" />
                    <span>7-Layer Reference Architecture</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateAndClose('reference-arch-2026')}
                    className="w-full px-4 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-brand-purple flex items-center gap-2.5 cursor-pointer"
                  >
                    <Layers className="w-4 h-4 shrink-0 text-brand-purple" />
                    <span>2026 Reference Architecture</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateAndClose('business-apps')}
                    className="w-full px-4 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-brand-purple flex items-center gap-2.5 cursor-pointer"
                  >
                    <Building2 className="w-4 h-4 shrink-0 text-indigo-600" />
                    <span>Business Applications Architecture</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateAndClose('microsoft-tech')}
                    className="w-full px-4 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-brand-purple flex items-center gap-2.5 cursor-pointer"
                  >
                    <AzureIcon className="w-4 h-4 shrink-0" />
                    <span>Microsoft Technology Stack</span>
                  </button>
                  <div className="my-1 border-t border-slate-100" />
                  <button
                    type="button"
                    onClick={() => navigateAndClose('dynamics-directory')}
                    className="w-full px-4 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-brand-purple flex items-center gap-2.5 cursor-pointer"
                  >
                    <Dynamics365Icon className="w-4 h-4 shrink-0" />
                    <span>Dynamics 365 Directory (12 Apps)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateAndClose('integration-matrix')}
                    className="w-full px-4 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-brand-purple flex items-center gap-2.5 cursor-pointer"
                  >
                    <GitBranch className="w-4 h-4 shrink-0 text-sky-600" />
                    <span>Enterprise Integration Matrix</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateAndClose('master-index', 'regional-gcc-section')}
                    className="w-full px-4 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-emerald-700 flex items-center gap-2.5 cursor-pointer"
                  >
                    <Globe className="w-4 h-4 shrink-0 text-emerald-600" />
                    <span>Egypt &amp; GCC Sovereign Cloud</span>
                  </button>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => navigateAndClose('dynamics-directory')}
              className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                currentPage === 'dynamics-directory' || currentPage === 'deep-dive'
                  ? darkHeader
                    ? 'border-brand-teal text-white font-semibold'
                    : 'border-brand-purple text-brand-navy font-semibold'
                  : darkHeader
                  ? 'border-transparent text-slate-300 hover:text-white'
                  : 'border-transparent text-slate-600 hover:text-brand-navy'
              }`}
            >
              Workloads
            </button>

            {/* Suites & Tools Dropdown */}
            <div className="relative" ref={toolsRef}>
              <button
                type="button"
                onClick={() => {
                  setToolsOpen((o) => !o);
                  setArchOpen(false);
                }}
                aria-expanded={toolsOpen}
                className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                  isToolsActive
                    ? darkHeader
                      ? 'border-brand-teal text-white font-semibold'
                      : 'border-brand-purple text-brand-navy font-semibold'
                    : darkHeader
                    ? 'border-transparent text-slate-300 hover:text-white'
                    : 'border-transparent text-slate-600 hover:text-brand-navy'
                }`}
              >
                <span>Toolkits</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${toolsOpen ? 'rotate-180' : ''}`} />
              </button>

              {toolsOpen && (
                <div className="absolute top-full left-0 mt-2 w-72 bg-white text-brand-ink border border-slate-200 rounded-2xl shadow-xl py-2 z-50">
                  <button
                    type="button"
                    onClick={() => navigateAndClose('sxd-toolkit')}
                    className="w-full px-4 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-brand-purple flex items-center gap-2.5 cursor-pointer"
                  >
                    <ClipboardCheck className="w-4 h-4 shrink-0 text-emerald-600" />
                    <span>Success by Design Audit Toolkit</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateAndClose('sizing-calculator')}
                    className="w-full px-4 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-brand-purple flex items-center gap-2.5 cursor-pointer"
                  >
                    <Calculator className="w-4 h-4 shrink-0 text-brand-purple" />
                    <span>Solution Sizing Calculator</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateAndClose('case-studies')}
                    className="w-full px-4 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-brand-purple flex items-center gap-2.5 cursor-pointer"
                  >
                    <Briefcase className="w-4 h-4 shrink-0 text-blue-600" />
                    <span>Customer Case Studies</span>
                  </button>
                  <div className="my-1 border-t border-slate-100" />
                  <button
                    type="button"
                    onClick={() => navigateAndClose('study-studio')}
                    className="w-full px-4 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-brand-purple flex items-center gap-2.5 cursor-pointer"
                  >
                    <BookOpen className="w-4 h-4 shrink-0 text-brand-teal" />
                    <span>Study Studio (SM-2 &amp; Quiz)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateAndClose('agent-console')}
                    className="w-full px-4 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-brand-purple flex items-center gap-2.5 cursor-pointer"
                  >
                    <Terminal className="w-4 h-4 shrink-0 text-indigo-600" />
                    <span>Direct Advisory Agent Console</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateAndClose('odoo-manual')}
                    className="w-full px-4 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-brand-purple flex items-center gap-2.5 cursor-pointer"
                  >
                    <FileCode2 className="w-4 h-4 shrink-0 text-slate-600" />
                    <span>Odoo Delivery Tracker Manual</span>
                  </button>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => navigateAndClose('portfolio')}
              className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                currentPage === 'portfolio'
                  ? darkHeader
                    ? 'border-brand-teal text-white font-semibold'
                    : 'border-brand-purple text-brand-navy font-semibold'
                  : darkHeader
                  ? 'border-transparent text-slate-300 hover:text-white'
                  : 'border-transparent text-slate-600 hover:text-brand-navy'
              }`}
            >
              Portfolio &amp; CV
            </button>
          </nav>

          {/* Zone 3: 1 Primary CTA + mobile menu toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="mailto:contact@menemhefzy.com?subject=Architecture%20Review%20Inquiry"
              className={`px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors inline-flex items-center gap-1.5 ${
                darkHeader
                  ? 'bg-brand-teal hover:bg-teal-500 text-brand-navy'
                  : 'bg-brand-purple hover:bg-brand-navy text-white shadow-sm'
              }`}
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Schedule Review</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className={`lg:hidden p-2 rounded-lg border transition-colors ${
                darkHeader
                  ? 'border-white/20 text-white hover:bg-white/10'
                  : 'border-slate-200 text-brand-navy hover:bg-slate-100'
              }`}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden bg-white text-brand-ink border-t border-slate-200 px-4 py-4 space-y-3 max-h-[80vh] overflow-y-auto shadow-lg">
            <div className="grid grid-cols-2 gap-2">
              {(
                [
                  ['home', 'Home Overview'],
                  ['master-index', 'Master Index'],
                  ['reference-arch', '7-Layer Ref Arch'],
                  ['reference-arch-2026', '2026 Ref Arch'],
                  ['business-apps', 'Business Apps'],
                  ['microsoft-tech', 'Microsoft Stack'],
                  ['dynamics-directory', 'D365 Directory'],
                  ['integration-matrix', 'Integration Matrix'],
                  ['sxd-toolkit', 'SxD Audit Toolkit'],
                  ['sizing-calculator', 'Sizing Calculator'],
                  ['case-studies', 'Case Studies'],
                  ['portfolio', 'Executive CV'],
                  ['study-studio', 'Study Studio'],
                  ['agent-console', 'Agent Console'],
                  ['odoo-manual', 'Odoo Manual'],
                ] as [PageId, string][]
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => navigateAndClose(id)}
                  className={`px-3 py-2.5 rounded-xl text-left text-xs font-semibold border transition-colors ${
                    currentPage === id
                      ? 'bg-brand-purple/10 border-brand-purple/30 text-brand-purple'
                      : 'bg-slate-50 border-slate-200 text-brand-navy hover:bg-slate-100'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
            <div className="pt-2 border-t border-slate-200 flex items-center justify-between gap-2 text-xs">
              <a
                href="https://wa.me/201222255883"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-2.5 text-center rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 font-semibold"
              >
                WhatsApp Direct
              </a>
              <button
                type="button"
                onClick={() => navigateAndClose('master-index', 'regional-gcc-section')}
                className="flex-1 py-2.5 text-center rounded-lg bg-slate-100 border border-slate-200 text-brand-navy font-semibold"
              >
                Egypt &amp; GCC
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Main Page Content */}
      <main className="flex-1 w-full">{children}</main>

      {/* Shared Enterprise Footer */}
      <footer
        className={`border-t mt-auto ${
          darkHeader
            ? 'bg-[#091330] border-white/10 text-slate-300'
            : 'bg-white border-slate-200 text-slate-600'
        }`}
      >
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-slate-200/20">
            <div className="md:col-span-5 space-y-2">
              <div className="flex items-center gap-2">
                <span className={`font-heading font-bold text-base ${darkHeader ? 'text-white' : 'text-brand-navy'}`}>
                  Menem Hefzy
                </span>
                <span className="text-slate-400" aria-hidden="true">|</span>
                <span className="font-arabic font-bold text-brand-teal text-sm" dir="rtl">
                  عبد المنعم حفظي
                </span>
              </div>
              <p className="text-xs leading-relaxed max-w-md">
                Enterprise Applications &amp; Solution Architecture · Dynamics 365, Power Platform, Microsoft Fabric, Azure Integration Services &amp; Success by Design Governance.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1 text-xs">
                <span>Cairo · Riyadh · Dubai · London</span>
                <span aria-hidden="true">·</span>
                <a
                  href="mailto:menem.hefzy@gmail.com"
                  className={`font-medium hover:underline ${darkHeader ? 'text-brand-babyblue' : 'text-brand-purple'}`}
                >
                  menem.hefzy@gmail.com
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href="https://wa.me/201222255883"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium hover:underline text-brand-teal"
                >
                  WhatsApp
                </a>
              </div>
            </div>

            <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-6 text-xs">
              <div className="space-y-2">
                <p className={`font-heading font-bold ${darkHeader ? 'text-white' : 'text-brand-navy'}`}>
                  Architecture
                </p>
                <div className="flex flex-col gap-1.5">
                  <button type="button" onClick={() => onNavigate('master-index')} className="text-left hover:underline cursor-pointer">
                    Master Index
                  </button>
                  <button type="button" onClick={() => onNavigate('reference-arch')} className="text-left hover:underline cursor-pointer">
                    7-Layer Reference Arch
                  </button>
                  <button type="button" onClick={() => onNavigate('reference-arch-2026')} className="text-left hover:underline cursor-pointer">
                    2026 Architecture Edition
                  </button>
                  <button type="button" onClick={() => onNavigate('business-apps')} className="text-left hover:underline cursor-pointer">
                    Business Applications
                  </button>
                  <button type="button" onClick={() => onNavigate('microsoft-tech')} className="text-left hover:underline cursor-pointer">
                    Microsoft Tech Stack
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <p className={`font-heading font-bold ${darkHeader ? 'text-white' : 'text-brand-navy'}`}>
                  Workloads &amp; Toolkits
                </p>
                <div className="flex flex-col gap-1.5">
                  <button type="button" onClick={() => onNavigate('dynamics-directory')} className="text-left hover:underline cursor-pointer">
                    Dynamics 365 Directory
                  </button>
                  <button type="button" onClick={() => onNavigate('integration-matrix')} className="text-left hover:underline cursor-pointer">
                    Integration Matrix
                  </button>
                  <button type="button" onClick={() => onNavigate('sxd-toolkit')} className="text-left hover:underline cursor-pointer">
                    Success by Design Toolkit
                  </button>
                  <button type="button" onClick={() => onNavigate('sizing-calculator')} className="text-left hover:underline cursor-pointer">
                    Sizing Calculator
                  </button>
                  <button type="button" onClick={() => onNavigate('case-studies')} className="text-left hover:underline cursor-pointer">
                    Customer Case Studies
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <p className={`font-heading font-bold ${darkHeader ? 'text-white' : 'text-brand-navy'}`}>
                  Advisory &amp; Credentials
                </p>
                <div className="flex flex-col gap-1.5">
                  <button type="button" onClick={() => onNavigate('portfolio')} className="text-left hover:underline cursor-pointer">
                    Executive Portfolio &amp; CV
                  </button>
                  <button type="button" onClick={() => onNavigate('study-studio')} className="text-left hover:underline cursor-pointer">
                    Study Studio (SM-2)
                  </button>
                  <button type="button" onClick={() => onNavigate('agent-console')} className="text-left hover:underline cursor-pointer">
                    Agent Console
                  </button>
                  <button type="button" onClick={() => onNavigate('odoo-manual')} className="text-left hover:underline cursor-pointer">
                    Odoo Delivery Manual
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('master-index', { anchor: 'regional-gcc-section' })}
                    className="text-left hover:underline cursor-pointer"
                  >
                    Egypt &amp; GCC Deployments
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[11px] opacity-75">
            <p className="max-w-3xl leading-relaxed">
              Microsoft, Dynamics 365, Power Platform, Dataverse, Microsoft Fabric, and Azure are trademarks of the Microsoft group of companies. Independent professional architecture portal.
            </p>
            <span className="whitespace-nowrap shrink-0">© 2026 Menem Hefzy.</span>
          </div>
        </div>
      </footer>

      {/* Global Floating Advisory Assistant Widget */}
      {chatOpen && (
        <div
          role="dialog"
          aria-label="Menem Hefzy Advisory Assistant"
          className="fixed bottom-20 right-4 sm:right-6 z-50 w-[340px] sm:w-[380px] max-w-[calc(100vw-2rem)] bg-white text-brand-ink border border-slate-200 rounded-2xl shadow-2xl overflow-hidden flex flex-col"
        >
          <div className="bg-brand-navy text-white px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <EntraIcon className="w-5 h-5" />
              <div>
                <p className="font-heading text-xs font-bold leading-tight">Architecture Advisor</p>
                <p className="text-[11px] text-brand-babyblue">Portal Navigation &amp; Guidance</p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setMessages(INITIAL_WIDGET_MESSAGES)}
                aria-label="Reset conversation"
                className="p-1.5 rounded-lg hover:bg-white/10 text-slate-300 hover:text-white transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setChatOpen(false)}
                aria-label="Close assistant"
                className="p-1.5 rounded-lg hover:bg-white/10 text-slate-300 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="p-3.5 h-72 overflow-y-auto space-y-3 bg-slate-50">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[88%] px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed ${
                    m.sender === 'user'
                      ? 'bg-brand-navy text-white rounded-br-sm'
                      : 'bg-white border border-slate-200 text-slate-700 rounded-bl-sm'
                  }`}
                >
                  {m.text}
                </div>
                {m.action && (
                  <button
                    type="button"
                    onClick={() => {
                      onNavigate(
                        m.action!.page,
                        m.action!.anchor ? { anchor: m.action!.anchor } : undefined
                      );
                      setChatOpen(false);
                    }}
                    className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-semibold text-brand-purple hover:underline cursor-pointer"
                  >
                    <span>{m.action.label}</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                )}
              </div>
            ))}
            <div ref={chatEndRef} />
          </div>

          <div className="px-3 py-2 bg-white border-t border-slate-100 flex items-center gap-1.5 overflow-x-auto">
            {['4D Model', 'Egypt & GCC', 'SBR Audit', 'Sizing'].map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => handleWidgetQuery(chip)}
                className="px-2.5 py-1 rounded-md bg-slate-100 hover:bg-brand-purple/10 hover:text-brand-purple text-[11px] font-medium text-slate-700 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
              >
                {chip}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleWidgetQuery(chatInput);
            }}
            className="p-2.5 bg-white border-t border-slate-200 flex items-center gap-2"
          >
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder="Ask about workloads, GCC, SBR..."
              className="flex-1 px-3 py-2 text-xs rounded-lg border border-slate-200 focus:outline-none focus:border-brand-purple"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="p-2 rounded-lg bg-brand-purple hover:bg-brand-navy text-white transition-colors cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        onClick={() => setChatOpen((v) => !v)}
        aria-label="Toggle Architecture Assistant"
        className="fixed bottom-4 right-4 sm:right-6 z-50 h-12 px-4 rounded-full bg-brand-navy hover:bg-brand-purple text-white shadow-lg border border-white/15 flex items-center gap-2 text-xs font-semibold transition-colors cursor-pointer"
      >
        {chatOpen ? <X className="w-4 h-4" /> : <MessageSquare className="w-4 h-4 text-brand-babyblue" />}
        <span className="whitespace-nowrap">{chatOpen ? 'Close' : 'Ask Advisor'}</span>
      </button>
    </div>
  );
};
