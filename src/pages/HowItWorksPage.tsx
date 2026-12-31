import React from 'react';
import { CheckCircle2, Clock, ShieldCheck, Layers } from 'lucide-react';
import { PageHeader } from '../components/common/PageHeader';
import { SectionHeader, ProvisionalBadge } from '../components/common/SectionHeader';
import { Button } from '../components/common/Button';
import { EntityComparisonTable } from '../components/diagnostics/EntityComparisonTable';
import { WORKFLOW_STAGES, FEMA_TIMELINES } from '../data/siteData';

const OPERATIONAL_PHASES = [
  {
    code: 'Phase A',
    title: 'Pre-Engagement (Platform Side)',
    items: [
      'Eligibility diagnostic generates a preliminary report',
      'Founder creates project workspace with country, sector & investment range',
      'Dynamic document checklist generated for initial uploads',
      'Optional marketplace invitation or professional matching request',
    ],
  },
  {
    code: 'Phase B',
    title: 'Professional Onboarding & Scope Lock',
    items: [
      'Independent CA/CS reviews diagnostic & uploaded docs to confirm scope',
      'Engagement letter & milestone schedule set (e.g. 30% / 40% / 30%)',
      'Shared workspace activated keeping documents & comments in audit trail',
    ],
  },
  {
    code: 'Phase C',
    title: 'Incorporation Track',
    items: [
      'Finalise directors & shareholders (including nominee / resident director if needed)',
      'Obtain DSCs (apostilled documents required for foreign directors)',
      'Name approval, SPICe+ preparation & filing → COI, PAN & TAN issued',
    ],
  },
  {
    code: 'Phase D',
    title: 'Capital & FEMA Track',
    items: [
      'Open corporate current account with AD bank coordination',
      'Parent remits share capital → FIRC + bank KYC obtained',
      'Board resolves allotment within 60-day window; valuation & CS certificates prepared',
      'Ensure Entity Master exists on FIRMS → file FC-GPR within 30 days of allotment',
    ],
  },
  {
    code: 'Phase E',
    title: 'Handover & Ongoing',
    items: [
      'Compliance calendar loaded (INC-20A, ADT-1, AOC-4, MGT-7, FLA)',
      'Option to engage same or another professional for annual compliance retainer',
      'Document vault remains available for future funding rounds, audits, or exits',
    ],
  },
];

export const HowItWorksPage: React.FC = () => {
  return (
    <div>
      <PageHeader
        eyebrow="Seven-Stage Blueprint"
        title="How to Enter the Indian Market: 7-Stage Setup Guide"
        description="A step-by-step roadmap for setting up a business in India as a foreigner — from FDI eligibility checks and entity comparison to SPICe+ incorporation, capital infusion, and FC-GPR."
        breadcrumb="How It Works"
        badge={
          <ProvisionalBadge
            label="Reference Blueprint — Provisional Regulatory Timelines"
            tone="gold"
            className="bg-white/10 text-[#F3DFB8] border-[#C69A55]/45"
          />
        }
      >
        <div className="flex flex-wrap gap-3">
          <Button to="/diagnostic" variant="gold" withArrow>
            Start Stage 1 Diagnostic
          </Button>
          <Button to="/professionals" variant="outlineLight">
            Explore Marketplace
          </Button>
        </div>
      </PageHeader>

      {/* Detailed 7-Stage Breakdown */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <SectionHeader
            eyebrow="User Journey"
            title="The Complete Seven-Stage India-Entry Workflow"
            description="Every stage shows what the platform streamlines and where an independent Chartered Accountant (CA) or Company Secretary (CS) takes formal responsibility."
          />

          <div className="mt-10 space-y-6">
            {WORKFLOW_STAGES.map((stage) => (
              <article
                key={stage.number}
                className="rounded-xl border border-[#E4E7EC] bg-white p-6 sm:p-8 shadow-[0_2px_12px_rgba(16,43,70,0.03)]"
              >
                <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                  <div className="lg:w-72 shrink-0">
                    <div className="inline-flex items-center gap-2">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#102B46] text-sm font-bold text-[#D9B67A]">
                        0{stage.number}
                      </span>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9E783B]">
                        {stage.code}
                      </span>
                    </div>
                    <h2 className="mt-3 font-display text-xl font-bold text-[#102B46]">
                      {stage.title}
                    </h2>
                    <p className="mt-1 text-xs font-medium text-[#667085]">{stage.phase}</p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {stage.keyOutputs.map((out) => (
                        <span
                          key={out}
                          className="rounded-md bg-[#F7F4ED] border border-[#E5DFD3] px-2.5 py-1 text-[11px] font-semibold text-[#7D5E29]"
                        >
                          {out}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex-1 space-y-4">
                    <p className="text-[15px] leading-relaxed text-[#475467]">
                      {stage.summary}
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="rounded-lg border border-[#E4E7EC] bg-[#FAFBFD] p-4">
                        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-[#102B46] mb-2.5">
                          <Layers className="h-3.5 w-3.5 text-[#9E783B]" />
                          What the Platform Does
                        </div>
                        <ul className="space-y-1.5 text-xs sm:text-[13px] text-[#475467]">
                          {stage.platformActions.map((a) => (
                            <li key={a} className="flex items-start gap-2">
                              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#9E783B] mt-0.5" />
                              <span>{a}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="rounded-lg border border-[#E5DFD3] bg-[#F7F4ED]/65 p-4">
                        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-[#102B46] mb-2.5">
                          <ShieldCheck className="h-3.5 w-3.5 text-[#102B46]" />
                          Where the Professional Takes Over
                        </div>
                        <ul className="space-y-1.5 text-xs sm:text-[13px] text-[#344054]">
                          {stage.professionalActions.map((a) => (
                            <li key={a} className="flex items-start gap-2">
                              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#102B46] mt-0.5" />
                              <span>{a}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {stage.statutoryNote && (
                      <div className="flex items-start gap-2 rounded-lg bg-[#FFFBEB] border border-[#FDE68A] px-3.5 py-2.5 text-xs text-[#92400E]">
                        <Clock className="h-4 w-4 shrink-0 mt-0.5" />
                        <span>{stage.statutoryNote}</span>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Operational Phases A-E */}
      <section className="py-16 sm:py-20 bg-[#F2F4F7]/75 border-y border-[#E4E7EC]">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <SectionHeader
            eyebrow="Operational Sequencing"
            title="Execution Tracks (Phases A–E)"
            description="How the platform, operations team, and engaged CA/CS professional coordinate behind the scenes."
          />

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-5">
            {OPERATIONAL_PHASES.map((phase) => (
              <div
                key={phase.code}
                className="rounded-xl border border-[#E4E7EC] bg-white p-5 flex flex-col"
              >
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9E783B]">
                  {phase.code}
                </span>
                <h3 className="mt-1.5 font-display text-[15px] font-bold text-[#102B46]">
                  {phase.title}
                </h3>
                <ul className="mt-3.5 space-y-2 text-xs leading-relaxed text-[#475467]">
                  {phase.items.map((item) => (
                    <li key={item} className="flex items-start gap-1.5">
                      <span className="text-[#C69A55] font-bold">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Entity Comparison Matrix */}
      <section id="structures" className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <SectionHeader
            eyebrow="Stage 2 Planning Tool"
            title="Compare Indian Business Structures"
            description="Evaluate Wholly Owned Subsidiaries, LLPs, Branch Offices, Liaison Offices, and Project Offices across liability, activities, ownership, and compliance load."
            className="mb-8"
          />
          <EntityComparisonTable />
        </div>
      </section>

      {/* Critical Compliance Timeline Table */}
      <section id="compliance-timeline" className="py-16 sm:py-20 bg-[#F7F4ED] border-t border-[#E5DFD3]">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
            <SectionHeader
              eyebrow="FEMA Reporting Clocks"
              title="Key Capital & Regulatory Reporting Timelines"
              description="Illustrative deadlines drawn from the project workflow blueprint. Confirm exact applicable timelines with your engaged CA/CS professional."
            />
            <ProvisionalBadge label="Provisional Reference — Verify Official RBI Circulars" />
          </div>

          <div className="overflow-x-auto rounded-xl border border-[#E5DFD3] bg-white">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#102B46] text-white text-xs uppercase tracking-wider">
                  <th className="px-5 py-3.5 font-semibold">Filing / Milestone</th>
                  <th className="px-5 py-3.5 font-semibold">When Triggered</th>
                  <th className="px-5 py-3.5 font-semibold">Provisional Deadline</th>
                  <th className="px-5 py-3.5 font-semibold">Operational Note</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E4E7EC]">
                {FEMA_TIMELINES.map((row) => (
                  <tr key={row.filing} className="hover:bg-[#FAFBFD]">
                    <td className="px-5 py-4 font-semibold text-[#102B46] whitespace-nowrap">
                      {row.filing}
                    </td>
                    <td className="px-5 py-4 text-[#475467]">{row.trigger}</td>
                    <td className="px-5 py-4">
                      <span className="inline-flex rounded-md bg-[#F7F4ED] border border-[#E5DFD3] px-2.5 py-1 text-xs font-semibold text-[#7D5E29] whitespace-nowrap">
                        {row.deadline}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-xs text-[#667085] leading-relaxed">
                      {row.notes}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
};
