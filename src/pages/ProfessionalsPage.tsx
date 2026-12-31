import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, ShieldAlert, SlidersHorizontal, RotateCcw } from 'lucide-react';
import { PageHeader } from '../components/common/PageHeader';
import { ProfessionalCard } from '../components/cards/ProfessionalCard';
import { MarketplaceModals } from '../components/marketplace/MarketplaceModals';
import { Button } from '../components/common/Button';
import {
  SAMPLE_PROFESSIONALS,
  EXPERTISE_FILTER_OPTIONS,
  COUNTRY_FILTER_OPTIONS,
  LANGUAGE_FILTER_OPTIONS,
  CITY_FILTER_OPTIONS,
  type SampleProfessional,
} from '../data/professionals';
import { useBusinessProfile } from '../context/BusinessProfileContext';

export const ProfessionalsPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const { profile } = useBusinessProfile();
  const initialCity = searchParams.get('city') || 'All Cities';
  const paramCountry = searchParams.get('country') || '';

  const [query, setQuery] = useState('');
  const [expertise, setExpertise] = useState('All Expertise');
  const [country, setCountry] = useState(
    COUNTRY_FILTER_OPTIONS.includes(paramCountry) ? paramCountry : 'All Countries'
  );
  const [language, setLanguage] = useState('All Languages');
  const [city, setCity] = useState(
    CITY_FILTER_OPTIONS.includes(initialCity) ? initialCity : 'All Cities'
  );

  const [profileTarget, setProfileTarget] = useState<SampleProfessional | null>(null);
  const [quoteTarget, setQuoteTarget] = useState<SampleProfessional | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SAMPLE_PROFESSIONALS.filter((prof) => {
      if (expertise !== 'All Expertise' && !prof.expertise.includes(expertise)) {
        return false;
      }
      if (country !== 'All Countries' && !prof.countriesServed.includes(country)) {
        return false;
      }
      if (language !== 'All Languages' && !prof.languages.includes(language)) {
        return false;
      }
      if (city !== 'All Cities' && prof.city !== city) {
        return false;
      }
      if (q) {
        const hay = [
          prof.displayName,
          prof.firmLabel,
          prof.role,
          prof.city,
          prof.summary,
          ...prof.expertise,
          ...prof.countriesServed,
          ...prof.languages,
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [query, expertise, country, language, city]);

  const resetFilters = () => {
    setQuery('');
    setExpertise('All Expertise');
    setCountry('All Countries');
    setLanguage('All Languages');
    setCity('All Cities');
  };

  return (
    <div>
      <PageHeader
        eyebrow="“Yaha CA Aayega” Marketplace"
        title="Indian CA & CS Services for Foreign Companies"
        description="Search independent Chartered Accountants, Company Secretaries, and FEMA consultants by subsidiary incorporation expertise, origin-country experience, language support, and Indian city."
        breadcrumb="Find a Professional"
      >
        <div className="flex flex-wrap gap-3">
          <Button to="/join-professional" variant="gold" withArrow>
            Are You a CA or CS? Join Marketplace
          </Button>
          <Button to="/diagnostic" variant="outlineLight">
            Prepare Brief via Diagnostic
          </Button>
        </div>
      </PageHeader>

      <section className="py-12 sm:py-16 bg-[#F8FAFC] min-h-[60vh]">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 space-y-6">
          {/* Profile-Aware Recommendation Strip */}
          <div className="rounded-xl border border-[#102B46]/15 bg-white px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#475467]">
            <span>
              <strong className="text-[#102B46]">Matching to Your Business Profile:</strong>{' '}
              {profile.company.originCountry} • {profile.product.productCategory} •{' '}
              {profile.selectedBusinessModels.slice(0, 2).join(', ')}
            </span>
            {COUNTRY_FILTER_OPTIONS.includes(profile.company.originCountry) &&
              country !== profile.company.originCountry && (
                <button
                  type="button"
                  onClick={() => setCountry(profile.company.originCountry)}
                  className="font-semibold text-[#9E783B] hover:underline"
                >
                  Filter by {profile.company.originCountry} →
                </button>
              )}
          </div>

          {/* Mandatory Mock-Data Safeguard Banner */}
          <div className="rounded-xl border border-[#C69A55]/45 bg-[#F7F4ED] p-4 flex items-start gap-3 text-xs sm:text-[13px] text-[#7D5E29]">
            <ShieldAlert className="h-5 w-5 shrink-0 mt-0.5 text-[#9E783B]" />
            <div>
              <strong>Illustrative Preview Data:</strong> The profiles listed below are
              clearly marked sample placeholders built to demonstrate marketplace
              discovery, filtering, and quote workflows. No real ICAI/ICSI membership
              numbers, client ratings, or live verification statuses are represented.
            </div>
          </div>

          {/* Search & Filter Controls */}
          <div className="rounded-xl border border-[#E4E7EC] bg-white p-5 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#102B46]">
                <SlidersHorizontal className="h-4 w-4 text-[#9E783B]" />
                <span>Search &amp; Filter Sample Profiles</span>
              </div>
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#667085] hover:text-[#102B46]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset filters
              </button>
            </div>

            <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-5">
              <div className="relative lg:col-span-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#98A2B3]" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search keyword..."
                  aria-label="Search professionals"
                  className="w-full rounded-lg border border-[#D0D5DD] pl-9 pr-3 py-2 text-sm focus:border-[#C69A55] focus:outline-none"
                />
              </div>

              <select
                value={expertise}
                onChange={(e) => setExpertise(e.target.value)}
                aria-label="Filter by expertise"
                className="w-full rounded-lg border border-[#D0D5DD] bg-white px-3 py-2 text-sm focus:border-[#C69A55] focus:outline-none"
              >
                {EXPERTISE_FILTER_OPTIONS.map((opt) => (
                  <option key={opt}>{opt}</option>
                ))}
              </select>

              <select
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                aria-label="Filter by country expertise"
                className="w-full rounded-lg border border-[#D0D5DD] bg-white px-3 py-2 text-sm focus:border-[#C69A55] focus:outline-none"
              >
                {COUNTRY_FILTER_OPTIONS.map((opt) => (
                  <option key={opt}>{opt}</option>
                ))}
              </select>

              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                aria-label="Filter by language"
                className="w-full rounded-lg border border-[#D0D5DD] bg-white px-3 py-2 text-sm focus:border-[#C69A55] focus:outline-none"
              >
                {LANGUAGE_FILTER_OPTIONS.map((opt) => (
                  <option key={opt}>{opt}</option>
                ))}
              </select>

              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                aria-label="Filter by city"
                className="w-full rounded-lg border border-[#D0D5DD] bg-white px-3 py-2 text-sm focus:border-[#C69A55] focus:outline-none"
              >
                {CITY_FILTER_OPTIONS.map((opt) => (
                  <option key={opt}>{opt}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Count */}
          <div className="text-xs font-medium text-[#667085]">
            Showing <strong className="text-[#102B46]">{filtered.length}</strong> sample{' '}
            {filtered.length === 1 ? 'profile' : 'profiles'}
          </div>

          {/* Grid */}
          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((prof) => (
                <ProfessionalCard
                  key={prof.id}
                  professional={prof}
                  onViewProfile={(p) => setProfileTarget(p)}
                  onRequestQuote={(p) => setQuoteTarget(p)}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-[#E4E7EC] bg-white p-12 text-center space-y-3">
              <p className="font-display text-lg font-bold text-[#102B46]">
                No sample profiles match those filters
              </p>
              <p className="text-sm text-[#667085]">
                Try clearing one or more filters to browse all illustrative CA/CS listings.
              </p>
              <Button variant="secondary" size="sm" onClick={resetFilters}>
                Clear All Filters
              </Button>
            </div>
          )}
        </div>
      </section>

      <MarketplaceModals
        profileTarget={profileTarget}
        quoteTarget={quoteTarget}
        onCloseProfile={() => setProfileTarget(null)}
        onCloseQuote={() => setQuoteTarget(null)}
        onOpenQuoteFromProfile={(p) => setQuoteTarget(p)}
      />
    </div>
  );
};
