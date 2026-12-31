import React from 'react';
import type { CountryPriorityPreset, CountryWeights } from '../../types/assessment';
import { COUNTRY_BENCHMARKS } from '../../data/intelligenceData';
import { PRIORITY_PRESETS } from '../../services/countryComparisonService';
import { TermTooltip } from './TermTooltip';

interface CountryPriorityStepProps {
  preset: CountryPriorityPreset;
  selectedCompareCountries: string[];
  needsCaCsAssistance: 'yes' | 'exploring' | 'no';
  onSelectPreset: (preset: CountryPriorityPreset, weights: Partial<CountryWeights>) => void;
  onToggleCountry: (id: string) => void;
  onChangeCaCs: (val: 'yes' | 'exploring' | 'no') => void;
}

export const CountryPriorityStep: React.FC<CountryPriorityStepProps> = ({
  preset,
  selectedCompareCountries,
  needsCaCsAssistance,
  onSelectPreset,
  onToggleCountry,
  onChangeCaCs,
}) => {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="font-editorial text-2xl sm:text-3xl font-medium text-[#102B46]">
          Select strategic priorities &amp; comparison countries
        </h3>
        <p className="mt-1.5 text-sm text-[#667085]">
          India is benchmarked honestly alongside competing global manufacturing
          destinations. The report will never force India to win if another country
          scores higher under your priorities.
        </p>
      </div>

      {/* Priority Preset Cards */}
      <div>
        <div className="text-xs font-semibold text-[#102B46] mb-2.5">
          Strategic Optimization Priority
        </div>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {PRIORITY_PRESETS.map((p) => {
            const active = preset === p.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => onSelectPreset(p.id, p.weights)}
                className={`rounded-xl border p-3.5 text-left transition-colors ${
                  active
                    ? 'border-[#102B46] bg-[#102B46] text-[#F7F4ED]'
                    : 'border-[#E4E7EC] bg-white text-[#172536] hover:border-[#C69A55]'
                }`}
              >
                <div className="text-xs font-bold">{p.label}</div>
                <div
                  className={`mt-1 text-[11px] leading-snug ${
                    active ? 'text-[#CBD5E1]' : 'text-[#667085]'
                  }`}
                >
                  {p.description}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Select Competing Countries */}
      <div>
        <div className="text-xs font-semibold text-[#102B46] mb-2.5">
          Countries to Include in Comparison
        </div>
        <div className="flex flex-wrap gap-2">
          {COUNTRY_BENCHMARKS.map((c) => {
            const active = selectedCompareCountries.includes(c.id);
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => onToggleCountry(c.id)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors ${
                  active
                    ? 'border-[#102B46] bg-[#102B46] text-white'
                    : 'border-[#E4E7EC] bg-white text-[#475467] hover:border-[#C69A55]'
                }`}
              >
                <span>{c.flag}</span>
                <span>{c.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Yaha CA Aayega Marketplace Question */}
      <div className="rounded-xl border border-[#C69A55]/45 bg-[#F7F4ED] p-5 space-y-3">
        <div className="font-display text-sm font-bold text-[#102B46]">
          Would you like independent CA / CS assistance via “Yaha CA Aayega”?
        </div>
        <p className="text-xs text-[#667085]">
          Final legal, customs, tax, and <TermTooltip term="FEMA" /> determinations must
          be verified by qualified professionals.
        </p>
        <div className="flex flex-wrap gap-2.5 pt-1">
          {[
            { id: 'yes' as const, label: 'Yes — match me with sample profiles' },
            { id: 'exploring' as const, label: 'Maybe later after reviewing the report' },
            { id: 'no' as const, label: 'No — internal team only for now' },
          ].map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => onChangeCaCs(opt.id)}
              className={`rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors ${
                needsCaCsAssistance === opt.id
                  ? 'border-[#102B46] bg-[#102B46] text-[#F7F4ED]'
                  : 'border-[#E5DFD3] bg-white text-[#172536] hover:border-[#C69A55]'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
