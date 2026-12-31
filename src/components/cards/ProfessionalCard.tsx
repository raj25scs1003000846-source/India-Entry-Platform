import React from 'react';
import { Globe2, Languages, MapPin, ShieldAlert } from 'lucide-react';
import type { SampleProfessional } from '../../data/professionals';
import { Button } from '../common/Button';

interface ProfessionalCardProps {
  professional: SampleProfessional;
  onViewProfile: (prof: SampleProfessional) => void;
  onRequestQuote: (prof: SampleProfessional) => void;
}

export const ProfessionalCard: React.FC<ProfessionalCardProps> = ({
  professional,
  onViewProfile,
  onRequestQuote,
}) => {
  return (
    <article className="flex h-full flex-col justify-between rounded-xl border border-[#E4E7EC] bg-white p-6 transition-all duration-200 hover:border-[#C69A55]/70 hover:shadow-[0_12px_28px_rgba(16,43,70,0.08)]">
      <div>
        <div className="flex flex-wrap items-start justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-md border border-[#C69A55]/35 bg-[#C69A55]/10 px-2.5 py-1 text-[10.5px] font-semibold text-[#7D5E29]">
            <ShieldAlert className="h-3 w-3" />
            {professional.verificationStatus}
          </span>
        </div>

        <h3 className="mt-3.5 font-display text-[17px] font-bold leading-snug text-[#102B46]">
          {professional.displayName}
        </h3>
        <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-[#667085]">
          <span>{professional.role}</span>
          <span className="text-[#D0D5DD]">•</span>
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5 text-[#9E783B]" />
            {professional.city}
          </span>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-[#475467]">
          {professional.summary}
        </p>

        <div className="mt-4 space-y-2.5 border-t border-[#F2F4F7] pt-4 text-xs">
          <div>
            <span className="font-semibold text-[#102B46]">Areas of expertise:</span>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {professional.expertise.map((item) => (
                <span
                  key={item}
                  className="rounded-md bg-[#F2F4F7] px-2 py-0.5 text-[11px] font-medium text-[#344054]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="flex items-start gap-2 text-[#475467]">
            <Globe2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9E783B]" />
            <span>
              <strong className="text-[#172536]">Country experience:</strong>{' '}
              {professional.countriesServed.join(', ')}
            </span>
          </div>

          <div className="flex items-start gap-2 text-[#475467]">
            <Languages className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9E783B]" />
            <span>
              <strong className="text-[#172536]">Languages:</strong>{' '}
              {professional.languages.join(', ')}
            </span>
          </div>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-2.5 pt-4 border-t border-[#F2F4F7]">
        <Button
          variant="secondary"
          size="sm"
          onClick={() => onViewProfile(professional)}
          className="w-full"
        >
          View Profile
        </Button>
        <Button
          variant="primary"
          size="sm"
          onClick={() => onRequestQuote(professional)}
          className="w-full"
        >
          Request a Quote
        </Button>
      </div>
    </article>
  );
};
