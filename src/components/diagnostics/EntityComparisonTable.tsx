import React, { useState } from 'react';
import { ENTITY_COMPARISONS } from '../../data/siteData';
import { ProvisionalBadge } from '../common/SectionHeader';

export const EntityComparisonTable: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('wos');
  const active =
    ENTITY_COMPARISONS.find((e) => e.id === selectedId) || ENTITY_COMPARISONS[0];

  return (
    <div className="space-y-5">
      {/* Mobile / Interactive Selector Pills */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {ENTITY_COMPARISONS.map((entity) => (
            <button
              key={entity.id}
              type="button"
              onClick={() => setSelectedId(entity.id)}
              className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition border ${
                selectedId === entity.id
                  ? 'bg-[#102B46] text-white border-[#102B46]'
                  : 'bg-white text-[#475467] border-[#E4E7EC] hover:border-[#C69A55]/70'
              }`}
            >
              {entity.shortName}
              {entity.isDefault && (
                <span
                  className={`ml-1.5 rounded px-1.5 py-0.5 text-[9.5px] uppercase tracking-wider ${
                    selectedId === entity.id
                      ? 'bg-[#C69A55] text-[#0A1B2E]'
                      : 'bg-[#F7F4ED] text-[#8A672F]'
                  }`}
                >
                  Common
                </span>
              )}
            </button>
          ))}
        </div>
        <ProvisionalBadge label="Illustrative Structure Guide — Verify with Advisor" />
      </div>

      {/* Focused Card for Selected Entity */}
      <div className="rounded-xl border border-[#C69A55]/45 bg-[#F7F4ED]/65 p-5 sm:p-6">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3">
          <div>
            <h4 className="font-display text-lg font-bold text-[#102B46]">
              {active.name}
            </h4>
            <p className="mt-1 text-sm text-[#475467]">{active.recommendedFor}</p>
          </div>
          <span className="inline-flex w-fit shrink-0 items-center rounded-md border border-[#102B46]/20 bg-white px-3 py-1 text-xs font-semibold text-[#102B46]">
            Compliance Load: {active.complianceLoad}
          </span>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 text-xs sm:text-[13px]">
          <div className="rounded-lg border border-[#E5DFD3] bg-white p-3.5">
            <div className="text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#9E783B]">
              Ownership &amp; Control
            </div>
            <p className="mt-1 text-[#172536] leading-relaxed">{active.ownership}</p>
          </div>
          <div className="rounded-lg border border-[#E5DFD3] bg-white p-3.5">
            <div className="text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#9E783B]">
              Permitted Activities
            </div>
            <p className="mt-1 text-[#172536] leading-relaxed">
              {active.permittedActivities}
            </p>
          </div>
          <div className="rounded-lg border border-[#E5DFD3] bg-white p-3.5">
            <div className="text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#9E783B]">
              Approval Route
            </div>
            <p className="mt-1 text-[#172536] leading-relaxed">
              {active.approvalRoute}
            </p>
          </div>
          <div className="rounded-lg border border-[#E5DFD3] bg-white p-3.5">
            <div className="text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#9E783B]">
              Liability
            </div>
            <p className="mt-1 text-[#172536] leading-relaxed">{active.liability}</p>
          </div>
          <div className="rounded-lg border border-[#E5DFD3] bg-white p-3.5">
            <div className="text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#9E783B]">
              Tax &amp; Repatriation Note
            </div>
            <p className="mt-1 text-[#172536] leading-relaxed">
              {active.taxNote} {active.repatriation}
            </p>
          </div>
          <div className="rounded-lg border border-[#E5DFD3] bg-white p-3.5">
            <div className="text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#9E783B]">
              Directors / Representation
            </div>
            <p className="mt-1 text-[#172536] leading-relaxed">
              {active.minDirectorsNote}
            </p>
          </div>
        </div>
      </div>

      {/* Desktop Full Matrix */}
      <div className="hidden lg:block overflow-x-auto rounded-xl border border-[#E4E7EC] bg-white">
        <table className="w-full text-left border-collapse text-[13px]">
          <thead>
            <tr className="bg-[#102B46] text-white">
              <th className="px-4 py-3.5 font-semibold">Entity Structure</th>
              <th className="px-4 py-3.5 font-semibold">Permitted Activities</th>
              <th className="px-4 py-3.5 font-semibold">Liability</th>
              <th className="px-4 py-3.5 font-semibold">Ownership</th>
              <th className="px-4 py-3.5 font-semibold">Approval Considerations</th>
              <th className="px-4 py-3.5 font-semibold">Compliance</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E4E7EC]">
            {ENTITY_COMPARISONS.map((item) => (
              <tr
                key={item.id}
                onClick={() => setSelectedId(item.id)}
                className={`cursor-pointer transition-colors ${
                  selectedId === item.id ? 'bg-[#F7F4ED]' : 'hover:bg-[#FAFBFD]'
                }`}
              >
                <td className="px-4 py-3.5 font-semibold text-[#102B46] align-top">
                  {item.shortName}
                </td>
                <td className="px-4 py-3.5 text-[#475467] align-top">
                  {item.permittedActivities}
                </td>
                <td className="px-4 py-3.5 text-[#475467] align-top">
                  {item.liability}
                </td>
                <td className="px-4 py-3.5 text-[#475467] align-top">
                  {item.ownership}
                </td>
                <td className="px-4 py-3.5 text-[#475467] align-top">
                  {item.approvalRoute}
                </td>
                <td className="px-4 py-3.5 align-top">
                  <span className="rounded bg-[#F2F4F7] px-2 py-0.5 text-xs font-medium text-[#344054] whitespace-nowrap">
                    {item.complianceLoad}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
