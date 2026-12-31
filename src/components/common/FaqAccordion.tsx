import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FaqItem {
  question: string;
  answer: string;
}

interface FaqAccordionProps {
  items: FaqItem[];
}

export const FaqAccordion: React.FC<FaqAccordionProps> = ({ items }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[#E4E7EC] rounded-xl border border-[#E4E7EC] bg-white">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.question}>
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-5 py-4.5 sm:px-6 text-left transition hover:bg-[#F9FAFB]"
            >
              <span className="font-display text-[15px] sm:text-base font-semibold text-[#102B46]">
                {item.question}
              </span>
              <ChevronDown
                className={`h-4.5 w-4.5 shrink-0 text-[#9E783B] transition-transform duration-200 ${
                  isOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            {isOpen && (
              <div className="px-5 pb-5 sm:px-6 text-sm leading-relaxed text-[#475467]">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
