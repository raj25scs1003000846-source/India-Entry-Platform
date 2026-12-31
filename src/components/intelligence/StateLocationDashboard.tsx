import React, { useMemo, useState } from 'react';
import {
  ArrowRightLeft,
  CheckCircle2,
  MapPin,
  Scale,
  Sparkles,
  AlertTriangle,
} from 'lucide-react';
import type { CurrencyCode } from '../../types/assessment';
import { formatMoney } from '../../services/financialCalculationService';
import {
  compareTwoStates,
  type StateEvaluationRow,
} from '../../services/stateLocationService';

interface StateLocationDashboardProps {
  rows: StateEvaluationRow[];
  currency: CurrencyCode;
  selectedOverrideStateId: string | null;
  onSelectOverrideState: (stateId: string | null) => void;
}

export const StateLocationDashboard: React.FC<StateLocationDashboardProps> = ({
  rows,
  currency,
  selectedOverrideStateId,
  onSelectOverrideState,
}) => {
  const [viewMode, setViewMode] = useState<'compare' | 'all'>('compare');
  const aiRecommended = rows[0];
  const activeState =
    (selectedOverrideStateId
      ? rows.find((r) => r.state.id === selectedOverrideStateId)
      : null) || aiRecommended;

  const comparison = useMemo(
    () => compareTwoStates(aiRecommended, activeState),
    [aiRecommended, activeState]
  );

  const maxSetup = Math.max(...rows.map((r) => r.estimatedSetupCostUsd), 1);

  return (
    <div className="rounded-2xl border border-[#E4E7EC] bg-white p-5 sm:p-7 space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <span className="font-label-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#9E783B]">
            India State-Wise Location Intelligence
          </span>
          <h3 className="mt-1 font-editorial text-2xl sm:text-[28px] font-medium text-[#102B46]">
            Recommended Indian States &amp; Industrial Comparison
          </h3>
          <p className="mt-1 text-xs sm:text-[13px] text-[#667085]">
            Evaluates {rows.length} major Indian states on land, labour, power,
            logistics, clusters &amp; policy hints. Override the AI recommendation to
            compare your preferred state side by side.
          </p>
        </div>
        <span className="rounded-md border border-[#C69A55]/40 bg-[#F7F4ED] px-2.5 py-1 text-[10.5px] font-semibold text-[#7D5E29]">
          Indicative Provisional Estimates
        </span>
      </div>

      {/* 4 Controls: AI Rec, Select Own, Compare Two, Compare All */}
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-12 items-end rounded-xl border border-[#E5DFD3] bg-[#FAF8F3] p-4">
        <div className="lg:col-span-4 space-y-1">
          <div className="text-[10.5px] font-semibold uppercase tracking-wider text-[#9E783B]">
            1. AI Recommended Location
          </div>
          <button
            type="button"
            onClick={() => onSelectOverrideState(null)}
            className={`w-full flex items-center justify-between rounded-lg border px-3.5 py-2.5 text-left text-xs font-semibold transition ${
              !selectedOverrideStateId
                ? 'border-[#102B46] bg-[#102B46] text-[#F7F4ED]'
                : 'border-[#D0D5DD] bg-white text-[#102B46] hover:border-[#C69A55]'
            }`}
          >
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-[#D9B67A]" />
              {aiRecommended.state.name}
            </span>
            <span className="font-label-mono text-[10.5px]">
              Score {aiRecommended.suitabilityScore}
            </span>
          </button>
        </div>

        <div className="lg:col-span-4 space-y-1">
          <label
            htmlFor="state-override-select"
            className="block text-[10.5px] font-semibold uppercase tracking-wider text-[#475467]"
          >
            2. Select My Own Location (Override)
          </label>
          <select
            id="state-override-select"
            value={selectedOverrideStateId || aiRecommended.state.id}
            onChange={(e) =>
              onSelectOverrideState(
                e.target.value === aiRecommended.state.id ? null : e.target.value
              )
            }
            className="w-full rounded-lg border border-[#D0D5DD] bg-white px-3 py-2.5 text-xs font-semibold text-[#102B46] focus:border-[#C69A55] focus:outline-none"
          >
            {rows.map((r) => (
              <option key={r.state.id} value={r.state.id}>
                #{r.rank} {r.state.name} — Fit {r.suitabilityScore}/100 ({r.state.region})
              </option>
            ))}
          </select>
        </div>

        <div className="lg:col-span-4 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setViewMode('compare')}
            className={`flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg border px-3 py-2.5 text-xs font-semibold transition ${
              viewMode === 'compare'
                ? 'border-[#102B46] bg-[#102B46] text-white'
                : 'border-[#D0D5DD] bg-white text-[#475467] hover:border-[#C69A55]'
            }`}
          >
            <ArrowRightLeft className="h-3.5 w-3.5" />
            Compare 2 States
          </button>
          <button
            type="button"
            onClick={() => setViewMode('all')}
            className={`flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg border px-3 py-2.5 text-xs font-semibold transition ${
              viewMode === 'all'
                ? 'border-[#102B46] bg-[#102B46] text-white'
                : 'border-[#D0D5DD] bg-white text-[#475467] hover:border-[#C69A55]'
            }`}
          >
            <Scale className="h-3.5 w-3.5" />
            All {rows.length} States
          </button>
        </div>
      </div>

      {/* Mode 1: AI Recommended vs User Selected Side-by-Side Table */}
      {viewMode === 'compare' ? (
        <div className="space-y-4">
          <div className="overflow-x-auto rounded-xl border border-[#E4E7EC]">
            <table className="w-full min-w-[540px] text-left text-xs">
              <thead className="bg-[#FAFBFD] text-[10.5px] uppercase tracking-wider text-[#667085]">
                <tr>
                  <th className="px-4 py-3 font-semibold">Parameter</th>
                  <th className="px-4 py-3 font-semibold text-[#102B46]">
                    AI Recommended: {aiRecommended.state.name}
                  </th>
                  <th className="px-4 py-3 font-semibold text-[#9E783B]">
                    {aiRecommended.state.id === activeState.state.id
                      ? 'Active Selection (Same)'
                      : `Your Selection: ${activeState.state.name}`}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F2F4F7]">
                {[
                  {
                    label: 'Overall Suitability Score',
                    a: `${aiRecommended.suitabilityScore} / 100`,
                    b: `${activeState.suitabilityScore} / 100`,
                  },
                  {
                    label: 'Indicative Setup Cost',
                    a: formatMoney(aiRecommended.estimatedSetupCostUsd, currency, true),
                    b: formatMoney(activeState.estimatedSetupCostUsd, currency, true),
                  },
                  {
                    label: 'Indicative Land / Facility Cost',
                    a: formatMoney(aiRecommended.estimatedLandCostUsd, currency, true),
                    b: formatMoney(activeState.estimatedLandCostUsd, currency, true),
                  },
                  {
                    label: 'Indicative Annual Fixed OPEX',
                    a: formatMoney(aiRecommended.estimatedAnnualOpexUsd, currency, true),
                    b: formatMoney(activeState.estimatedAnnualOpexUsd, currency, true),
                  },
                  {
                    label: 'Labour Cost Advantage Index',
                    a: `${aiRecommended.state.scores.labourCostAdvantage} / 100`,
                    b: `${activeState.state.scores.labourCostAdvantage} / 100`,
                  },
                  {
                    label: 'Logistics & Port Connectivity',
                    a: `${aiRecommended.state.scores.logisticsAndConnectivity} / 100 (Ports ${aiRecommended.state.scores.portAndAirportAccess})`,
                    b: `${activeState.state.scores.logisticsAndConnectivity} / 100 (Ports ${activeState.state.scores.portAndAirportAccess})`,
                  },
                  {
                    label: 'Est. Incentive Offset (Verify Policy)',
                    a: `~${formatMoney(aiRecommended.estimatedIncentiveSavingsUsd, currency, true)} (${aiRecommended.state.incentiveOffsetPctHint}% ref.)`,
                    b: `~${formatMoney(activeState.estimatedIncentiveSavingsUsd, currency, true)} (${activeState.state.incentiveOffsetPctHint}% ref.)`,
                  },
                  {
                    label: 'Regulatory Ease Index',
                    a: `${aiRecommended.state.scores.regulatoryEase} / 100`,
                    b: `${activeState.state.scores.regulatoryEase} / 100`,
                  },
                  {
                    label: 'Estimated ROI (Annual)',
                    a: `${aiRecommended.estimatedRoiPct.toFixed(1)}%`,
                    b: `${activeState.estimatedRoiPct.toFixed(1)}%`,
                  },
                  {
                    label: 'Break-Even Units / yr',
                    a: aiRecommended.estimatedBreakEvenUnits?.toLocaleString() || 'N/A',
                    b: activeState.estimatedBreakEvenUnits?.toLocaleString() || 'N/A',
                  },
                  {
                    label: 'Key Industrial Hubs',
                    a: aiRecommended.state.keyIndustrialHubs.slice(0, 3).join(', '),
                    b: activeState.state.keyIndustrialHubs.slice(0, 3).join(', '),
                  },
                ].map((row) => (
                  <tr key={row.label} className="hover:bg-[#FAFBFD]">
                    <td className="px-4 py-2.5 font-medium text-[#344054]">{row.label}</td>
                    <td className="px-4 py-2.5 font-semibold text-[#102B46] tabular-nums">
                      {row.a}
                    </td>
                    <td className="px-4 py-2.5 font-semibold text-[#7D5E29] tabular-nums">
                      {row.b}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Transparent Trade-off Explanation */}
          <div className="rounded-xl border border-[#E5DFD3] bg-[#F7F4ED] p-4 space-y-3 text-xs">
            <p className="font-semibold text-[#102B46]">{comparison.summaryText}</p>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              <div className="rounded-lg bg-white border border-[#E5DFD3] p-3 space-y-1.5">
                <div className="inline-flex items-center gap-1.5 font-semibold text-[#027A48]">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Advantages of {activeState.state.name}
                </div>
                <ul className="space-y-1 text-[#475467]">
                  {comparison.advantagesOfChoice.map((a) => (
                    <li key={a}>• {a}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-lg bg-white border border-[#E5DFD3] p-3 space-y-1.5">
                <div className="inline-flex items-center gap-1.5 font-semibold text-[#B45309]">
                  <AlertTriangle className="h-3.5 w-3.5" />
                  Trade-offs / Risks to Evaluate
                </div>
                <ul className="space-y-1 text-[#475467]">
                  {comparison.disadvantagesOfChoice.map((d) => (
                    <li key={d}>• {d}</li>
                  ))}
                </ul>
              </div>
            </div>
            <p className="text-[11px] text-[#667085]">
              <strong>Policy Reference:</strong> {activeState.state.policyNote}
            </p>
          </div>
        </div>
      ) : (
        /* Mode 2: Compare All Shortlisted States Matrix */
        <div className="space-y-2.5">
          {rows.map((r) => (
            <button
              key={r.state.id}
              type="button"
              onClick={() => {
                onSelectOverrideState(r.isAiRecommended ? null : r.state.id);
                setViewMode('compare');
              }}
              className={`w-full rounded-xl border p-4 text-left transition-colors ${
                r.state.id === activeState.state.id
                  ? 'border-[#102B46] bg-[#FAF8F3]'
                  : 'border-[#E4E7EC] bg-white hover:border-[#C69A55]'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-label-mono text-xs text-[#667085]">#{r.rank}</span>
                  <MapPin className="h-3.5 w-3.5 text-[#C69A55]" />
                  <span className="font-display text-sm font-bold text-[#102B46]">
                    {r.state.name}
                  </span>
                  <span className="text-[11px] text-[#667085]">({r.state.region})</span>
                  {r.isAiRecommended && (
                    <span className="rounded bg-[#102B46] px-2 py-0.5 text-[9.5px] font-semibold uppercase text-[#D9B67A]">
                      AI Top Fit
                    </span>
                  )}
                  {r.isUserPreferred && (
                    <span className="rounded bg-[#ECFDF3] border border-[#ABEFC6] px-2 py-0.5 text-[9.5px] font-semibold text-[#027A48]">
                      Shortlisted
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-4 text-xs tabular-nums">
                  <span className="text-[#475467]">
                    Setup: <strong>{formatMoney(r.estimatedSetupCostUsd, currency, true)}</strong>
                  </span>
                  <span className="text-[#027A48] font-semibold">
                    ROI: {r.estimatedRoiPct.toFixed(1)}%
                  </span>
                  <span className="font-display text-base font-bold text-[#102B46]">
                    {r.suitabilityScore}
                  </span>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[11px]">
                <div className="space-y-1">
                  <div className="flex justify-between text-[#667085]">
                    <span>Suitability Score</span>
                    <span>{r.suitabilityScore}/100</span>
                  </div>
                  <div className="h-2 rounded-full bg-[#E4E7EC] overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${r.suitabilityScore}%`,
                        backgroundColor: r.isAiRecommended ? '#102B46' : '#C69A55',
                      }}
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-[#667085]">
                    <span>Relative Setup Cost</span>
                    <span>{formatMoney(r.estimatedSetupCostUsd, currency, true)}</span>
                  </div>
                  <div className="h-2 rounded-full bg-[#E4E7EC] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#64748B]"
                      style={{
                        width: `${Math.max(8, (r.estimatedSetupCostUsd / maxSetup) * 100)}%`,
                      }}
                    />
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
