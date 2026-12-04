import React, { useState, useRef, useEffect } from 'react';
import {
  Bot,
  ExternalLink,
  Send,
  RotateCcw,
  ShieldCheck,
  Layers,
  Briefcase,
  Cpu,
  Terminal,
  ArrowRight,
  Mail,
  Sparkles,
  MessageSquare,
} from 'lucide-react';
import { NavigateFn } from '../types/navigation';
import { CopilotStudioIcon, EntraIcon, FoundryIcon, Dynamics365Icon } from '../components/MicrosoftIcons';

interface AgentConsolePageProps {
  onNavigate: NavigateFn;
}

type ConsoleTabId =
  | 'copilot-studio'
  | 'm365-core'
  | 'advisory-chat'
  | 'portfolio-chat'
  | 'operations-chat'
  | 'opal-workspace';

interface ConsoleTab {
  id: ConsoleTabId;
  label: string;
  tag: string;
  title: string;
  subtitle: string;
}

const CONSOLE_TABS: ConsoleTab[] = [
  {
    id: 'copilot-studio',
    label: 'Copilot Studio',
    tag: 'Embed',
    title: 'Menem Hefzy Copilot Studio Agent',
    subtitle: 'Interactive Architecture Advisor & Enterprise KB Grounding',
  },
  {
    id: 'm365-core',
    label: 'M365 Core Bot',
    tag: 'Live',
    title: 'Copilot Studio Live Webchat',
    subtitle: 'Direct Power Virtual Agents / Copilot Studio Endpoint',
  },
  {
    id: 'advisory-chat',
    label: 'Advisory Chat',
    tag: 'M365',
    title: 'Enterprise Advisory Copilot',
    subtitle: 'Microsoft 365 Embedded Builder Agent (Title ID: T_0b0477ad)',
  },
  {
    id: 'portfolio-chat',
    label: 'Portfolio Chat',
    tag: 'M365',
    title: 'Architecture Portfolio Copilot',
    subtitle: 'Microsoft 365 Executive Credentials & Case Study Agent',
  },
  {
    id: 'operations-chat',
    label: 'Operations Chat',
    tag: 'M365',
    title: 'Tenant & Delivery Operations Copilot',
    subtitle: 'Microsoft 365 ALM, CoE & FastTrack Governance Agent',
  },
  {
    id: 'opal-workspace',
    label: 'Opal Workspace',
    tag: 'Google',
    title: 'Google Opal AI Workflow Canvas',
    subtitle: 'External Multi-Step Solution Architecture Synthesis Workspace',
  },
];

const DIRECT_WEBCHAT_URL =
  'https://copilotstudio.microsoft.com/environments/Default-60deaaea-404e-49a3-80da-1ffad9768362/bots/fd10a73e-089f-447c-aad5-0773d87a9e4a/webchat?__version__=2';
const ADVISORY_M365_URL =
  'https://m365.cloud.microsoft/chat/?titleId=T_0b0477ad-51a1-c5d1-002e-3f563d1d8d24&source=embedded-builder';
const PORTFOLIO_M365_URL =
  'https://m365.cloud.microsoft/chat/?titleId=P_8c75de5c-bfa0-68eb-5528-89a1c35a90b7';
const OPERATIONS_M365_URL =
  'https://m365.cloud.microsoft/chat/?titleId=P_f0ff38f1-4d81-a9b7-dbf1-b161328daa1f';
const OPAL_WORKSPACE_URL =
  'https://opal.google/edit/1sH0JulacAuMMsyTBLaD3Cdt_mquRfcZD';

interface ConsoleMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  timestamp: string;
  recommendedPage?: { label: string; page: Parameters<NavigateFn>[0] };
}

const INITIAL_MESSAGES: ConsoleMessage[] = [
  {
    id: 'ac-1',
    sender: 'bot',
    text: 'Direct Advisory Console online. Ask about Business Applications Roadmaps, Managed Solutions & ALM Governance, Dataverse Security Audits, or launch an authenticated M365 Copilot / Google Opal session.',
    timestamp: 'Ready',
  },
];

const QUICK_QUERIES = [
  'Solution Architecture Roadmap',
  'Governance & ALM Strategy',
  'Dataverse Security Audit',
];

const SUITE_CAPABILITIES = [
  {
    name: 'Copilot Studio',
    detail: 'Grounded Q&A & Webchat v2',
    tab: 'copilot-studio' as ConsoleTabId,
    icon: <CopilotStudioIcon className="w-4 h-4 shrink-0" />,
  },
  {
    name: 'Advisory M365',
    detail: 'Enterprise Solution Design',
    tab: 'advisory-chat' as ConsoleTabId,
    icon: <Dynamics365Icon className="w-4 h-4 shrink-0" />,
  },
  {
    name: 'Portfolio M365',
    detail: '17+ Yrs Case Studies & CV',
    tab: 'portfolio-chat' as ConsoleTabId,
    icon: <Briefcase className="w-4 h-4 shrink-0 text-brand-teal" />,
  },
  {
    name: 'Tenant M365',
    detail: 'ALM, CoE & FastTrack Ops',
    tab: 'operations-chat' as ConsoleTabId,
    icon: <EntraIcon className="w-4 h-4 shrink-0" />,
  },
  {
    name: 'Google Opal',
    detail: 'Multi-Agent Workflow Canvas',
    tab: 'opal-workspace' as ConsoleTabId,
    icon: <FoundryIcon className="w-4 h-4 shrink-0" />,
  },
];

export const AgentConsolePage: React.FC<AgentConsolePageProps> = ({ onNavigate }) => {
  const [activeTab, setActiveTab] = useState<ConsoleTabId>('copilot-studio');
  const [messages, setMessages] = useState<ConsoleMessage[]>(INITIAL_MESSAGES);
  const [inputValue, setInputValue] = useState('');
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const currentTabMeta = CONSOLE_TABS.find((t) => t.id === activeTab) || CONSOLE_TABS[0];

  const handleSendQuery = (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed) return;

    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMsg: ConsoleMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: trimmed,
      timestamp: now,
    };

    const q = trimmed.toLowerCase();
    let reply =
      'Architecture Guidance: Anchor all Dynamics 365 CRM/ERP modules to the Microsoft Business Process Catalog, enforce Dataverse least-privilege Business Units, and validate Dual-Write / Service Bus patterns under Success by Design gates.';
    let recommendedPage: ConsoleMessage['recommendedPage'] = {
      label: 'Open 7-Layer Reference Architecture',
      page: 'reference-arch',
    };

    if (q.includes('roadmap') || q.includes('solution') || q.includes('4d')) {
      reply =
        'Business Applications Roadmap: Sequence delivery through the 4D Transformation Model (Discover → Design → Deliver → Drive Value). Establish Business Capability Mapping and BPC L1–L4 alignment before deploying Wave 1 Sales/Customer Service and Wave 2 Finance/SCM workloads.';
      recommendedPage = {
        label: 'Inspect Business Applications Architecture',
        page: 'business-apps',
      };
    } else if (q.includes('governance') || q.includes('alm') || q.includes('pipeline')) {
      reply =
        'Governance & ALM Strategy: Isolate Unmanaged customizations exclusively to Developer environments. Export as Managed Solutions via Azure DevOps / GitHub Actions or Power Platform Pipelines into Test, UAT, and Production, paired with Center of Excellence (CoE) DLP policies.';
      recommendedPage = {
        label: 'Run Success by Design Audit Toolkit',
        page: 'sxd-toolkit',
      };
    } else if (q.includes('dataverse') || q.includes('security') || q.includes('audit')) {
      reply =
        'Dataverse Security Audit: Segment data visibility with hierarchical Business Units and Modern BU matrix access. Enforce Field-Level Security Profiles for PII/salary attributes, restrict Organization-level Read/Delete, and use Access Teams for high-volume dynamic record sharing.';
      recommendedPage = {
        label: 'Practice in Study Studio (Dataverse Deck)',
        page: 'study-studio',
      };
    } else if (q.includes('dual-write') || q.includes('integrat') || q.includes('fabric')) {
      reply =
        'Integration & Data Fabric: Reserve synchronous Dual-Write (< 350ms) for master records and interactive order quotes; offload telemetry and batch workloads to Azure Service Bus Pub-Sub and zero-ETL OneLake Fabric Link.';
      recommendedPage = {
        label: 'View Enterprise Integration Matrix',
        page: 'integration-matrix',
      };
    }

    const botMsg: ConsoleMessage = {
      id: `b-${Date.now() + 1}`,
      sender: 'bot',
      text: reply,
      timestamp: now,
      recommendedPage,
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInputValue('');
  };

  return (
    <div className="bg-[#F7F9FC] min-h-screen">
      {/* Dark-Navy Console Ribbon & Tab Header */}
      <section className="bg-[#091330] text-white border-b border-white/10">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-4">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-5 border-b border-white/10">
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-[#0F1E4A] border border-brand-teal/40 flex items-center justify-center shrink-0">
                <Terminal className="w-5 h-5 text-brand-teal" />
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-widest text-brand-babyblue">
                  Enterprise Advisory Hub · Multi-Agent Endpoint
                </p>
                <h1 className="font-heading text-xl sm:text-2xl font-extrabold tracking-tight text-white">
                  Direct Advisory Agent Console
                </h1>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={DIRECT_WEBCHAT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0F1E4A] hover:bg-brand-purple border border-white/15 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors"
              >
                <span>Direct Webchat</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <button
                type="button"
                onClick={() => onNavigate('portfolio')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-brand-teal hover:bg-teal-400 text-brand-navy text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
              >
                <span>Executive Credentials</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* 6 Console Tabs */}
          <div className="pt-3 flex items-center gap-2 overflow-x-auto pb-1">
            {CONSOLE_TABS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#0F1E4A] border-brand-teal text-white shadow-sm'
                      : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`px-1.5 py-0.5 rounded text-[10px] font-bold uppercase ${
                      active ? 'bg-brand-teal text-brand-navy' : 'bg-white/10 text-brand-babyblue'
                    }`}
                  >
                    {tab.tag}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Split Console Workspace */}
      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Brand Mark & Direct Advisory Suite */}
          <aside className="lg:col-span-4 space-y-5">
            <div className="bg-[#0F1E4A] text-white rounded-2xl p-6 border border-slate-800 shadow-sm">
              <div className="flex items-center gap-3.5 pb-5 border-b border-white/10">
                {/* Inline MH SVG Brand Mark */}
                <svg
                  viewBox="0 0 48 48"
                  className="w-12 h-12 shrink-0"
                  aria-hidden="true"
                >
                  <circle cx="24" cy="24" r="22" fill="#091330" stroke="#1FA6A0" strokeWidth="2.5" />
                  <text
                    x="24"
                    y="29"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="16"
                    fontWeight="800"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    MH
                  </text>
                </svg>
                <div>
                  <h2 className="font-heading text-lg font-extrabold text-white">Direct Advisory Suite</h2>
                  <p className="text-xs text-brand-babyblue">Menem Hefzy Architecture Channels</p>
                </div>
              </div>

              <div className="pt-5 space-y-2.5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  5 Connected Advisory Channels
                </p>
                {SUITE_CAPABILITIES.map((cap) => {
                  const isCurrent = activeTab === cap.tab;
                  return (
                    <button
                      key={cap.name}
                      type="button"
                      onClick={() => setActiveTab(cap.tab)}
                      className={`w-full p-3 rounded-xl border text-left flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                        isCurrent
                          ? 'bg-white/10 border-brand-teal text-white'
                          : 'bg-[#091330]/70 border-white/10 text-slate-200 hover:bg-white/5'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        {cap.icon}
                        <div className="min-w-0">
                          <p className="text-xs font-bold truncate">{cap.name}</p>
                          <p className="text-[11px] text-slate-400 truncate">{cap.detail}</p>
                        </div>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 shrink-0 text-brand-teal" />
                    </button>
                  );
                })}
              </div>

              <div className="pt-5 mt-5 border-t border-white/10 space-y-2.5">
                <a
                  href="mailto:contact@menemhefzy.com?subject=Request%20Human%20Architecture%20Advisor"
                  className="w-full py-2.5 px-4 rounded-xl bg-brand-teal hover:bg-teal-400 text-brand-navy font-bold text-xs inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  <span>Request Human Advisor</span>
                </a>
                <a
                  href="https://www.menemhefzy.com/contactus"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-white font-semibold text-xs inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <span>menemhefzy.com/contactus</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Quick Architecture Toolkit Shortcuts */}
            <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Related Architecture Workspaces
              </p>
              <div className="grid grid-cols-1 gap-2">
                <button
                  type="button"
                  onClick={() => onNavigate('sxd-toolkit')}
                  className="px-3.5 py-2.5 rounded-xl bg-slate-50 hover:bg-purple-50 border border-slate-200 hover:border-brand-purple/30 text-left flex items-center justify-between text-xs font-semibold text-brand-navy cursor-pointer transition-colors"
                >
                  <span>Success by Design SBR Audit</span>
                  <ArrowRight className="w-3.5 h-3.5 text-brand-purple" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('sizing-calculator')}
                  className="px-3.5 py-2.5 rounded-xl bg-slate-50 hover:bg-purple-50 border border-slate-200 hover:border-brand-purple/30 text-left flex items-center justify-between text-xs font-semibold text-brand-navy cursor-pointer transition-colors"
                >
                  <span>Solution Sizing &amp; Licensing BOM</span>
                  <ArrowRight className="w-3.5 h-3.5 text-brand-purple" />
                </button>
              </div>
            </div>
          </aside>

          {/* Right Column: Active Tab Surface */}
          <div className="lg:col-span-8">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              {/* Surface Header */}
              <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-brand-purple">
                      {currentTabMeta.tag} Channel
                    </span>
                    <span className="text-slate-300" aria-hidden="true">·</span>
                    <span className="text-xs text-slate-500">{currentTabMeta.subtitle}</span>
                  </div>
                  <h2 className="font-heading text-lg font-extrabold text-brand-navy mt-0.5">
                    {currentTabMeta.title}
                  </h2>
                </div>

                {activeTab === 'copilot-studio' && (
                  <button
                    type="button"
                    onClick={() => setMessages(INITIAL_MESSAGES)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-xs font-semibold text-slate-700 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Clear Transcript</span>
                  </button>
                )}
              </div>

              {/* TAB 1: Copilot Studio Interactive Preview */}
              {activeTab === 'copilot-studio' && (
                <div className="flex flex-col h-[560px]">
                  <div className="flex-1 p-5 overflow-y-auto space-y-4 bg-[#F7F9FC]">
                    {messages.map((msg) => (
                      <div
                        key={msg.id}
                        className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                      >
                        <div className="flex items-center gap-2 mb-1 text-[11px] text-slate-500">
                          <span className="font-semibold">
                            {msg.sender === 'user' ? 'Architect Query' : 'Copilot Studio KB'}
                          </span>
                          <span>{msg.timestamp}</span>
                        </div>
                        <div
                          className={`max-w-[85%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                            msg.sender === 'user'
                              ? 'bg-brand-navy text-white rounded-br-sm'
                              : 'bg-white border border-slate-200 text-slate-700 rounded-bl-sm shadow-xs'
                          }`}
                        >
                          {msg.text}
                        </div>
                        {msg.recommendedPage && (
                          <button
                            type="button"
                            onClick={() => onNavigate(msg.recommendedPage!.page)}
                            className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-purple hover:underline cursor-pointer"
                          >
                            <span>{msg.recommendedPage.label}</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    ))}
                    <div ref={endRef} />
                  </div>

                  {/* Quick Query Chips */}
                  <div className="px-5 py-3 bg-white border-t border-slate-100 flex flex-wrap items-center gap-2">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mr-1">
                      Quick Queries:
                    </span>
                    {QUICK_QUERIES.map((q) => (
                      <button
                        key={q}
                        type="button"
                        onClick={() => handleSendQuery(q)}
                        className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-brand-purple/10 hover:text-brand-purple text-xs font-semibold text-slate-700 whitespace-nowrap transition-colors cursor-pointer"
                      >
                        {q}
                      </button>
                    ))}
                  </div>

                  {/* Input Form */}
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      handleSendQuery(inputValue);
                    }}
                    className="p-4 bg-white border-t border-slate-200 flex items-center gap-2.5"
                  >
                    <input
                      type="text"
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      placeholder="Ask about Solution Architecture Roadmap, Governance & ALM, or Dataverse Security Audit..."
                      className="flex-1 px-4 py-2.5 text-sm rounded-xl border border-slate-200 focus:outline-none focus:border-brand-purple"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2.5 rounded-xl bg-brand-purple hover:bg-brand-navy text-white text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                    >
                      <span>Send</span>
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </form>
                </div>
              )}

              {/* TAB 2: M365 Core Bot Live Embed + Fallback */}
              {activeTab === 'm365-core' && (
                <div className="p-6 space-y-4">
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <Bot className="w-5 h-5 text-brand-purple shrink-0 mt-0.5" />
                      <div>
                        <p className="text-xs font-bold text-brand-navy">
                          Microsoft Copilot Studio Webchat v2
                        </p>
                        <p className="text-xs text-slate-600 mt-0.5">
                          If corporate browser security policies block third-party iframe embedding, launch the live endpoint directly in a new tab.
                        </p>
                      </div>
                    </div>
                    <a
                      href={DIRECT_WEBCHAT_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-brand-navy hover:bg-brand-purple text-white text-xs font-bold whitespace-nowrap shrink-0 transition-colors"
                    >
                      <span>Open Direct Webchat</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>

                  <div className="rounded-xl border border-slate-200 overflow-hidden bg-slate-100 h-[470px]">
                    <iframe
                      title="Menem Hefzy Copilot Studio Core Bot"
                      src={DIRECT_WEBCHAT_URL}
                      className="w-full h-full border-0"
                    />
                  </div>
                </div>
              )}

              {/* TAB 3: Advisory Chat (M365) */}
              {activeTab === 'advisory-chat' && (
                <M365LauncherCard
                  badge="Microsoft 365 Embedded Builder"
                  title="Advisory Chat — Enterprise Solution Architecture"
                  description="Authenticated Microsoft 365 Copilot session configured for Enterprise Solution Architecture reviews, 4D Transformation Model scoping, and Dynamics 365 / Power Platform workload recommendations."
                  endpointUrl={ADVISORY_M365_URL}
                  ctaLabel="Launch Advisory Chat in M365"
                  highlights={[
                    'Pre-configured with Title ID T_0b0477ad-51a1-c5d1-002e-3f563d1d8d24',
                    'Ideal for Business Capability Maps, Fit-to-Standard workshops, and Dual-Write sizing',
                    'Requires active Microsoft 365 session for full tenant grounding',
                  ]}
                  icon={<Layers className="w-6 h-6 text-brand-purple" />}
                />
              )}

              {/* TAB 4: Portfolio Chat (M365) */}
              {activeTab === 'portfolio-chat' && (
                <M365LauncherCard
                  badge="Microsoft 365 Portfolio Agent"
                  title="Portfolio Chat — Executive Credentials & Case Studies"
                  description="Interactive Microsoft 365 Copilot workspace focused on Menem Hefzy's 17+ years of cross-industry leadership across Banking, Telecom, Healthcare, Retail, and Egypt/GCC public sector transformations."
                  endpointUrl={PORTFOLIO_M365_URL}
                  ctaLabel="Launch Portfolio Chat in M365"
                  highlights={[
                    'Title ID P_8c75de5c-bfa0-68eb-5528-89a1c35a90b7',
                    'Queries engagement milestones from Link Development, Deloitte, and regional enterprise programs',
                    'Supports bilingual English & Arabic architectural summarization',
                  ]}
                  icon={<Briefcase className="w-6 h-6 text-brand-teal" />}
                />
              )}

              {/* TAB 5: Operations Chat (M365) */}
              {activeTab === 'operations-chat' && (
                <M365LauncherCard
                  badge="Microsoft 365 Operations Agent"
                  title="Operations Chat — Governance, ALM & FastTrack SBR"
                  description="Dedicated Microsoft 365 Copilot agent for Solution Blueprint Reviews, Dataverse capacity management, CoE Starter Kit policies, and cutover hypercare governance."
                  endpointUrl={OPERATIONS_M365_URL}
                  ctaLabel="Launch Operations Chat in M365"
                  highlights={[
                    'Title ID P_f0ff38f1-4d81-a9b7-dbf1-b161328daa1f',
                    'Covers Managed Environments, Azure DevOps ALM pipelines, and DLP segmentation',
                    'Complements the interactive Success by Design Toolkit on this portal',
                  ]}
                  icon={<ShieldCheck className="w-6 h-6 text-emerald-600" />}
                />
              )}

              {/* TAB 6: Opal Workspace (Google) */}
              {activeTab === 'opal-workspace' && (
                <div className="p-8 space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-200 flex items-center justify-center shrink-0">
                      <Cpu className="w-6 h-6 text-indigo-600" />
                    </div>
                    <div className="space-y-1.5">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-700">
                        External AI Canvas · Iframe Security Policy
                      </span>
                      <h3 className="font-heading text-xl font-extrabold text-brand-navy">
                        Google Opal Multi-Step Architecture Workspace
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed max-w-2xl">
                        Google Opal enforces strict <code className="px-1.5 py-0.5 rounded bg-slate-100 text-xs font-mono">X-Frame-Options</code> headers that prevent inline iframe embedding inside third-party portals. Launch the live workflow canvas directly in a dedicated browser tab.
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                      <p className="text-xs font-bold text-brand-navy">1. Requirements Intake</p>
                      <p className="text-xs text-slate-600 mt-1">
                        Synthesizes stakeholder discovery notes into structured BPC capability hierarchies.
                      </p>
                    </div>
                    <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                      <p className="text-xs font-bold text-brand-navy">2. Topology Drafting</p>
                      <p className="text-xs text-slate-600 mt-1">
                        Maps Dynamics 365 workloads, Dataverse boundaries, and Azure integration flows.
                      </p>
                    </div>
                    <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                      <p className="text-xs font-bold text-brand-navy">3. Executive Brief</p>
                      <p className="text-xs text-slate-600 mt-1">
                        Generates decision matrices ready for Success by Design review boards.
                      </p>
                    </div>
                  </div>

                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <a
                      href={OPAL_WORKSPACE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-brand-navy hover:bg-brand-purple text-white text-xs font-bold transition-colors"
                    >
                      <Sparkles className="w-4 h-4 text-brand-teal" />
                      <span>Open Google Opal Workspace</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                    <button
                      type="button"
                      onClick={() => setActiveTab('copilot-studio')}
                      className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-brand-navy text-xs font-semibold transition-colors cursor-pointer"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>Return to Copilot Studio Preview</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

interface M365LauncherCardProps {
  badge: string;
  title: string;
  description: string;
  endpointUrl: string;
  ctaLabel: string;
  highlights: string[];
  icon: React.ReactNode;
}

const M365LauncherCard: React.FC<M365LauncherCardProps> = ({
  badge,
  title,
  description,
  endpointUrl,
  ctaLabel,
  highlights,
  icon,
}) => (
  <div className="p-8 space-y-6">
    <div className="flex items-start gap-4">
      <div className="w-12 h-12 rounded-2xl bg-slate-100 border border-slate-200 flex items-center justify-center shrink-0">
        {icon}
      </div>
      <div className="space-y-1.5">
        <span className="text-[11px] font-bold uppercase tracking-wider text-brand-purple">{badge}</span>
        <h3 className="font-heading text-xl font-extrabold text-brand-navy">{title}</h3>
        <p className="text-sm text-slate-600 leading-relaxed max-w-2xl">{description}</p>
      </div>
    </div>

    <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-2.5">
      <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Channel Specifications</p>
      <ul className="space-y-2">
        {highlights.map((item) => (
          <li key={item} className="flex items-start gap-2.5 text-xs text-slate-700 leading-relaxed">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-teal mt-1.5 shrink-0" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>

    <div className="flex flex-wrap items-center gap-3">
      <a
        href={endpointUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-brand-purple hover:bg-brand-navy text-white text-xs font-bold transition-colors"
      >
        <span>{ctaLabel}</span>
        <ExternalLink className="w-3.5 h-3.5" />
      </a>
      <span className="text-xs text-slate-500 font-mono truncate max-w-md">{endpointUrl}</span>
    </div>
  </div>
);
