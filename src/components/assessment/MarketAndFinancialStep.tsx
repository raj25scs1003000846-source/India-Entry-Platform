import React from 'react';
import type {
  FinancingInput,
  MarketAssumptionsInput,
  StrategyCostOverrides,
} from '../../types/assessment';
import { TermTooltip } from './TermTooltip';

interface MarketAndFinancialStepProps {
  market: MarketAssumptionsInput;
  costs: StrategyCostOverrides;
  financing: FinancingInput;
  onChangeMarket: (next: MarketAssumptionsInput) => void;
  onChangeCosts: (next: StrategyCostOverrides) => void;
  onChangeFinancing: (next: FinancingInput) => void;
}

export const MarketAndFinancialStep: React.FC<MarketAndFinancialStepProps> = ({
  market,
  costs,
  financing,
  onChangeMarket,
  onChangeCosts,
  onChangeFinancing,
}) => {
  const numField = (
    label: React.ReactNode,
    value: number,
    onChange: (n: number) => void,
    step = 1,
    min = 0,
    max?: number
  ) => (
    <div>
      <label className="block text-xs font-semibold text-[#102B46] mb-1">{label}</label>
      <input
        type="number"
        value={value}
        min={min}
        max={max}
        step={step}
        onChange={(e) => onChange(Math.max(min, Number(e.target.value) || 0))}
        className="w-full rounded-lg border border-[#D0D5DD] bg-white px-3 py-2 text-sm focus:border-[#C69A55] focus:outline-none"
      />
    </div>
  );

  return (
    <div className="space-y-6">
      <div>
        <h3 className="font-editorial text-2xl sm:text-3xl font-medium text-[#102B46]">
          Review &amp; edit market, cost &amp; capital assumptions
        </h3>
        <p className="mt-1.5 text-sm text-[#667085]">
          Pre-filled with illustrative category starting assumptions (not live official
          data). Adjust any value below to test sensitivity in your visual feasibility
          report.
        </p>
      </div>

      {/* Market Opportunity Block */}
      <div className="rounded-xl border border-[#E4E7EC] bg-[#FAFBFD] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="font-display text-sm font-bold text-[#102B46]">
            1. Indian Market Sizing (<TermTooltip term="TAM" /> / <TermTooltip term="SAM" /> /{' '}
            <TermTooltip term="SOM" />)
          </h4>
          <span className="font-label-mono text-[10px] uppercase tracking-[0.12em] text-[#9E783B]">
            Editable Estimate
          </span>
        </div>
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {numField('Product TAM (USD Millions)', market.tamUsdMillions, (n) => onChangeMarket({ ...market, tamUsdMillions: n }), 100, 1)}
          {numField('SAM Share of TAM (%)', market.samSharePct, (n) => onChangeMarket({ ...market, samSharePct: n }), 1, 1, 100)}
          {numField('SOM Share of SAM (%)', market.somSharePct, (n) => onChangeMarket({ ...market, somSharePct: n }), 0.2, 0.1, 100)}
          {numField('Expected Demand CAGR (%)', market.annualGrowthPct, (n) => onChangeMarket({ ...market, annualGrowthPct: n }), 0.5, 0, 60)}
        </div>
      </div>

      {/* Import vs Manufacture Cost Drivers */}
      <div className="rounded-xl border border-[#E4E7EC] bg-white p-5 space-y-4">
        <h4 className="font-display text-sm font-bold text-[#102B46]">
          2. Unit Cost, Duty &amp; Plant <TermTooltip term="CAPEX" /> / <TermTooltip term="OPEX" /> Drivers (USD)
        </h4>
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {numField('Overseas Mfg Cost / unit ($)', costs.unitManufacturingCostOverseasUsd, (n) => onChangeCosts({ ...costs, unitManufacturingCostOverseasUsd: n }), 5, 1)}
          {numField('Freight & Insurance (%)', costs.freightAndInsurancePct, (n) => onChangeCosts({ ...costs, freightAndInsurancePct: n }), 0.5, 0, 50)}
          {numField('Basic Customs Duty (%) — Prov.', costs.customsDutyPct, (n) => onChangeCosts({ ...costs, customsDutyPct: n }), 0.5, 0, 100)}
          {numField('Social Welfare Surcharge (% of BCD)', costs.swsPct ?? 10, (n) => onChangeCosts({ ...costs, swsPct: n }), 1, 0, 25)}
          {numField(<><TermTooltip term="IGST" /> Rate (% — ITC ref.)</>, costs.igstPct, (n) => onChangeCosts({ ...costs, igstPct: n }), 1, 0, 28)}

          {numField('India Land & Infra CAPEX ($)', costs.indiaLandAndInfraUsd, (n) => onChangeCosts({ ...costs, indiaLandAndInfraUsd: n }), 25000, 0)}
          {numField('India Machinery CAPEX ($)', costs.indiaMachineryUsd, (n) => onChangeCosts({ ...costs, indiaMachineryUsd: n }), 25000, 0)}
          {numField('India Variable Cost / unit ($)', costs.indiaUnitVariableCostUsd, (n) => onChangeCosts({ ...costs, indiaUnitVariableCostUsd: n }), 5, 1)}
          {numField('India Annual Fixed OPEX ($)', costs.indiaAnnualFixedOpexUsd, (n) => onChangeCosts({ ...costs, indiaAnnualFixedOpexUsd: n }), 10000, 10000)}
        </div>
      </div>

      {/* Financing & Capital Block */}
      <div className="rounded-xl border border-[#E5DFD3] bg-[#F7F4ED] p-5 space-y-4">
        <h4 className="font-display text-sm font-bold text-[#102B46]">
          3. Capital Planning &amp; Financing Structure
        </h4>
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {numField('Equity Share (%)', financing.equitySharePct, (n) => onChangeFinancing({ ...financing, equitySharePct: Math.min(100, Math.max(10, n)) }), 5, 10, 100)}
          {numField('Assumed Debt Interest Rate (%)', financing.interestRatePct, (n) => onChangeFinancing({ ...financing, interestRatePct: n }), 0.25, 0, 25)}
          {numField('Loan Repayment Period (yrs)', financing.repaymentYears, (n) => onChangeFinancing({ ...financing, repaymentYears: Math.min(15, Math.max(1, n)) }), 1, 1, 15)}
          {numField('Working Capital Buffer (months)', financing.workingCapitalMonths, (n) => onChangeFinancing({ ...financing, workingCapitalMonths: Math.min(12, Math.max(1, n)) }), 1, 1, 12)}
        </div>
      </div>
    </div>
  );
};
