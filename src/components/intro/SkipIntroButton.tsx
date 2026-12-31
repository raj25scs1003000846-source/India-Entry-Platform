import React from 'react';
import { ArrowRight } from 'lucide-react';

interface SkipIntroButtonProps {
  onClick: () => void;
  label?: string;
  className?: string;
}

export const SkipIntroButton: React.FC<SkipIntroButtonProps> = ({
  onClick,
  label = 'Skip Intro',
  className = '',
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`font-label-mono inline-flex items-center gap-2 rounded-full border border-[#102B46]/25 bg-[#F7F4ED]/90 px-4 py-2 text-[10.5px] font-medium uppercase tracking-[0.14em] text-[#102B46] backdrop-blur-xs transition-all duration-200 hover:border-[#102B46] hover:bg-[#102B46] hover:text-[#F7F4ED] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C69A55] whitespace-nowrap ${className}`}
    >
      <span>{label}</span>
      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
    </button>
  );
};
