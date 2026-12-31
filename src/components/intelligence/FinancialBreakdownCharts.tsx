import React, { useState } from 'react';
import type { AssessmentInput, CurrencyCode } from '../../types/assessment';
import {
  formatMoney,
  type FinancingProjection,
  type StrategyFinancials,
} from '../../services/financialCalculationService';
import { TermTooltip } from '../assessment/TermTooltip';

interface FinancialBreakdownChartsProps {
  input: AssessmentInput;
  chosen: StrategyFinancials;
  projection: FinancingProjection;
  currency: CurrencyCode;
  onUpdateInput: (patch: Partial<AssessmentInput>) => void;
}

export const FinancialBreakdownCharts: React.FC<FinancialBreakdownChartsProps> = ({
  input,
  chosen,
  projection,
  currency,
  onUpdateInput,
}) => {
  const [showRevenueLine, setShowRevenueLine] = useState(true);
  const [showCostLine, setShowCostLine] = useState(true);
  const [showFixedLine, setShowFixedLine] = useState(true);
  const [hoveredYearIdx, setHoveredYearIdx] = useState<number | null>(null);

  // Break-even chart scale
  const beUnits = chosen.breakEvenUnits || input.product.expectedAnnualSalesUnits;
  const maxXUnits = Math.max(beUnits * 1.45, input.product.expectedAnnualSalesUnits * 1.4, 100);
  const maxY = Math.max(
    maxXUnits * chosen.sellingPriceUsd,
    chosen.annualFixedOpexUsd + maxXUnits * chosen.unitLandedOrVariableCostUsd,
    1
  );

  const px = (u: number) => 46 + (u / maxXUnits) * 440;
  const py = (val: number) => 190 - (val / maxY) * 150;

  const bePointX =
    chosen.breakEvenUnits && chosen.breakEvenUnits <= maxXUnits
      ? px(chosen.breakEvenUnits)
      : null;
  const bePointY =
    chosen.breakEvenUnits && chosen.breakEvenUnits <= maxXUnits
      ? py(chosen.breakEvenUnits * chosen.sellingPriceUsd)
      : null;

  const targetX = px(input.product.expectedAnnualSalesUnits);

  // Extra clearance so negative value labels NEVER collide with Year X-axis text
  const maxCashAbs = Math.max(
    ...projection.yearlyCashFlow.map((y) => Math.abs(y.netCashAfterDebtUsd)),
    1
  );
  const zeroY = 112;
  const maxBarPx = 60;

  return (
    <div className="rounded-2xl border border-[#E4E7EC] bg-white p-5 sm:p-7 space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <span className="font-label-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#9E783B]">
            Module 04 — Break-Even, Sensitivity &amp; Financing
          </span>
          <h3 className="mt-1 font-editorial text-2xl sm:text-[28px] font-medium text-[#102B46]">
            Financial Feasibility — {chosen.name.replace(/^Scenario [ABC] — /, '')}
          </h3>
        </div>
        <div className="font-label-mono text-[10.5px] text-[#475467] rounded-lg border border-[#E4E7EC] bg-[#FAFBFD] px-3 py-1.5">
          Break-Even = Fixed Costs ÷ (Price − Variable Cost)
        </div>
      </div>

      {/* Live Interactive Sensitivity Sliders */}
      <div className="rounded-xl border border-[#E5DFD3] bg-[#F7F4ED] p-4 sm:p-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex justify-between text-xs font-semibold text-[#102B46] mb-1">
            <span>Selling Price</span>
            <span>{formatMoney(input.product.sellingPriceUsd, currency)}</span>
          </div>
          <input
            type="range"
            min={Math.max(10, Math.round(input.costs.unitManufacturingCostOverseasUsd * 0.8))}
            max={Math.max(500, Math.round(input.costs.unitManufacturingCostOverseasUsd * 3.5))}
            step={5}
            value={input.product.sellingPriceUsd}
            onChange={(e) =>
              onUpdateInput({
                product: { ...input.product, sellingPriceUsd: Number(e.target.value) },
              })
            }
            className="w-full accent-[#102B46]"
          />
        </div>
        <div>
          <div className="flex justify-between text-xs font-semibold text-[#102B46] mb-1">
            <span>Annual Volume</span>
            <span>{input.product.expectedAnnualSalesUnits.toLocaleString()}</span>
          </div>
          <input
            type="range"
            min={500}
            max={Math.max(25000, input.product.expectedAnnualSalesUnits * 2)}
            step={250}
            value={input.product.expectedAnnualSalesUnits}
            onChange={(e) =>
              onUpdateInput({
                product: {
                  ...input.product,
                  expectedAnnualSalesUnits: Number(e.target.value),
                },
              })
            }
            className="w-full accent-[#102B46]"
          />
        </div>
        <div>
          <div className="flex justify-between text-xs font-semibold text-[#102B46] mb-1">
            <span>Customs Duty (BCD %)</span>
            <span>{input.costs.customsDutyPct}%</span>
          </div>
          <input
            type="range"
            min={0}
            max={40}
            step={0.5}
            value={input.costs.customsDutyPct}
            onChange={(e) =>
              onUpdateInput({
                costs: { ...input.costs, customsDutyPct: Number(e.target.value) },
              })
            }
            className="w-full accent-[#C69A55]"
          />
        </div>
        <div>
          <div className="flex justify-between text-xs font-semibold text-[#102B46] mb-1">
            <span>Equity Share (%)</span>
            <span>{input.financing.equitySharePct}%</span>
          </div>
          <input
            type="range"
            min={20}
            max={100}
            step={5}
            value={input.financing.equitySharePct}
            onChange={(e) =>
              onUpdateInput({
                financing: { ...input.financing, equitySharePct: Number(e.target.value) },
              })
            }
            className="w-full accent-[#102B46]"
          />
        </div>
      </div>

      {/* Break-even SVG + 5-Year Cash Flow (Zero Overlap!) */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-6 rounded-xl border border-[#E4E7EC] bg-[#FAFBFD] p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <h4 className="font-display text-sm font-bold text-[#102B46]">
              Break-Even Crossover Analysis
            </h4>
            <span className="text-[11px] font-semibold text-[#9E783B]">
              {chosen.breakEvenUnits
                ? `${chosen.breakEvenUnits.toLocaleString()} units`
                : 'No break-even'}
            </span>
          </div>
          <svg viewBox="0 0 510 225" className="w-full h-auto" role="img" aria-label="Break-even revenue versus total cost chart">
            <line x1="46" y1="35" x2="46" y2="190" stroke="#CBD5E1" strokeWidth="1.2" />
            <line x1="46" y1="190" x2="486" y2="190" stroke="#CBD5E1" strokeWidth="1.2" />
            {showFixedLine && (
              <line
                x1="46"
                y1={py(chosen.annualFixedOpexUsd)}
                x2="486"
                y2={py(chosen.annualFixedOpexUsd)}
                stroke="#94A3B8"
                strokeWidth="1.1"
                strokeDasharray="4 4"
              />
            )}
            <line
              x1={targetX}
              y1="35"
              x2={targetX}
              y2="190"
              stroke="#244D73"
              strokeOpacity="0.45"
              strokeWidth="1.2"
              strokeDasharray="3 3"
            />
            <text x={targetX} y="27" textAnchor="middle" fontSize="9.5" fill="#244D73" fontWeight="600">
              Your Demand
            </text>
            {showCostLine && (
              <line
                x1={px(0)}
                y1={py(chosen.annualFixedOpexUsd)}
                x2={px(maxXUnits)}
                y2={py(chosen.annualFixedOpexUsd + maxXUnits * chosen.unitLandedOrVariableCostUsd)}
                stroke="#C69A55"
                strokeWidth="2.4"
              />
            )}
            {showRevenueLine && (
              <line
                x1={px(0)}
                y1={py(0)}
                x2={px(maxXUnits)}
                y2={py(maxXUnits * chosen.sellingPriceUsd)}
                stroke="#102B46"
                strokeWidth="2.4"
              />
            )}
            {showRevenueLine && showCostLine && bePointX !== null && bePointY !== null && (
              <g>
                <circle cx={bePointX} cy={bePointY} r="5.5" fill="#C69A55" stroke="#102B46" strokeWidth="2" />
                <text x={bePointX} y={bePointY - 11} textAnchor="middle" fontSize="10" fill="#102B46" fontWeight="700">
                  BE: {chosen.breakEvenUnits!.toLocaleString()}
                </text>
              </g>
            )}
            <text x="46" y="210" fontSize="10" fill="#667085">0</text>
            <text x="486" y="210" textAnchor="end" fontSize="10" fill="#667085">
              {Math.round(maxXUnits).toLocaleString()} units
            </text>
          </svg>

          {/* Toggleable Series Legend */}
          <div className="mt-2 flex flex-wrap gap-2 text-[11px]">
            <button
              type="button"
              onClick={() => setShowRevenueLine((p) => !p)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 transition ${
                showRevenueLine ? 'border-[#102B46] bg-white text-[#102B46]' : 'border-[#E4E7EC] opacity-50'
              }`}
            >
              <span className="h-0.5 w-3.5 bg-[#102B46]" /> Revenue
            </button>
            <button
              type="button"
              onClick={() => setShowCostLine((p) => !p)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 transition ${
                showCostLine ? 'border-[#C69A55] bg-white text-[#7D5E29]' : 'border-[#E4E7EC] opacity-50'
              }`}
            >
              <span className="h-0.5 w-3.5 bg-[#C69A55]" /> Total Cost
            </button>
            <button
              type="button"
              onClick={() => setShowFixedLine((p) => !p)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 transition ${
                showFixedLine ? 'border-[#94A3B8] bg-white text-[#475467]' : 'border-[#E4E7EC] opacity-50'
              }`}
            >
              <span className="h-0.5 w-3.5 bg-[#94A3B8]" /> Fixed <TermTooltip term="OPEX" />
            </button>
          </div>
        </div>

        {/* 5-Year Net Cash Flow After Debt Service — Generous Clearance */}
        <div className="lg:col-span-6 rounded-xl border border-[#E4E7EC] bg-[#FAFBFD] p-5">
          <h4 className="font-display text-sm font-bold text-[#102B46] mb-3">
            5-Year Projected Net Cash Flow (After Tax &amp; Debt Service)
          </h4>
          <svg viewBox="0 0 510 236" className="w-full h-auto" role="img" aria-label="Five-year projected net cash flow chart">
            <line x1="26" y1={zeroY} x2="484" y2={zeroY} stroke="#94A3B8" strokeWidth="1.2" />
            {projection.yearlyCashFlow.map((yr, idx) => {
              const bx = 54 + idx * 86;
              const h = Math.max(6, (Math.abs(yr.netCashAfterDebtUsd) / maxCashAbs) * maxBarPx);
              const positive = yr.netCashAfterDebtUsd >= 0;
              const isHover = hoveredYearIdx === idx;
              return (
                <g
                  key={yr.year}
                  onMouseEnter={() => setHoveredYearIdx(idx)}
                  onMouseLeave={() => setHoveredYearIdx(null)}
                  className="cursor-pointer"
                >
                  <rect
                    x={bx - 8}
                    y="18"
                    width="60"
                    height="182"
                    rx="6"
                    fill={isHover ? '#102B46' : 'transparent'}
                    fillOpacity="0.04"
                  />
                  <rect
                    x={bx}
                    y={positive ? zeroY - h : zeroY}
                    width="44"
                    height={h}
                    rx="4"
                    fill={positive ? '#102B46' : '#B42318'}
                  />
                  <text
                    x={bx + 22}
                    y={positive ? zeroY - h - 8 : zeroY + h + 16}
                    textAnchor="middle"
                    fontSize="9.5"
                    fontWeight="600"
                    fill={positive ? '#102B46' : '#B42318'}
                  >
                    {formatMoney(yr.netCashAfterDebtUsd, currency, true)}
                  </text>
                  <text
                    x={bx + 22}
                    y="224"
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight="600"
                    fill="#475467"
                  >
                    {yr.year}
                  </text>
                </g>
              );
            })}
          </svg>

          {hoveredYearIdx !== null && (
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#E5DFD3] bg-[#F7F4ED] px-3 py-1.5 text-[11.5px] text-[#102B46]">
              <strong>{projection.yearlyCashFlow[hoveredYearIdx].year}:</strong>
              <span>Rev: {formatMoney(projection.yearlyCashFlow[hoveredYearIdx].revenueUsd, currency, true)}</span>
              <span>Op. Profit: {formatMoney(projection.yearlyCashFlow[hoveredYearIdx].operatingProfitUsd, currency, true)}</span>
              <span>Net Cash: {formatMoney(projection.yearlyCashFlow[hoveredYearIdx].netCashAfterDebtUsd, currency, true)}</span>
            </div>
          )}
        </div>
      </div>

      {/* Conservative / Base / Optimistic Scenarios */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {projection.scenarios.map((sc) => (
          <div
            key={sc.label}
            className={`rounded-xl border p-4 space-y-2.5 text-xs ${
              sc.label === 'Base Case'
                ? 'border-[#102B46] bg-[#FAF8F3]'
                : 'border-[#E4E7EC] bg-white'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-sm font-bold text-[#102B46]">
                {sc.label}
              </span>
              <span className="text-[#667085]">{sc.units.toLocaleString()} units</span>
            </div>
            <div className="grid grid-cols-2 gap-2 pt-1">
              <div>
                <div className="text-[#667085]">Revenue</div>
                <div className="font-semibold text-[#102B46] tabular-nums">
                  {formatMoney(sc.revenueUsd, currency, true)}
                </div>
              </div>
              <div>
                <div className="text-[#667085]">Operating Profit</div>
                <div
                  className={`font-semibold tabular-nums ${
                    sc.operatingProfitUsd >= 0 ? 'text-[#027A48]' : 'text-[#B42318]'
                  }`}
                >
                  {formatMoney(sc.operatingProfitUsd, currency, true)}
                </div>
              </div>
              <div>
                <div className="text-[#667085]">Break-Even Units</div>
                <div className="font-semibold text-[#102B46] tabular-nums">
                  {sc.breakEvenUnits ? sc.breakEvenUnits.toLocaleString() : 'N/A'}
                </div>
              </div>
              <div>
                <div className="text-[#667085]">Annual ROI</div>
                <div className="font-semibold text-[#102B46] tabular-nums">
                  {sc.roiPct.toFixed(1)}%
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Capital & Financing Summary Strip */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 rounded-xl border border-[#E4E7EC] bg-[#0A1B2E] p-5 text-white">
        <div>
          <div className="text-[10.5px] uppercase tracking-wider text-[#94A3B8]">
            Equity Required
          </div>
          <div className="mt-1 font-display text-lg font-bold text-[#D9B67A] tabular-nums">
            {formatMoney(projection.equityRequiredUsd, currency, true)}
          </div>
        </div>
        <div>
          <div className="text-[10.5px] uppercase tracking-wider text-[#94A3B8]">
            Debt Financing
          </div>
          <div className="mt-1 font-display text-lg font-bold tabular-nums">
            {formatMoney(projection.debtRequiredUsd, currency, true)}
          </div>
        </div>
        <div>
          <div className="text-[10.5px] uppercase tracking-wider text-[#94A3B8]">
            Est. Monthly Debt Service
          </div>
          <div className="mt-1 font-display text-lg font-bold tabular-nums">
            {formatMoney(projection.monthlyDebtServiceUsd, currency)}
          </div>
        </div>
        <div>
          <div className="text-[10.5px] uppercase tracking-wider text-[#94A3B8]">
            Indicative Cash Runway
          </div>
          <div className="mt-1 font-display text-lg font-bold tabular-nums">
            {projection.cashRunwayMonths !== null ? `${projection.cashRunwayMonths} mo` : 'N/A'}
          </div>
        </div>
      </div>
    </div>
  );
};
