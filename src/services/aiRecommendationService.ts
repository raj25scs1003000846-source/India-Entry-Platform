import type { AssessmentInput } from '../types/assessment';
import {
  INDUSTRY_PROFILES,
  ORIGIN_TRADE_AGREEMENT_NOTES,
} from '../data/intelligenceData';
import type {
  MarketFeasibilityResult,
  StrategyComparisonResult,
} from './financialCalculationService';
import type { CountryComparisonRow } from './countryComparisonService';

export interface AIRecommendationReport {
  headline: string;
  recommendedStrategyLabel: string;
  confidenceLevel: 'Preliminary — Moderate' | 'Preliminary — Low (Missing Inputs)';
  whyRecommended: string[];
  whyAlternativesLessSuitable: string[];
  keyRisks: string[];
  missingDataNotices: string[];
  dynamicChecklist: string[];
  recommendedNextActions: string[];
  regulatoryFlags: string[];
  tradeAgreementNote: string;
  certifications: string[];
  localVsImportedNote: string;
}

/**
 * Deterministic prototype intelligence synthesizer structured for future
 * LLM + RAG backend swap. Adapts checklists & recommendations strictly to
 * origin country, selected objective(s), and exact industry/product.
 */
export function generateRecommendationReport(
  input: AssessmentInput,
  market: MarketFeasibilityResult,
  strategy: StrategyComparisonResult,
  countryRows: CountryComparisonRow[]
): AIRecommendationReport {
  const industry =
    INDUSTRY_PROFILES.find((p) => p.id === input.product.industryId) ||
    INDUSTRY_PROFILES[INDUSTRY_PROFILES.length - 1];

  const isExportOnly =
    input.objectives.includes('export-to-india') &&
    !input.objectives.includes('manufacture-in-india') &&
    !input.objectives.includes('hybrid-strategy');

  const isManufacturingFocus =
    input.objectives.includes('manufacture-in-india') ||
    input.objectives.includes('hybrid-strategy');

  const winner =
    strategy.recommendedId === 'import'
      ? strategy.importScenario
      : strategy.recommendedId === 'manufacture'
      ? strategy.manufactureScenario
      : strategy.hybridScenario;

  const others = [
    strategy.importScenario,
    strategy.manufactureScenario,
    strategy.hybridScenario,
  ].filter((s) => s.id !== winner.id);

  const tradeAgreementNote =
    ORIGIN_TRADE_AGREEMENT_NOTES[input.company.originCountry] ||
    'Verify whether any bilateral Free Trade Agreement (FTA) or Most Favoured Nation (MFN) tariff applies with a licensed customs broker.';

  const missingDataNotices: string[] = [
    'Live CBIC 8-digit customs duty & anti-dumping schedules are not connected — verify exact HS code tariff before quoting landed prices.',
    'Live RBI exchange rates and current bank lending rates are replaced by editable illustrative assumptions.',
  ];
  if (isManufacturingFocus) {
    missingDataNotices.push(
      'Official state land-lease, power tariff quotes & active subsidy windows require site-specific confirmation.'
    );
  }
  if (!input.product.hsCode.trim() || input.product.hsCodeUnknown) {
    missingDataNotices.unshift(
      `HS Code not confirmed yet (provisional hint: ${industry.hsChapterHint}).`
    );
  }

  const capitalContext =
    input.company.availableCapitalUsd > 0
      ? `against your indicated budget ($${input.company.availableCapitalUsd.toLocaleString('en-US')})`
      : '(capital budget optional — not disclosed yet)';

  const whyRecommended: string[] = [
    strategy.recommendationReason,
    `Expected volume (${Math.round(strategy.volumeUnits).toLocaleString()} units/yr) vs break-even (${winner.breakEvenUnits ? winner.breakEvenUnits.toLocaleString() + ' units' : 'negative margin — check price/costs'}).`,
    `Upfront capital profile (${winner.totalUpfrontCapitalUsd > 0 ? '$' + Math.round(winner.totalUpfrontCapitalUsd).toLocaleString('en-US') : 'TBD'}) evaluated ${capitalContext}.`,
  ];

  const whyAlternativesLessSuitable = others.map((alt) => {
    const capDiff = alt.totalUpfrontCapitalUsd - winner.totalUpfrontCapitalUsd;
    const roiDiff = alt.roiPct - winner.roiPct;
    const capText =
      capDiff >= 0
        ? `Requires $${Math.round(capDiff).toLocaleString('en-US')} MORE upfront capital`
        : `Requires $${Math.round(Math.abs(capDiff)).toLocaleString('en-US')} less upfront capital`;
    const roiNote =
      roiDiff > 0
        ? `higher theoretical ROI (+${roiDiff.toFixed(1)} pts) but carries greater execution/fixed-cost exposure at current volume`
        : `lower estimated ROI (${roiDiff.toFixed(1)} pts vs leading option)`;
    return `${alt.name}: ${capText}; ${roiNote}.`;
  });

  const topCountry = countryRows[0];
  const indiaRow = countryRows.find((r) => r.country.id === 'india');

  const keyRisks: string[] = [];
  if (isExportOnly) {
    keyRisks.push(
      'Customs classification & tariff variance: Incorrect 8-digit HS code or Certificate of Origin errors can alter landed duties significantly.',
      'Product certification lead time: Mandatory Indian approvals (where applicable, e.g., BIS CRS / WPC wireless ETA) must clear before shipment.',
      'Distributor margin & FX exposure: Channel margins and INR/origin-currency shifts affect final retail competitiveness.'
    );
  } else {
    keyRisks.push(
      'Regulatory & FEMA compliance risk: FDI routes, FMV pricing, 60-day share allotment, and 30-day FC-GPR deadlines require licensed CA/CS oversight.',
      'Foreign document delays: Apostilled parent certificates, board resolutions, and director KYC are frequent setup bottlenecks.',
      'Demand vs fixed-cost risk: Building plant capacity before validating break-even demand locks capital in fixed overheads.'
    );
  }
  if (
    input.product.industryId === 'defence-manufacturing' ||
    input.product.industryId === 'pharmaceuticals'
  ) {
    keyRisks.unshift(
      'Sector-specific regulatory licensing & Government/brownfield FDI conditions may apply — engage specialist counsel early.'
    );
  }
  if (topCountry && indiaRow && topCountry.country.id !== 'india' && isManufacturingFocus) {
    keyRisks.push(
      `Under your current weights, ${topCountry.country.name} scores ${topCountry.weightedScore} vs India at ${indiaRow.weightedScore} — review regional alternatives transparently.`
    );
  }

  // Strictly objective- & product-specific document checklist (no irrelevant factory docs for pure exports!)
  const dynamicChecklist: string[] = [];
  if (isExportOnly) {
    dynamicChecklist.push(
      'Commercial Invoice & Detailed Packing List',
      'Bill of Lading (Sea) or Airway Bill (Air)',
      `Certificate of Origin (${input.company.originCountry} — verify preferential FTA format)`,
      'Indian Importer’s IEC (Import Export Code) & GST Registration',
      'Customs Bill of Entry & Product Specification Sheet',
      ...industry.certificationsRequired
    );
  } else if (input.objectives.includes('import-from-india') && !isManufacturingFocus) {
    dynamicChecklist.push(
      'Indian Supplier GST / IEC Export Credentials & Quality Certificates',
      'Commercial Export Invoice, Packing List & Shipping Bill',
      'Certificate of Origin & Destination-Country Import Compliance',
      'Master Supply & Quality Assurance Agreement'
    );
  } else {
    dynamicChecklist.push(
      'Parent Company Certificate of Incorporation & Constitutional Documents (Apostilled)',
      'Board Resolution authorising India entry & signatory authority',
      'Director & Signatory Passports, Address Proof & Beneficial Ownership Declaration (LBC)',
      'Source-of-Funds Evidence for AD Category-I bank KYC',
      ...industry.certificationsRequired
    );
    if (isManufacturingFocus) {
      dynamicChecklist.push(
        'Industrial site lease / MOU & State Pollution Control consent feasibility',
        'Machinery list with HS codes (check EPCG / capital-goods duty rules)'
      );
    }
    if (market.somUsd > 0) {
      dynamicChecklist.push('FMV Valuation Certificate (CA / SEBI Merchant Banker) prior to share issuance');
    }
  }

  const regulatoryFlags: string[] = [
    `Provisional HS / SAC hint: ${industry.hsChapterHint} — verify exact 8-digit tariff classification.`,
    tradeAgreementNote,
  ];
  if (!isExportOnly) {
    regulatoryFlags.push(
      'Confirm Land Border Country (LBC) beneficial-ownership disclosure rules and DTAA provisions with independent counsel.'
    );
  }

  const recommendedNextActions: string[] = isExportOnly
    ? [
        'Verify exact 8-digit HS tariff, SWS, and BIS/WPC product certifications before shipping.',
        'Explore the Detailed Feasibility Engine below to compare Export vs Hybrid Assembly.',
        'Consult an independent Indian customs / tax advisor via Yaha CA Aayega.',
      ]
    : [
        'Validate provisional sector licensing, duty, and state incentives with local professionals.',
        'Adjust break-even & demand assumptions in the Detailed Feasibility Engine.',
        'Connect with an independent CA/CS via Yaha CA Aayega before incorporation.',
      ];

  return {
    headline: `Recommended Entry Strategy: ${winner.name.replace(/^Scenario [ABC] — /, '')}`,
    recommendedStrategyLabel: winner.name,
    confidenceLevel:
      missingDataNotices.length >= 4
        ? 'Preliminary — Low (Missing Inputs)'
        : 'Preliminary — Moderate',
    whyRecommended,
    whyAlternativesLessSuitable,
    keyRisks,
    missingDataNotices,
    dynamicChecklist,
    recommendedNextActions,
    regulatoryFlags,
    tradeAgreementNote,
    certifications: industry.certificationsRequired,
    localVsImportedNote: industry.localVsImportedNote,
  };
}
