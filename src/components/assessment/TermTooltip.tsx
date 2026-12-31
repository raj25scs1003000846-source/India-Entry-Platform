import React, { useState } from 'react';
import { HelpCircle } from 'lucide-react';
import { GLOSSARY_TOOLTIPS } from '../../data/intelligenceData';

interface TermTooltipProps {
  term: string;
  children?: React.ReactNode;
}

export const TermTooltip: React.FC<TermTooltipProps> = ({ term, children }) => {
  const [open, setOpen] = useState(false);
  const explanation = GLOSSARY_TOOLTIPS[term];
  if (!explanation) return <>{children || term}</>;

  return (
    <span className="relative inline-flex items-center gap-1 align-middle">
      <span>{children || term}</span>
      <button
        type="button"
        aria-label={`Explain ${term}`}
        aria-expanded={open}
        onClick={() => setOpen((p) => !p)}
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        onBlur={() => setOpen(false)}
        className="inline-flex h-3.5 w-3.5 items-center justify-center rounded-full text-[#9E783B] hover:text-[#102B46] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C69A55]"
      >
        <HelpCircle className="h-3.5 w-3.5" />
      </button>
      {open && (
        <span
          role="tooltip"
          className="absolute bottom-[calc(100%+8px)] left-1/2 z-50 w-64 -translate-x-1/2 rounded-lg border border-[#102B46]/20 bg-[#0A1B2E] px-3 py-2 text-[11px] font-normal leading-relaxed text-[#F7F4ED] shadow-xl pointer-events-none"
        >
          <strong className="block text-[#D9B67A] mb-0.5">{term}</strong>
          {explanation}
        </span>
      )}
    </span>
  );
};
