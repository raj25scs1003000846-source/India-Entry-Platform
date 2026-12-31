import React from 'react';
import {
  Ship,
  PackageSearch,
  Factory,
  Landmark,
  Building2,
  Cpu,
  Layers,
  Check,
} from 'lucide-react';
import type {
  BusinessObjectiveId,
  ConditionalObjectiveAnswers,
} from '../../types/assessment';
import { BUSINESS_OBJECTIVE_OPTIONS } from '../../data/intelligenceData';

const OBJ_ICONS: Partial<Record<BusinessObjectiveId, React.ComponentType<{ className?: string }>>> = {
  'export-to-india': Ship,
  'import-from-india': PackageSearch,
  'manufacture-in-india': Factory,
  'invest-in-india': Landmark,
  'establish-subsidiary': Building2,
  'rd-centre': Cpu,
  'hybrid-strategy': Layers,
};

interface BusinessObjectiveStepProps {
  objectives: BusinessObjectiveId[];
  details: ConditionalObjectiveAnswers;
  onToggleObjective: (id: BusinessObjectiveId) => void;
  onChangeDetails: (next: ConditionalObjectiveAnswers) => void;
}

export const BusinessObjectiveStep: React.FC<BusinessObjectiveStepProps> = ({
  objectives,
  details,
  onToggleObjective,
  onChangeDetails,
}) => {
  const update = <K extends keyof ConditionalObjectiveAnswers>(
    key: K,
    val: ConditionalObjectiveAnswers[K]
  ) => onChangeDetails({ ...details, [key]: val });

  const has = (id: BusinessObjectiveId) => objectives.includes(id);

  return (
    <div className="space-y-6">
      <div>
        <h3 className="font-editorial text-2xl sm:text-3xl font-medium text-[#102B46]">
          What is your primary business objective in India?
        </h3>
        <p className="mt-1.5 text-sm text-[#667085]">
          Select one or more objectives. Additional tailored questions will appear below
          only for the paths you choose.
        </p>
      </div>

      {/* 7 Selectable Visual Objective Cards */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {BUSINESS_OBJECTIVE_OPTIONS.map((opt) => {
          const Icon = OBJ_ICONS[opt.id] || Layers;
          const selected = has(opt.id);
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => onToggleObjective(opt.id)}
              aria-pressed={selected}
              className={`group relative flex h-full flex-col items-start rounded-xl border p-4 text-left transition-colors ${
                selected
                  ? 'border-[#102B46] bg-[#102B46] text-[#F7F4ED] shadow-sm'
                  : 'border-[#E4E7EC] bg-white text-[#172536] hover:border-[#C69A55]'
              }`}
            >
              <div className="flex w-full items-start justify-between gap-2">
                <div
                  className={`flex h-9 w-9 items-center justify-center rounded-lg ${
                    selected
                      ? 'bg-[#C69A55]/25 text-[#E7C88D]'
                      : 'bg-[#F7F4ED] text-[#102B46]'
                  }`}
                >
                  <Icon className="h-4.5 w-4.5" />
                </div>
                <span
                  className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                    selected
                      ? 'border-[#C69A55] bg-[#C69A55] text-[#0A1B2E]'
                      : 'border-[#D0D5DD]'
                  }`}
                >
                  {selected && <Check className="h-3 w-3" />}
                </span>
              </div>

              <span
                className={`mt-3 font-label-mono text-[9.5px] uppercase tracking-[0.14em] ${
                  selected ? 'text-[#D9B67A]' : 'text-[#9E783B]'
                }`}
              >
                {opt.badge}
              </span>
              <span className="mt-1 font-display text-[14.5px] font-bold leading-snug">
                {opt.title}
              </span>
              <span
                className={`mt-1.5 text-xs leading-relaxed ${
                  selected ? 'text-[#CBD5E1]' : 'text-[#667085]'
                }`}
              >
                {opt.shortDesc}
              </span>
            </button>
          );
        })}
      </div>

      {/* Conditional Follow-Up Questions */}
      <div className="space-y-4">
        {has('export-to-india') && (
          <div className="rounded-xl border border-[#E5DFD3] bg-[#FAF8F3] p-5 space-y-4">
            <h4 className="font-display text-sm font-bold text-[#102B46]">
              Follow-up: Export Products to India
            </h4>
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <label className="block text-xs font-semibold text-[#102B46] mb-1">
                  Current Selling Price (USD)
                </label>
                <input
                  type="number"
                  min={1}
                  value={details.exportCurrentSellingPriceUsd}
                  onChange={(e) =>
                    update('exportCurrentSellingPriceUsd', Number(e.target.value) || 0)
                  }
                  className="w-full rounded-lg border border-[#D0D5DD] bg-white px-3 py-2 text-sm focus:border-[#C69A55] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#102B46] mb-1">
                  Expected Annual Export Qty
                </label>
                <input
                  type="number"
                  min={1}
                  value={details.exportAnnualQuantity}
                  onChange={(e) =>
                    update('exportAnnualQuantity', Number(e.target.value) || 0)
                  }
                  className="w-full rounded-lg border border-[#D0D5DD] bg-white px-3 py-2 text-sm focus:border-[#C69A55] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#102B46] mb-1">
                  Target India Price (USD)
                </label>
                <input
                  type="number"
                  min={1}
                  value={details.exportTargetIndiaPriceUsd}
                  onChange={(e) =>
                    update('exportTargetIndiaPriceUsd', Number(e.target.value) || 0)
                  }
                  className="w-full rounded-lg border border-[#D0D5DD] bg-white px-3 py-2 text-sm focus:border-[#C69A55] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#102B46] mb-1">
                  Indian Distributor Status
                </label>
                <select
                  value={details.exportHasDistributor}
                  onChange={(e) =>
                    update(
                      'exportHasDistributor',
                      e.target.value as 'yes' | 'searching' | 'no'
                    )
                  }
                  className="w-full rounded-lg border border-[#D0D5DD] bg-white px-3 py-2 text-sm focus:border-[#C69A55] focus:outline-none"
                >
                  <option value="yes">Already appointed</option>
                  <option value="searching">Currently searching</option>
                  <option value="no">No distributor yet</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {has('manufacture-in-india') && (
          <div className="rounded-xl border border-[#E5DFD3] bg-[#FAF8F3] p-5 space-y-4">
            <h4 className="font-display text-sm font-bold text-[#102B46]">
              Follow-up: Manufacturing in India
            </h4>
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <label className="block text-xs font-semibold text-[#102B46] mb-1">
                  Required Capacity (units/yr)
                </label>
                <input
                  type="number"
                  min={1}
                  value={details.mfgCapacityUnitsPerYear}
                  onChange={(e) =>
                    update('mfgCapacityUnitsPerYear', Number(e.target.value) || 0)
                  }
                  className="w-full rounded-lg border border-[#D0D5DD] bg-white px-3 py-2 text-sm focus:border-[#C69A55] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#102B46] mb-1">
                  Manufacturing Complexity
                </label>
                <select
                  value={details.mfgComplexity}
                  onChange={(e) =>
                    update('mfgComplexity', e.target.value as 'Low' | 'Moderate' | 'High')
                  }
                  className="w-full rounded-lg border border-[#D0D5DD] bg-white px-3 py-2 text-sm focus:border-[#C69A55] focus:outline-none"
                >
                  <option>Low</option>
                  <option>Moderate</option>
                  <option>High</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#102B46] mb-1">
                  Machinery Source
                </label>
                <select
                  value={details.mfgMachinerySource}
                  onChange={(e) =>
                    update(
                      'mfgMachinerySource',
                      e.target.value as 'Imported' | 'Mixed' | 'Local'
                    )
                  }
                  className="w-full rounded-lg border border-[#D0D5DD] bg-white px-3 py-2 text-sm focus:border-[#C69A55] focus:outline-none"
                >
                  <option>Imported</option>
                  <option>Mixed</option>
                  <option>Local</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#102B46] mb-1">
                  Preferred Location
                </label>
                <select
                  value={details.mfgPreferredLocation}
                  onChange={(e) => update('mfgPreferredLocation', e.target.value)}
                  className="w-full rounded-lg border border-[#D0D5DD] bg-white px-3 py-2 text-sm focus:border-[#C69A55] focus:outline-none"
                >
                  <option>Undecided — Recommend Best Fit</option>
                  <option>Chennai / Tamil Nadu</option>
                  <option>Delhi NCR / Noida</option>
                  <option>Bengaluru / Karnataka</option>
                  <option>Hyderabad / Telangana</option>
                  <option>Mumbai / Pune / Maharashtra</option>
                  <option>Gujarat Industrial Corridor</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {has('import-from-india') && (
          <div className="rounded-xl border border-[#E5DFD3] bg-[#FAF8F3] p-5 space-y-4">
            <h4 className="font-display text-sm font-bold text-[#102B46]">
              Follow-up: Sourcing / Importing from India
            </h4>
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
              <div>
                <label className="block text-xs font-semibold text-[#102B46] mb-1">
                  Products to Source
                </label>
                <input
                  type="text"
                  value={details.importProductsToSource}
                  onChange={(e) => update('importProductsToSource', e.target.value)}
                  placeholder="e.g., Forged steel shafts, APIs"
                  className="w-full rounded-lg border border-[#D0D5DD] bg-white px-3 py-2 text-sm focus:border-[#C69A55] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#102B46] mb-1">
                  Destination Markets
                </label>
                <input
                  type="text"
                  value={details.importDestinationCountries}
                  onChange={(e) => update('importDestinationCountries', e.target.value)}
                  placeholder="e.g., USA, EU, Japan"
                  className="w-full rounded-lg border border-[#D0D5DD] bg-white px-3 py-2 text-sm focus:border-[#C69A55] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#102B46] mb-1">
                  Quality / Certification Req.
                </label>
                <input
                  type="text"
                  value={details.importQualityCertifications}
                  onChange={(e) => update('importQualityCertifications', e.target.value)}
                  placeholder="e.g., ISO 9001, IATF 16949"
                  className="w-full rounded-lg border border-[#D0D5DD] bg-white px-3 py-2 text-sm focus:border-[#C69A55] focus:outline-none"
                />
              </div>
            </div>
          </div>
        )}

        {has('invest-in-india') && (
          <div className="rounded-xl border border-[#E5DFD3] bg-[#FAF8F3] p-5 space-y-4">
            <h4 className="font-display text-sm font-bold text-[#102B46]">
              Follow-up: Investing in an Indian Business
            </h4>
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
              <div>
                <label className="block text-xs font-semibold text-[#102B46] mb-1">
                  Investment Mode
                </label>
                <select
                  value={details.investMode}
                  onChange={(e) =>
                    update(
                      'investMode',
                      e.target.value as 'Greenfield' | 'Acquisition' | 'Joint Venture'
                    )
                  }
                  className="w-full rounded-lg border border-[#D0D5DD] bg-white px-3 py-2 text-sm focus:border-[#C69A55] focus:outline-none"
                >
                  <option>Greenfield</option>
                  <option>Acquisition</option>
                  <option>Joint Venture</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#102B46] mb-1">
                  Ownership Preference
                </label>
                <select
                  value={details.investOwnershipPreference}
                  onChange={(e) =>
                    update(
                      'investOwnershipPreference',
                      e.target.value as '100% WOS' | 'Majority (51%+)' | 'Minority / JV'
                    )
                  }
                  className="w-full rounded-lg border border-[#D0D5DD] bg-white px-3 py-2 text-sm focus:border-[#C69A55] focus:outline-none"
                >
                  <option>100% WOS</option>
                  <option>Majority (51%+)</option>
                  <option>Minority / JV</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#102B46] mb-1">
                  Target Timeline
                </label>
                <select
                  value={details.investTimeline}
                  onChange={(e) => update('investTimeline', e.target.value)}
                  className="w-full rounded-lg border border-[#D0D5DD] bg-white px-3 py-2 text-sm focus:border-[#C69A55] focus:outline-none"
                >
                  <option>3–6 months</option>
                  <option>6–12 months</option>
                  <option>12–24 months</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {has('hybrid-strategy') && (
          <div className="rounded-xl border border-[#C69A55]/45 bg-[#F7F4ED] p-5 space-y-4">
            <h4 className="font-display text-sm font-bold text-[#102B46]">
              Follow-up: Hybrid Phased Strategy (Import → Local Assembly)
            </h4>
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <label className="block text-xs font-semibold text-[#102B46] mb-1">
                  Initial Import Volume / yr
                </label>
                <input
                  type="number"
                  min={0}
                  value={details.hybridInitialImportVolume}
                  onChange={(e) =>
                    update('hybridInitialImportVolume', Number(e.target.value) || 0)
                  }
                  className="w-full rounded-lg border border-[#D0D5DD] bg-white px-3 py-2 text-sm focus:border-[#C69A55] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#102B46] mb-1">
                  Local Assembly Share (%)
                </label>
                <input
                  type="number"
                  min={0}
                  max={100}
                  value={details.hybridLocalAssemblySharePct}
                  onChange={(e) =>
                    update('hybridLocalAssemblySharePct', Number(e.target.value) || 0)
                  }
                  className="w-full rounded-lg border border-[#D0D5DD] bg-white px-3 py-2 text-sm focus:border-[#C69A55] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#102B46] mb-1">
                  Local Component Sourcing (%)
                </label>
                <input
                  type="number"
                  min={0}
                  max={100}
                  value={details.hybridLocalComponentSharePct}
                  onChange={(e) =>
                    update('hybridLocalComponentSharePct', Number(e.target.value) || 0)
                  }
                  className="w-full rounded-lg border border-[#D0D5DD] bg-white px-3 py-2 text-sm focus:border-[#C69A55] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#102B46] mb-1">
                  Transition Target (months)
                </label>
                <input
                  type="number"
                  min={3}
                  max={60}
                  value={details.hybridTransitionMonths}
                  onChange={(e) =>
                    update('hybridTransitionMonths', Number(e.target.value) || 12)
                  }
                  className="w-full rounded-lg border border-[#D0D5DD] bg-white px-3 py-2 text-sm focus:border-[#C69A55] focus:outline-none"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
