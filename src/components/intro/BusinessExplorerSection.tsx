import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Factory,
  MapPin,
  RotateCcw,
  Search,
  ShieldCheck,
} from 'lucide-react';
import {
  BUSINESS_OPPORTUNITIES,
  INTRO_CITIES,
  OPPORTUNITY_CATEGORIES,
  type IntroCityId,
  type OpportunityCategory,
} from '../../data/introData';
import { ProvisionalBadge } from '../common/SectionHeader';

interface BusinessExplorerSectionProps {
  searchQuery: string;
  onSearchQueryChange: (value: string) => void;
  selectedCategory: 'All' | OpportunityCategory;
  onSelectCategory: (cat: 'All' | OpportunityCategory) => void;
  selectedCityFilter: 'All' | IntroCityId;
  onSelectCityFilter: (city: 'All' | IntroCityId) => void;
  onInspectCity: (cityId: IntroCityId) => void;
  onNavigateRoute: (path: string) => void;
}

const escapeRegex = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const matchesTerm = (haystack: string, term: string): boolean => {
  if (term.length <= 3) {
    return new RegExp(`\\b${escapeRegex(term)}\\b`, 'i').test(haystack);
  }
  return haystack.includes(term);
};

const CITY_NAME_MAP: Record<IntroCityId, string> = {
  mumbai: 'Mumbai',
  'delhi-ncr': 'Delhi NCR',
  bengaluru: 'Bengaluru',
  hyderabad: 'Hyderabad',
  chennai: 'Chennai',
};

const REGION_SHORT_MAP: Record<IntroCityId, string> = {
  mumbai: 'Maharashtra',
  'delhi-ncr': 'NCR',
  bengaluru: 'Karnataka',
  hyderabad: 'Telangana',
  chennai: 'Tamil Nadu',
};

export const BusinessExplorerSection: React.FC<BusinessExplorerSectionProps> = ({
  searchQuery,
  onSearchQueryChange,
  selectedCategory,
  onSelectCategory,
  selectedCityFilter,
  onSelectCityFilter,
  onInspectCity,
  onNavigateRoute,
}) => {
  const filteredOpportunities = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return BUSINESS_OPPORTUNITIES.filter((opp) => {
      if (selectedCategory !== 'All' && opp.category !== selectedCategory) {
        return false;
      }
      if (selectedCityFilter !== 'All' && !opp.cityIds.includes(selectedCityFilter)) {
        return false;
      }
      if (q) {
        const cityNames = opp.cityIds.map((id) => CITY_NAME_MAP[id]).join(' ');
        const haystack = [
          opp.title,
          opp.category,
          opp.entryType,
          opp.summary,
          opp.routeNote,
          cityNames,
          ...opp.corridors,
          ...opp.keywords,
        ]
          .join(' ')
          .toLowerCase();
        // Match all whitespace-separated terms or clean substring
        if (matchesTerm(haystack, q)) return true;
        const terms = q.split(/[\s,/&]+/).filter((t) => t.length > 1);
        return terms.length > 0 && terms.some((t) => matchesTerm(haystack, t));
      }
      return true;
    });
  }, [searchQuery, selectedCategory, selectedCityFilter]);

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    selectedCategory !== 'All' ||
    selectedCityFilter !== 'All';

  const resetFilters = () => {
    onSearchQueryChange('');
    onSelectCategory('All');
    onSelectCityFilter('All');
  };

  return (
    <section
      id="business-explorer"
      aria-labelledby="business-explorer-heading"
      className="py-16 sm:py-20 bg-[#F7F4ED] border-b border-[#E5DFD3]"
    >
      <div className="mx-auto max-w-[1340px] px-5 sm:px-8 lg:px-12 space-y-8">
        {/* Header */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <div className="font-label-mono inline-flex items-center gap-2 text-[10.5px] font-medium uppercase tracking-[0.2em] text-[#9E783B]">
              <span className="h-[1px] w-6 bg-[#C69A55]" aria-hidden="true" />
              <span>Product &amp; Industry Explorer</span>
            </div>
            <h2
              id="business-explorer-heading"
              className="mt-2.5 font-editorial text-[34px] sm:text-[44px] font-medium leading-[1.08] text-[#102B46]"
            >
              Manufacturing, Import-Export &amp; Foreign Investment in India
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#4A5568]">
              Explore Indian sectors for importing products, exporting from India, or
              building factories — matched to FDI routes, HS/IEC planning, and industrial
              hubs using local sample data.
            </p>
          </div>
          <ProvisionalBadge
            label="Sample Static Data — No Live Backend or AI"
            className="w-fit shrink-0"
          />
        </div>

        {/* Search & Filter Toolbar */}
        <div className="rounded-2xl border border-[#102B46]/15 bg-white p-5 sm:p-6 shadow-[0_6px_24px_rgba(16,43,70,0.05)] space-y-5">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
            <div className="relative md:col-span-7">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-[#9E783B]"
                aria-hidden="true"
              />
              <label htmlFor="explorer-search-input" className="sr-only">
                Search industries, products, or manufacturing keywords
              </label>
              <input
                id="explorer-search-input"
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchQueryChange(e.target.value)}
                placeholder="Search EV, PCB, SaaS, pharma, robotics, logistics, city name..."
                className="w-full rounded-xl border border-[#D0D5DD] bg-[#FAFBFD] pl-10 pr-4 py-3 text-sm text-[#172536] placeholder:text-[#8A94A6] focus:border-[#C69A55] focus:bg-white focus:outline-none transition-colors"
              />
            </div>

            <div className="md:col-span-3">
              <label htmlFor="explorer-city-filter" className="sr-only">
                Filter by metropolitan city
              </label>
              <select
                id="explorer-city-filter"
                value={selectedCityFilter}
                onChange={(e) =>
                  onSelectCityFilter(e.target.value as 'All' | IntroCityId)
                }
                className="w-full rounded-xl border border-[#D0D5DD] bg-white px-3.5 py-3 text-sm font-medium text-[#172536] focus:border-[#C69A55] focus:outline-none"
              >
                <option value="All">All 5 Metro Hubs</option>
                {INTRO_CITIES.map((city) => (
                  <option key={city.id} value={city.id}>
                    {CITY_NAME_MAP[city.id]} ({REGION_SHORT_MAP[city.id]})
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2 flex">
              <button
                type="button"
                onClick={resetFilters}
                disabled={!hasActiveFilters}
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#D0D5DD] bg-[#FAFBFD] px-3.5 py-3 text-xs font-semibold text-[#102B46] transition hover:border-[#C69A55] hover:bg-[#F7F4ED] disabled:opacity-45 disabled:cursor-not-allowed"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset</span>
              </button>
            </div>
          </div>

          {/* Category Filter Chips */}
          <div className="flex flex-wrap items-center gap-2">
            {(['All', ...OPPORTUNITY_CATEGORIES] as const).map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => onSelectCategory(cat)}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all ${
                    isActive
                      ? 'border-[#102B46] bg-[#102B46] text-[#F7F4ED] shadow-xs'
                      : 'border-[#E4E7EC] bg-[#FAFBFD] text-[#475467] hover:border-[#C69A55]/80 hover:text-[#102B46]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Result Count */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-[#667085]">
          <span>
            Showing{' '}
            <strong className="text-[#102B46]">{filteredOpportunities.length}</strong>{' '}
            indicative{' '}
            {filteredOpportunities.length === 1 ? 'opportunity' : 'opportunities'}
            {selectedCityFilter !== 'All' && (
              <>
                {' '}
                mapped to{' '}
                <strong className="text-[#102B46]">
                  {CITY_NAME_MAP[selectedCityFilter]}
                </strong>
              </>
            )}
          </span>
          <span className="font-label-mono text-[10px] uppercase tracking-[0.12em] text-[#9E783B]">
            Click any hub pill to inspect that city above
          </span>
        </div>

        {/* Results Grid */}
        {filteredOpportunities.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredOpportunities.map((opp, idx) => (
              <motion.article
                key={opp.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28, delay: Math.min(idx * 0.03, 0.18) }}
                className="group flex h-full flex-col justify-between rounded-xl border border-[#E5DFD3] bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C69A55] hover:shadow-[0_12px_28px_rgba(16,43,70,0.08)]"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-md border border-[#E5DFD3] bg-[#F7F4ED] px-2.5 py-0.5 text-[10.5px] font-semibold uppercase tracking-wider text-[#7D5E29]">
                      <Factory className="h-3 w-3 text-[#9E783B]" />
                      {opp.category}
                    </span>
                    <span className="font-label-mono text-[10px] font-medium text-[#667085]">
                      {opp.entryType}
                    </span>
                  </div>

                  <h3 className="font-display text-[17px] font-bold leading-snug text-[#102B46] group-hover:text-[#244D73] transition-colors">
                    {opp.title}
                  </h3>

                  <p className="text-[13.5px] leading-relaxed text-[#475467]">
                    {opp.summary}
                  </p>

                  <div className="flex items-start gap-2 rounded-lg bg-[#FAFBFD] border border-[#E4E7EC] px-3 py-2 text-[11.5px] text-[#344054]">
                    <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#9E783B] mt-0.5" />
                    <span>{opp.routeNote}</span>
                  </div>
                </div>

                <div className="mt-5 space-y-3 border-t border-[#F2F4F7] pt-4">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {opp.cityIds.map((cid) => (
                      <button
                        key={cid}
                        type="button"
                        onClick={() => onInspectCity(cid)}
                        className="inline-flex items-center gap-1 rounded-full border border-[#102B46]/15 bg-[#F7F4ED] px-2.5 py-1 text-[11px] font-semibold text-[#102B46] transition hover:border-[#C69A55] hover:bg-[#102B46] hover:text-[#F7F4ED]"
                      >
                        <MapPin className="h-3 w-3 text-[#C69A55]" />
                        {CITY_NAME_MAP[cid]}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#667085] truncate pr-2">
                      Corridors: {opp.corridors.join(', ')}
                    </span>
                    <button
                      type="button"
                      onClick={() => onNavigateRoute('/diagnostic')}
                      className="inline-flex shrink-0 items-center gap-1 font-semibold text-[#102B46] transition-colors hover:text-[#9E783B]"
                    >
                      <span>Check fit</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-[#E5DFD3] bg-white p-10 text-center space-y-3">
            <h3 className="font-display text-lg font-bold text-[#102B46]">
              No sample opportunities match “{searchQuery || selectedCategory}”
            </h3>
            <p className="text-sm text-[#667085]">
              Try broadening your search keyword or resetting the category and city
              filters.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-2 rounded-full bg-[#102B46] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#F7F4ED] transition hover:bg-[#1D4066]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Show All Opportunities</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
