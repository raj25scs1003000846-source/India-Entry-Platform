import React from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import type { CityDestination } from '../../data/siteData';

import mumbaiImg from '../../assets/city-mumbai.jpg';
import delhiImg from '../../assets/city-delhi-ncr.jpg';
import bengaluruImg from '../../assets/city-bengaluru.jpg';
import hyderabadImg from '../../assets/city-hyderabad.jpg';
import chennaiImg from '../../assets/city-chennai.jpg';

export const CITY_IMAGES: Record<CityDestination['imageKey'], string> = {
  mumbai: mumbaiImg,
  delhi: delhiImg,
  bengaluru: bengaluruImg,
  hyderabad: hyderabadImg,
  chennai: chennaiImg,
};

interface CityCardProps {
  city: CityDestination;
  onExplore: (city: CityDestination) => void;
  featured?: boolean;
}

export const CityCard: React.FC<CityCardProps> = ({
  city,
  onExplore,
  featured = false,
}) => {
  return (
    <article
      className={`group flex h-full flex-col overflow-hidden rounded-xl border border-[#E4E7EC] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C69A55]/70 hover:shadow-[0_14px_32px_rgba(16,43,70,0.09)] ${
        featured ? 'md:col-span-2 lg:col-span-2' : ''
      }`}
    >
      <div className={`relative overflow-hidden bg-[#102B46] ${featured ? 'aspect-[16/9] sm:aspect-[21/9]' : 'aspect-[16/10]'}`}>
        <img
          src={CITY_IMAGES[city.imageKey]}
          alt={`${city.name}, ${city.state} — Indian business and manufacturing hub for ${city.sectors.slice(0, 2).join(' and ')}`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A1B2E]/70 via-[#0A1B2E]/10 to-transparent" />
        <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between">
          <div>
            <div className="inline-flex items-center gap-1 text-[11px] font-medium text-[#F3DFB8]">
              <MapPin className="h-3 w-3" />
              <span>{city.state}</span>
            </div>
            <h3 className="font-display text-xl font-bold text-white leading-tight">
              {city.name}
            </h3>
          </div>
          <span className="rounded bg-white/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-white backdrop-blur-sm">
            Proposed Hub
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#9E783B]">
            {city.positioning}
          </p>
          <p className="mt-2.5 text-sm leading-relaxed text-[#475467]">
            {city.description}
          </p>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {city.sectors.map((sector) => (
              <span
                key={sector}
                className="rounded-md bg-[#F2F4F7] px-2.5 py-1 text-[11.5px] font-medium text-[#344054]"
              >
                {sector}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-5 pt-3.5 border-t border-[#F2F4F7]">
          <button
            type="button"
            onClick={() => onExplore(city)}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#102B46] transition-colors group-hover:text-[#9E783B]"
          >
            <span>Explore destination</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>
    </article>
  );
};
