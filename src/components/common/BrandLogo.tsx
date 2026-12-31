import React from 'react';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'dark',
  compact = false,
  className = '',
}) => {
  const textColor = variant === 'light' ? 'text-white' : 'text-[#102B46]';
  const subColor = variant === 'light' ? 'text-[#D9B67A]' : 'text-[#9E783B]';
  const strokePrimary = variant === 'light' ? '#FFFFFF' : '#102B46';

  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      {/* Original connectivity & meridian gateway emblem — not a government seal */}
      <svg
        width={compact ? 32 : 36}
        height={compact ? 32 : 36}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1.5"
          y="1.5"
          width="37"
          height="37"
          rx="9"
          stroke="#C69A55"
          strokeWidth="1.4"
          strokeOpacity="0.85"
        />
        <circle
          cx="20"
          cy="20"
          r="11.5"
          stroke={strokePrimary}
          strokeWidth="1.3"
          strokeOpacity="0.35"
        />
        {/* Four international gateway arcs converging to central India node */}
        <path
          d="M11 13.5C14.5 16.5 17 18.2 20 20"
          stroke="#C69A55"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M29 12.5C25.5 15.8 22.8 18 20 20"
          stroke={strokePrimary}
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d="M28.5 27C25 24.4 22.5 22.2 20 20"
          stroke="#C69A55"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M12 27.5C15 24.6 17.5 22.3 20 20"
          stroke={strokePrimary}
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <circle cx="11" cy="13.5" r="1.7" fill={strokePrimary} />
        <circle cx="29" cy="12.5" r="1.7" fill="#C69A55" />
        <circle cx="28.5" cy="27" r="1.7" fill={strokePrimary} />
        <circle cx="12" cy="27.5" r="1.7" fill="#C69A55" />
        <circle cx="20" cy="20" r="3.4" fill="#C69A55" />
        <circle cx="20" cy="20" r="1.3" fill={variant === 'light' ? '#0A1B2E' : '#FFFFFF'} />
      </svg>

      {!compact && (
        <div className="flex flex-col leading-none">
          <span
            className={`font-display text-[15px] font-bold tracking-[0.04em] uppercase ${textColor}`}
          >
            India Entry
          </span>
          <span
            className={`mt-0.5 text-[10px] font-semibold tracking-[0.18em] uppercase ${subColor}`}
          >
            Platform
          </span>
        </div>
      )}
    </div>
  );
};
