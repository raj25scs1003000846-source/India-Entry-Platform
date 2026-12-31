import React from 'react';
import type { CompanyProfileInput, CompanyType, CurrencyCode } from '../../types/assessment';
import { FX_RATES, FX_REFERENCE_DATE } from '../../data/intelligenceData';
import { SearchableCountrySelect } from './SearchableCountrySelect';
import { TermTooltip } from './TermTooltip';

interface CompanyProfileStepProps {
  company: CompanyProfileInput;
  onChange: (next: CompanyProfileInput) => void;
}

const COMPANY_TYPES: CompanyType[] = [
  'Startup',
  'SME',
  'Mid-sized enterprise',
  'Large enterprise',
];

export const CompanyProfileStep: React.FC<CompanyProfileStepProps> = ({
  company,
  onChange,
}) => {
  const update = <K extends keyof CompanyProfileInput>(
    key: K,
    val: CompanyProfileInput[K]
  ) => onChange({ ...company, [key]: val });

  return (
    <div className="space-y-6">
      <div>
        <h3 className="font-editorial text-2xl sm:text-3xl font-medium text-[#102B46]">
          Tell us about your company and origin market
        </h3>
        <p className="mt-1.5 text-sm text-[#667085]">
          Your origin country, revenue scale, and available investment capital shape
          suitable entry structures, <TermTooltip term="FDI" /> pathways, and realistic
          localisation budgets.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <label
            htmlFor="country-origin"
            className="block text-xs font-semibold text-[#102B46] mb-1.5"
          >
            Country of Origin *
          </label>
          <SearchableCountrySelect
            id="country-origin"
            value={company.originCountry}
            onChange={(val) => update('originCountry', val)}
          />
        </div>

        <div>
          <label
            htmlFor="company-name"
            className="block text-xs font-semibold text-[#102B46] mb-1.5"
          >
            Company Name *
          </label>
          <input
            id="company-name"
            type="text"
            value={company.companyName}
            onChange={(e) => update('companyName', e.target.value)}
            placeholder="e.g., Nippon Precision Systems"
            className="w-full rounded-lg border border-[#D0D5DD] bg-white px-3.5 py-2.5 text-sm focus:border-[#C69A55] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="company-website"
            className="block text-xs font-semibold text-[#102B46] mb-1.5"
          >
            Company Website <span className="font-normal text-[#98A2B3]">(optional)</span>
          </label>
          <input
            id="company-website"
            type="url"
            value={company.companyWebsite}
            onChange={(e) => update('companyWebsite', e.target.value)}
            placeholder="https://company.example"
            className="w-full rounded-lg border border-[#D0D5DD] bg-white px-3.5 py-2.5 text-sm focus:border-[#C69A55] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="company-type"
            className="block text-xs font-semibold text-[#102B46] mb-1.5"
          >
            Company Type
          </label>
          <select
            id="company-type"
            value={company.companyType}
            onChange={(e) => update('companyType', e.target.value as CompanyType)}
            className="w-full rounded-lg border border-[#D0D5DD] bg-white px-3.5 py-2.5 text-sm focus:border-[#C69A55] focus:outline-none"
          >
            {COMPANY_TYPES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="years-op"
            className="block text-xs font-semibold text-[#102B46] mb-1.5"
          >
            Years of Operation
          </label>
          <select
            id="years-op"
            value={company.yearsOfOperation}
            onChange={(e) => update('yearsOfOperation', e.target.value)}
            className="w-full rounded-lg border border-[#D0D5DD] bg-white px-3.5 py-2.5 text-sm focus:border-[#C69A55] focus:outline-none"
          >
            <option>Under 2 years</option>
            <option>2–5 years</option>
            <option>5–10 years</option>
            <option>10–25 years</option>
            <option>25+ years</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="annual-rev"
            className="block text-xs font-semibold text-[#102B46] mb-1.5"
          >
            Annual Revenue Range
          </label>
          <select
            id="annual-rev"
            value={company.annualRevenueRange}
            onChange={(e) => update('annualRevenueRange', e.target.value)}
            className="w-full rounded-lg border border-[#D0D5DD] bg-white px-3.5 py-2.5 text-sm focus:border-[#C69A55] focus:outline-none"
          >
            <option>Pre-revenue / Under USD 1M</option>
            <option>USD 1M – 5M</option>
            <option>USD 5M – 25M</option>
            <option>USD 25M – 100M</option>
            <option>Over USD 100M</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="operating-countries"
            className="block text-xs font-semibold text-[#102B46] mb-1.5"
          >
            Current Operating Countries
          </label>
          <input
            id="operating-countries"
            type="text"
            value={company.operatingCountries}
            onChange={(e) => update('operatingCountries', e.target.value)}
            placeholder="e.g., Japan, Thailand, Germany"
            className="w-full rounded-lg border border-[#D0D5DD] bg-white px-3.5 py-2.5 text-sm focus:border-[#C69A55] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="india-presence"
            className="block text-xs font-semibold text-[#102B46] mb-1.5"
          >
            Existing Indian Presence
          </label>
          <select
            id="india-presence"
            value={company.existingIndiaPresence}
            onChange={(e) => update('existingIndiaPresence', e.target.value)}
            className="w-full rounded-lg border border-[#D0D5DD] bg-white px-3.5 py-2.5 text-sm focus:border-[#C69A55] focus:outline-none"
          >
            <option>None yet</option>
            <option>Distributor / Export buyers only</option>
            <option>Liaison / Representative Office</option>
            <option>Branch Office / Indian Partner</option>
            <option>Existing Subsidiary / Plant</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="reporting-currency"
            className="block text-xs font-semibold text-[#102B46] mb-1.5"
          >
            Display / Reporting Currency
          </label>
          <select
            id="reporting-currency"
            value={company.reportingCurrency}
            onChange={(e) => update('reportingCurrency', e.target.value as CurrencyCode)}
            className="w-full rounded-lg border border-[#D0D5DD] bg-white px-3.5 py-2.5 text-sm focus:border-[#C69A55] focus:outline-none"
          >
            {(Object.keys(FX_RATES) as CurrencyCode[]).map((code) => (
              <option key={code} value={code}>
                {FX_RATES[code].label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Available Investment Capital */}
      <div className="rounded-xl border border-[#E5DFD3] bg-[#F7F4ED] p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <label
            htmlFor="available-capital"
            className="text-xs font-semibold text-[#102B46]"
          >
            Approximate Available Investment Capital (USD equivalent)
          </label>
          <span className="font-label-mono text-xs font-semibold text-[#102B46]">
            ${company.availableCapitalUsd.toLocaleString('en-US')}
          </span>
        </div>
        <input
          id="available-capital"
          type="number"
          min={25000}
          step={25000}
          value={company.availableCapitalUsd}
          onChange={(e) =>
            update('availableCapitalUsd', Math.max(0, Number(e.target.value) || 0))
          }
          className="w-full sm:w-72 rounded-lg border border-[#D0D5DD] bg-white px-3.5 py-2 text-sm focus:border-[#C69A55] focus:outline-none"
        />
        <p className="mt-2 text-[11px] text-[#7D5E29]">
          Currency conversions across the report use: {FX_REFERENCE_DATE}.
        </p>
      </div>
    </div>
  );
};
