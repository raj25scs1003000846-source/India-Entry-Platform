import { jsPDF } from 'jspdf';
import type { AssessmentInput } from '../types/assessment';
import {
  FX_REFERENCE_DATE,
  INDUSTRY_PROFILES,
  RAG_KNOWLEDGE_SOURCES_REGISTRY,
} from '../data/intelligenceData';
import {
  formatMoney,
  type FinancingProjection,
  type MarketFeasibilityResult,
  type StrategyComparisonResult,
} from './financialCalculationService';
import type { CountryComparisonRow } from './countryComparisonService';
import type { AIRecommendationReport } from './aiRecommendationService';

interface PdfPayload {
  input: AssessmentInput;
  market: MarketFeasibilityResult;
  strategy: StrategyComparisonResult;
  projection: FinancingProjection;
  countryRows: CountryComparisonRow[];
  aiReport: AIRecommendationReport;
  mode: 'executive' | 'full';
}

const NAVY: [number, number, number] = [16, 43, 70];
const GOLD: [number, number, number] = [198, 154, 85];
const SLATE: [number, number, number] = [71, 84, 103];
const LIGHT_BG: [number, number, number] = [247, 244, 237];

export function downloadFeasibilityPdf(payload: PdfPayload): void {
  const { input, market, strategy, projection, countryRows, aiReport, mode } = payload;
  const currency = input.company.reportingCurrency;
  const industry =
    INDUSTRY_PROFILES.find((p) => p.id === input.product.industryId) ||
    INDUSTRY_PROFILES[INDUSTRY_PROFILES.length - 1];

  const winner =
    strategy.recommendedId === 'import'
      ? strategy.importScenario
      : strategy.recommendedId === 'manufacture'
      ? strategy.manufactureScenario
      : strategy.hybridScenario;

  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();
  const margin = 16;
  const contentW = pageW - margin * 2;
  let y = 22;

  const addFooter = (pageNum: number) => {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(130, 138, 150);
    doc.text(
      `India Entry Platform  •  Illustrative Feasibility Prototype (Not Legal/Customs Advice)  •  Page ${pageNum}`,
      margin,
      pageH - 9
    );
    doc.text(currency, pageW - margin, pageH - 9, { align: 'right' });
  };

  const ensureSpace = (needed: number) => {
    if (y + needed > pageH - 18) {
      doc.addPage();
      y = 20;
    }
  };

  const sectionTitle = (num: string, title: string) => {
    ensureSpace(16);
    doc.setDrawColor(...GOLD);
    doc.setLineWidth(0.5);
    doc.line(margin, y, margin + 10, y);
    y += 5;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.setTextColor(...NAVY);
    doc.text(`${num}. ${title}`, margin, y);
    y += 6.5;
  };

  const bodyText = (text: string, maxW = contentW, size = 9.5) => {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(size);
    doc.setTextColor(...SLATE);
    const lines = doc.splitTextToSize(text, maxW);
    ensureSpace(lines.length * 4.5 + 3);
    doc.text(lines, margin, y);
    y += lines.length * 4.5 + 2.5;
  };

  // --- HEADER BANNER ---
  doc.setFillColor(...NAVY);
  doc.rect(0, 0, pageW, 38, 'F');
  doc.setFillColor(...GOLD);
  doc.rect(0, 38, pageW, 1.4, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.setTextColor(255, 255, 255);
  doc.text('INDIA ENTRY PLATFORM', margin, 17);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10.5);
  doc.setTextColor(217, 182, 122);
  doc.text(
    mode === 'executive'
      ? 'Executive Feasibility Summary'
      : 'Full Business Feasibility & Market Entry Report',
    margin,
    24.5
  );

  doc.setFontSize(8.5);
  doc.setTextColor(203, 213, 225);
  doc.text(
    `Generated: ${new Date().toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    })}  •  Origin: ${input.company.originCountry}  •  Currency: ${currency}`,
    margin,
    32
  );

  y = 48;

  // --- 1. EXECUTIVE SUMMARY ---
  sectionTitle('1', 'Executive Summary');
  doc.setFillColor(...LIGHT_BG);
  doc.roundedRect(margin, y, contentW, 24, 2, 2, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(...NAVY);
  doc.text(aiReport.headline, margin + 4, y + 7);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(...SLATE);
  doc.text(
    `Industry: ${industry.name}  |  Products: ${input.products.map((p) => p.name).slice(0, 3).join(', ')}  |  Models: ${input.selectedBusinessModels.slice(0, 3).join(', ')}`,
    margin + 4,
    y + 13.5
  );
  doc.text(
    `Initial Capital: ${formatMoney(winner.totalUpfrontCapitalUsd, currency, true)}   |   Unit Cost: ${formatMoney(winner.unitLandedOrVariableCostUsd, currency)}   |   Break-Even: ${winner.breakEvenUnits ? winner.breakEvenUnits.toLocaleString() + ' units' : 'N/A'}   |   Est. ROI: ${winner.roiPct.toFixed(1)}%`,
    margin + 4,
    y + 19.5
  );
  y += 31;

  bodyText(strategy.recommendationReason);

  // --- 2. MARKET OPPORTUNITY ---
  sectionTitle('2', 'Indian Market Opportunity (TAM / SAM / SOM)');
  bodyText(
    `Estimated TAM: ${formatMoney(market.tamUsd, currency, true)}  |  SAM: ${formatMoney(market.samUsd, currency, true)}  |  SOM: ${formatMoney(market.somUsd, currency, true)}  |  Growth Assumption (CAGR): ${input.market.annualGrowthPct}%`
  );
  // Crisp embedded horizontal forecast bar chart
  const maxTam = Math.max(...market.forecasts.map((f) => f.tamUsd), 1);
  market.forecasts.forEach((f) => {
    ensureSpace(8);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(...NAVY);
    doc.text(f.label, margin, y + 3.5);
    const barW = Math.max(4, (f.tamUsd / maxTam) * (contentW - 55));
    doc.setFillColor(...NAVY);
    doc.rect(margin + 24, y, barW, 4.5, 'F');
    doc.setTextColor(...SLATE);
    doc.text(formatMoney(f.tamUsd, currency, true), margin + 27 + barW, y + 3.5);
    y += 7;
  });
  y += 3;

  // --- 3. STRATEGY COMPARISON ---
  sectionTitle('3', 'Import vs. Manufacture vs. Hybrid Comparison');
  const scenarios = [
    strategy.importScenario,
    strategy.manufactureScenario,
    strategy.hybridScenario,
  ];
  scenarios.forEach((s) => {
    ensureSpace(14);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(...NAVY);
    doc.text(
      `${s.name}${s.id === strategy.recommendedId ? '  [LEADING FIT]' : ''}`,
      margin,
      y + 3
    );
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(...SLATE);
    doc.text(
      `Upfront Capital: ${formatMoney(s.totalUpfrontCapitalUsd, currency, true)}   |   Unit Cost: ${formatMoney(s.unitLandedOrVariableCostUsd, currency)}   |   Margin: ${s.contributionMarginPct.toFixed(1)}%   |   Annual Net Cash: ${formatMoney(s.netCashFlowAnnualUsd, currency, true)}`,
      margin,
      y + 8
    );
    y += 12.5;
  });

  // --- 4. CUSTOMS & LOGISTICS ---
  sectionTitle('4', 'Customs, Import Duties & Landed Cost (Provisional)');
  bodyText(
    `Provisional HS / SAC Hint: ${industry.hsChapterHint}  |  BCD: ${input.costs.customsDutyPct}%  |  SWS: ${input.costs.swsPct ?? 10}% of BCD  |  IGST (ITC Ref.): ${input.costs.igstPct}%`
  );
  bodyText(`Origin / Trade Agreement Note: ${aiReport.tradeAgreementNote}`);

  if (mode === 'full') {
    // --- 5. BREAK-EVEN & FINANCIAL PROJECTIONS ---
    sectionTitle('5', 'Break-Even & Profitability Scenarios');
    projection.scenarios.forEach((sc) => {
      ensureSpace(9);
      doc.setFontSize(8.5);
      doc.setTextColor(...SLATE);
      doc.text(
        `${sc.label} (${sc.units.toLocaleString()} units): Revenue ${formatMoney(sc.revenueUsd, currency, true)} | Op. Profit ${formatMoney(sc.operatingProfitUsd, currency, true)} | BE ${sc.breakEvenUnits ? sc.breakEvenUnits.toLocaleString() : 'N/A'} units | ROI ${sc.roiPct.toFixed(1)}%`,
        margin,
        y + 3
      );
      y += 6.5;
    });
    y += 2;
    bodyText(
      `Financing Split: Equity ${formatMoney(projection.equityRequiredUsd, currency, true)} (${input.financing.equitySharePct}%) | Debt ${formatMoney(projection.debtRequiredUsd, currency, true)} | Est. Monthly Debt Service ${formatMoney(projection.monthlyDebtServiceUsd, currency)}`
    );

    // --- 6. COUNTRY BENCHMARKING ---
    sectionTitle('6', 'International Country Benchmarking (Weighted)');
    const topRows = countryRows.slice(0, 7);
    topRows.forEach((r) => {
      ensureSpace(7.5);
      doc.setFontSize(8.5);
      doc.setTextColor(...NAVY);
      doc.text(`#${r.rank} ${r.country.name}`, margin, y + 3.2);
      const bw = Math.max(4, (r.weightedScore / 100) * (contentW - 68));
      doc.setFillColor(...(r.country.id === 'india' ? NAVY : GOLD));
      doc.rect(margin + 32, y, bw, 4, 'F');
      doc.text(`${r.weightedScore}/100`, margin + 35 + bw, y + 3.2);
      y += 6.8;
    });
    y += 3;

    // --- 7. HUBS & INCENTIVES ---
    sectionTitle('7', 'Recommended Indian Hubs & Provisional Incentives');
    industry.recommendedHubs.forEach((h) => {
      bodyText(`${h.city} (${h.region}) — Fit ${h.fitScore}/100: ${h.reason}`, contentW, 8.8);
    });
    if (industry.incentivePlaceholder.length > 0) {
      industry.incentivePlaceholder.forEach((inc) => {
        bodyText(
          `${inc.schemeName} (${inc.authority}): ${inc.benefitSummary} [Status: Pending Official Verification]`,
          contentW,
          8.5
        );
      });
    }

    // --- 8. DOCUMENTATION CHECKLIST ---
    sectionTitle('8', 'Product & Objective-Specific Documentation Checklist');
    aiReport.dynamicChecklist.forEach((d) => {
      bodyText(`• ${d}`, contentW, 8.7);
    });

    // --- 9. RISKS & SOURCES ---
    sectionTitle('9', 'Key Risks, Limitations & Reference Sources');
    aiReport.keyRisks.forEach((rk) => bodyText(`• ${rk}`, contentW, 8.7));
    bodyText(`FX Reference: ${FX_REFERENCE_DATE}`, contentW, 8.2);
    bodyText(
      `Knowledge Sources (Architecture Ready, Not Live API): ${RAG_KNOWLEDGE_SOURCES_REGISTRY.map((s) => s.authority).join('; ')}`,
      contentW,
      8.0
    );
  } else {
    sectionTitle('5', 'Key Risks & Recommended Next Steps');
    aiReport.keyRisks.forEach((rk) => bodyText(`• ${rk}`, contentW, 8.7));
    aiReport.recommendedNextActions.forEach((na) => bodyText(`→ ${na}`, contentW, 8.7));
  }

  // Add page numbers across all pages
  const totalPages = doc.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    addFooter(i);
  }

  const slug = (input.product.productName || industry.name)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 32);
  doc.save(
    `india-entry-${mode === 'executive' ? 'executive-summary' : 'full-feasibility'}-${slug || 'report'}.pdf`
  );
}
