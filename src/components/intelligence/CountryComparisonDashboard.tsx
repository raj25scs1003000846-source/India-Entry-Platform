import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { CountryPriorityPreset, CountryWeights } from '../../types/assessment';
import {
  PRIORITY_PRESETS,
  type CountryComparisonRow,
} from '../../services/countryComparisonService';

const PARAM_LABELS: { key: keyof CountryWeights; label: string }[] = [
  { key: 'labourCost', label: 'Labour Cost' },
  { key: 'skilledWorkforce', label: 'Skilled Workforce' },
  { key: 'landCost', label: 'Industrial Land Cost' },
  { key: 'electricityCost', label: 'Electricity Cost' },
  { key: 'machineryAvailability', label: 'Machinery Availability' },
  { key: 'rawMaterialAvailability', label: 'Raw Material Availability' },
  { key: 'supplierEcosystem', label: 'Supplier Ecosystem' },
  { key: 'infrastructure', label: 'Infrastructure' },
  { key: 'internationalLogistics', label: 'International Logistics' },
  { key: 'importExportDuties', label: 'Import & Export Duties' },
  { key: 'corporateTaxation', label: 'Corporate Taxation' },
  { key: 'govIncentives', label: 'Government Incentives' },
  { key: 'financingAvailability', label: 'Financing Availability' },
  { key: 'regulatoryEase', label: 'Regulatory Ease' },
  { key: 'domesticMarketPotential', label: 'Domestic Market Potential' },
];

interface CountryComparisonDashboardProps {
  rows: CountryComparisonRow[];
  preset: CountryPriorityPreset;
  onSelectPreset: (preset: CountryPriorityPreset, weights: Partial<CountryWeights>) => void;
}

export const CountryComparisonDashboard: React.FC<CountryComparisonDashboardProps> = ({
  rows,
  preset,
  onSelectPreset,
}) => {
  const [expandedCountryId, setExpandedCountryId] = useState<string | null>(null);

  return (
    <div className="rounded-2xl border border-[#E4E7EC] bg-white p-5 sm:p-7 space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <span className="font-label-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#9E783B]">
            Module 05 — International Benchmarking
          </span>
          <h3 className="mt-1 font-editorial text-2xl sm:text-[28px] font-medium text-[#102B46]">
            India vs. Competing Global Destinations
          </h3>
          <p className="mt-1 text-xs sm:text-[13px] text-[#667085]">
            Weighted across 15 operating parameters. Click any country row to inspect
            individual scores — India is never forced to rank #1.
          </p>
        </div>
        <span className="rounded-md border border-[#C69A55]/40 bg-[#F7F4ED] px-2.5 py-1 text-[10.5px] font-semibold text-[#7D5E29]">
          Illustrative Benchmarks
        </span>
      </div>

      {/* Live Priority Switcher */}
      <div className="flex flex-wrap gap-2">
        {PRIORITY_PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => onSelectPreset(p.id, p.weights)}
            className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
              preset === p.id
                ? 'border-[#102B46] bg-[#102B46] text-[#F7F4ED]'
                : 'border-[#E4E7EC] bg-[#FAFBFD] text-[#475467] hover:border-[#C69A55]'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      {/* Weighted Score Bars with Click-to-Expand 15-Parameter Detail */}
      <div className="space-y-3">
        {rows.map((row) => {
          const isOpen = expandedCountryId === row.country.id;
          return (
            <div
              key={row.country.id}
              className={`rounded-xl border transition-colors ${
                row.isTop
                  ? 'border-[#C69A55] bg-[#F7F4ED]/65'
                  : 'border-[#E4E7EC] bg-white'
              }`}
            >
              <button
                type="button"
                onClick={() =>
                  setExpandedCountryId((prev) =>
                    prev === row.country.id ? null : row.country.id
                  )
                }
                aria-expanded={isOpen}
                className="w-full p-4 text-left"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2.5">
                    <span className="font-label-mono text-xs font-semibold text-[#667085]">
                      #{row.rank}
                    </span>
                    <span className="text-lg">{row.country.flag}</span>
                    <span className="font-display text-sm font-bold text-[#102B46]">
                      {row.country.name}
                    </span>
                    {row.isTop && (
                      <span className="rounded bg-[#102B46] px-2 py-0.5 text-[9.5px] font-semibold uppercase tracking-wider text-[#D9B67A]">
                        Top Weighted Score
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-display text-lg font-bold text-[#102B46] tabular-nums">
                      {row.weightedScore} / 100
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 text-[#667085] transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </div>
                </div>

                <div className="h-2.5 w-full rounded-full bg-[#E4E7EC] overflow-hidden mb-2.5">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${row.weightedScore}%`,
                      backgroundColor:
                        row.country.id === 'india'
                          ? '#102B46'
                          : row.isTop
                          ? '#C69A55'
                          : '#64748B',
                    }}
                  />
                </div>

                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 text-[11.5px]">
                  <p className="text-[#027A48]">
                    <strong>Strength:</strong> {row.country.strengths[0]}
                  </p>
                  <p className="text-[#7D5E29]">
                    <strong>Trade-off:</strong> {row.country.tradeoffs[0]}
                  </p>
                </div>
              </button>

              {isOpen && (
                <div className="border-t border-[#E4E7EC] px-4 py-4 bg-white/80 rounded-b-xl">
                  <div className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#667085] mb-3">
                    15-Parameter Illustrative Score Breakdown (0–100)
                  </div>
                  <div className="grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2 lg:grid-cols-3 text-[11.5px]">
                    {PARAM_LABELS.map(({ key, label }) => {
                      const score = row.country.scores[key];
                      return (
                        <div key={key} className="space-y-1">
                          <div className="flex justify-between">
                            <span className="text-[#475467]">{label}</span>
                            <span className="font-semibold text-[#102B46] tabular-nums">
                              {score}
                            </span>
                          </div>
                          <div className="h-1.5 w-full rounded-full bg-[#E4E7EC] overflow-hidden">
                            <div
                              className="h-full rounded-full"
                              style={{
                                width: `${score}%`,
                                backgroundColor:
                                  score >= 78
                                    ? '#027A48'
                                    : score >= 60
                                    ? '#244D73'
                                    : '#C69A55',
                              }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
