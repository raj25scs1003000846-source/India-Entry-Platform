import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  MapPin,
  Search,
} from 'lucide-react';
import {
  BUSINESS_OPPORTUNITIES,
  INTRO_CITIES,
  type IntroCity,
  type IntroCityId,
} from '../../data/introData';
import { CITIES } from '../../data/siteData';
import { CITY_IMAGES } from '../cards/CityCard';
import { CityIllustration } from './CityIllustration';
import { Button } from '../common/Button';
import { ProvisionalBadge } from '../common/SectionHeader';

import gatewayPng from '../../assets/monuments/gateway-of-india.png';
import indiaGatePng from '../../assets/monuments/india-gate.png';
import vidhanaSoudhaPng from '../../assets/monuments/vidhana-soudha.png';
import charminarPng from '../../assets/monuments/charminar.png';
import chennaiCentralPng from '../../assets/monuments/chennai-central.png';

const MONUMENT_THUMBNAILS: Record<IntroCityId, string> = {
  mumbai: gatewayPng,
  'delhi-ncr': indiaGatePng,
  bengaluru: vidhanaSoudhaPng,
  hyderabad: charminarPng,
  chennai: chennaiCentralPng,
};

const REGION_BADGE_LABELS: Record<IntroCityId, string> = {
  mumbai: 'Maharashtra',
  'delhi-ncr': 'Delhi NCR',
  bengaluru: 'Karnataka',
  hyderabad: 'Telangana',
  chennai: 'Tamil Nadu',
};

interface MetroCitiesSectionProps {
  selectedCityId: IntroCityId;
  onSelectCity: (cityId: IntroCityId) => void;
  onFilterOpportunitiesByCity: (cityId: IntroCityId) => void;
  onNavigateRoute: (path: string) => void;
}

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export const MetroCitiesSection: React.FC<MetroCitiesSectionProps> = ({
  selectedCityId,
  onSelectCity,
  onFilterOpportunitiesByCity,
  onNavigateRoute,
}) => {
  const activeCity: IntroCity =
    INTRO_CITIES.find((c) => c.id === selectedCityId) || INTRO_CITIES[0];

  const matchingSiteCity = CITIES.find((c) => c.id === activeCity.id);
  const matchingOpportunities = BUSINESS_OPPORTUNITIES.filter((opp) =>
    opp.cityIds.includes(activeCity.id)
  );

  return (
    <section
      id="metro-cities"
      aria-labelledby="metro-cities-heading"
      className="border-y border-[#102B46]/12 bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1340px] px-5 sm:px-8 lg:px-12 space-y-10">
        {/* Section Header */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <div className="font-label-mono inline-flex items-center gap-2 text-[10.5px] font-medium uppercase tracking-[0.2em] text-[#9E783B]">
              <span className="h-[1px] w-6 bg-[#C69A55]" aria-hidden="true" />
              <span>Unified Metropolitan Network</span>
            </div>
            <h2
              id="metro-cities-heading"
              className="mt-2.5 font-editorial text-[34px] sm:text-[44px] font-medium leading-[1.08] text-[#102B46]"
            >
              Best Indian States &amp; Metro Hubs for Manufacturing &amp; FDI
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#4A5568]">
              Compare industrial clusters across Maharashtra (Mumbai), Delhi NCR, Karnataka
              (Bengaluru), Telangana (Hyderabad), and Tamil Nadu (Chennai) — including land,
              skilled labour, logistics, and entry opportunities for foreign companies.
            </p>
          </div>
          <ProvisionalBadge
            label="Proposed Focus Hubs — Not Investment Rankings"
            tone="navy"
            className="w-fit shrink-0"
          />
        </div>

        {/* All 5 Interactive Metropolitan City Cards Together */}
        <div
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5"
          role="tablist"
          aria-label="Select a metropolitan city"
        >
          {INTRO_CITIES.map((city, idx) => {
            const isSelected = city.id === selectedCityId;
            return (
              <motion.button
                key={city.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls="city-detail-panel"
                onClick={() => onSelectCity(city.id)}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
                className={`group relative flex h-full flex-col justify-between rounded-xl border p-4 text-left transition-all duration-200 ${
                  idx === 4 ? 'sm:col-span-2 md:col-span-1 lg:col-span-1' : ''
                } ${
                  isSelected
                    ? 'border-[#C69A55] bg-[#102B46] text-white shadow-[0_14px_30px_rgba(16,43,70,0.18)]'
                    : 'border-[#E4E7EC] bg-[#FAF8F3] text-[#102B46] hover:border-[#C69A55]/75 hover:bg-white hover:shadow-[0_10px_24px_rgba(16,43,70,0.08)]'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="active-city-card-bar"
                    className="absolute inset-x-4 top-0 h-[3px] rounded-b-full bg-[#C69A55]"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  />
                )}

                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-label-mono text-[10px] font-semibold tracking-[0.16em] ${
                        isSelected ? 'text-[#D9B67A]' : 'text-[#9E783B]'
                      }`}
                    >
                      {city.orderLabel} / 05
                    </span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[9.5px] font-semibold uppercase tracking-wider whitespace-nowrap ${
                        isSelected
                          ? 'bg-[#C69A55]/25 text-[#F3DFB8]'
                          : 'bg-[#102B46]/7 text-[#466A9A]'
                      }`}
                    >
                      {REGION_BADGE_LABELS[city.id]}
                    </span>
                  </div>

                  {/* Standalone Monument Ink Illustration */}
                  <div
                    className={`mt-3 flex h-24 items-center justify-center rounded-lg px-2 py-1.5 transition-colors ${
                      isSelected ? 'bg-[#F7F4ED]' : 'bg-white border border-[#E5DFD3]/70'
                    }`}
                  >
                    <img
                      src={MONUMENT_THUMBNAILS[city.id]}
                      alt={`${city.landmarkLabel} ink illustration`}
                      className="max-h-full w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                      draggable={false}
                    />
                  </div>

                  <h3
                    className={`mt-3.5 font-display text-[17px] font-bold tracking-[0.02em] ${
                      isSelected ? 'text-white' : 'text-[#102B46]'
                    }`}
                  >
                    {city.name}
                  </h3>
                  <p
                    className={`mt-1 text-[12px] leading-snug line-clamp-2 ${
                      isSelected ? 'text-[#CBD5E1]' : 'text-[#667085]'
                    }`}
                  >
                    {city.tagline}
                  </p>
                </div>

                <div
                  className={`mt-4 flex items-center justify-between border-t pt-2.5 text-[11px] font-semibold ${
                    isSelected
                      ? 'border-white/15 text-[#D9B67A]'
                      : 'border-[#E5DFD3]/80 text-[#244D73] group-hover:text-[#102B46]'
                  }`}
                >
                  <span className="truncate">{city.sectors[0]}</span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-0.5" />
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Dynamic Inline Selected City Showcase Panel */}
        <div
          id="city-detail-panel"
          role="tabpanel"
          aria-live="polite"
          className="overflow-hidden rounded-2xl border border-[#102B46]/15 bg-[#F7F4ED] shadow-[0_8px_32px_rgba(16,43,70,0.06)]"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCity.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.34, ease: EASE_EDITORIAL }}
              className="grid grid-cols-1 lg:grid-cols-12"
            >
              {/* Left Visual Column: Real Skyline Photo + Architectural Plate */}
              <div className="lg:col-span-5 flex flex-col bg-white lg:border-r border-b lg:border-b-0 border-[#E5DFD3]">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#102B46]">
                  <img
                    src={CITY_IMAGES[activeCity.imageKey]}
                    alt={`${activeCity.name}, ${activeCity.region} business skyline`}
                    className="h-full w-full object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A1B2E]/78 via-[#0A1B2E]/18 to-transparent" />
                  <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between gap-2 text-white">
                    <div>
                      <div className="font-label-mono inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.14em] text-[#F3DFB8]">
                        <MapPin className="h-3 w-3" />
                        <span>{activeCity.region}</span>
                      </div>
                      <div className="font-editorial text-2xl sm:text-3xl font-medium tracking-[0.06em] uppercase leading-tight">
                        {activeCity.name}
                      </div>
                    </div>
                    <span className="font-label-mono rounded-md border border-white/25 bg-white/15 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider backdrop-blur-xs">
                      Hub {activeCity.orderLabel}
                    </span>
                  </div>
                </div>

                {/* Reused Architectural Monument Plate */}
                <div className="flex flex-1 flex-col justify-center bg-[#FAF8F3] px-5 py-5 sm:px-7">
                  <div className="mx-auto w-full max-w-[300px]">
                    <CityIllustration
                      cityId={activeCity.id}
                      landmarkLabel={activeCity.landmarkLabel}
                      architecturalNote={activeCity.architecturalNote}
                    />
                  </div>
                </div>
              </div>

              {/* Right Details Column */}
              <div className="lg:col-span-7 flex flex-col justify-between p-6 sm:p-8 lg:p-9 space-y-6">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-label-mono rounded bg-[#102B46] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#D9B67A]">
                      Destination {activeCity.orderLabel} / 05
                    </span>
                    <span className="font-label-mono text-[10.5px] uppercase tracking-[0.16em] text-[#466A9A]">
                      {activeCity.region}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-editorial text-[34px] sm:text-[42px] font-medium uppercase leading-none tracking-[0.08em] text-[#102B46]">
                      {activeCity.name}
                    </h3>
                    <p className="mt-2 font-editorial italic text-[20px] sm:text-[22px] text-[#466A9A] border-l-2 border-[#C69A55] pl-3.5">
                      {activeCity.tagline}
                    </p>
                  </div>

                  <p className="text-[14.5px] leading-relaxed text-[#344054]">
                    {activeCity.description}
                  </p>

                  {/* Sectors & Capabilities */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 pt-1">
                    <div className="rounded-xl border border-[#E5DFD3] bg-white p-4">
                      <div className="font-label-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#9E783B]">
                        Proposed Focus Profile
                      </div>
                      <p className="mt-1.5 text-[13px] font-medium text-[#102B46] leading-snug">
                        {activeCity.idealFor}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {activeCity.sectors.map((sector) => (
                          <span
                            key={sector}
                            className="rounded-md bg-[#F2F4F7] px-2 py-0.5 text-[11px] font-medium text-[#344054]"
                          >
                            {sector}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-xl border border-[#E5DFD3] bg-white p-4">
                      <div className="font-label-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#9E783B]">
                        Industrial &amp; Ecosystem Highlights
                      </div>
                      <ul className="mt-2 space-y-1.5 text-xs text-[#344054]">
                        {(matchingSiteCity?.highlights || activeCity.capabilities).map(
                          (highlight) => (
                            <li key={highlight} className="flex items-start gap-2">
                              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#C69A55] mt-0.5" />
                              <span>{highlight}</span>
                            </li>
                          )
                        )}
                      </ul>
                    </div>
                  </div>

                  {/* Mapped Sample Opportunities in This Hub */}
                  <div>
                    <div className="font-label-mono flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#667085] mb-2">
                      <Building2 className="h-3.5 w-3.5 text-[#9E783B]" />
                      <span>
                        Indicative Opportunities Mapped to {activeCity.name} (
                        {matchingOpportunities.length})
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {matchingOpportunities.map((opp) => (
                        <button
                          key={opp.id}
                          type="button"
                          onClick={() => onFilterOpportunitiesByCity(activeCity.id)}
                          className="rounded-lg border border-[#102B46]/15 bg-white px-3 py-1.5 text-xs font-medium text-[#102B46] transition hover:border-[#C69A55] hover:bg-[#FAF7F0]"
                        >
                          {opp.title}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Panel Actions */}
                <div className="flex flex-wrap items-center gap-2.5 border-t border-[#E5DFD3] pt-5">
                  <Button
                    variant="primary"
                    size="md"
                    withArrow
                    onClick={() =>
                      onNavigateRoute(
                        `/professionals?city=${encodeURIComponent(
                          activeCity.name === 'DELHI NCR'
                            ? 'Delhi NCR'
                            : activeCity.name.charAt(0) +
                              activeCity.name.slice(1).toLowerCase()
                        )}`
                      )
                    }
                  >
                    Find CA / CS in {activeCity.name}
                  </Button>
                  <Button
                    variant="secondary"
                    size="md"
                    onClick={() => onFilterOpportunitiesByCity(activeCity.id)}
                  >
                    <Search className="h-3.5 w-3.5 text-[#9E783B]" />
                    <span>Filter Opportunities</span>
                  </Button>
                  <Button
                    variant="ghost"
                    size="md"
                    onClick={() => onNavigateRoute('/diagnostic')}
                  >
                    Start Diagnostic →
                  </Button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
