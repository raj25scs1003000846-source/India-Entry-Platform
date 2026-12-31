import React from 'react';
import { Sparkles } from 'lucide-react';
import type { IndustryProductInput } from '../../types/assessment';
import { INDUSTRY_PROFILES } from '../../data/intelligenceData';
import { TermTooltip } from './TermTooltip';

interface IndustryProductStepProps {
  product: IndustryProductInput;
  onSelectIndustry: (industryId: string) => void;
  onChange: (next: IndustryProductInput) => void;
}

export const IndustryProductStep: React.FC<IndustryProductStepProps> = ({
  product,
  onSelectIndustry,
  onChange,
}) => {
  const industry =
    INDUSTRY_PROFILES.find((p) => p.id === product.industryId) || INDUSTRY_PROFILES[0];

  const update = <K extends keyof IndustryProductInput>(
    key: K,
    val: IndustryProductInput[K]
  ) => onChange({ ...product, [key]: val });

  return (
    <div className="space-y-6">
      <div>
        <h3 className="font-editorial text-2xl sm:text-3xl font-medium text-[#102B46]">
          Identify your industry &amp; exact product
        </h3>
        <p className="mt-1.5 text-sm text-[#667085]">
          Changing the industry updates illustrative market benchmarks, customs duty
          starting assumptions, and hub fit rankings. You can edit every number freely.
        </p>
      </div>

      {/* 18 Industry Selector Grid */}
      <div className="flex flex-wrap gap-2">
        {INDUSTRY_PROFILES.map((ind) => {
          const active = ind.id === product.industryId;
          return (
            <button
              key={ind.id}
              type="button"
              onClick={() => onSelectIndustry(ind.id)}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                active
                  ? 'border-[#102B46] bg-[#102B46] text-[#F7F4ED]'
                  : 'border-[#E4E7EC] bg-white text-[#344054] hover:border-[#C69A55]'
              }`}
            >
              {ind.name}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <label
            htmlFor="product-name"
            className="block text-xs font-semibold text-[#102B46] mb-1.5"
          >
            Exact Product / Service Name *
          </label>
          <input
            id="product-name"
            type="text"
            value={product.productName}
            onChange={(e) => update('productName', e.target.value)}
            placeholder="e.g., EV DC-DC Converter Module"
            className="w-full rounded-lg border border-[#D0D5DD] bg-white px-3.5 py-2.5 text-sm focus:border-[#C69A55] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="product-price"
            className="block text-xs font-semibold text-[#102B46] mb-1.5"
          >
            Intended Selling Price (USD / unit) *
          </label>
          <input
            id="product-price"
            type="number"
            min={1}
            value={product.sellingPriceUsd}
            onChange={(e) =>
              update('sellingPriceUsd', Math.max(1, Number(e.target.value) || 0))
            }
            className="w-full rounded-lg border border-[#D0D5DD] bg-white px-3.5 py-2.5 text-sm focus:border-[#C69A55] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="expected-sales"
            className="block text-xs font-semibold text-[#102B46] mb-1.5"
          >
            Expected Annual Sales Volume (units) *
          </label>
          <input
            id="expected-sales"
            type="number"
            min={1}
            value={product.expectedAnnualSalesUnits}
            onChange={(e) =>
              update('expectedAnnualSalesUnits', Math.max(1, Number(e.target.value) || 0))
            }
            className="w-full rounded-lg border border-[#D0D5DD] bg-white px-3.5 py-2.5 text-sm focus:border-[#C69A55] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="customer-segment"
            className="block text-xs font-semibold text-[#102B46] mb-1.5"
          >
            Customer Segment
          </label>
          <select
            id="customer-segment"
            value={product.customerSegment}
            onChange={(e) =>
              update('customerSegment', e.target.value as 'B2B' | 'B2C' | 'Both')
            }
            className="w-full rounded-lg border border-[#D0D5DD] bg-white px-3.5 py-2.5 text-sm focus:border-[#C69A55] focus:outline-none"
          >
            <option value="B2B">B2B (Enterprise / OEM / Wholesale)</option>
            <option value="B2C">B2C (Consumer Retail / D2C)</option>
            <option value="Both">Both B2B &amp; B2C</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="income-segment"
            className="block text-xs font-semibold text-[#102B46] mb-1.5"
          >
            Target Pricing / Income Segment
          </label>
          <select
            id="income-segment"
            value={product.incomeSegment}
            onChange={(e) =>
              update(
                'incomeSegment',
                e.target.value as 'Value' | 'Mid-Market' | 'Premium / Enterprise'
              )
            }
            className="w-full rounded-lg border border-[#D0D5DD] bg-white px-3.5 py-2.5 text-sm focus:border-[#C69A55] focus:outline-none"
          >
            <option>Value</option>
            <option>Mid-Market</option>
            <option>Premium / Enterprise</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="manufactured-already"
            className="block text-xs font-semibold text-[#102B46] mb-1.5"
          >
            Similar Products Already Made in India?
          </label>
          <select
            id="manufactured-already"
            value={product.manufacturedInIndiaAlready}
            onChange={(e) =>
              update(
                'manufacturedInIndiaAlready',
                e.target.value as 'yes' | 'partially' | 'no' | 'unsure'
              )
            }
            className="w-full rounded-lg border border-[#D0D5DD] bg-white px-3.5 py-2.5 text-sm focus:border-[#C69A55] focus:outline-none"
          >
            <option value="yes">Yes — strong domestic supply</option>
            <option value="partially">Partially — key components imported</option>
            <option value="no">No — largely imported today</option>
            <option value="unsure">Unsure</option>
          </select>
        </div>
      </div>

      {/* Provisional HS Code Classification Helper */}
      <div className="rounded-xl border border-[#C69A55]/45 bg-[#F7F4ED] p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#102B46]">
            <Sparkles className="h-4 w-4 text-[#9E783B]" />
            <span>
              <TermTooltip term="HS Code" /> Classification Assistant (Provisional)
            </span>
          </div>
          <label className="inline-flex items-center gap-2 text-xs text-[#475467] cursor-pointer">
            <input
              type="checkbox"
              checked={product.hsCodeUnknown}
              onChange={(e) => update('hsCodeUnknown', e.target.checked)}
              className="accent-[#102B46]"
            />
            <span>I don’t know the exact HS Code</span>
          </label>
        </div>

        {product.hsCodeUnknown ? (
          <div className="rounded-lg border border-[#E5DFD3] bg-white p-3.5 text-xs leading-relaxed text-[#344054]">
            <strong className="text-[#102B46]">
              Provisional Chapter Hint ({industry.name}): {industry.hsChapterHint}
            </strong>
            <p className="mt-1 text-[#667085]">
              {industry.hsDescriptionHint}. <em>Not an official customs ruling — verify
              exact 8-digit tariff and applicable duties with a licensed customs broker.</em>
            </p>
          </div>
        ) : (
          <input
            type="text"
            value={product.hsCode}
            onChange={(e) => update('hsCode', e.target.value)}
            placeholder={`e.g., ${industry.hsChapterHint.split('/')[0].trim()}00`}
            className="w-full sm:w-64 rounded-lg border border-[#D0D5DD] bg-white px-3.5 py-2 text-sm focus:border-[#C69A55] focus:outline-none"
          />
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="product-specs"
            className="block text-xs font-semibold text-[#102B46] mb-1.5"
          >
            Key Specifications / Notes
          </label>
          <input
            id="product-specs"
            type="text"
            value={product.productSpecs}
            onChange={(e) => update('productSpecs', e.target.value)}
            placeholder="Power rating, materials, certifications..."
            className="w-full rounded-lg border border-[#D0D5DD] bg-white px-3.5 py-2.5 text-sm focus:border-[#C69A55] focus:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="competitors"
            className="block text-xs font-semibold text-[#102B46] mb-1.5"
          >
            Known Competitors in India
          </label>
          <input
            id="competitors"
            type="text"
            value={product.existingCompetitors}
            onChange={(e) => update('existingCompetitors', e.target.value)}
            placeholder="Domestic or multinational brands"
            className="w-full rounded-lg border border-[#D0D5DD] bg-white px-3.5 py-2.5 text-sm focus:border-[#C69A55] focus:outline-none"
          />
        </div>
      </div>
    </div>
  );
};
