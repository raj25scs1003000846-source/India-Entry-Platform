import React from 'react';
import { ShieldCheck, Layers, Users, FileCheck2, Compass } from 'lucide-react';
import { PageHeader } from '../components/common/PageHeader';
import { SectionHeader } from '../components/common/SectionHeader';
import { Button } from '../components/common/Button';

const PRINCIPLES = [
  {
    icon: Compass,
    title: 'Clarity Over Complexity',
    desc: 'Translate fragmented FDI policy, Companies Act filings, and FEMA timelines into plain-English guided workflows.',
  },
  {
    icon: Users,
    title: 'Open Independent Marketplace',
    desc: 'Enable foreign founders to compare independent CAs and CSs directly rather than buying opaque, bundled agency packages.',
  },
  {
    icon: FileCheck2,
    title: 'Document Readiness First',
    desc: 'Catch apostille, translation, name-matching, and UBO gaps early before costly incorporation or bank delays happen.',
  },
  {
    icon: ShieldCheck,
    title: 'Honest Regulatory Boundaries',
    desc: 'The platform provides information and workflow software. Formal legal, tax, FEMA advice, and filings remain strictly with licensed professionals.',
  },
];

const ROADMAP = [
  {
    phase: 'MVP Foundation',
    items: [
      'Landing experience, seven-stage blueprint & eligibility diagnostic',
      'Structured working knowledge base for FEMA, WOS vs other structures',
      'Dynamic document checklist preview & curated professional introductions',
    ],
  },
  {
    phase: 'Version 1.1 — Marketplace Lite',
    items: [
      'Verified CA/CS profiles, standardised scope packages & quote workflow',
      'Milestone-based engagement tracking & FC-GPR attachment helper',
    ],
  },
  {
    phase: 'Version 1.2 — Focus Countries & Automation',
    items: [
      'Dedicated Japan, USA, Singapore & Mauritius guidance desks',
      'Automated compliance calendar & FLA reminder engine',
      'Document pre-check assistance for apostilles & name consistency',
    ],
  },
  {
    phase: 'Growth Horizon',
    items: [
      'Annual compliance retainers & transfer-pricing workflow support',
      'Multi-language interface notes (starting with Japanese)',
      'Partner APIs for overseas advisors and law firms',
    ],
  },
];

export const AboutPage: React.FC = () => {
  return (
    <div>
      <PageHeader
        eyebrow="Vision & Platform Model"
        title="About India Entry Platform — Cross-Border Setup Gateway"
        description="Built to give foreign companies, startups, and manufacturers a transparent digital gateway combining FDI intelligence, state location data, and an independent CA/CS marketplace."
        breadcrumb="About Us"
      />

      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
          <div className="lg:col-span-6 space-y-5">
            <SectionHeader
              eyebrow="Why This Exists"
              title="Replacing Fragmented Entry Friction With One Structured System"
            />
            <p className="text-[15px] leading-relaxed text-[#475467]">
              Small and mid-sized businesses from Japan, the United States, Singapore,
              and Mauritius often face the same friction when entering India: FDI rules,
              Companies Act steps, apostille expectations, AD bank KYC, and strict
              FEMA filing deadlines sit across dozens of government portals and advisor
              emails.
            </p>
            <p className="text-[15px] leading-relaxed text-[#475467]">
              Traditional service providers typically package these steps inside closed,
              fixed-price desks. India Entry Platform takes a different approach —
              combining open self-serve diagnostics and document readiness tools with the
              <strong> “Yaha CA Aayega”</strong> marketplace for independent Chartered
              Accountants and Company Secretaries.
            </p>
            <div className="rounded-xl border border-[#E5DFD3] bg-[#F7F4ED] p-5 text-xs sm:text-[13px] leading-relaxed text-[#7D5E29]">
              <strong>Transparency Note:</strong> This project is currently in its
              frontend product-foundation phase. No founder biographies, client counts,
              historical years of operation, awards, or external endorsements have been
              invented or asserted.
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {PRINCIPLES.map((p) => {
              const Icon = p.icon;
              return (
                <div
                  key={p.title}
                  className="rounded-xl border border-[#E4E7EC] bg-[#FAFBFD] p-5"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#102B46] text-[#D9B67A]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-base font-bold text-[#102B46]">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-[#667085]">
                    {p.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-[#F2F4F7]/75 border-y border-[#E4E7EC]">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <SectionHeader
            eyebrow="Blueprint Progression"
            title="Planned MVP to Growth Roadmap"
            description="Outlined from the project workflow document to guide phased engineering, legal review, and marketplace onboarding."
          />

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {ROADMAP.map((stage, i) => (
              <div
                key={stage.phase}
                className="rounded-xl border border-[#E4E7EC] bg-white p-6"
              >
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#9E783B]">
                  <Layers className="h-4 w-4" />
                  <span>Step 0{i + 1}</span>
                </div>
                <h3 className="mt-2.5 font-display text-base font-bold text-[#102B46]">
                  {stage.phase}
                </h3>
                <ul className="mt-3.5 space-y-2 text-xs sm:text-[13px] leading-relaxed text-[#475467]">
                  {stage.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="text-[#C69A55] font-bold">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <Button to="/diagnostic" variant="primary" withArrow>
              Try the Eligibility Diagnostic
            </Button>
            <Button to="/contact" variant="secondary">
              Connect With Us
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};
