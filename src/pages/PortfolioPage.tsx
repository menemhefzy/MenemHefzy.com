import React from 'react';
import {
  BadgeCheck,
  Brain,
  ExternalLink,
  GitCompareArrows,
  Mail,
  MapPin,
  MessageSquare,
  Network,
} from 'lucide-react';
import { NavigateFn } from '../types/navigation';

interface PortfolioPageProps {
  onNavigate: NavigateFn;
}

const EXPERIENCE_ROLES = [
  {
    title: 'Senior Manager, Enterprise Applications',
    period: 'Jan 2025 — Present',
    org: 'Systems Limited · Egypt',
    stack: 'Dynamics 365 · Unified Contact Center · Applied AI · Cisco/Genesys · SAP & Fawry',
    bullets: [
      'Leading enterprise-scale digital transformation initiatives, focusing on customer engagement platforms, contact center modernization, and AI-driven service optimization.',
      'Responsible for end-to-end solution architecture for Dynamics 365-based enterprise platforms across complex multi-entity environments.',
      'Design and implement Unified Contact Center (UCC) solutions integrating CRM, telephony (Cisco/Genesys), and AI services to deliver 360° customer visibility.',
      'Drive integration strategy across SAP, payment gateways (Fawry), and corporate enterprise systems.',
      'Define governance frameworks, data ownership models, and compliance structures for government entities.',
      'Lead cross-functional teams to deliver large-scale programs and engage with executive stakeholders for value realization, pre-sales, and technical bid strategies.',
    ],
  },
  {
    title: 'Senior Solutions Architect',
    period: 'Nov 2024 — Jan 2025',
    org: 'Systems Limited · Giza, Egypt',
    stack: 'Solution Architecture · Legacy Integration',
    summary:
      'Designed and oversaw the technical architecture of complex enterprise IT platforms, ensuring alignment with client business objectives and legacy systems compatibility.',
  },
  {
    title: 'Business Technology Consultant',
    period: 'Oct 2023 — Sep 2024',
    org: 'Cloudmen · Egypt',
    stack: 'Odoo ERP/CRM · RFI / RFP Strategy · Presales',
    summary:
      'Delivered high-impact Odoo ERP/CRM solution demonstrations and executive-level pitches to enterprise prospects. Authored technical bids and solution responses for RFPs and RFIs. Managed the complete pre-sales lifecycle, POC builds, and functional scoping exercises.',
  },
  {
    title: 'IT Business Solutions Manager',
    period: 'Feb 2023 — Jul 2023',
    org: 'Qkitchn Company · Kuwait',
    stack: 'IT Roadmap · ERP Deployment · Cloud Strategy',
    summary:
      'Formulated strategic enterprise IT roadmaps and orchestrated multi-functional ERP implementations. Guided data storage, architecture, and analytics frameworks. Advised on cloud migration, cybersecurity posture, and business process compliance.',
  },
  {
    title: 'Senior Sales Consultant — IT Business Solutions',
    period: 'Mar 2022 — Dec 2022',
    org: 'Seventh Dimension Company · Kuwait',
    stack: 'Enterprise Sales · Odoo Solutions',
    summary:
      'Analyzed client business requirements to deliver strategic guidance on utilizing ERP to achieve commercial objectives. Managed business solutions initiatives in close collaboration with technical delivery personnel and supported digital adoption.',
  },
  {
    title: 'Senior Solutions Consultant & Business Development',
    period: '2016 — 2021',
    org: 'AAISS (Ahmed Al Awadi Information Services) · Kuwait',
    stack: 'Microsoft Stack · Commercial Plans · Account Leadership',
    summary:
      'Introduced modern Microsoft technologies and commercial digital transformation initiatives for major enterprise accounts in Kuwait. Created and executed strategic commercial sales plans, cultivated long-term client partnerships, and owned financial pricing models.',
  },
  {
    title: 'Prior Leadership & Engineering Roles',
    period: '2007 — 2016',
    org: 'Saudi Arabia, Egypt & Oman',
    bullets: [
      'IT Arabi (Saudi Arabia) — Sales Manager (2015–2016): Spearheaded commercial sales execution and proposal structuring in the Eastern Province.',
      "L'amore Home (Egypt) — Head of Business Development (2015): Governed organizational restructuring, standardized cross-departmental workflows, and procurement lifecycles.",
      'Tanwir Business Solutions (Egypt) — Project Manager & Account Manager (2013–2014): Managed end-to-end delivery of enterprise solutions and administered milestone billing and SOW governance.',
      'Enterprise Solutions (Egypt) — Project Manager & HR ERP Implementer (2007–2012): Implemented HR and ERP solutions across regional enterprises.',
    ],
  },
];

export const PortfolioPage: React.FC<PortfolioPageProps> = ({ onNavigate }) => {
  return (
    <div className="bg-brand-offwhite min-h-screen py-10">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Hero with Monogram Portrait & Availability Card */}
        <section className="py-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-purple block mb-3">
                Executive Portfolio &amp; CV · Strategic Technology Advisory
              </span>
              <h1 className="font-heading text-4xl sm:text-5xl font-extrabold text-brand-navy tracking-tight leading-tight mb-3">
                Menem Hefzy
              </h1>
              <p className="font-heading text-lg sm:text-xl font-bold text-brand-purple leading-snug mb-3">
                Scaling Enterprise Architecture, Applied AI, and Unified Customer Experiences
              </p>
              <p className="text-sm sm:text-base text-brand-muted leading-relaxed mb-6">
                Senior Technology Consultant · Enterprise Solution Architect · Contact Center &amp; CX Leader · AI Marketing Strategist
              </p>

              <div className="flex flex-wrap gap-2.5 text-xs">
                <a
                  href="https://maps.google.com/?q=153%2BSalah%2BAl-Din%2BSt%2C%2BAl-Mujawara%2BAl-Ola%2C%2B6th%2BOctober%2C%2BGiza%2C%2BEgypt"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 font-semibold text-brand-navy shadow-xs hover:border-brand-purple"
                >
                  <MapPin className="h-4 w-4 text-brand-teal" />
                  <span>6th October City, Giza</span>
                </a>
                <a
                  href="mailto:menem.hefzy@gmail.com"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 font-semibold text-brand-navy shadow-xs hover:border-brand-purple"
                >
                  <Mail className="h-4 w-4 text-brand-teal" />
                  <span>menem.hefzy@gmail.com</span>
                </a>
                <a
                  href="https://wa.me/201222255883"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 font-semibold text-brand-navy shadow-xs hover:border-brand-purple"
                >
                  <MessageSquare className="h-4 w-4 text-emerald-600" />
                  <span>+20 122 225 5883</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/menem-hefzy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 font-semibold text-brand-navy shadow-xs hover:border-brand-purple"
                >
                  <ExternalLink className="h-4 w-4 text-brand-purple" />
                  <span>linkedin.com/in/menem-hefzy</span>
                </a>
              </div>
            </div>

            {/* Crisp CSS Executive Monogram Frame (Zero unverified remote images) */}
            <div className="lg:col-span-3 flex justify-center">
              <div className="relative flex h-[320px] w-full max-w-[260px] flex-col items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-b from-brand-navy to-slate-900 p-6 text-center text-white shadow-lg">
                <div className="flex h-24 w-24 items-center justify-center rounded-full border-2 border-brand-babyblue bg-white/10 shadow-md">
                  <span className="font-heading text-3xl font-extrabold tracking-tight text-white">MH</span>
                </div>
                <span className="mt-4 font-heading text-base font-bold text-white">Menem Hefzy</span>
                <span className="font-arabic text-sm font-bold text-brand-teal mt-1" dir="rtl">
                  عبد المنعم حفظي
                </span>
                <span className="mt-2 text-[11px] text-brand-babyblue">Enterprise Solution Architect</span>
                <div className="absolute inset-x-0 bottom-0 h-1.5 bg-gradient-to-r from-brand-purple to-brand-teal" />
              </div>
            </div>

            {/* Executive Availability Card */}
            <div className="lg:col-span-3">
              <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-md">
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand-purple to-brand-teal" />
                <div className="flex items-center gap-3.5 mb-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-teal text-white">
                    <BadgeCheck className="h-6 w-6" />
                  </div>
                  <div>
                    <h2 className="font-heading text-lg font-bold leading-tight text-brand-navy">
                      Executive Availability
                    </h2>
                    <p className="text-xs text-brand-muted mt-0.5">Strategic Advisory &amp; Programs</p>
                  </div>
                </div>
                <p className="text-xs text-brand-muted leading-relaxed mb-5">
                  Specialized in Microsoft Dynamics 365, Unified Contact Centers, Cross-ERP integrations, and Enterprise GenAI operational frameworks.
                </p>
                <a
                  href="mailto:contact@menemhefzy.com"
                  className="block w-full rounded-xl bg-brand-purple px-4 py-3 text-center font-heading text-xs font-bold uppercase tracking-wider text-white hover:bg-brand-navy transition-all"
                >
                  Contact Menem
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 4-Column Navy Metrics Bar */}
        <section>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 rounded-2xl bg-brand-navy p-6 sm:p-8 text-center shadow-md tabular-nums">
            <div>
              <div className="font-heading text-3xl sm:text-4xl font-extrabold text-white">15+</div>
              <div className="mt-1.5 text-xs text-brand-babyblue">Years Leading Enterprise Transformation</div>
            </div>
            <div>
              <div className="font-heading text-3xl sm:text-4xl font-extrabold text-white">360°</div>
              <div className="mt-1.5 text-xs text-brand-babyblue">Unified Contact Center, ERP &amp; CRM</div>
            </div>
            <div>
              <div className="font-heading text-3xl sm:text-4xl font-extrabold text-white">2007</div>
              <div className="mt-1.5 text-xs text-brand-babyblue">Proven Public &amp; Private Sector Track Record</div>
            </div>
            <div>
              <div className="font-heading text-3xl sm:text-4xl font-extrabold text-brand-teal">4</div>
              <div className="mt-1.5 text-xs text-brand-babyblue">Regional Markets: Egypt, Kuwait, KSA &amp; Oman</div>
            </div>
          </div>
        </section>

        {/* Executive Profile */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-purple block mb-2">
            Executive Profile
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-brand-navy tracking-tight mb-5">
            Bridging Enterprise Systems, Applied AI, and Measurable Business Value
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-brand-muted leading-relaxed">
            <p>
              Senior Technology Consultant and Enterprise Solution Architect with over 15 years directing enterprise-scale digital initiatives across government entities, financial services, and tier-one enterprises. Currently driving strategic enterprise applications and solution architecture at Systems Limited Egypt, architecting Microsoft Dynamics 365, Contact Center modernizations, applied AI customer platforms, and multi-tier integrations (SAP, Odoo, Fawry, and Cisco/Genesys telephony).
            </p>
            <p>
              Beyond systems architecture, an active industry practitioner and executive instructor in AI-driven MarTech modernization. Founder of{' '}
              <strong className="text-brand-navy">menemhefzy.com</strong>, designing operational frameworks and delivering masterclasses on operationalizing GenAI in digital marketing, predictive customer analytics, and automated omnichannel journeys.
            </p>
          </div>
        </section>

        {/* Strategic Impact */}
        <section>
          <span className="text-xs font-bold uppercase tracking-wider text-brand-teal block mb-1">
            Strategic Impact &amp; Engagements
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-brand-navy tracking-tight mb-6">
            High-Value Architecture &amp; Delivery Milestones
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                tag: 'UCC & CRM',
                title: 'Unified Omnichannel Contact Center',
                desc: 'Architected 360° contact center environments unifying Dynamics 365 with Cisco and Genesys telephony, improving response workflows across multi-entity operations.',
                Icon: Network,
              },
              {
                tag: 'Multi-ERP',
                title: 'Enterprise Systems & Payment Integration',
                desc: 'Orchestrated seamless middleware and direct integration strategies connecting SAP, Odoo ERP, and payment platforms such as Fawry with data compliance frameworks.',
                Icon: GitCompareArrows,
              },
              {
                tag: 'AI & MarTech',
                title: 'Predictive Journey & AI Enablement',
                desc: 'Developed end-to-end masterclasses and automated customer journeys leveraging Dynamics 365 Customer Insights, predictive scoring, and generative AI.',
                Icon: Brain,
              },
            ].map((item) => {
              const Icon = item.Icon;
              return (
                <div key={item.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
                  <div className="h-10 w-10 rounded-xl bg-slate-50 border border-slate-200 text-brand-purple flex items-center justify-center mb-3">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-brand-teal block mb-1">
                    {item.tag}
                  </span>
                  <h3 className="font-heading text-base font-bold text-brand-navy mb-2">{item.title}</h3>
                  <p className="text-xs text-brand-muted leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Core Competencies */}
        <section>
          <span className="text-xs font-bold uppercase tracking-wider text-brand-purple block mb-1">
            Core Competencies &amp; Expertise
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-brand-navy tracking-tight mb-6">
            Three Core Disciplines, One Integrated Perspective
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                tag: 'AI & Growth Tech',
                title: 'AI in E-Marketing & MarTech',
                items: [
                  'AI in E-Marketing & MarTech',
                  'Dynamics 365 Customer Insights',
                  'Generative AI & Marketing Automation',
                  'Predictive Audience Segmentation',
                  'Customer Journey Orchestration',
                  'Lead Scoring & Attribution Modeling',
                  'Prompt Engineering for Marketers',
                  'MarTech Stack Modernization',
                ],
              },
              {
                tag: 'Enterprise Core',
                title: 'Enterprise Architecture & CRM',
                items: [
                  'Technology Consulting & Advisory',
                  'Microsoft Dynamics 365 Enterprise',
                  'Unified Contact Center (UCC)',
                  'Telephony — Cisco & Genesys Integration',
                  'SAP & Odoo ERP Systems Integration',
                  'Payment Gateways — Fawry Integration',
                  'Data Governance & Compliance',
                ],
              },
              {
                tag: 'Advisory & People',
                title: 'Executive Advisory & Leadership',
                items: [
                  'Corporate AI Marketing Masterclasses',
                  'Digital Transformation Strategy',
                  'Technical Talent Upskilling & Coaching',
                  'Educational Hub at menemhefzy.com',
                  'Executive Stakeholder Alignment',
                  'Cross-Functional Delivery Leadership',
                  'SOW Drafting & Vendor Management',
                ],
              },
            ].map((col) => (
              <div key={col.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
                <span className="text-[10px] font-bold uppercase tracking-wider text-brand-teal block mb-1">
                  {col.tag}
                </span>
                <h3 className="font-heading text-base font-bold text-brand-navy mb-3">{col.title}</h3>
                <ul className="space-y-1.5 text-xs text-brand-muted">
                  {col.items.map((item) => (
                    <li key={item}>· {item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Chronological Experience */}
        <section>
          <span className="text-xs font-bold uppercase tracking-wider text-brand-teal block mb-1">
            Professional Experience
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-brand-navy tracking-tight mb-6">
            Track Record of Executive Delivery and Consulting
          </h2>
          <div className="space-y-4">
            {EXPERIENCE_ROLES.map((role) => (
              <div key={role.title + role.period} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-1">
                  <h3 className="font-heading text-base font-bold text-brand-navy">{role.title}</h3>
                  <span className="text-xs font-bold text-brand-teal tabular-nums">{role.period}</span>
                </div>
                <p className="text-xs font-semibold text-brand-purple mb-1">{role.org}</p>
                {role.stack && <p className="text-[11px] font-semibold text-slate-500 mb-3">{role.stack}</p>}
                {role.summary && <p className="text-xs text-brand-muted leading-relaxed">{role.summary}</p>}
                {role.bullets && (
                  <ul className="space-y-1.5 text-xs text-brand-muted leading-relaxed">
                    {role.bullets.map((b) => (
                      <li key={b}>· {b}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Education & Languages */}
        <section>
          <span className="text-xs font-bold uppercase tracking-wider text-brand-purple block mb-1">
            Education &amp; Credentials
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-brand-navy tracking-tight mb-5">
            Academic Foundations &amp; Languages
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
              <h3 className="font-heading text-base font-bold text-brand-navy mb-1">Tanta University</h3>
              <p className="text-xs font-bold text-brand-teal mb-1 tabular-nums">2003 — 2007</p>
              <p className="text-xs text-brand-muted">
                Bachelor of Commerce / Business Administration, General · Grade: Good
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
              <h3 className="font-heading text-base font-bold text-brand-navy mb-3">Languages</h3>
              <div className="flex flex-wrap gap-3 text-xs font-semibold">
                <span className="rounded-lg border border-purple-200 bg-purple-50 px-3.5 py-1.5 text-brand-purple">
                  Arabic — Native or Bilingual
                </span>
                <span className="rounded-lg border border-sky-200 bg-sky-50 px-3.5 py-1.5 text-sky-800">
                  English — Professional Working
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="rounded-2xl bg-brand-navy p-8 sm:p-10 text-center text-white shadow-lg">
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold mb-3">
            Ready to Discuss Enterprise Transformation or AI Modernization?
          </h2>
          <p className="mx-auto max-w-xl text-sm text-white/80 mb-6">
            Let&apos;s connect to explore strategic advisory, solution architecture, or executive masterclasses.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href="mailto:contact@menemhefzy.com"
              className="inline-flex items-center gap-2 rounded-xl bg-brand-purple px-5 py-3 text-sm font-semibold text-white hover:bg-white hover:text-brand-navy transition-all"
            >
              <Mail className="h-4 w-4" />
              <span>Start a Conversation</span>
            </a>
            <button
              type="button"
              onClick={() => onNavigate('case-studies')}
              className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-3 text-sm font-semibold text-white hover:bg-white/20 transition-all"
            >
              <span>View Case Studies</span>
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};
