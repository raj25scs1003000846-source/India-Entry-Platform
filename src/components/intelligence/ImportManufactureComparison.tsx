import React, { useState } from 'react';
import type { CurrencyCode } from '../../types/assessment';
import {
  formatMoney,
  type StrategyComparisonResult,
  type StrategyFinancials,
} from '../../services/financialCalculationService';

interface ImportManufactureComparisonProps {
  comparison: StrategyComparisonResult;
  currency: CurrencyCode;
}

const DonutChart: React.FC<{
  items: { label: string; valueUsd: number; color: string }[];
  centerLabel: string;
  centerValue: string;
  currency: CurrencyCode;
}> = ({ items, centerLabel, centerValue, currency }) => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const total = items.reduce((s, i) => s + Math.max(0, i.valueUsd), 0) || 1;
  const radius = 58;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;

  const activeItem = hoveredIdx !== null ? items[hoveredIdx] : null;

  return (
    <div className="space-y-3">
      <div className="flex flex-col sm:flex-row items-center gap-5">
        <svg viewBox="0 0 160 160" className="w-36 h-36 shrink-0" role="img" aria-label="Unit cost breakdown donut chart">
          {items.map((item, idx) => {
            const frac = Math.max(0, item.valueUsd) / total;
            const dash = frac * circumference;
            const currentOffset = offset;
            offset += dash;
            const isActive = hoveredIdx === idx;
            return (
              <circle
                key={item.label}
                cx="80"
                cy="80"
                r={radius}
                fill="none"
                stroke={item.color}
                strokeWidth={isActive ? '26' : '22'}
                strokeOpacity={hoveredIdx === null || isActive ? 1 : 0.45}
                strokeDasharray={`${dash} ${circumference - dash}`}
                strokeDashoffset={-currentOffset}
                transform="rotate(-90 80 80)"
                className="cursor-pointer transition-all duration-150"
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
              />
            );
          })}
          <text x="80" y="75" textAnchor="middle" fontSize="9" fill="#667085" fontWeight="600">
            {activeItem ? `${((activeItem.valueUsd / total) * 100).toFixed(1)}%` : centerLabel}
          </text>
          <text x="80" y="94" textAnchor="middle" fontSize="13.5" fill="#102B46" fontWeight="700">
            {activeItem ? formatMoney(activeItem.valueUsd, currency) : centerValue}
          </text>
        </svg>

        <div className="w-full space-y-1.5 text-xs">
          {items.map((item, idx) => {
            const isActive = hoveredIdx === idx;
            return (
              <div
                key={item.label}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                className={`flex items-center justify-between gap-3 rounded px-2 py-1 transition-colors cursor-pointer ${
                  isActive ? 'bg-[#F7F4ED]' : 'hover:bg-[#FAFBFD]'
                }`}
              >
                <span className="inline-flex items-center gap-2 text-[#475467]">
                  <span
                    className="h-2.5 w-2.5 rounded-xs shrink-0"
                    style={{ backgroundColor: item.color }}
                  />
                  {item.label}
                </span>
                <span className="font-semibold text-[#102B46] tabular-nums">
                  {formatMoney(item.valueUsd, currency)} ({((item.valueUsd / total) * 100).toFixed(0)}%)
                </span>
              </div>
            );
          })}
        </div>
      </div>
      {activeItem && (
        <div className="rounded-md border border-[#E5DFD3] bg-[#F7F4ED] px-3 py-1.5 text-[11px] text-[#102B46]">
          <strong>{activeItem.label}:</strong> {formatMoney(activeItem.valueUsd, currency)} per unit (
          {((activeItem.valueUsd / total) * 100).toFixed(1)}% of total unit cost)
        </div>
      )}
    </div>
  );
};

export const ImportManufactureComparison: React.FC<ImportManufactureComparisonProps> = ({
  comparison,
  currency,
}) => {
  const [inspectId, setInspectId] = useState<'import' | 'manufacture' | 'hybrid'>(
    comparison.recommendedId
  );

  const scenarios: StrategyFinancials[] = [
    comparison.importScenario,
    comparison.manufactureScenario,
    comparison.hybridScenario,
  ];
  const inspected = scenarios.find((s) => s.id === inspectId) || scenarios[0];

  const maxCap = Math.max(...scenarios.map((s) => s.totalUpfrontCapitalUsd), 1);
  const maxUnit = Math.max(...scenarios.map((s) => s.unitLandedOrVariableCostUsd), 1);

  return (
    <div className="rounded-2xl border border-[#E4E7EC] bg-white p-5 sm:p-7 space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <span className="font-label-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#9E783B]">
            Module 03 — Strategy Comparison Engine
          </span>
          <h3 className="mt-1 font-editorial text-2xl sm:text-[28px] font-medium text-[#102B46]">
            Import vs. Manufacture vs. Hybrid Analysis
          </h3>
          <p className="mt-1 text-xs sm:text-[13px] text-[#667085]">
            Evaluates unit economics, upfront capital, duty exposure, and break-even at{' '}
            <strong>{comparison.volumeUnits.toLocaleString()} units/year</strong>.
          </p>
        </div>
      </div>

      {/* 3 Scenario Cards */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {scenarios.map((s) => {
          const isWinner = s.id === comparison.recommendedId;
          const isInspected = s.id === inspectId;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => setInspectId(s.id)}
              className={`flex flex-col justify-between rounded-xl border p-5 text-left transition-colors ${
                isInspected
                  ? 'border-[#102B46] bg-[#FAF8F3] ring-1 ring-[#102B46]'
                  : 'border-[#E4E7EC] bg-white hover:border-[#C69A55]'
              }`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-label-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#244D73]">
                    {s.id === 'import'
                      ? 'Option A'
                      : s.id === 'manufacture'
                      ? 'Option B'
                      : 'Option C'}
                  </span>
                  {isWinner && (
                    <span className="rounded-full bg-[#102B46] px-2.5 py-0.5 text-[10px] font-semibold text-[#D9B67A]">
                      Strongest Fit
                    </span>
                  )}
                </div>
                <h4 className="mt-2 font-display text-[15.5px] font-bold text-[#102B46]">
                  {s.name.replace(/^Scenario [ABC] — /, '')}
                </h4>
                <p className="mt-1 text-xs text-[#667085] leading-relaxed">
                  {s.subtitle}
                </p>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 border-t border-[#E4E7EC] pt-4 text-xs">
                <div>
                  <div className="text-[#667085]">Unit Cost</div>
                  <div className="mt-0.5 font-display text-base font-bold text-[#102B46] tabular-nums">
                    {formatMoney(s.unitLandedOrVariableCostUsd, currency)}
                  </div>
                </div>
                <div>
                  <div className="text-[#667085]">Upfront Capital</div>
                  <div className="mt-0.5 font-display text-base font-bold text-[#102B46] tabular-nums">
                    {formatMoney(s.totalUpfrontCapitalUsd, currency, true)}
                  </div>
                </div>
                <div>
                  <div className="text-[#667085]">Gross Margin</div>
                  <div
                    className={`mt-0.5 font-bold tabular-nums ${
                      s.contributionMarginPct >= 20 ? 'text-[#027A48]' : 'text-[#B45309]'
                    }`}
                  >
                    {s.contributionMarginPct.toFixed(1)}%
                  </div>
                </div>
                <div>
                  <div className="text-[#667085]">Est. ROI / yr</div>
                  <div
                    className={`mt-0.5 font-bold tabular-nums ${
                      s.roiPct > 0 ? 'text-[#027A48]' : 'text-[#B42318]'
                    }`}
                  >
                    {s.roiPct.toFixed(1)}%
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Comparative Bars + Donut Breakdown */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-6 rounded-xl border border-[#E4E7EC] bg-[#FAFBFD] p-5 space-y-5">
          <h4 className="font-display text-sm font-bold text-[#102B46]">
            Upfront Capital &amp; Unit Cost Comparison
          </h4>

          <div className="space-y-3">
            <div className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#667085]">
              Total Upfront Capital (CAPEX + Working Capital)
            </div>
            {scenarios.map((s) => (
              <div key={`cap-${s.id}`} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="font-medium text-[#172536]">
                    {s.name.replace(/^Scenario [ABC] — /, '')}
                  </span>
                  <span className="font-semibold text-[#102B46] tabular-nums">
                    {formatMoney(s.totalUpfrontCapitalUsd, currency, true)}
                  </span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-[#E4E7EC] overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${Math.max(4, (s.totalUpfrontCapitalUsd / maxCap) * 100)}%`,
                      backgroundColor:
                        s.id === comparison.recommendedId ? '#102B46' : '#64748B',
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-3 pt-2">
            <div className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#667085]">
              Unit Landed / Variable Cost
            </div>
            {scenarios.map((s) => (
              <div key={`u-${s.id}`} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="font-medium text-[#172536]">
                    {s.name.replace(/^Scenario [ABC] — /, '')}
                  </span>
                  <span className="font-semibold text-[#102B46] tabular-nums">
                    {formatMoney(s.unitLandedOrVariableCostUsd, currency)}
                  </span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-[#E4E7EC] overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${Math.max(4, (s.unitLandedOrVariableCostUsd / maxUnit) * 100)}%`,
                      backgroundColor:
                        s.id === comparison.recommendedId ? '#C69A55' : '#94A3B8',
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 rounded-xl border border-[#E4E7EC] bg-white p-5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h4 className="font-display text-sm font-bold text-[#102B46]">
              Cost Breakdown: {inspected.name.replace(/^Scenario [ABC] — /, '')}
            </h4>
          </div>
          <DonutChart
            items={inspected.costBreakdown}
            centerLabel="UNIT COST"
            centerValue={formatMoney(inspected.unitLandedOrVariableCostUsd, currency)}
            currency={currency}
          />
          <div className="border-t border-[#F2F4F7] pt-3 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <tbody className="divide-y divide-[#F2F4F7]">
                {inspected.lineItems.map((li) => (
                  <tr key={li.label}>
                    <td className="py-1.5 pr-3 text-[#344054]">
                      <div className="font-medium text-[#172536]">{li.label}</div>
                      <div className="text-[10.5px] text-[#667085]">{li.note}</div>
                    </td>
                    <td className="py-1.5 text-right font-semibold text-[#102B46] tabular-nums whitespace-nowrap">
                      {formatMoney(li.valueUsd, currency)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
