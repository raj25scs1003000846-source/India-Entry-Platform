import React, { useMemo, useState } from 'react';
import { CheckCircle2, AlertTriangle, RotateCcw, Info } from 'lucide-react';
import {
  INITIAL_DOCUMENT_CHECKLIST,
  DOC_STATUS_OPTIONS,
  type DocStatus,
} from '../../data/diagnostics';
import { ProvisionalBadge } from '../common/SectionHeader';

const STATUS_BADGE_STYLES: Record<DocStatus, string> = {
  'Not Started': 'bg-[#F2F4F7] text-[#475467] border-[#E4E7EC]',
  Uploaded: 'bg-[#EFF6FF] text-[#1D4ED8] border-[#BFDBFE]',
  'Under Review': 'bg-[#FFF7ED] text-[#B45309] border-[#FDE68A]',
  Accepted: 'bg-[#ECFDF3] text-[#027A48] border-[#A6F4C5]',
  'Needs Correction': 'bg-[#FEF3F2] text-[#B42318] border-[#FECDCA]',
};

const SCORE_WEIGHTS: Record<DocStatus, number> = {
  'Not Started': 0,
  Uploaded: 0.55,
  'Under Review': 0.75,
  Accepted: 1,
  'Needs Correction': 0.25,
};

export const DocumentChecklistWidget: React.FC = () => {
  const [statuses, setStatuses] = useState<Record<string, DocStatus>>(() => {
    const initial: Record<string, DocStatus> = {};
    INITIAL_DOCUMENT_CHECKLIST.forEach((doc) => {
      initial[doc.id] = doc.defaultStatus;
    });
    return initial;
  });

  const [groupFilter, setGroupFilter] = useState<
    'All' | 'Foreign Parent & Investor' | 'Indian Incorporation & FEMA Process'
  >('All');

  const stats = useMemo(() => {
    const total = INITIAL_DOCUMENT_CHECKLIST.length;
    let weighted = 0;
    let accepted = 0;
    let needsCorrection = 0;
    let notStarted = 0;

    INITIAL_DOCUMENT_CHECKLIST.forEach((doc) => {
      const s = statuses[doc.id] || 'Not Started';
      weighted += SCORE_WEIGHTS[s];
      if (s === 'Accepted') accepted += 1;
      if (s === 'Needs Correction') needsCorrection += 1;
      if (s === 'Not Started') notStarted += 1;
    });

    return {
      score: Math.round((weighted / total) * 100),
      accepted,
      needsCorrection,
      notStarted,
      total,
    };
  }, [statuses]);

  const visibleItems = useMemo(() => {
    if (groupFilter === 'All') return INITIAL_DOCUMENT_CHECKLIST;
    return INITIAL_DOCUMENT_CHECKLIST.filter((d) => d.group === groupFilter);
  }, [groupFilter]);

  const resetChecklist = () => {
    const initial: Record<string, DocStatus> = {};
    INITIAL_DOCUMENT_CHECKLIST.forEach((doc) => {
      initial[doc.id] = doc.defaultStatus;
    });
    setStatuses(initial);
  };

  return (
    <div className="space-y-6">
      {/* Top Score Summary */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="lg:col-span-7 rounded-xl border border-[#E4E7EC] bg-[#0A1B2E] p-6 text-white">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D9B67A]">
                Simulated Document Readiness Score
              </span>
              <div className="mt-1 flex items-baseline gap-2.5">
                <span className="font-display text-4xl font-bold text-white">
                  {stats.score}%
                </span>
                <span className="text-xs text-[#CBD5E1]">
                  ({stats.accepted} of {stats.total} sample items marked Accepted)
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={resetChecklist}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/5 px-3 py-2 text-xs font-medium text-white/90 transition hover:border-[#C69A55]/70 hover:bg-white/10"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Sample State
            </button>
          </div>
          <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-white/12">
            <div
              className="h-full rounded-full bg-[#C69A55] transition-all duration-300"
              style={{ width: `${stats.score}%` }}
            />
          </div>
          <p className="mt-3 text-xs text-[#B6C2D1]">
            Toggle any status dropdown below to preview how the platform tracks SPICe+
            and FC-GPR blockers. No files are uploaded or legally verified in this
            frontend preview.
          </p>
        </div>

        <div className="lg:col-span-5 grid grid-cols-3 gap-3">
          <div className="rounded-xl border border-[#E4E7EC] bg-white p-4 flex flex-col justify-between">
            <CheckCircle2 className="h-5 w-5 text-[#027A48]" />
            <div className="mt-3">
              <div className="font-display text-2xl font-bold text-[#102B46]">
                {stats.accepted}
              </div>
              <div className="text-[11.5px] font-medium text-[#667085]">Accepted</div>
            </div>
          </div>
          <div className="rounded-xl border border-[#E4E7EC] bg-white p-4 flex flex-col justify-between">
            <AlertTriangle className="h-5 w-5 text-[#B42318]" />
            <div className="mt-3">
              <div className="font-display text-2xl font-bold text-[#102B46]">
                {stats.needsCorrection}
              </div>
              <div className="text-[11.5px] font-medium text-[#667085]">
                Needs Correction
              </div>
            </div>
          </div>
          <div className="rounded-xl border border-[#E4E7EC] bg-white p-4 flex flex-col justify-between">
            <Info className="h-5 w-5 text-[#667085]" />
            <div className="mt-3">
              <div className="font-display text-2xl font-bold text-[#102B46]">
                {stats.notStarted}
              </div>
              <div className="text-[11.5px] font-medium text-[#667085]">Not Started</div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters & Safeguard Badge */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {([
            'All',
            'Foreign Parent & Investor',
            'Indian Incorporation & FEMA Process',
          ] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setGroupFilter(tab)}
              className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition border ${
                groupFilter === tab
                  ? 'bg-[#102B46] text-white border-[#102B46]'
                  : 'bg-white text-[#475467] border-[#E4E7EC] hover:border-[#C69A55]/70'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
        <ProvisionalBadge label="Sample Data — Local State Only" />
      </div>

      {/* Checklist Table / Cards */}
      <div className="overflow-hidden rounded-xl border border-[#E4E7EC] bg-white">
        <div className="divide-y divide-[#E4E7EC]">
          {visibleItems.map((doc) => {
            const currentStatus = statuses[doc.id] || 'Not Started';
            return (
              <div
                key={doc.id}
                className="flex flex-col gap-3 p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between hover:bg-[#FAFBFD] transition-colors"
              >
                <div className="space-y-1 max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#9E783B]">
                      {doc.group}
                    </span>
                    {doc.apostilleRequired && (
                      <span className="rounded bg-[#F7F4ED] border border-[#E5DFD3] px-2 py-0.5 text-[10px] font-semibold text-[#7D5E29]">
                        Notarisation / Apostille Typically Required
                      </span>
                    )}
                  </div>
                  <h4 className="font-display text-[15px] font-bold text-[#102B46]">
                    {doc.title}
                  </h4>
                  <p className="text-xs sm:text-[13px] text-[#667085] leading-relaxed">
                    {doc.description}
                  </p>
                  <p className="text-[11.5px] text-[#475467]">
                    <span className="font-semibold text-[#172536]">Impacts:</span>{' '}
                    {doc.blocks}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 lg:justify-end shrink-0">
                  <span
                    className={`rounded-md border px-2.5 py-1 text-[11px] font-semibold ${STATUS_BADGE_STYLES[currentStatus]}`}
                  >
                    {currentStatus}
                  </span>
                  <label className="sr-only" htmlFor={`status-${doc.id}`}>
                    Change status for {doc.title}
                  </label>
                  <select
                    id={`status-${doc.id}`}
                    value={currentStatus}
                    onChange={(e) =>
                      setStatuses((prev) => ({
                        ...prev,
                        [doc.id]: e.target.value as DocStatus,
                      }))
                    }
                    className="rounded-lg border border-[#D0D5DD] bg-white px-3 py-1.5 text-xs font-medium text-[#172536] focus:border-[#C69A55] focus:outline-none"
                  >
                    {DOC_STATUS_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
