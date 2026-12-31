import React, { useState } from 'react';
import { motion } from 'framer-motion';
import indiaMapImg from '../../assets/intro-india-map.jpg';
import { INTRO_CITIES, type IntroCityId } from '../../data/introData';

interface IndiaInteractiveMapProps {
  selectedCityId: IntroCityId;
  onSelectCity: (cityId: IntroCityId) => void;
  className?: string;
  compact?: boolean;
}

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export const IndiaInteractiveMap: React.FC<IndiaInteractiveMapProps> = ({
  selectedCityId,
  onSelectCity,
  className = '',
  compact = false,
}) => {
  const [hoveredId, setHoveredId] = useState<IntroCityId | null>(null);

  return (
    <div
      className={`relative w-full ${
        compact
          ? 'max-w-[340px] sm:max-w-[390px]'
          : 'max-w-[380px] sm:max-w-[450px] lg:max-w-[500px]'
      } aspect-square select-none overflow-visible mx-auto ${className}`}
    >
      <img
        src={indiaMapImg}
        alt="Geometric gold line map of India with interactive markers for Mumbai, Delhi NCR, Bengaluru, Hyderabad, and Chennai"
        className="h-full w-full object-contain intro-sketch-blend"
        draggable={false}
      />

      {/* Hairline SVG leader lines connecting geographical pins to separated labels */}
      <svg
        viewBox="0 0 100 100"
        className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
        aria-hidden="true"
      >
        {INTRO_CITIES.map((city, idx) => {
          const { pinX, pinY, labelX, labelY } = city.mapLabel;
          const isActive = selectedCityId === city.id;
          const isHovered = hoveredId === city.id;
          const highlighted = isActive || isHovered;
          const elbowX =
            labelX < pinX
              ? pinX - (pinX - labelX) * 0.45
              : pinX + (labelX - pinX) * 0.45;
          const d = `M ${pinX} ${pinY} L ${elbowX} ${labelY} L ${labelX} ${labelY}`;

          return (
            <g key={`leader-${city.id}`}>
              <motion.path
                d={d}
                fill="none"
                stroke={isActive ? '#C69A55' : isHovered ? '#102B46' : '#466A9A'}
                strokeOpacity={highlighted ? 0.95 : 0.5}
                strokeWidth={highlighted ? '0.48' : '0.3'}
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{
                  duration: 0.5,
                  delay: 0.12 + idx * 0.06,
                  ease: EASE_EDITORIAL,
                }}
              />
              <motion.circle
                cx={labelX}
                cy={labelY}
                r={highlighted ? '0.72' : '0.45'}
                fill={highlighted ? '#C69A55' : '#466A9A'}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.25, delay: 0.35 + idx * 0.06 }}
              />
            </g>
          );
        })}
      </svg>

      {/* Interactive geographical pin markers */}
      {INTRO_CITIES.map((city, idx) => {
        const isActive = selectedCityId === city.id;
        const isHovered = hoveredId === city.id;
        return (
          <motion.button
            key={`pin-${city.id}`}
            type="button"
            onClick={() => onSelectCity(city.id)}
            onMouseEnter={() => setHoveredId(city.id)}
            onMouseLeave={() => setHoveredId(null)}
            onFocus={() => setHoveredId(city.id)}
            onBlur={() => setHoveredId(null)}
            style={{ left: `${city.mapLabel.pinX}%`, top: `${city.mapLabel.pinY}%` }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{
              duration: 0.36,
              delay: 0.1 + idx * 0.05,
              ease: EASE_EDITORIAL,
            }}
            aria-label={`Select ${city.name}`}
            aria-pressed={isActive}
            className="absolute -translate-x-1/2 -translate-y-1/2 z-20 flex h-6 w-6 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C69A55]"
          >
            {isActive && (
              <span
                className="pointer-events-none absolute inset-0 rounded-full bg-[#C69A55]/30 animate-pulse-slow"
                aria-hidden="true"
              />
            )}
            <span
              className={`relative inline-flex rounded-full border-[1.5px] border-[#F7F4ED] transition-all duration-200 ${
                isActive
                  ? 'h-3.5 w-3.5 bg-[#C69A55] shadow-[0_0_0_4px_rgba(198,154,85,0.32)]'
                  : isHovered
                  ? 'h-3.5 w-3.5 scale-110 bg-[#102B46] shadow-[0_0_0_3px_rgba(198,154,85,0.28)]'
                  : 'h-3 w-3 bg-[#102B46] shadow-[0_0_0_2px_rgba(16,43,70,0.16)]'
              }`}
            />
          </motion.button>
        );
      })}

      {/* Non-overlapping separated city label pills */}
      {INTRO_CITIES.map((city, idx) => {
        const isActive = selectedCityId === city.id;
        const isHovered = hoveredId === city.id;
        const isRightAligned = city.mapLabel.align === 'right';
        return (
          <motion.button
            key={`label-${city.id}`}
            type="button"
            onClick={() => onSelectCity(city.id)}
            onMouseEnter={() => setHoveredId(city.id)}
            onMouseLeave={() => setHoveredId(null)}
            onFocus={() => setHoveredId(city.id)}
            onBlur={() => setHoveredId(null)}
            style={{
              left: `${city.mapLabel.labelX}%`,
              top: `${city.mapLabel.labelY}%`,
              transform: isRightAligned
                ? 'translate(-100%, -50%)'
                : 'translate(0%, -50%)',
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              duration: 0.38,
              delay: 0.25 + idx * 0.06,
              ease: EASE_EDITORIAL,
            }}
            aria-pressed={isActive}
            className={`font-label-mono absolute z-30 rounded-md border px-2 py-0.5 text-[8.5px] sm:text-[9.5px] font-semibold uppercase tracking-[0.11em] whitespace-nowrap shadow-[0_2px_8px_rgba(16,43,70,0.08)] transition-all duration-200 ${
              isActive
                ? 'border-[#C69A55] bg-[#102B46] text-[#F3DFB8] scale-105'
                : isHovered
                ? 'border-[#102B46] bg-[#102B46] text-[#F7F4ED]'
                : 'border-[#102B46]/20 bg-[#FAF8F2]/96 text-[#102B46] hover:border-[#102B46]'
            }`}
          >
            {city.mapLabel.shortText}
          </motion.button>
        );
      })}
    </div>
  );
};
