import type {
  CountryPriorityPreset,
  CountryWeights,
} from '../types/assessment';
import {
  COUNTRY_BENCHMARKS,
  DEFAULT_COUNTRY_WEIGHTS,
  INDUSTRY_PROFILES,
  type CountryBenchmark,
} from '../data/intelligenceData';

export const PRIORITY_PRESETS: {
  id: CountryPriorityPreset;
  label: string;
  description: string;
  weights: Partial<CountryWeights>;
}[] = [
  {
    id: 'balanced',
    label: 'Balanced',
    description: 'Equal weighting across cost, talent, market & logistics',
    weights: DEFAULT_COUNTRY_WEIGHTS,
  },
  {
    id: 'lowest-cost',
    label: 'Lowest Mfg Cost',
    description: 'Prioritises labour, land, electricity & input duties',
    weights: {
      labourCost: 10,
      landCost: 9,
      electricityCost: 9,
      importExportDuties: 8,
      domesticMarketPotential: 4,
    },
  },
  {
    id: 'domestic-market',
    label: 'Largest Domestic Market',
    description: 'Prioritises end-market demand & local tariff insulation',
    weights: {
      domesticMarketPotential: 10,
      supplierEcosystem: 8,
      govIncentives: 8,
      labourCost: 5,
    },
  },
  {
    id: 'logistics',
    label: 'Best Export Logistics',
    description: 'Prioritises ports, FTAs, duties & infrastructure',
    weights: {
      internationalLogistics: 10,
      infrastructure: 10,
      importExportDuties: 9,
      regulatoryEase: 8,
    },
  },
  {
    id: 'supplier-ecosystem',
    label: 'Best Supplier Ecosystem',
    description: 'Prioritises tier-1/2 clusters, machinery & materials',
    weights: {
      supplierEcosystem: 10,
      machineryAvailability: 10,
      rawMaterialAvailability: 9,
      skilledWorkforce: 8,
    },
  },
  {
    id: 'lowest-capex',
    label: 'Lowest Initial CAPEX',
    description: 'Prioritises land cost, incentives, financing & regulatory ease',
    weights: {
      landCost: 10,
      govIncentives: 9,
      financingAvailability: 8,
      regulatoryEase: 9,
    },
  },
  {
    id: 'long-term-growth',
    label: 'Long-Term Growth',
    description: 'Prioritises skilled workforce, market size & incentives',
    weights: {
      domesticMarketPotential: 10,
      skilledWorkforce: 10,
      govIncentives: 8,
      infrastructure: 8,
    },
  },
];

export const WEIGHT_LABELS: { key: keyof CountryWeights; label: string }[] = [
  { key: 'labourCost', label: 'Labour Costs' },
  { key: 'skilledWorkforce', label: 'Skilled Workforce' },
  { key: 'landCost', label: 'Industrial Land Cost' },
  { key: 'electricityCost', label: 'Electricity Costs' },
  { key: 'machineryAvailability', label: 'Machinery Availability' },
  { key: 'rawMaterialAvailability', label: 'Raw Material Availability' },
  { key: 'supplierEcosystem', label: 'Supplier Ecosystem' },
  { key: 'infrastructure', label: 'Infrastructure' },
  { key: 'internationalLogistics', label: 'International Logistics' },
  { key: 'importExportDuties', label: 'Import / Export Duties' },
  { key: 'corporateTaxation', label: 'Corporate Taxation' },
  { key: 'govIncentives', label: 'Government Incentives' },
  { key: 'financingAvailability', label: 'Financing Availability' },
  { key: 'regulatoryEase', label: 'Regulatory Ease' },
  { key: 'domesticMarketPotential', label: 'Domestic Market Potential' },
];

export interface CountryComparisonRow {
  country: CountryBenchmark;
  adjustedScores: Record<keyof CountryWeights, number>;
  weightedScore: number;
  rank: number;
  isTop: boolean;
}

export function compareCountries(
  industryId: string,
  weights: CountryWeights,
  selectedIds: string[]
): CountryComparisonRow[] {
  const industry = INDUSTRY_PROFILES.find((p) => p.id === industryId);
  const weightKeys = Object.keys(weights) as (keyof CountryWeights)[];
  const totalWeight = weightKeys.reduce((sum, k) => sum + Math.max(0, weights[k]), 0) || 1;

  const chosen = COUNTRY_BENCHMARKS.filter((c) =>
    selectedIds.length > 0 ? selectedIds.includes(c.id) : true
  );

  const rows = chosen.map((country) => {
    const adj = industry?.countryScoreAdjustments[country.name] || {};
    const adjustedScores = { ...country.scores };
    (Object.keys(adj) as (keyof CountryWeights)[]).forEach((k) => {
      if (typeof adj[k] === 'number') {
        adjustedScores[k] = adj[k]!;
      }
    });

    const weightedSum = weightKeys.reduce(
      (sum, k) => sum + adjustedScores[k] * Math.max(0, weights[k]),
      0
    );

    return {
      country,
      adjustedScores,
      weightedScore: Math.round((weightedSum / totalWeight) * 10) / 10,
      rank: 0,
      isTop: false,
    };
  });

  rows.sort((a, b) => b.weightedScore - a.weightedScore);
  return rows.map((row, idx) => ({
    ...row,
    rank: idx + 1,
    isTop: idx === 0,
  }));
}
