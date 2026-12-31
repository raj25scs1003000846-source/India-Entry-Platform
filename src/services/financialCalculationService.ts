import type {
  AssessmentInput,
  CurrencyCode,
} from '../types/assessment';
import { FX_RATES } from '../data/intelligenceData';

export function formatMoney(amountUsd: number, currency: CurrencyCode, compact = false): string {
  const fx = FX_RATES[currency] || FX_RATES.USD;
  const converted = amountUsd * fx.ratePerUsd;
  const abs = Math.abs(converted);
  const sign = converted < 0 ? '-' : '';

  if (compact) {
    if (abs >= 1_000_000_000) return `${sign}${fx.symbol}${(abs / 1_000_000_000).toFixed(2)}B`;
    if (abs >= 1_000_000) return `${sign}${fx.symbol}${(abs / 1_000_000).toFixed(2)}M`;
    if (abs >= 1_000) return `${sign}${fx.symbol}${(abs / 1_000).toFixed(1)}K`;
  }

  return `${sign}${fx.symbol}${Math.round(abs).toLocaleString('en-US')}`;
}

export interface MarketFeasibilityResult {
  tamUsd: number;
  samUsd: number;
  somUsd: number;
  estimatedCustomers: number;
  expectedAnnualRevenueUsd: number;
  forecasts: {
    label: string;
    year: number;
    tamUsd: number;
    samUsd: number;
    somUsd: number;
  }[];
}

export function calculateMarketFeasibility(input: AssessmentInput): MarketFeasibilityResult {
  const tamUsd = Math.max(1_000_000, input.market.tamUsdMillions * 1_000_000);
  const samUsd = tamUsd * (Math.min(100, Math.max(1, input.market.samSharePct)) / 100);
  const somUsd = samUsd * (Math.min(100, Math.max(0.1, input.market.somSharePct)) / 100);
  const growth = Math.max(-20, Math.min(60, input.market.annualGrowthPct)) / 100;
  const aov = Math.max(1, input.market.avgOrderValueUsd || input.product.sellingPriceUsd || 100);
  const estimatedCustomers = Math.round(somUsd / aov);
  const expectedAnnualRevenueUsd =
    Math.max(0, input.product.sellingPriceUsd) * Math.max(0, input.product.expectedAnnualSalesUnits);

  const horizons = [
    { label: 'Current', year: 0 },
    { label: '3-Year', year: 3 },
    { label: '5-Year', year: 5 },
    { label: '10-Year', year: 10 },
  ];

  const forecasts = horizons.map((h) => {
    const mult = Math.pow(1 + growth, h.year);
    return {
      label: h.label,
      year: h.year,
      tamUsd: tamUsd * mult,
      samUsd: samUsd * mult,
      somUsd: somUsd * mult,
    };
  });

  return {
    tamUsd,
    samUsd,
    somUsd,
    estimatedCustomers,
    expectedAnnualRevenueUsd,
    forecasts,
  };
}

export interface StrategyFinancials {
  id: 'import' | 'manufacture' | 'hybrid';
  name: string;
  subtitle: string;
  initialCapexUsd: number;
  workingCapitalUsd: number;
  totalUpfrontCapitalUsd: number;
  unitLandedOrVariableCostUsd: number;
  sellingPriceUsd: number;
  contributionPerUnitUsd: number;
  contributionMarginPct: number;
  annualFixedOpexUsd: number;
  annualRevenueUsd: number;
  annualVariableCostUsd: number;
  grossProfitUsd: number;
  operatingProfitUsd: number;
  taxExpenseUsd: number;
  netCashFlowAnnualUsd: number;
  breakEvenUnits: number | null;
  breakEvenRevenueUsd: number | null;
  breakEvenFeasible: boolean;
  paybackYears: number | null;
  roiPct: number;
  costBreakdown: { label: string; valueUsd: number; color: string }[];
  lineItems: { label: string; valueUsd: number; note: string }[];
}

export interface StrategyComparisonResult {
  importScenario: StrategyFinancials;
  manufactureScenario: StrategyFinancials;
  hybridScenario: StrategyFinancials;
  recommendedId: 'import' | 'manufacture' | 'hybrid';
  recommendationReason: string;
  volumeUnits: number;
}

export function calculateImportVsManufactureVsHybrid(
  input: AssessmentInput
): StrategyComparisonResult {
  const units = Math.max(1, input.product.expectedAnnualSalesUnits || 1);
  const price = Math.max(1, input.product.sellingPriceUsd || 1);
  const c = input.costs;
  const f = input.financing;
  const wcMonths = Math.max(1, Math.min(12, f.workingCapitalMonths || 3));
  const taxRate = Math.max(0, Math.min(45, c.corporateTaxPct)) / 100;

  // --- SCENARIO A: IMPORT FINISHED PRODUCTS ---
  const overseasCost = Math.max(1, c.unitManufacturingCostOverseasUsd);
  const freightIns = overseasCost * (c.freightAndInsurancePct / 100);
  const cifValue = overseasCost + freightIns;
  const customsDuty = cifValue * (c.customsDutyPct / 100);
  const swsCharge = customsDuty * ((c.swsPct ?? 10) / 100);
  const totalNonRecoverableDuty = customsDuty + swsCharge;
  const assessableWithDuty = cifValue + totalNonRecoverableDuty;
  // IGST is typically creditable as ITC for GST-registered B2B importers; model friction for B2C
  const igstTotal = assessableWithDuty * (c.igstPct / 100);
  const effectiveIgstLeakage =
    input.product.customerSegment === 'B2C' ? igstTotal * 0.2 : 0;
  const portClearance = c.portClearancePerUnitUsd;
  const domLogistics = c.domesticLogisticsPerUnitUsd;
  const distMargin = price * (c.distributorMarginPct / 100);

  const importUnitCost =
    overseasCost +
    freightIns +
    totalNonRecoverableDuty +
    effectiveIgstLeakage +
    portClearance +
    domLogistics +
    distMargin;

  const importFixedOpex = Math.max(45_000, units * 2.5 + 85_000); // compliance, warehousing lease, distribution ops
  const importCapex = 65_000; // WOS / distribution setup + initial registration & IT
  const importWc = ((importUnitCost * units + importFixedOpex) / 12) * wcMonths;
  const importTotalCap = importCapex + importWc;
  const importContrib = price - importUnitCost;
  const importRevenue = price * units;
  const importVarTotal = importUnitCost * units;
  const importGross = importRevenue - importVarTotal;
  const importOpProfit = importGross - importFixedOpex;
  const importTax = importOpProfit > 0 ? importOpProfit * taxRate : 0;
  const importNetCash = importOpProfit - importTax;
  const importBeUnits = importContrib > 0 ? Math.ceil(importFixedOpex / importContrib) : null;

  const importScenario: StrategyFinancials = {
    id: 'import',
    name: 'Scenario A — Import Finished Products',
    subtitle: 'Asset-light entry via direct shipping, customs clearance & local distribution',
    initialCapexUsd: importCapex,
    workingCapitalUsd: importWc,
    totalUpfrontCapitalUsd: importTotalCap,
    unitLandedOrVariableCostUsd: importUnitCost,
    sellingPriceUsd: price,
    contributionPerUnitUsd: importContrib,
    contributionMarginPct: (importContrib / price) * 100,
    annualFixedOpexUsd: importFixedOpex,
    annualRevenueUsd: importRevenue,
    annualVariableCostUsd: importVarTotal,
    grossProfitUsd: importGross,
    operatingProfitUsd: importOpProfit,
    taxExpenseUsd: importTax,
    netCashFlowAnnualUsd: importNetCash,
    breakEvenUnits: importBeUnits,
    breakEvenRevenueUsd: importBeUnits !== null ? importBeUnits * price : null,
    breakEvenFeasible: importBeUnits !== null && importBeUnits <= units * 1.5,
    paybackYears: importNetCash > 0 ? importTotalCap / importNetCash : null,
    roiPct: importTotalCap > 0 ? (importNetCash / importTotalCap) * 100 : 0,
    costBreakdown: [
      { label: 'Overseas Mfg Cost', valueUsd: overseasCost, color: '#102B46' },
      { label: 'Freight & Insurance', valueUsd: freightIns, color: '#244D73' },
      { label: 'BCD + SWS & Tax Friction', valueUsd: totalNonRecoverableDuty + effectiveIgstLeakage, color: '#C69A55' },
      { label: 'Port & Logistics', valueUsd: portClearance + domLogistics, color: '#466A9A' },
      { label: 'Distributor Margin', valueUsd: distMargin, color: '#94A3B8' },
    ],
    lineItems: [
      { label: 'Overseas Manufacturing Cost / unit', valueUsd: overseasCost, note: 'Ex-factory origin cost' },
      { label: 'International Shipping & Marine Insurance / unit', valueUsd: freightIns, note: `${c.freightAndInsurancePct}% of ex-factory` },
      { label: 'Basic Customs Duty (BCD) — Provisional', valueUsd: customsDuty, note: `${c.customsDutyPct}% on CIF — verify 8-digit HS tariff` },
      { label: 'Social Welfare Surcharge (SWS) — Provisional', valueUsd: swsCharge, note: `${c.swsPct ?? 10}% of BCD where applicable` },
      { label: 'IGST (Input Tax Credit Ref.)', valueUsd: igstTotal, note: input.product.customerSegment === 'B2C' ? `${c.igstPct}% (20% friction modelled)` : `${c.igstPct}% typically recoverable via ITC` },
      { label: 'Port Handling & Customs Clearance / unit', valueUsd: portClearance, note: 'Illustrative brokerage & port fee' },
      { label: 'Domestic Logistics / unit', valueUsd: domLogistics, note: 'Inland freight to warehouse/buyer' },
      { label: 'Distributor / Channel Margin / unit', valueUsd: distMargin, note: `${c.distributorMarginPct}% of selling price` },
      { label: 'Final Estimated Landed Cost / unit', valueUsd: importUnitCost, note: 'Excl. recoverable IGST ITC' },
    ],
  };

  // --- SCENARIO B: MANUFACTURE IN INDIA ---
  const mfgCapex = Math.max(0, c.indiaLandAndInfraUsd + c.indiaMachineryUsd);
  const incentiveBenefitFactor = 1 - Math.min(0.25, Math.max(0, c.incentiveOffsetPct) / 100);
  const mfgUnitCost = Math.max(1, c.indiaUnitVariableCostUsd) * incentiveBenefitFactor;
  const mfgFixedOpex = Math.max(50_000, c.indiaAnnualFixedOpexUsd);
  const mfgWc = ((mfgUnitCost * units + mfgFixedOpex) / 12) * wcMonths;
  const mfgTotalCap = mfgCapex + mfgWc;
  const mfgContrib = price - mfgUnitCost;
  const mfgRevenue = price * units;
  const mfgVarTotal = mfgUnitCost * units;
  const mfgGross = mfgRevenue - mfgVarTotal;
  const mfgOpProfit = mfgGross - mfgFixedOpex;
  const mfgTax = mfgOpProfit > 0 ? mfgOpProfit * taxRate : 0;
  const mfgNetCash = mfgOpProfit - mfgTax;
  const mfgBeUnits = mfgContrib > 0 ? Math.ceil(mfgFixedOpex / mfgContrib) : null;

  const manufactureScenario: StrategyFinancials = {
    id: 'manufacture',
    name: 'Scenario B — Manufacture in India',
    subtitle: 'Local factory setup with lower unit cost, full localization & higher upfront CAPEX',
    initialCapexUsd: mfgCapex,
    workingCapitalUsd: mfgWc,
    totalUpfrontCapitalUsd: mfgTotalCap,
    unitLandedOrVariableCostUsd: mfgUnitCost,
    sellingPriceUsd: price,
    contributionPerUnitUsd: mfgContrib,
    contributionMarginPct: (mfgContrib / price) * 100,
    annualFixedOpexUsd: mfgFixedOpex,
    annualRevenueUsd: mfgRevenue,
    annualVariableCostUsd: mfgVarTotal,
    grossProfitUsd: mfgGross,
    operatingProfitUsd: mfgOpProfit,
    taxExpenseUsd: mfgTax,
    netCashFlowAnnualUsd: mfgNetCash,
    breakEvenUnits: mfgBeUnits,
    breakEvenRevenueUsd: mfgBeUnits !== null ? mfgBeUnits * price : null,
    breakEvenFeasible: mfgBeUnits !== null && mfgBeUnits <= units * 1.35,
    paybackYears: mfgNetCash > 0 ? mfgTotalCap / mfgNetCash : null,
    roiPct: mfgTotalCap > 0 ? (mfgNetCash / mfgTotalCap) * 100 : 0,
    costBreakdown: [
      { label: 'Raw Materials', valueUsd: mfgUnitCost * 0.56, color: '#102B46' },
      { label: 'Direct Labour', valueUsd: mfgUnitCost * 0.16, color: '#244D73' },
      { label: 'Power & Utilities', valueUsd: mfgUnitCost * 0.12, color: '#C69A55' },
      { label: 'Packaging & Logistics', valueUsd: mfgUnitCost * 0.10, color: '#466A9A' },
      { label: 'Compliance & Maint.', valueUsd: mfgUnitCost * 0.06, color: '#94A3B8' },
    ],
    lineItems: [
      { label: 'Industrial Land & Facility Infra', valueUsd: c.indiaLandAndInfraUsd, note: 'One-time CAPEX (lease deposit / build)' },
      { label: 'Machinery & Plant Equipment', valueUsd: c.indiaMachineryUsd, note: 'Imported + domestic tooling' },
      { label: 'Variable Mfg Cost / unit', valueUsd: mfgUnitCost, note: `Net of ${c.incentiveOffsetPct}% provisional incentive offset` },
      { label: 'Annual Fixed Plant OPEX', valueUsd: mfgFixedOpex, note: 'Salaries, rent, power demand, licences, audit' },
      { label: 'Working Capital Buffer', valueUsd: mfgWc, note: `${wcMonths} months operating cycle` },
    ],
  };

  // --- SCENARIO C: HYBRID (IMPORT + LOCAL ASSEMBLY) ---
  const hybridCapex = mfgCapex * (Math.min(80, Math.max(15, c.hybridInitialCapexSharePct)) / 100);
  const hybridUnitCost = Math.max(1, c.hybridUnitVariableCostUsd);
  const hybridFixedOpex = Math.max(60_000, c.hybridAnnualFixedOpexUsd);
  const hybridWc = ((hybridUnitCost * units + hybridFixedOpex) / 12) * wcMonths;
  const hybridTotalCap = hybridCapex + hybridWc;
  const hybridContrib = price - hybridUnitCost;
  const hybridRevenue = price * units;
  const hybridVarTotal = hybridUnitCost * units;
  const hybridGross = hybridRevenue - hybridVarTotal;
  const hybridOpProfit = hybridGross - hybridFixedOpex;
  const hybridTax = hybridOpProfit > 0 ? hybridOpProfit * taxRate : 0;
  const hybridNetCash = hybridOpProfit - hybridTax;
  const hybridBeUnits = hybridContrib > 0 ? Math.ceil(hybridFixedOpex / hybridContrib) : null;

  const hybridScenario: StrategyFinancials = {
    id: 'hybrid',
    name: 'Scenario C — Hybrid (SKD / Phased)',
    subtitle: 'Import key modules initially, assemble locally & phase in Indian suppliers',
    initialCapexUsd: hybridCapex,
    workingCapitalUsd: hybridWc,
    totalUpfrontCapitalUsd: hybridTotalCap,
    unitLandedOrVariableCostUsd: hybridUnitCost,
    sellingPriceUsd: price,
    contributionPerUnitUsd: hybridContrib,
    contributionMarginPct: (hybridContrib / price) * 100,
    annualFixedOpexUsd: hybridFixedOpex,
    annualRevenueUsd: hybridRevenue,
    annualVariableCostUsd: hybridVarTotal,
    grossProfitUsd: hybridGross,
    operatingProfitUsd: hybridOpProfit,
    taxExpenseUsd: hybridTax,
    netCashFlowAnnualUsd: hybridNetCash,
    breakEvenUnits: hybridBeUnits,
    breakEvenRevenueUsd: hybridBeUnits !== null ? hybridBeUnits * price : null,
    breakEvenFeasible: hybridBeUnits !== null && hybridBeUnits <= units * 1.4,
    paybackYears: hybridNetCash > 0 ? hybridTotalCap / hybridNetCash : null,
    roiPct: hybridTotalCap > 0 ? (hybridNetCash / hybridTotalCap) * 100 : 0,
    costBreakdown: [
      { label: 'Imported Key Modules', valueUsd: hybridUnitCost * 0.44, color: '#102B46' },
      { label: 'Local Components', valueUsd: hybridUnitCost * 0.24, color: '#244D73' },
      { label: 'Local Assembly & QC', valueUsd: hybridUnitCost * 0.14, color: '#C69A55' },
      { label: 'Freight & Duties', valueUsd: hybridUnitCost * 0.12, color: '#466A9A' },
      { label: 'Distribution', valueUsd: hybridUnitCost * 0.06, color: '#94A3B8' },
    ],
    lineItems: [
      { label: 'Phased Assembly CAPEX', valueUsd: hybridCapex, note: `${c.hybridInitialCapexSharePct}% of full plant investment` },
      { label: 'Blended Unit Cost / unit', valueUsd: hybridUnitCost, note: 'CKD/SKD imports + Indian components' },
      { label: 'Annual Fixed OPEX', valueUsd: hybridFixedOpex, note: 'Assembly line lease, QA team & compliance' },
      { label: 'Working Capital Buffer', valueUsd: hybridWc, note: `${wcMonths} months operating cycle` },
    ],
  };

  // --- UNBIASED DECISION ENGINE (respects capital availability, ROI & break-even!) ---
  const availableCap = Math.max(0, input.company.availableCapitalUsd || 0);
  const candidates = [importScenario, manufactureScenario, hybridScenario];

  const scored = candidates.map((s) => {
    const capPenalty =
      availableCap > 0 && s.totalUpfrontCapitalUsd > availableCap * 1.2 ? -35 : 0;
    const positiveCashScore = s.netCashFlowAnnualUsd > 0 ? 25 : -20;
    const roiScore = Math.max(-25, Math.min(40, s.roiPct * 0.7));
    const beScore =
      s.breakEvenUnits !== null && s.breakEvenUnits <= units
        ? 25
        : s.breakEvenUnits !== null && s.breakEvenUnits <= units * 1.3
        ? 10
        : -20;
    const paybackScore =
      s.paybackYears !== null && s.paybackYears <= 3.5
        ? 15
        : s.paybackYears !== null && s.paybackYears <= 6
        ? 6
        : -8;

    return {
      scenario: s,
      score: capPenalty + positiveCashScore + roiScore + beScore + paybackScore,
    };
  });

  scored.sort((a, b) => b.score - a.score);
  const winner = scored[0].scenario;

  let recommendationReason = '';
  if (winner.id === 'import') {
    recommendationReason =
      'At your current expected volume and capital budget, importing finished products avoids heavy fixed plant overheads and achieves faster capital efficiency while validating Indian demand.';
  } else if (winner.id === 'manufacture') {
    recommendationReason =
      'Your projected volume supports full local manufacturing fixed costs, unlocking stronger contribution margins per unit, insulation from finished-goods import duties, and solid payback.';
  } else {
    recommendationReason =
      'A phased Hybrid (SKD / local assembly) strategy balances lower upfront CAPEX against reduced unit costs compared to full imports — de-risking demand before committing to full factory buildout.';
  }

  return {
    importScenario,
    manufactureScenario,
    hybridScenario,
    recommendedId: winner.id,
    recommendationReason,
    volumeUnits: units,
  };
}

export interface ScenarioProjectionRow {
  label: 'Conservative' | 'Base Case' | 'Optimistic';
  units: number;
  revenueUsd: number;
  variableCostUsd: number;
  fixedCostUsd: number;
  operatingProfitUsd: number;
  netCashFlowUsd: number;
  breakEvenUnits: number | null;
  roiPct: number;
}

export interface FinancingProjection {
  totalCapitalRequiredUsd: number;
  equityRequiredUsd: number;
  debtRequiredUsd: number;
  annualInterestExpenseUsd: number;
  annualPrincipalPaymentUsd: number;
  totalAnnualDebtServiceUsd: number;
  monthlyDebtServiceUsd: number;
  cashRunwayMonths: number | null;
  yearlyCashFlow: {
    year: string;
    revenueUsd: number;
    operatingProfitUsd: number;
    netCashAfterDebtUsd: number;
    cumulativeUsd: number;
  }[];
  scenarios: ScenarioProjectionRow[];
}

export function calculateFinancingAndScenarios(
  input: AssessmentInput,
  chosen: StrategyFinancials
): FinancingProjection {
  const f = input.financing;
  const totalCapital = chosen.totalUpfrontCapitalUsd;
  const eqPct = Math.min(100, Math.max(10, f.equitySharePct)) / 100;
  const equityRequiredUsd = totalCapital * eqPct;
  const debtRequiredUsd = Math.max(0, totalCapital - equityRequiredUsd);
  const r = Math.max(0, Math.min(30, f.interestRatePct)) / 100;
  const n = Math.max(1, Math.min(15, f.repaymentYears));

  let annualDebtService = 0;
  if (debtRequiredUsd > 0) {
    if (r === 0) {
      annualDebtService = debtRequiredUsd / n;
    } else {
      annualDebtService =
        (debtRequiredUsd * (r * Math.pow(1 + r, n))) / (Math.pow(1 + r, n) - 1);
    }
  }
  const annualInterestExpenseUsd = debtRequiredUsd * r;
  const annualPrincipalPaymentUsd = Math.max(0, annualDebtService - annualInterestExpenseUsd);

  const monthlyBurn =
    chosen.netCashFlowAnnualUsd < 0
      ? Math.abs(chosen.netCashFlowAnnualUsd) / 12
      : chosen.annualFixedOpexUsd / 12;
  const cashReserve = Math.max(0, f.existingCashReserveUsd || input.company.availableCapitalUsd * 0.25);
  const cashRunwayMonths = monthlyBurn > 0 ? Math.round((cashReserve / monthlyBurn) * 10) / 10 : null;

  const baseUnits = Math.max(1, input.product.expectedAnnualSalesUnits);
  const taxRate = Math.max(0, Math.min(45, input.costs.corporateTaxPct)) / 100;

  const makeScenario = (
    label: 'Conservative' | 'Base Case' | 'Optimistic',
    volMult: number,
    priceMult: number
  ): ScenarioProjectionRow => {
    const units = Math.round(baseUnits * volMult);
    const price = chosen.sellingPriceUsd * priceMult;
    const revenueUsd = units * price;
    const variableCostUsd = units * chosen.unitLandedOrVariableCostUsd;
    const fixedCostUsd = chosen.annualFixedOpexUsd;
    const operatingProfitUsd = revenueUsd - variableCostUsd - fixedCostUsd;
    const tax = operatingProfitUsd > 0 ? operatingProfitUsd * taxRate : 0;
    const netCashFlowUsd = operatingProfitUsd - tax;
    const contrib = price - chosen.unitLandedOrVariableCostUsd;
    const breakEvenUnits = contrib > 0 ? Math.ceil(fixedCostUsd / contrib) : null;
    const roiPct = totalCapital > 0 ? (netCashFlowUsd / totalCapital) * 100 : 0;

    return {
      label,
      units,
      revenueUsd,
      variableCostUsd,
      fixedCostUsd,
      operatingProfitUsd,
      netCashFlowUsd,
      breakEvenUnits,
      roiPct,
    };
  };

  const growthRate = Math.max(0, Math.min(40, input.market.annualGrowthPct)) / 100;
  let cumulative = -equityRequiredUsd;
  const yearlyCashFlow = [1, 2, 3, 4, 5].map((yr) => {
    const ramp = yr === 1 ? 0.72 : yr === 2 ? 0.92 : Math.pow(1 + growthRate * 0.65, yr - 2);
    const rev = chosen.annualRevenueUsd * ramp;
    const varC = chosen.annualVariableCostUsd * ramp;
    const op = rev - varC - chosen.annualFixedOpexUsd;
    const tax = op > 0 ? op * taxRate : 0;
    const debtSvc = yr <= n ? annualDebtService : 0;
    const netAfterDebt = op - tax - debtSvc;
    cumulative += netAfterDebt;
    return {
      year: `Year ${yr}`,
      revenueUsd: rev,
      operatingProfitUsd: op,
      netCashAfterDebtUsd: netAfterDebt,
      cumulativeUsd: cumulative,
    };
  });

  return {
    totalCapitalRequiredUsd: totalCapital,
    equityRequiredUsd,
    debtRequiredUsd,
    annualInterestExpenseUsd,
    annualPrincipalPaymentUsd,
    totalAnnualDebtServiceUsd: annualDebtService,
    monthlyDebtServiceUsd: annualDebtService / 12,
    cashRunwayMonths,
    yearlyCashFlow,
    scenarios: [
      makeScenario('Conservative', 0.72, 0.95),
      makeScenario('Base Case', 1.0, 1.0),
      makeScenario('Optimistic', 1.28, 1.05),
    ],
  };
}
