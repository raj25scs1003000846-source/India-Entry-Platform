import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, MapPin, Search } from 'lucide-react';
import {
  HERO_SEARCH_SUGGESTIONS,
  INTRO_CITIES,
  type IntroCityId,
} from '../../data/introData';
import { IndiaInteractiveMap } from './IndiaInteractiveMap';

interface UnifiedHeroSectionProps {
  selectedCityId: IntroCityId;
  searchQuery: string;
  onSearchQueryChange: (value: string) => void;
  onSearchSubmit: (value?: string) => void;
  onSelectCityFromMap: (cityId: IntroCityId) => void;
  onScrollToCities: () => void;
  onEnterPlatform: () => void;
}

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export const UnifiedHeroSection: React.FC<UnifiedHeroSectionProps> = ({
  selectedCityId,
  searchQuery,
  onSearchQueryChange,
  onSearchSubmit,
  onSelectCityFromMap,
  onScrollToCities,
  onEnterPlatform,
}) => {
  const activeCity =
    INTRO_CITIES.find((c) => c.id === selectedCityId) || INTRO_CITIES[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchSubmit();
  };

  return (
    <section
      id="unified-hero"
      aria-label="India business and manufacturing gateway"
      className="relative mx-auto w-full max-w-[1340px] px-5 pt-8 pb-14 sm:px-8 sm:pt-12 sm:pb-16 lg:px-12 lg:pt-14 lg:pb-20"
    >
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
        {/* Left: Editorial Headline, Search & CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.56, ease: EASE_EDITORIAL }}
          className="lg:col-span-7 space-y-5 text-center lg:text-left"
        >
          <div className="inline-flex items-center gap-2.5">
            <span className="h-[1px] w-7 bg-[#C69A55]" aria-hidden="true" />
            <span className="font-label-mono text-[10.5px] font-medium uppercase tracking-[0.22em] text-[#244D73]">
              Digital Gateway for Global Businesses
            </span>
          </div>

          <h1 className="font-editorial text-[38px] sm:text-[52px] xl:text-[60px] font-medium leading-[1.05] tracking-[0.015em] text-[#102B46]">
            India Market Entry &amp; Foreign Business Expansion Platform.
          </h1>

          <p className="mx-auto lg:mx-0 max-w-2xl text-[15px] sm:text-[16.5px] leading-[1.68] text-[#4A5568]">
            Setting up a business in India as a foreigner made clear: explore Wholly Owned
            Subsidiary setup, FDI eligibility, manufacturing clusters, FEMA compliance, and
            independent Indian CA &amp; CS consultants across Japan, US, Singapore, and
            Mauritius corridors.
          </p>

          {/* Prominent Product / Industry Exploration Search Bar */}
          <form
            onSubmit={handleSubmit}
            className="mx-auto lg:mx-0 max-w-2xl pt-1"
            role="search"
            aria-label="Search Indian industries, products, and manufacturing opportunities"
          >
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 rounded-2xl border border-[#102B46]/20 bg-white p-2 shadow-[0_10px_30px_rgba(16,43,70,0.08)] focus-within:border-[#C69A55] transition-colors">
              <div className="relative flex flex-1 items-center">
                <Search
                  className="pointer-events-none ml-3 h-4.5 w-4.5 shrink-0 text-[#9E783B]"
                  aria-hidden="true"
                />
                <label htmlFor="hero-opportunity-search" className="sr-only">
                  Search products, industries, or manufacturing hubs
                </label>
                <input
                  id="hero-opportunity-search"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => onSearchQueryChange(e.target.value)}
                  placeholder="Search EV, PCB, Pharma, SaaS..."
                  className="w-full bg-transparent px-3 py-2.5 text-sm text-[#172536] placeholder:text-[#8A94A6] focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#102B46] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#F7F4ED] transition hover:bg-[#1D4066] whitespace-nowrap shrink-0"
              >
                <span>Explore</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#D9B67A]" />
              </button>
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-center lg:justify-start gap-1.5">
              <span className="font-label-mono text-[10px] uppercase tracking-[0.14em] text-[#667085] mr-1">
                Try:
              </span>
              {HERO_SEARCH_SUGGESTIONS.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => {
                    onSearchQueryChange(term);
                    onSearchSubmit(term);
                  }}
                  className="rounded-full border border-[#102B46]/15 bg-white/80 px-2.5 py-1 text-[11px] font-medium text-[#244D73] transition hover:border-[#C69A55] hover:bg-[#FAF7F0] hover:text-[#102B46]"
                >
                  {term}
                </button>
              ))}
            </div>
          </form>

          {/* Primary / Secondary Actions + Focus Corridors */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
            <button
              type="button"
              onClick={onScrollToCities}
              className="inline-flex items-center gap-2 rounded-full bg-[#C69A55] px-6 py-3 text-xs font-semibold uppercase tracking-[0.13em] text-[#0A1B2E] shadow-xs transition hover:bg-[#D4AD6B]"
            >
              <span>Explore 5 Metro Hubs</span>
              <ArrowDown className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={onEnterPlatform}
              className="inline-flex items-center gap-2 rounded-full border border-[#102B46]/25 bg-white/85 px-5 py-3 text-xs font-semibold uppercase tracking-[0.13em] text-[#102B46] transition hover:border-[#102B46] hover:bg-[#102B46] hover:text-[#F7F4ED]"
            >
              <span>Enter Main Platform</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 pt-1">
            <span className="font-label-mono text-[10px] uppercase tracking-[0.16em] text-[#667085] mr-1">
              Priority Corridors:
            </span>
            {['Japan', 'United States', 'Singapore', 'Mauritius'].map((country) => (
              <span
                key={country}
                className="font-label-mono rounded-full border border-[#102B46]/15 bg-[#F7F4ED]/90 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.11em] text-[#244D73]"
              >
                {country}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Right: Interactive Geometric Gold India Map */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.08, ease: EASE_EDITORIAL }}
          className="lg:col-span-5 flex flex-col items-center gap-4"
        >
          <div className="w-full px-4 sm:px-6 lg:px-0">
            <IndiaInteractiveMap
              selectedCityId={selectedCityId}
              onSelectCity={onSelectCityFromMap}
            />
          </div>

          {/* Selected City Quick Preview Bar linked to Map */}
          <button
            type="button"
            onClick={() => onSelectCityFromMap(activeCity.id)}
            className="w-full max-w-[440px] rounded-xl border border-[#C69A55]/45 bg-white/90 px-4 py-3 text-left shadow-xs backdrop-blur-xs transition hover:border-[#102B46]"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="font-label-mono flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-[#9E783B]">
                  <MapPin className="h-3 w-3 shrink-0" />
                  <span>
                    Selected Hub {activeCity.orderLabel} / 05 • {activeCity.region}
                  </span>
                </div>
                <div className="mt-0.5 font-display text-sm font-bold text-[#102B46] truncate">
                  {activeCity.name} — {activeCity.landmarkLabel}
                </div>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1 text-[11px] font-semibold text-[#102B46]">
                View hub
                <ArrowDown className="h-3.5 w-3.5 text-[#C69A55]" />
              </span>
            </div>
          </button>
        </motion.div>
      </div>
    </section>
  );
};
