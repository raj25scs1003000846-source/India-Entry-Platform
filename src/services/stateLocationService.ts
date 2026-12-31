import type { AssessmentInput } from '../types/assessment';
import { INDIAN_STATES_DATA, type IndianStateProfile } from '../data/indianStatesData';
import type { StrategyFinancials } from './financialCalculationService';

export interface StateEvaluationRow {
  state: IndianStateProfile;
  rank: number;
  suitabilityScore: number;
  isAiRecommended: boolean;
  isUserPreferred: boolean;
  isUserOverride: boolean;
  estimatedSetupCostUsd: number;
  estimatedAnnualOpexUsd: number;
  estimatedLandCostUsd: number;
  estimatedIncentiveSavingsUsd: number;
  estimatedRoiPct: number;
  estimatedBreakEvenUnits: number | null;
  industryFitNote: string;
}

export interface StateOverrideComparison {
  aiRecommended: StateEvaluationRow;
  comparedState: StateEvaluationRow;
  deltaSetupCostUsd: number;
  deltaOpexUsd: number;
  deltaRoiPts: number;
  summaryText: string;
  advantagesOfChoice: string[];
  disadvantagesOfChoice: string[];
}

/**
 * Evaluates Indian states dynamically based on industry, objectives,
 * manufacturing vs asset-light footprint, and user location preferences.
 * Illustrative provisional benchmarks — NEVER represented as live official quotes.
 */
export function evaluateIndianStates(
  input: AssessmentInput,
  baseScenario: StrategyFinancials
): StateEvaluationRow[] {
  const industryId = input.product.industryId;
  const isMfg =
    input.objectives.includes('manufacture-in-india') ||
    input.objectives.includes('assembly-operations') ||
    input.objectives.includes('hybrid-strategy') ||
    input.objectives.includes('contract-manufacturing') ||
    input.operations.needsManufacturingFacility;

  const isTechOrService =
    industryId === 'it-software' ||
    industryId === 'ai-saas' ||
    input.objectives.includes('rd-centre') ||
    input.objectives.includes('service-business');

  const isPortHeavy =
    input.objectives.includes('export-to-india') ||
    input.objectives.includes('import-from-india') ||
    input.locationPreferences.portProximityRequired;

  const baseLand = Math.max(
    input.costs.indiaLandAndInfraUsd,
    baseScenario.initialCapexUsd * 0.42
  );
  const baseOtherCapex = Math.max(0, baseScenario.initialCapexUsd - baseLand);

  const rawRows = INDIAN_STATES_DATA.map((st) => {
    const s = st.scores;
    const industryBonus = st.strongIndustries.includes(industryId) ? 10 : 0;

    let baseScore = 0;
    if (isTechOrService && !isMfg) {
      baseScore =
        s.skilledWorkforce * 0.30 +
        s.industrialInfrastructure * 0.16 +
        s.marketDemandProximity * 0.14 +
        s.regulatoryEase * 0.12 +
        s.incentivesAndPolicy * 0.10 +
        s.portAndAirportAccess * 0.08 +
        s.landAvailabilityAndCost * 0.05 +
        s.labourCostAdvantage * 0.05;
    } else if (isMfg) {
      baseScore =
        s.industrialInfrastructure * 0.14 +
        s.supplierEcosystem * 0.14 +
        s.landAvailabilityAndCost * 0.12 +
        s.electricityCostAndReliability * 0.11 +
        s.labourCostAdvantage * 0.10 +
        s.skilledWorkforce * 0.09 +
        s.logisticsAndConnectivity * 0.10 +
        s.incentivesAndPolicy * 0.10 +
        s.regulatoryEase * 0.05 +
        s.portAndAirportAccess * (isPortHeavy ? 0.09 : 0.05);
    } else {
      // Import/distribution/commercial
      baseScore =
        s.marketDemandProximity * 0.22 +
        s.portAndAirportAccess * 0.22 +
        s.logisticsAndConnectivity * 0.18 +
        s.regulatoryEase * 0.12 +
        s.supplierEcosystem * 0.10 +
        s.industrialInfrastructure * 0.08 +
        s.labourCostAdvantage * 0.08;
    }

    // Weight adjustments for user's stated priorities
    if (input.locationPreferences.airportProximityRequired) {
      baseScore += (s.portAndAirportAccess - 70) * 0.08;
    }
    if (input.locationPreferences.supplierProximityRequired) {
      baseScore += (s.supplierEcosystem - 70) * 0.08;
    }
    if (input.locationPreferences.customerProximityRequired) {
      baseScore += (s.marketDemandProximity - 70) * 0.08;
    }
    if (input.locationPreferences.labourPriority === 'Cost') {
      baseScore += (s.labourCostAdvantage - 70) * 0.10;
    } else if (input.locationPreferences.labourPriority === 'Skill') {
      baseScore += (s.skilledWorkforce - 70) * 0.10;
    }
    if (input.locationPreferences.incentivePriority === 'High') {
      baseScore += (s.incentivesAndPolicy - 70) * 0.08;
    }

    const suitabilityScore = Math.min(
      98,
      Math.max(42, Number((baseScore + industryBonus).toFixed(1)))
    );

    const estimatedLandCostUsd = isMfg
      ? baseLand * st.landCapexMultiplier
      : baseLand * 0.25 * st.landCapexMultiplier;

    const estimatedIncentiveSavingsUsd = isMfg
      ? (estimatedLandCostUsd + baseOtherCapex) * (st.incentiveOffsetPctHint / 100)
      : baseScenario.annualFixedOpexUsd * (st.incentiveOffsetPctHint / 200);

    const estimatedSetupCostUsd = Math.max(
      15000,
      Math.round(
        estimatedLandCostUsd +
          baseOtherCapex +
          baseScenario.workingCapitalUsd * (0.9 + st.logisticsMultiplier * 0.1) -
          (isMfg ? estimatedIncentiveSavingsUsd * 0.4 : 0)
      )
    );

    const estimatedAnnualOpexUsd = Math.round(
      baseScenario.annualFixedOpexUsd *
        (0.42 * st.labourOpexMultiplier +
          0.22 * st.powerOpexMultiplier +
          0.36 * st.logisticsMultiplier)
    );

    const annualContribution =
      baseScenario.contributionPerUnitUsd *
      Math.max(1, input.product.expectedAnnualSalesUnits);
    const estOperatingProfit = annualContribution - estimatedAnnualOpexUsd;
    const estimatedRoiPct =
      estimatedSetupCostUsd > 0
        ? Number(((estOperatingProfit / estimatedSetupCostUsd) * 100).toFixed(1))
        : 0;
    const estimatedBreakEvenUnits =
      baseScenario.contributionPerUnitUsd > 0
        ? Math.ceil(estimatedAnnualOpexUsd / baseScenario.contributionPerUnitUsd)
        : null;

    const isUserPreferred = input.locationPreferences.preferredStates.includes(st.id);

    return {
      state: st,
      rank: 0,
      suitabilityScore,
      isAiRecommended: false,
      isUserPreferred,
      isUserOverride: input.locationPreferences.selectedOverrideStateId === st.id,
      estimatedSetupCostUsd,
      estimatedAnnualOpexUsd,
      estimatedLandCostUsd: Math.round(estimatedLandCostUsd),
      estimatedIncentiveSavingsUsd: Math.round(estimatedIncentiveSavingsUsd),
      estimatedRoiPct,
      estimatedBreakEvenUnits,
      industryFitNote: st.strongIndustries.includes(industryId)
        ? `Strong established cluster for ${input.product.productCategory}`
        : `General industrial base — verify supplier depth for ${input.product.productCategory}`,
    };
  });

  rawRows.sort((a, b) => b.suitabilityScore - a.suitabilityScore);
  return rawRows.map((row, idx) => ({
    ...row,
    rank: idx + 1,
    isAiRecommended: idx === 0,
  }));
}

export function compareTwoStates(
  aiRecommended: StateEvaluationRow,
  comparedState: StateEvaluationRow
): StateOverrideComparison {
  const deltaSetupCostUsd = comparedState.estimatedSetupCostUsd - aiRecommended.estimatedSetupCostUsd;
  const deltaOpexUsd = comparedState.estimatedAnnualOpexUsd - aiRecommended.estimatedAnnualOpexUsd;
  const deltaRoiPts = Number((comparedState.estimatedRoiPct - aiRecommended.estimatedRoiPct).toFixed(1));

  if (aiRecommended.state.id === comparedState.state.id) {
    return {
      aiRecommended,
      comparedState,
      deltaSetupCostUsd: 0,
      deltaOpexUsd: 0,
      deltaRoiPts: 0,
      summaryText: `${aiRecommended.state.name} is both the highest-scoring AI recommendation and your active location.`,
      advantagesOfChoice: aiRecommended.state.strengths,
      disadvantagesOfChoice: aiRecommended.state.tradeoffs,
    };
  }

  const adv: string[] = [...comparedState.state.strengths];
  const disadv: string[] = [...comparedState.state.tradeoffs];

  if (deltaSetupCostUsd < 0) {
    adv.unshift(
      `Indicatively saves ~$${Math.abs(deltaSetupCostUsd).toLocaleString()} in upfront setup/land cost vs ${aiRecommended.state.name}.`
    );
  } else {
    disadv.unshift(
      `Indicatively requires ~$${deltaSetupCostUsd.toLocaleString()} higher setup/land cost vs ${aiRecommended.state.name}.`
    );
  }

  if (comparedState.state.scores.labourCostAdvantage > aiRecommended.state.scores.labourCostAdvantage) {
    adv.push('Lower indicative wage cost profile than the top-ranked state.');
  }
  if (comparedState.state.scores.supplierEcosystem < aiRecommended.state.scores.supplierEcosystem - 10) {
    disadv.push('Less dense tier-1 supplier ecosystem — factor extra component lead times and inbound freight.');
  }
  if (comparedState.state.scores.portAndAirportAccess < aiRecommended.state.scores.portAndAirportAccess - 12) {
    disadv.push('Longer distance to major container seaports / international air cargo gateways.');
  }

  return {
    aiRecommended,
    comparedState,
    deltaSetupCostUsd,
    deltaOpexUsd,
    deltaRoiPts,
    summaryText: `Choosing ${comparedState.state.name} over ${aiRecommended.state.name} shifts estimated setup cost by ${deltaSetupCostUsd >= 0 ? '+' : ''}$${deltaSetupCostUsd.toLocaleString()} and annual fixed OPEX by ${deltaOpexUsd >= 0 ? '+' : ''}$${deltaOpexUsd.toLocaleString()} (indicative ROI delta: ${deltaRoiPts >= 0 ? '+' : ''}${deltaRoiPts} pts).`,
    advantagesOfChoice: adv.slice(0, 4),
    disadvantagesOfChoice: disadv.slice(0, 4),
  };
}
