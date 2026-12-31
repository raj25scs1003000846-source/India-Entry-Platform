import React from 'react';
import { CheckCircle2, CalendarClock, ShieldAlert } from 'lucide-react';
import type { AssessmentInput } from '../../types/assessment';

interface ImplementationRoadmapProps {
  input: AssessmentInput;
  selectedStateName: string;
}

export const ImplementationRoadmap: React.FC<ImplementationRoadmapProps> = ({
  input,
  selectedStateName,
}) => {
  const isMfg =
    input.objectives.includes('manufacture-in-india') ||
    input.objectives.includes('assembly-operations') ||
    input.objectives.includes('hybrid-strategy') ||
    input.operations.needsManufacturingFacility;

  const isExportOnly =
    input.objectives.includes('export-to-india') && !isMfg;

  const stages = [
    {
      step: '01',
      title: 'Feasibility & Regulatory Validation',
      timeline: 'Weeks 1–2',
      items: [
        `Confirm FDI route, LBC status (${input.legalCompliance.lbcStatus}) & HS classification`,
        `Validate ${selectedStateName} industrial policy eligibility & subsidy windows`,
      ],
    },
    {
      step: '02',
      title: 'Entity Structure & Tax Planning',
      timeline: 'Weeks 2–3',
      items: [
        `Compare ${input.legalCompliance.entityPreference} vs alternative structures`,
        'Review DTAA, transfer pricing & GST/IEC registrations',
      ],
    },
    {
      step: '03',
      title: 'Document Readiness & Apostilles',
      timeline: 'Weeks 3–5',
      items: [
        `Prepare ${input.company.originCountry} parent certificates, board resolution & KYC`,
        'Confirm director passports, UBO declaration & product certifications',
      ],
    },
    {
      step: '04',
      title: 'Engage Independent CA / CS Counsel',
      timeline: 'Weeks 4–6',
      items: [
        'Compare independent fee scopes & assign engagement mandates',
        'Appoint customs broker / statutory auditor where required',
      ],
    },
    {
      step: '05',
      title: isExportOnly
        ? 'Importer, Customs & Certification Setup'
        : 'Company Incorporation & Bank Account',
      timeline: isExportOnly ? 'Weeks 5–8' : 'Weeks 6–10',
      items: isExportOnly
        ? [
            'Verify Importer of Record (IEC/GST) & BIS/WPC product clearances',
            'Finalise distributor agreement & preferential Certificate of Origin',
          ]
        : [
            'File SPICe+ Part A/B, DSC, DIN, PAN, TAN & GST',
            'Open Indian AD Category-I bank account & RBI FIRMS Entity Master',
          ],
    },
    {
      step: '06',
      title: isMfg
        ? `${selectedStateName} Plant, Machinery & Capital Infusion`
        : 'Capital Remittance / Market Launch',
      timeline: isMfg ? 'Months 3–9' : 'Weeks 8–12',
      items: isMfg
        ? [
            `Secure industrial land/lease & SPCB consents in ${selectedStateName}`,
            'Remit equity capital (FIRC), allot shares (60-day check) & file FC-GPR (30-day check)',
          ]
        : [
            'Execute initial shipment or AD-bank equity remittance (FIRC/FC-GPR)',
            'Launch B2B/B2C sales channels for selected business models',
          ],
    },
    {
      step: '07',
      title: 'Ongoing Statutory Compliance',
      timeline: 'Recurring',
      items: [
        'INC-20A commencement, ADT-1 auditor appointment & monthly GST filings',
        'Annual ROC filings, statutory audit & RBI FLA Return (15 July ref.)',
      ],
    },
  ];

  const riskMatrix = [
    {
      category: 'Regulatory & FDI',
      level: input.legalCompliance.lbcStatus === 'none' ? 'Moderate' : 'Elevated',
      note: 'Verify sector caps, LBC disclosures & FC-GPR filing timelines.',
    },
    {
      category: 'Customs & Tariffs',
      level: 'Moderate',
      note: 'Confirm 8-digit HS tariff, SWS, anti-dumping & Certificate of Origin.',
    },
    {
      category: 'Market & Demand',
      level: 'Moderate',
      note: 'Validate pricing elasticity across target B2B/B2C segments before heavy CAPEX.',
    },
    {
      category: 'Currency & FX',
      level: 'Moderate',
      note: 'INR/origin-currency movements impact imported inputs & repatriated returns.',
    },
  ];

  return (
    <div className="rounded-2xl border border-[#E4E7EC] bg-white p-5 sm:p-7 space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <span className="font-label-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#9E783B]">
            Customized 7-Stage Execution Roadmap
          </span>
          <h3 className="mt-1 font-editorial text-2xl sm:text-[28px] font-medium text-[#102B46]">
            Action Plan for {selectedStateName} ({input.selectedBusinessModels.slice(0, 2).join(' + ')})
          </h3>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-md border border-[#E5DFD3] bg-[#F7F4ED] px-2.5 py-1 text-[10.5px] font-semibold text-[#7D5E29]">
          <CalendarClock className="h-3.5 w-3.5" />
          Indicative Timelines
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {stages.map((st) => (
          <div
            key={st.step}
            className="rounded-xl border border-[#E4E7EC] bg-[#FAFBFD] p-4 space-y-2"
          >
            <div className="flex items-center justify-between">
              <span className="font-label-mono rounded bg-[#102B46] px-2 py-0.5 text-[10px] font-semibold text-[#D9B67A]">
                Stage {st.step}
              </span>
              <span className="text-[10.5px] font-medium text-[#667085]">{st.timeline}</span>
            </div>
            <h4 className="font-display text-sm font-bold text-[#102B46] leading-snug">
              {st.title}
            </h4>
            <ul className="space-y-1 text-[11.5px] text-[#475467]">
              {st.items.map((it) => (
                <li key={it} className="flex items-start gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#9E783B] mt-0.5" />
                  <span>{it}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Risk Matrix */}
      <div className="rounded-xl border border-[#E5DFD3] bg-[#FAF8F3] p-4 space-y-3">
        <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#102B46]">
          <ShieldAlert className="h-4 w-4 text-[#9E783B]" />
          Key Risk Matrix
        </div>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {riskMatrix.map((rk) => (
            <div key={rk.category} className="rounded-lg border border-[#E5DFD3] bg-white p-3 space-y-1 text-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-[#102B46]">{rk.category}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                    rk.level === 'Elevated'
                      ? 'bg-[#FEF3F2] text-[#B42318]'
                      : 'bg-[#FFF7ED] text-[#B45309]'
                  }`}
                >
                  {rk.level}
                </span>
              </div>
              <p className="text-[11px] text-[#667085] leading-relaxed">{rk.note}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
