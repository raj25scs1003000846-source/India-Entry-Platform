import React, { useState } from 'react';
import type { CurrencyCode } from '../../types/assessment';
import {
  formatMoney,
  type MarketFeasibilityResult,
} from '../../services/financialCalculationService';
import { TermTooltip } from '../assessment/TermTooltip';

interface MarketOpportunityDashboardProps {
  market: MarketFeasibilityResult;
  currency: CurrencyCode;
  growthPct: number;
  productName: string;
}

export const MarketOpportunityDashboard: React.FC<MarketOpportunityDashboardProps> = ({
  market,
  currency,
  growthPct,
  productName,
}) => {
  const [showTam, setShowTam] = useState(true);
  const [showSam, setShowSam] = useState(true);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const visibleMax = Math.max(
    ...market.forecasts.map((f) => Math.max(showTam ? f.tamUsd : 0, showSam ? f.samUsd : 0)),
    1
  );

  return (
    <div className="rounded-2xl border border-[#E4E7EC] bg-white p-5 sm:p-7 space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <span className="font-label-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#9E783B]">
            Module 02 — Indian Market Opportunity
          </span>
          <h3 className="mt-1 font-editorial text-2xl sm:text-[28px] font-medium text-[#102B46]">
            Addressable Demand &amp; Growth Forecast
          </h3>
          <p className="mt-1 text-xs sm:text-[13px] text-[#667085]">
            Product-specific sizing for <strong>{productName || 'your product'}</strong>{' '}
            using editable category benchmarks (not India’s total population).
          </p>
        </div>
        <span className="rounded-md border border-[#C69A55]/40 bg-[#F7F4ED] px-2.5 py-1 text-[10.5px] font-semibold text-[#7D5E29]">
          Editable Estimate — Verify Reports
        </span>
      </div>

      {/* TAM / SAM / SOM Cards + Interactive Forecast Chart */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-center">
        <div className="lg:col-span-5 grid grid-cols-1 gap-3">
          {[
            {
              term: 'TAM',
              label: 'Total Addressable Market',
              value: formatMoney(market.tamUsd, currency, true),
              note: 'Category-wide annual Indian demand',
              tone: 'border-[#102B46]/20 bg-[#102B46] text-white',
              subTone: 'text-[#CBD5E1]',
            },
            {
              term: 'SAM',
              label: 'Serviceable Available Market',
              value: formatMoney(market.samUsd, currency, true),
              note: 'Reachable price, segment & spec tier',
              tone: 'border-[#244D73]/25 bg-[#244D73]/8 text-[#102B46]',
              subTone: 'text-[#475467]',
            },
            {
              term: 'SOM',
              label: 'Serviceable Obtainable Market',
              value: formatMoney(market.somUsd, currency, true),
              note: `Est. ~${market.estimatedCustomers.toLocaleString()} target buyers/orders at current AOV`,
              tone: 'border-[#C69A55]/45 bg-[#F7F4ED] text-[#102B46]',
              subTone: 'text-[#7D5E29]',
            },
          ].map((box) => (
            <div key={box.term} className={`rounded-xl border p-4 ${box.tone}`}>
              <div className="font-label-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] opacity-85">
                <TermTooltip term={box.term}>{box.term}</TermTooltip> — {box.label}
              </div>
              <div className="mt-1.5 font-display text-2xl sm:text-3xl font-bold tabular-nums">
                {box.value}
              </div>
              <div className={`mt-0.5 text-xs ${box.subTone}`}>{box.note}</div>
            </div>
          ))}
        </div>

        {/* Interactive 4-Horizon Bar Chart with Series Toggles & Hover Tooltip */}
        <div className="lg:col-span-7 rounded-xl border border-[#E4E7EC] bg-[#FAFBFD] p-5 relative">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <h4 className="font-display text-sm font-bold text-[#102B46]">
              Demand Projection (CAGR: {growthPct}%)
            </h4>
            <div className="flex items-center gap-2 text-[11px]">
              <button
                type="button"
                onClick={() => setShowTam((p) => !p)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-medium transition ${
                  showTam
                    ? 'border-[#102B46] bg-[#102B46] text-white'
                    : 'border-[#D0D5DD] bg-white text-[#667085] opacity-60'
                }`}
              >
                <span className="h-2 w-2 rounded-xs bg-[#C69A55]" /> TAM
              </button>
              <button
                type="button"
                onClick={() => setShowSam((p) => !p)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-medium transition ${
                  showSam
                    ? 'border-[#C69A55] bg-[#C69A55] text-[#0A1B2E]'
                    : 'border-[#D0D5DD] bg-white text-[#667085] opacity-60'
                }`}
              >
                <span className="h-2 w-2 rounded-xs bg-[#102B46]" /> SAM
              </button>
            </div>
          </div>

          <svg viewBox="0 0 520 226" className="w-full h-auto" role="img" aria-label="Interactive market demand forecast chart">
            {[34, 84, 134, 184].map((y) => (
              <line key={y} x1="20" y1={y} x2="500" y2={y} stroke="#E4E7EC" strokeWidth="1" />
            ))}
            {market.forecasts.map((f, idx) => {
              const groupX = 56 + idx * 116;
              const tamH = showTam ? Math.max(8, (f.tamUsd / visibleMax) * 136) : 0;
              const samH = showSam ? Math.max(6, (f.samUsd / visibleMax) * 136) : 0;
              const isHover = hoveredIdx === idx;
              return (
                <g
                  key={f.label}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  className="cursor-pointer"
                >
                  <rect
                    x={groupX - 10}
                    y="24"
                    width="90"
                    height="190"
                    rx="8"
                    fill={isHover ? '#102B46' : 'transparent'}
                    fillOpacity="0.04"
                  />
                  {showTam && (
                    <>
                      <rect x={groupX} y={184 - tamH} width="32" height={tamH} rx="4" fill="#102B46" />
                      <text x={groupX + 16} y={176 - tamH} textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#102B46">
                        {formatMoney(f.tamUsd, currency, true)}
                      </text>
                    </>
                  )}
                  {showSam && (
                    <>
                      <rect x={groupX + 38} y={184 - samH} width="32" height={samH} rx="4" fill="#C69A55" />
                      <text x={groupX + 54} y={176 - samH} textAnchor="middle" fontSize="9" fontWeight="600" fill="#7D5E29">
                        {formatMoney(f.samUsd, currency, true)}
                      </text>
                    </>
                  )}
                  <text x={groupX + 35} y={208} textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#475467">
                    {f.label}
                  </text>
                </g>
              );
            })}
          </svg>

          {hoveredIdx !== null && (
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#E5DFD3] bg-[#F7F4ED] px-3.5 py-2 text-xs text-[#102B46]">
              <strong>{market.forecasts[hoveredIdx].label} Forecast:</strong>
              <span>TAM: {formatMoney(market.forecasts[hoveredIdx].tamUsd, currency, true)}</span>
              <span>SAM: {formatMoney(market.forecasts[hoveredIdx].samUsd, currency, true)}</span>
              <span>SOM: {formatMoney(market.forecasts[hoveredIdx].somUsd, currency, true)}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
