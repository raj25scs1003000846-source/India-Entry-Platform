import React from 'react';
import { Check, Save } from 'lucide-react';

export interface StepDefinition {
  id: number;
  shortLabel: string;
  title: string;
}

export const ASSESSMENT_STEPS: StepDefinition[] = [
  { id: 1, shortLabel: 'Profile', title: 'Company Origin & Profile' },
  { id: 2, shortLabel: 'Objective', title: 'Business Objective' },
  { id: 3, shortLabel: 'Product', title: 'Industry & Product' },
  { id: 4, shortLabel: 'Market & Costs', title: 'Market, Strategy & Capital' },
  { id: 5, shortLabel: 'Countries', title: 'Country Priorities' },
  { id: 6, shortLabel: 'Report', title: 'Feasibility Report' },
];

interface AssessmentProgressProps {
  currentStep: number;
  maxVisitedStep: number;
  onJumpToStep: (step: number) => void;
  draftSavedAt: string | null;
}

export const AssessmentProgress: React.FC<AssessmentProgressProps> = ({
  currentStep,
  maxVisitedStep,
  onJumpToStep,
  draftSavedAt,
}) => {
  const pct = (currentStep / ASSESSMENT_STEPS.length) * 100;

  return (
    <div className="space-y-4 border-b border-[#E4E7EC] bg-[#FAF8F3] px-5 py-4 sm:px-8">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="font-label-mono text-[10.5px] font-medium uppercase tracking-[0.18em] text-[#244D73]">
          Step {String(currentStep).padStart(2, '0')} / {String(ASSESSMENT_STEPS.length).padStart(2, '0')} —{' '}
          <span className="text-[#102B46] font-semibold">
            {ASSESSMENT_STEPS[currentStep - 1].title}
          </span>
        </div>

        {draftSavedAt && (
          <span className="inline-flex items-center gap-1.5 text-[11px] text-[#466A9A]">
            <Save className="h-3 w-3 text-[#C69A55]" />
            Draft saved locally (session)
          </span>
        )}
      </div>

      {/* Hairline progress fill */}
      <div className="h-[3px] w-full overflow-hidden rounded-full bg-[#102B46]/10">
        <div
          className="h-full rounded-full bg-gradient-to-r from-[#102B46] via-[#244D73] to-[#C69A55] transition-all duration-300"
          style={{ width: `${pct}%` }}
        />
      </div>

      {/* Interactive step pills */}
      <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto pb-0.5">
        {ASSESSMENT_STEPS.map((step) => {
          const isCurrent = step.id === currentStep;
          const isDone = step.id < currentStep;
          const canJump = step.id <= maxVisitedStep;
          return (
            <button
              key={step.id}
              type="button"
              disabled={!canJump}
              onClick={() => canJump && onJumpToStep(step.id)}
              className={`shrink-0 inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[11px] font-semibold transition-colors ${
                isCurrent
                  ? 'border-[#102B46] bg-[#102B46] text-[#F7F4ED]'
                  : isDone
                  ? 'border-[#C69A55]/45 bg-white text-[#102B46] hover:border-[#102B46]'
                  : canJump
                  ? 'border-[#E4E7EC] bg-white text-[#466A9A] hover:border-[#102B46]/40'
                  : 'border-transparent bg-transparent text-[#98A2B3] cursor-not-allowed'
              }`}
            >
              <span
                className={`flex h-4.5 w-4.5 items-center justify-center rounded-full text-[10px] ${
                  isCurrent
                    ? 'bg-[#C69A55] text-[#0A1B2E]'
                    : isDone
                    ? 'bg-[#027A48]/12 text-[#027A48]'
                    : 'bg-[#F2F4F7] text-[#667085]'
                }`}
              >
                {isDone ? <Check className="h-3 w-3" /> : step.id}
              </span>
              <span>{step.shortLabel}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
