import React from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Database,
  MapPin,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import type { AssessmentInput } from '../../types/assessment';
import {
  INDUSTRY_PROFILES,
  RAG_KNOWLEDGE_SOURCES_REGISTRY,
} from '../../data/intelligenceData';
import type { AIRecommendationReport } from '../../services/aiRecommendationService';
import { Button } from '../common/Button';

interface AIRecommendationPanelProps {
  input: AssessmentInput;
  report: AIRecommendationReport;
  onFindProfessional: () => void;
}

export const AIRecommendationPanel: React.FC<AIRecommendationPanelProps> = ({
  input,
  report,
  onFindProfessional,
}) => {
  const industry =
    INDUSTRY_PROFILES.find((p) => p.id === input.product.industryId) ||
    INDUSTRY_PROFILES[INDUSTRY_PROFILES.length - 1];

  return (
    <div className="space-y-6">
      {/* Location Recommendations + Provisional Incentives */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-6 rounded-2xl border border-[#E4E7EC] bg-white p-5 sm:p-6 space-y-4">
          <div>
            <span className="font-label-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#9E783B]">
              Module 06 — Recommended Manufacturing &amp; Business Hubs
            </span>
            <h3 className="mt-1 font-editorial text-2xl font-medium text-[#102B46]">
              Best-Fit Locations for {industry.name}
            </h3>
          </div>
          <div className="space-y-3">
            {industry.recommendedHubs.map((hub) => (
              <div
                key={hub.city}
                className="rounded-xl border border-[#E4E7EC] bg-[#FAFBFD] p-4 space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-1.5 font-display text-sm font-bold text-[#102B46]">
                    <MapPin className="h-4 w-4 text-[#C69A55]" />
                    <span>{hub.city}</span>
                    <span className="font-normal text-xs text-[#667085]">
                      ({hub.region})
                    </span>
                  </div>
                  <span className="font-label-mono rounded bg-[#102B46] px-2 py-0.5 text-[10px] font-semibold text-[#D9B67A]">
                    Fit {hub.fitScore}
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-[#475467]">{hub.reason}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 rounded-2xl border border-[#E4E7EC] bg-white p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <span className="font-label-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#9E783B]">
                Module 07 — Potential Government Incentives
              </span>
              <h3 className="mt-1 font-editorial text-2xl font-medium text-[#102B46]">
                Schemes to Verify With Advisors
              </h3>
            </div>
            <span className="rounded bg-[#FFF7ED] border border-[#FDE68A] px-2 py-0.5 text-[10px] font-semibold text-[#B45309]">
              Provisional Only
            </span>
          </div>

          {industry.incentivePlaceholder.length > 0 ? (
            <div className="space-y-3">
              {industry.incentivePlaceholder.map((inc) => (
                <div
                  key={inc.schemeName}
                  className="rounded-xl border border-[#E5DFD3] bg-[#F7F4ED] p-4 space-y-1.5 text-xs"
                >
                  <div className="font-display text-sm font-bold text-[#102B46]">
                    {inc.schemeName}
                  </div>
                  <div className="text-[#7D5E29] font-medium">{inc.authority}</div>
                  <p className="text-[#344054]">{inc.benefitSummary}</p>
                  <p className="text-[#667085]">
                    <strong>Eligibility:</strong> {inc.eligibility}
                  </p>
                  <p className="text-[11px] text-[#667085]">
                    <strong>Source:</strong> {inc.source}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-[#E4E7EC] bg-[#FAFBFD] p-5 text-xs leading-relaxed text-[#475467]">
              <strong>Live Scheme Data Unavailable:</strong> Specific central PLI or
              state subsidy notifications for <strong>{industry.name}</strong> must be
              verified against active DPIIT and state industrial portals before inclusion
              in financial projections.
            </div>
          )}
        </div>
      </div>

      {/* AI Rationale, Risks, Checklist & RAG Registry */}
      <div className="rounded-2xl border border-[#102B46]/15 bg-[#0A1B2E] p-6 sm:p-8 text-white space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-2 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#D9B67A]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Module 08 — Intelligence Synthesis (Prototype — Not Live LLM)</span>
            </div>
            <h3 className="mt-2 font-editorial text-2xl sm:text-3xl font-medium text-white">
              {report.headline}
            </h3>
          </div>
          <span className="rounded-full border border-[#C69A55]/45 bg-[#C69A55]/15 px-3 py-1 text-[11px] font-semibold text-[#F3DFB8]">
            Confidence: {report.confidenceLevel}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="rounded-xl border border-white/12 bg-white/[0.04] p-5 space-y-2.5">
            <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#D9B67A]">
              Why This Strategy Fits
            </h4>
            <ul className="space-y-2 text-xs sm:text-[13px] text-[#DCE4EE]">
              {report.whyRecommended.map((r) => (
                <li key={r} className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#D9B67A] mt-0.5" />
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-white/12 bg-white/[0.04] p-5 space-y-2.5">
            <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#D9B67A]">
              Why Alternatives Score Lower
            </h4>
            <ul className="space-y-2 text-xs sm:text-[13px] text-[#CBD5E1]">
              {report.whyAlternativesLessSuitable.map((r) => (
                <li key={r} className="flex items-start gap-2">
                  <span className="text-[#D9B67A] font-bold">•</span>
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="rounded-xl border border-white/12 bg-white/[0.04] p-5 space-y-2.5">
            <h4 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FDE68A]">
              <AlertTriangle className="h-3.5 w-3.5" />
              Key Risks to Mitigate
            </h4>
            <ul className="space-y-2 text-xs text-[#CBD5E1]">
              {report.keyRisks.map((r) => (
                <li key={r}>• {r}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-white/12 bg-white/[0.04] p-5 space-y-2.5">
            <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#D9B67A]">
              Dynamic Document Checklist Preview
            </h4>
            <ul className="space-y-1.5 text-xs text-[#CBD5E1]">
              {report.dynamicChecklist.map((d) => (
                <li key={d} className="flex items-start gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#D9B67A] mt-0.5" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Missing Data & Transparency */}
        <div className="rounded-xl border border-[#C69A55]/35 bg-[#C69A55]/10 p-4 flex items-start gap-3 text-xs text-[#F3DFB8]">
          <ShieldAlert className="h-4.5 w-4.5 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <strong>Missing Live Data &amp; Provisional Notices:</strong>
            <ul className="list-disc pl-4 space-y-0.5 text-[#E8DFCE]">
              {report.missingDataNotices.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* RAG Knowledge Sources Registry (Architecture Ready) */}
        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 space-y-3">
          <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#94A3B8]">
            <Database className="h-3.5 w-3.5 text-[#D9B67A]" />
            <span>RAG Knowledge Source Architecture (Pending Live Backend Ingestion)</span>
          </div>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4 text-[11px] text-[#CBD5E1]">
            {RAG_KNOWLEDGE_SOURCES_REGISTRY.map((src) => (
              <div key={src.id} className="rounded-lg border border-white/10 px-3 py-2">
                <div className="font-semibold text-white">{src.authority}</div>
                <div className="text-[#94A3B8] mt-0.5">{src.category}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-3 pt-1">
          <Button variant="gold" onClick={onFindProfessional} withArrow>
            Find a CA / CS Professional
          </Button>
        </div>
      </div>
    </div>
  );
};
