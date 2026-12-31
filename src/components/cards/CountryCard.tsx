import React from 'react';
import { ArrowRight } from 'lucide-react';
import type { CountryProfile } from '../../data/siteData';

interface CountryCardProps {
  country: CountryProfile;
  onExplore: (country: CountryProfile) => void;
}

export const CountryCard: React.FC<CountryCardProps> = ({ country, onExplore }) => {
  return (
    <article className="group flex h-full flex-col justify-between rounded-xl border border-[#E4E7EC] bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C69A55]/70 hover:shadow-[0_12px_28px_rgba(16,43,70,0.08)]">
      <div>
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="text-3xl leading-none" role="img" aria-label={`${country.name} flag`}>
              {country.flag}
            </span>
            <div>
              <h3 className="font-display text-lg font-bold text-[#102B46]">
                {country.name}
              </h3>
              <span className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#9E783B]">
                {country.isoCode} Focus Desk
              </span>
            </div>
          </div>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-[#475467]">
          {country.summary}
        </p>

        <div className="mt-4 rounded-lg bg-[#F7F4ED] px-3.5 py-2.5 border border-[#E5DFD3]/70">
          <div className="text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#8A672F]">
            Typical Entry Structure
          </div>
          <div className="mt-0.5 text-xs font-medium text-[#172536]">
            {country.commonStructure}
          </div>
        </div>
      </div>

      <div className="mt-5 pt-4 border-t border-[#F2F4F7]">
        <button
          type="button"
          onClick={() => onExplore(country)}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#102B46] transition-colors group-hover:text-[#9E783B]"
        >
          <span>Explore India-entry requirements</span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </button>
      </div>
    </article>
  );
};
