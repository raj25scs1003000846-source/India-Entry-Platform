import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  Download,
  FileText,
  ShieldCheck,
  SlidersHorizontal,
} from 'lucide-react';
import type {
  AssessmentInput,
  CaCsAssistanceChoice,
  CountryPriorityPreset,
  CountryWeights,
} from '../../types/assessment';
import {
  CA_CS_ASSISTANCE_OPTIONS,
  FX_REFERENCE_DATE,
  INDUSTRY_PROFILES,
  RAG_KNOWLEDGE_SOURCES_REGISTRY,
} from '../../data/intelligenceData';
import {
  calculateFinancingAndScenarios,
  calculateImportVsManufactureVsHybrid,
  calculateMarketFeasibility,
  formatMoney,
} from '../../services/financialCalculationService';
import { compareCountries } from '../../services/countryComparisonService';
import { evaluateIndianStates } from '../../services/stateLocationService';
import { generateRecommendationReport } from '../../services/aiRecommendationService';
import { downloadFeasibilityPdf } from '../../services/pdfReportService';
import { MarketOpportunityDashboard } from './MarketOpportunityDashboard';
import { ImportManufactureComparison } from './ImportManufactureComparison';
import { FinancialBreakdownCharts } from './FinancialBreakdownCharts';
import { CountryComparisonDashboard } from './CountryComparisonDashboard';
import { StateLocationDashboard } from './StateLocationDashboard';
import { ImplementationRoadmap } from './ImplementationRoadmap';
import { AIRecommendationPanel } from './AIRecommendationPanel';
import { MarketAndFinancialStep } from '../assessment/MarketAndFinancialStep';
import { Button } from '../common/Button';

interface AssessmentReportViewProps {
  input: AssessmentInput;
  isAdvancedOpen: boolean;
  onToggleAdvanced: () => void;
  onUpdateInput: (patch: Partial<AssessmentInput>) => void;
  onEditStep: (step: number) => void;
  onStartJourneyWithAuth: (
    recommendedStrategy: 'import' | 'manufacture' | 'hybrid',
    recommendedHubs: string[]
  ) => void;
  onFindProfessional: () => void;
}

export const AssessmentReportView: React.FC<AssessmentReportViewProps> = ({
  input,
  isAdvancedOpen,
  onToggleAdvanced,
  onUpdateInput,
  onEditStep,
  onStartJourneyWithAuth,
  onFindProfessional,
}) => {
  const [expandedDetail, setExpandedDetail] = useState<string | null>(null);
  const [showAssumptionsEditor, setShowAssumptionsEditor] = useState(false);

  const industry =
    INDUSTRY_PROFILES.find((p) => p.id === input.product.industryId) ||
    INDUSTRY_PROFILES[INDUSTRY_PROFILES.length - 1];

  const market = useMemo(() => calculateMarketFeasibility(input), [input]);
  const strategy = useMemo(() => calculateImportVsManufactureVsHybrid(input), [input]);
  const chosenScenario =
    strategy.recommendedId === 'import'
      ? strategy.importScenario
      : strategy.recommendedId === 'manufacture'
      ? strategy.manufactureScenario
      : strategy.hybridScenario;

  const projection = useMemo(
    () => calculateFinancingAndScenarios(input, chosenScenario),
    [input, chosenScenario]
  );

  const stateRows = useMemo(
    () => evaluateIndianStates(input, chosenScenario),
    [input, chosenScenario]
  );

  const activeIndianState =
    (input.locationPreferences.selectedOverrideStateId
      ? stateRows.find((r) => r.state.id === input.locationPreferences.selectedOverrideStateId)
      : null) || stateRows[0];

  const countryRows = useMemo(
    () =>
      compareCountries(
        input.product.industryId,
        input.countryWeights,
        input.selectedCompareCountries
      ),
    [input.product.industryId, input.countryWeights, input.selectedCompareCountries]
  );

  const aiReport = useMemo(
    () => generateRecommendationReport(input, market, strategy, countryRows),
    [input, market, strategy, countryRows]
  );

  const currency = input.company.reportingCurrency;

  const handleSelectPreset = (
    preset: CountryPriorityPreset,
    weights: Partial<CountryWeights>
  ) => {
    onUpdateInput({
      countryPriorityPreset: preset,
      countryWeights: { ...input.countryWeights, ...weights },
    });
  };

  const handleDownloadPdf = (mode: 'executive' | 'full') => {
    downloadFeasibilityPdf({
      input,
      market,
      strategy,
      projection,
      countryRows,
      aiReport,
      mode,
    });
  };

  const toggleExpand = (key: string) =>
    setExpandedDetail((prev) => (prev === key ? null : key));

  return (
    <div className="space-y-6">
      {/* SHORT, SCANNABLE AI-ASSISTED EXECUTIVE SUMMARY */}
      <div className="rounded-2xl border border-[#C69A55]/50 bg-[#F7F4ED] p-5 sm:p-7 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5 max-w-3xl">
            <span className="font-label-mono text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#9E783B]">
              Preliminary Feasibility Assessment — Prototype Estimate
            </span>
            <h3 className="font-editorial text-2xl sm:text-4xl font-medium text-[#102B46] leading-tight">
              {aiReport.headline}
            </h3>
            <p className="text-xs sm:text-sm text-[#475467]">
              <strong>{input.company.originCountry}</strong> →{' '}
              <strong>{activeIndianState.state.name}, India</strong> &nbsp;•&nbsp;{' '}
              <strong>{industry.name}</strong> &nbsp;•&nbsp; Products:{' '}
              <strong>{input.products.map((p) => p.name).join(', ')}</strong>{' '}
              &nbsp;•&nbsp; Models:{' '}
              <strong>{input.selectedBusinessModels.join(', ')}</strong>
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <Button variant="secondary" size="sm" onClick={() => onEditStep(1)}>
              Edit Selections
            </Button>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => handleDownloadPdf('executive')}
            >
              <FileText className="h-3.5 w-3.5" />
              Summary PDF
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={() => handleDownloadPdf('full')}
            >
              <Download className="h-3.5 w-3.5 text-[#D9B67A]" />
              Full Report (PDF)
            </Button>
          </div>
        </div>

        {/* Financial Snapshot */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
          <div className="rounded-xl border border-[#E5DFD3] bg-white p-3.5">
            <div className="text-[11px] text-[#667085]">Est. Initial Capital</div>
            <div className="mt-1 font-display text-lg font-bold text-[#102B46] tabular-nums">
              {formatMoney(chosenScenario.totalUpfrontCapitalUsd, currency, true)}
            </div>
          </div>
          <div className="rounded-xl border border-[#E5DFD3] bg-white p-3.5">
            <div className="text-[11px] text-[#667085]">Est. Unit Cost</div>
            <div className="mt-1 font-display text-lg font-bold text-[#102B46] tabular-nums">
              {formatMoney(chosenScenario.unitLandedOrVariableCostUsd, currency)}
            </div>
          </div>
          <div className="rounded-xl border border-[#E5DFD3] bg-white p-3.5">
            <div className="text-[11px] text-[#667085]">Break-Even Vol.</div>
            <div className="mt-1 font-display text-lg font-bold text-[#102B46] tabular-nums">
              {chosenScenario.breakEvenUnits
                ? chosenScenario.breakEvenUnits.toLocaleString()
                : 'N/A'}
            </div>
          </div>
          <div className="rounded-xl border border-[#E5DFD3] bg-white p-3.5">
            <div className="text-[11px] text-[#667085]">Est. Op. Profit</div>
            <div
              className={`mt-1 font-display text-lg font-bold tabular-nums ${
                chosenScenario.operatingProfitUsd >= 0 ? 'text-[#027A48]' : 'text-[#B42318]'
              }`}
            >
              {formatMoney(chosenScenario.operatingProfitUsd, currency, true)}
            </div>
          </div>
          <div className="rounded-xl border border-[#E5DFD3] bg-white p-3.5 col-span-2 sm:col-span-1">
            <div className="text-[11px] text-[#667085]">Payback Period</div>
            <div className="mt-1 font-display text-lg font-bold text-[#102B46] tabular-nums">
              {chosenScenario.paybackYears
                ? `${chosenScenario.paybackYears.toFixed(1)} yrs`
                : 'N/A'}
            </div>
          </div>
        </div>

        {/* Concise Rationale, Risks & Next Action */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 text-xs">
          <div className="rounded-xl border border-[#E5DFD3] bg-white p-4 space-y-1.5">
            <div className="font-semibold uppercase tracking-wider text-[#102B46]">
              Why This Strategy?
            </div>
            <p className="text-[#475467] leading-relaxed">{strategy.recommendationReason}</p>
          </div>
          <div className="rounded-xl border border-[#E5DFD3] bg-white p-4 space-y-1.5">
            <div className="font-semibold uppercase tracking-wider text-[#B45309]">
              Important Risks
            </div>
            <ul className="space-y-1 text-[#475467]">
              {aiReport.keyRisks.slice(0, 2).map((rk) => (
                <li key={rk}>• {rk}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-[#E5DFD3] bg-white p-4 space-y-1.5">
            <div className="font-semibold uppercase tracking-wider text-[#027A48]">
              Recommended Next Action
            </div>
            <p className="text-[#475467] leading-relaxed">
              {aiReport.recommendedNextActions[0]}
            </p>
          </div>
        </div>

        {/* Expandable Progressive Disclosure Panels */}
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { id: 'calc', title: 'View Detailed Calculations' },
            { id: 'assumptions', title: 'View Assumptions' },
            { id: 'sources', title: 'View Data Sources' },
            { id: 'regulatory', title: 'View Regulatory Considerations' },
          ].map((sec) => (
            <button
              key={sec.id}
              type="button"
              onClick={() => toggleExpand(sec.id)}
              className="flex items-center justify-between gap-2 rounded-lg border border-[#E5DFD3] bg-white px-3 py-2 text-left text-[11.5px] font-semibold text-[#102B46] hover:border-[#C69A55]"
            >
              <span>{sec.title}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 shrink-0 text-[#9E783B] transition-transform ${
                  expandedDetail === sec.id ? 'rotate-180' : ''
                }`}
              />
            </button>
          ))}
        </div>

        {expandedDetail && (
          <div className="rounded-lg border border-[#E5DFD3] bg-white px-4 py-3 text-xs leading-relaxed text-[#475467]">
            {expandedDetail === 'calc' &&
              `Contribution / unit = ${formatMoney(chosenScenario.sellingPriceUsd, currency)} − ${formatMoney(chosenScenario.unitLandedOrVariableCostUsd, currency)} = ${formatMoney(chosenScenario.contributionPerUnitUsd, currency)}. Fixed OPEX = ${formatMoney(chosenScenario.annualFixedOpexUsd, currency)} / yr. Break-even = Fixed ÷ Contribution = ${chosenScenario.breakEvenUnits ? chosenScenario.breakEvenUnits.toLocaleString() + ' units' : 'N/A'}.`}
            {expandedDetail === 'assumptions' &&
              `Provisional HS Hint: ${industry.hsChapterHint} | BCD: ${input.costs.customsDutyPct}% | SWS: ${input.costs.swsPct ?? 10}% of BCD | IGST: ${input.costs.igstPct}% | Corporate Tax Ref.: ${input.costs.corporateTaxPct}% | FX: ${FX_REFERENCE_DATE}.`}
            {expandedDetail === 'sources' &&
              `Target authoritative sources for RAG ingestion (not live yet): ${RAG_KNOWLEDGE_SOURCES_REGISTRY.map((s) => s.authority).join(' • ')}.`}
            {expandedDetail === 'regulatory' &&
              `${aiReport.tradeAgreementNote} Likely product approvals: ${aiReport.certifications.join('; ')}. Supply note: ${aiReport.localVsImportedNote}`}
          </div>
        )}
      </div>

      {/* Preliminary Customs, Logistics & Product-Specific Checklist Cards */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div className="rounded-2xl border border-[#E4E7EC] bg-white p-5 sm:p-6 space-y-3">
          <span className="font-label-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#9E783B]">
            Import, Customs &amp; Landed Cost (Provisional)
          </span>
          <h4 className="font-display text-base font-bold text-[#102B46]">
            Estimated Landed Cost Breakdown / Unit
          </h4>
          <p className="text-xs text-[#667085]">
            HS Hint: <strong>{industry.hsChapterHint}</strong> — separates BCD &amp; SWS
            duties from recoverable IGST input credit.
          </p>
          <div className="divide-y divide-[#F2F4F7] text-xs">
            {strategy.importScenario.lineItems.map((li) => (
              <div key={li.label} className="flex items-start justify-between gap-3 py-2">
                <div>
                  <div className="font-medium text-[#172536]">{li.label}</div>
                  <div className="text-[11px] text-[#667085]">{li.note}</div>
                </div>
                <span className="font-semibold text-[#102B46] tabular-nums whitespace-nowrap">
                  {formatMoney(li.valueUsd, currency)}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-[#E4E7EC] bg-white p-5 sm:p-6 space-y-3">
          <span className="font-label-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#9E783B]">
            Product &amp; Objective-Specific Checklist
          </span>
          <h4 className="font-display text-base font-bold text-[#102B46]">
            Relevant Documents &amp; Regulatory Approvals
          </h4>
          <ul className="space-y-2 text-xs text-[#344054]">
            {aiReport.dynamicChecklist.map((docItem) => (
              <li
                key={docItem}
                className="flex items-start gap-2 rounded-lg border border-[#F2F4F7] bg-[#FAFBFD] px-3 py-2"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C69A55]" />
                <span>{docItem}</span>
              </li>
            ))}
          </ul>
          <p className="text-[11px] text-[#667085] pt-1">
            <strong>Local vs Imported Supply Note:</strong> {aiReport.localVsImportedNote}
          </p>
        </div>
      </div>

      {/* 3-Way Strategy Comparison */}
      <ImportManufactureComparison comparison={strategy} currency={currency} />

      {/* Progressive Disclosure CTA for Advanced Feasibility Engine */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#102B46]/20 bg-[#FAF8F3] px-5 py-4">
        <div>
          <div className="font-display text-sm font-bold text-[#102B46]">
            Want deeper TAM/SAM/SOM, break-even graphs, cash-flow &amp; country benchmarking?
          </div>
          <p className="text-xs text-[#667085]">
            Open the full interactive financial model with editable sensitivity sliders.
          </p>
        </div>
        <Button variant="primary" size="sm" onClick={onToggleAdvanced}>
          <SlidersHorizontal className="h-3.5 w-3.5 text-[#D9B67A]" />
          <span>
            {isAdvancedOpen
              ? 'Hide Detailed Feasibility'
              : 'Explore Detailed Business Feasibility'}
          </span>
        </Button>
      </div>

      {isAdvancedOpen && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-[#E4E7EC] bg-white overflow-hidden">
            <button
              type="button"
              onClick={() => setShowAssumptionsEditor((p) => !p)}
              aria-expanded={showAssumptionsEditor}
              className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left hover:bg-[#FAF8F3] transition-colors"
            >
              <div>
                <div className="font-display text-sm font-bold text-[#102B46]">
                  Edit Detailed Market, Cost &amp; Financing Assumptions (Optional)
                </div>
                <div className="text-xs text-[#667085]">
                  Customize TAM/SAM/SOM, CAPEX, OPEX, customs duty, IGST, and loan inputs
                  — all charts &amp; PDF exports recalculate live.
                </div>
              </div>
              <ChevronDown
                className={`h-4.5 w-4.5 shrink-0 text-[#9E783B] transition-transform ${
                  showAssumptionsEditor ? 'rotate-180' : ''
                }`}
              />
            </button>
            {showAssumptionsEditor && (
              <div className="border-t border-[#E4E7EC] p-5 sm:p-6">
                <MarketAndFinancialStep
                  market={input.market}
                  costs={input.costs}
                  financing={input.financing}
                  onChangeMarket={(market) => onUpdateInput({ market })}
                  onChangeCosts={(costs) => onUpdateInput({ costs })}
                  onChangeFinancing={(financing) => onUpdateInput({ financing })}
                />
              </div>
            )}
          </div>

          <MarketOpportunityDashboard
            market={market}
            currency={currency}
            growthPct={input.market.annualGrowthPct}
            productName={input.product.productName}
          />

          <FinancialBreakdownCharts
            input={input}
            chosen={chosenScenario}
            projection={projection}
            currency={currency}
            onUpdateInput={onUpdateInput}
          />

          <CountryComparisonDashboard
            rows={countryRows}
            preset={input.countryPriorityPreset}
            onSelectPreset={handleSelectPreset}
          />

          <StateLocationDashboard
            rows={stateRows}
            currency={currency}
            selectedOverrideStateId={input.locationPreferences.selectedOverrideStateId}
            onSelectOverrideState={(stateId) =>
              onUpdateInput({
                locationPreferences: {
                  ...input.locationPreferences,
                  selectedOverrideStateId: stateId,
                },
              })
            }
          />

          <ImplementationRoadmap
            input={input}
            selectedStateName={activeIndianState.state.name}
          />

          <AIRecommendationPanel
            input={input}
            report={aiReport}
            onFindProfessional={onFindProfessional}
          />
        </div>
      )}

      {/* CA / CS Professional Assistance Selector */}
      <div className="rounded-2xl border border-[#E4E7EC] bg-white p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <span className="font-label-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#9E783B]">
              Independent Professional Support
            </span>
            <h4 className="mt-1 font-display text-base font-bold text-[#102B46]">
              Would you like professional assistance with your Indian market entry?
            </h4>
          </div>
          <Button variant="secondary" size="sm" onClick={onFindProfessional} withArrow>
            Find a CA / CS Professional
          </Button>
        </div>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {CA_CS_ASSISTANCE_OPTIONS.map((opt) => {
            const active = input.assistanceTopic === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() =>
                  onUpdateInput({
                    assistanceTopic: opt.id as CaCsAssistanceChoice,
                    needsCaCsAssistance: opt.id === 'independent' ? 'no' : 'yes',
                  })
                }
                className={`rounded-lg border p-3 text-left text-xs transition-colors ${
                  active
                    ? 'border-[#102B46] bg-[#102B46] text-[#F7F4ED]'
                    : 'border-[#E4E7EC] bg-[#FAFBFD] text-[#172536] hover:border-[#C69A55]'
                }`}
              >
                <div className="font-semibold">{opt.label}</div>
                <div
                  className={
                    active
                      ? 'text-[#D9B67A] text-[10.5px] mt-0.5'
                      : 'text-[#667085] text-[10.5px] mt-0.5'
                  }
                >
                  {opt.role}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Progressive Sign-Up / Save Assessment CTA */}
      <div className="rounded-2xl border border-[#C69A55] bg-gradient-to-br from-[#102B46] to-[#0A1B2E] p-6 sm:p-8 text-center text-white space-y-4">
        <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D9B67A]">
          <ShieldCheck className="h-4 w-4" />
          <span>Save &amp; Continue Without Re-Entering</span>
        </div>
        <h3 className="font-editorial text-3xl sm:text-4xl font-medium">
          Ready to Explore Your Business Entry into India?
        </h3>
        <p className="mx-auto max-w-xl text-sm leading-relaxed text-[#CBD5E1]">
          Company details and contact info are only requested now — so you can save this
          complete feasibility report and continue in your India Entry workspace.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() =>
              onStartJourneyWithAuth(
                strategy.recommendedId,
                countryRows.slice(0, 3).map((r) => r.country.name)
              )
            }
            className="inline-flex items-center gap-2.5 rounded-full bg-[#C69A55] px-8 py-3.5 text-sm font-semibold text-[#0A1B2E] shadow-lg transition hover:bg-[#D9B67A]"
          >
            <span>Get Started</span>
            <ArrowRight className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => handleDownloadPdf('full')}
            className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-medium text-white transition hover:bg-white/20"
          >
            <Download className="h-4 w-4 text-[#D9B67A]" />
            <span>Download Full Feasibility Report (PDF)</span>
          </button>
        </div>
      </div>
    </div>
  );
};
