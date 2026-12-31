import React from 'react';

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  theme?: 'light' | 'dark';
  className?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  eyebrow,
  title,
  description,
  align = 'left',
  theme = 'light',
  className = '',
}) => {
  const isCenter = align === 'center';
  const titleColor = theme === 'dark' ? 'text-white' : 'text-[#102B46]';
  const descColor = theme === 'dark' ? 'text-[#CBD5E1]' : 'text-[#667085]';
  const eyebrowColor = theme === 'dark' ? 'text-[#D9B67A]' : 'text-[#9E783B]';

  return (
    <div
      className={`${isCenter ? 'mx-auto text-center max-w-3xl' : 'max-w-3xl'} ${className}`}
    >
      {eyebrow && (
        <div
          className={`inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] mb-3 ${eyebrowColor}`}
        >
          <span className="h-px w-5 bg-[#C69A55]" aria-hidden="true" />
          <span>{eyebrow}</span>
          {isCenter && <span className="h-px w-5 bg-[#C69A55]" aria-hidden="true" />}
        </div>
      )}
      <h2
        className={`font-display text-2xl sm:text-3xl lg:text-[36px] font-bold tracking-[-0.025em] leading-[1.18] ${titleColor}`}
      >
        {title}
      </h2>
      {description && (
        <p className={`mt-4 text-[15px] sm:text-base leading-[1.68] ${descColor}`}>
          {description}
        </p>
      )}
    </div>
  );
};

interface ProvisionalBadgeProps {
  label?: string;
  tone?: 'gold' | 'navy' | 'neutral';
  className?: string;
}

export const ProvisionalBadge: React.FC<ProvisionalBadgeProps> = ({
  label = 'Provisional — Verify with Qualified Professional',
  tone = 'gold',
  className = '',
}) => {
  const toneStyles =
    tone === 'gold'
      ? 'bg-[#C69A55]/12 text-[#7D5E29] border-[#C69A55]/35'
      : tone === 'navy'
      ? 'bg-[#102B46]/8 text-[#102B46] border-[#102B46]/20'
      : 'bg-[#F2F4F7] text-[#475467] border-[#E4E7EC]';

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-[11px] font-medium tracking-[0.01em] ${toneStyles} ${className}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current opacity-80" aria-hidden="true" />
      {label}
    </span>
  );
};
