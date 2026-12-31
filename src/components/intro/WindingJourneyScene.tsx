import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { INTRO_STAGES } from '../../data/introData';

interface WindingJourneySceneProps {
  onNextScene: () => void;
}

/**
 * Original horizontal S-curve winding wave timeline connecting stages 01 → 07 → Live.
 * Replaces the old vertical right-hand Coinshell rail with a distinct interactive workflow map.
 */
const WAVE_NODES = [
  { x: 90, y: 120, labelBelow: true },
  { x: 225, y: 66, labelBelow: false },
  { x: 360, y: 120, labelBelow: true },
  { x: 495, y: 174, labelBelow: true },
  { x: 630, y: 120, labelBelow: false },
  { x: 765, y: 66, labelBelow: false },
  { x: 900, y: 120, labelBelow: true },
];

const WAVE_PATH =
  'M 90 120 C 125 66, 175 66, 225 66 C 275 66, 325 120, 360 120 C 395 120, 445 174, 495 174 C 545 174, 595 120, 630 120 C 665 120, 715 66, 765 66 C 815 66, 865 120, 900 120 L 1018 120';

export const WindingJourneyScene: React.FC<WindingJourneySceneProps> = ({
  onNextScene,
}) => {
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const [keyboardFocusedIndex, setKeyboardFocusedIndex] = useState<number | null>(null);
  const [liveKeyboardFocused, setLiveKeyboardFocused] = useState<boolean>(false);
  const activeStage = INTRO_STAGES[selectedIndex];

  return (
    <section
      id="journey-path"
      aria-label="Seven-stage India entry workflow"
      className="mx-auto flex w-full max-w-[1280px] flex-col justify-center px-5 py-16 sm:px-8 sm:py-20 lg:px-12 gap-6 sm:gap-8"
    >
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <div className="font-label-mono inline-flex items-center gap-2 text-[10.5px] uppercase tracking-[0.24em] text-[#9E783B]">
          <span className="h-[1px] w-5 bg-[#C69A55]" aria-hidden="true" />
          <span>Interactive 7-Stage India-Entry Journey</span>
          <span className="h-[1px] w-5 bg-[#C69A55]" aria-hidden="true" />
        </div>
        <h2 className="font-editorial text-[34px] sm:text-[46px] font-medium text-[#102B46] leading-[1.08]">
          Select Any Stage Along the Path
        </h2>
      </div>

      {/* Desktop Connected Winding S-Curve Wave Timeline */}
      <div className="hidden md:block w-full">
        <div className="relative mx-auto w-full max-w-[1140px]">
          <svg
            viewBox="0 0 1120 236"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-auto overflow-visible"
            aria-label="Connected seven-stage India entry workflow timeline"
          >
            {/* Base hairline guide */}
            <path
              d={WAVE_PATH}
              stroke="#102B46"
              strokeOpacity="0.2"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            {/* Highlighted progress path up to active node */}
            <motion.path
              d={WAVE_PATH}
              stroke="#102B46"
              strokeWidth="2.6"
              strokeLinecap="round"
              initial={false}
              animate={{
                pathLength:
                  selectedIndex === INTRO_STAGES.length - 1
                    ? 1
                    : (selectedIndex + 0.08) / (INTRO_STAGES.length + 0.2),
              }}
              transition={{ duration: 0.55, ease: [0.65, 0, 0.35, 1] }}
            />

            {/* Milestone Circular Nodes 01..07 */}
            {INTRO_STAGES.map((stage, idx) => {
              const pt = WAVE_NODES[idx];
              const isSelected = idx === selectedIndex;
              const isCompleted = idx < selectedIndex;
              const isKeyboardFocused = keyboardFocusedIndex === idx;

              return (
                <g
                  key={stage.number}
                  onClick={() => setSelectedIndex(idx)}
                  onFocus={(e) => {
                    try {
                      if (e.currentTarget.matches(':focus-visible')) {
                        setKeyboardFocusedIndex(idx);
                      }
                    } catch {
                      setKeyboardFocusedIndex(idx);
                    }
                  }}
                  onBlur={() => setKeyboardFocusedIndex(null)}
                  className="cursor-pointer select-none focus:outline-none focus-visible:outline-none"
                  style={{ outline: 'none', WebkitTapHighlightColor: 'transparent' }}
                  role="button"
                  tabIndex={0}
                  aria-label={`Stage ${stage.number}: ${stage.title}`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedIndex(idx);
                    }
                  }}
                >
                  {/* Custom circular keyboard focus ring (ONLY for :focus-visible keyboard navigation) */}
                  {isKeyboardFocused && (
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r="39"
                      fill="none"
                      stroke="#C69A55"
                      strokeWidth="1.8"
                      strokeDasharray="3.5 3.5"
                    />
                  )}
                  {/* Active subtle circular halo */}
                  {isSelected && (
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r="33"
                      fill="#C69A55"
                      fillOpacity="0.16"
                      stroke="#C69A55"
                      strokeWidth="1.2"
                    />
                  )}
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r="24"
                    fill={
                      isSelected
                        ? '#102B46'
                        : isCompleted
                        ? '#244D73'
                        : '#FFFFFF'
                    }
                    stroke={isSelected ? '#C69A55' : '#102B46'}
                    strokeWidth={isSelected ? '2.4' : '1.6'}
                  />
                  <text
                    x={pt.x}
                    y={pt.y + 5}
                    textAnchor="middle"
                    fill={isSelected || isCompleted ? '#F7F4ED' : '#102B46'}
                    fontSize="14"
                    fontWeight="700"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    {stage.number}
                  </text>

                  {/* Short label placed cleanly away from curve */}
                  <text
                    x={pt.x}
                    y={pt.labelBelow ? pt.y + 48 : pt.y - 38}
                    textAnchor="middle"
                    fill={isSelected ? '#102B46' : '#466A9A'}
                    fontSize="11.5"
                    fontWeight={isSelected ? '700' : '500'}
                    style={{ fontFamily: 'var(--font-sans)' }}
                  >
                    {stage.shortTitle}
                  </text>
                </g>
              );
            })}

            {/* Final Live / Next Scene Pill */}
            <g
              onClick={onNextScene}
              onFocus={(e) => {
                try {
                  if (e.currentTarget.matches(':focus-visible')) {
                    setLiveKeyboardFocused(true);
                  }
                } catch {
                  setLiveKeyboardFocused(true);
                }
              }}
              onBlur={() => setLiveKeyboardFocused(false)}
              className="cursor-pointer select-none focus:outline-none focus-visible:outline-none"
              style={{ outline: 'none', WebkitTapHighlightColor: 'transparent' }}
              role="button"
              tabIndex={0}
              aria-label="Proceed to final introduction scene"
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onNextScene();
                }
              }}
            >
              {liveKeyboardFocused && (
                <rect
                  x="1003"
                  y="96"
                  width="106"
                  height="48"
                  rx="24"
                  fill="none"
                  stroke="#C69A55"
                  strokeWidth="1.8"
                  strokeDasharray="3.5 3.5"
                />
              )}
              <rect
                x="1008"
                y="101"
                width="96"
                height="38"
                rx="19"
                fill="#102B46"
                stroke="#C69A55"
                strokeWidth="1.5"
              />
              <text
                x="1056"
                y="124"
                textAnchor="middle"
                fill="#F7F4ED"
                fontSize="11"
                fontWeight="600"
                letterSpacing="0.1em"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                LIVE →
              </text>
            </g>
          </svg>
        </div>
      </div>

      {/* Mobile Touch-Friendly Vertical Milestone Selector Strip */}
      <div className="flex md:hidden items-center gap-2 overflow-x-auto pb-1">
        {INTRO_STAGES.map((stage, idx) => {
          const isSelected = idx === selectedIndex;
          return (
            <button
              key={stage.number}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className={`font-label-mono shrink-0 flex h-10 w-10 items-center justify-center rounded-full border text-xs font-semibold transition ${
                isSelected
                  ? 'border-[#C69A55] bg-[#102B46] text-[#F7F4ED]'
                  : idx < selectedIndex
                  ? 'border-[#244D73] bg-[#244D73] text-white'
                  : 'border-[#102B46]/25 bg-white text-[#102B46]'
              }`}
              aria-label={`Stage ${stage.number}`}
            >
              {stage.number}
            </button>
          );
        })}
      </div>

      {/* Active Selected Stage Detail Card */}
      <div className="mx-auto w-full max-w-[980px] rounded-xl border border-[#102B46]/18 bg-white/85 p-5 sm:p-6 shadow-xs backdrop-blur-xs">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStage.number}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.34, ease: [0.65, 0, 0.35, 1] }}
            className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-center will-change-transform"
          >
            <div className="md:col-span-7 space-y-2">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-label-mono rounded bg-[#102B46] px-2 py-0.5 text-[10px] font-semibold tracking-[0.14em] text-[#D9B67A]">
                  STAGE {activeStage.number} / 07
                </span>
                <span className="font-label-mono text-[10px] uppercase tracking-[0.14em] text-[#466A9A]">
                  {activeStage.ownerLabel}
                </span>
              </div>
              <h3 className="font-editorial text-[26px] sm:text-[32px] font-medium text-[#102B46] leading-tight">
                {activeStage.title}
              </h3>
              <p className="text-[13.5px] sm:text-[14px] leading-relaxed text-[#4A5568]">
                {activeStage.description}
              </p>
            </div>

            <div className="md:col-span-5 space-y-2 border-t md:border-t-0 md:border-l border-[#102B46]/12 pt-3 md:pt-0 md:pl-6">
              <div className="font-label-mono text-[10px] uppercase tracking-[0.18em] text-[#7A8390]">
                Key Activities
              </div>
              <ul className="space-y-1.5 text-[13px] text-[#172536]">
                {activeStage.activities.map((act) => (
                  <li key={act} className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#C69A55]" />
                    <span>{act}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-2 flex items-center gap-3">
                {selectedIndex < INTRO_STAGES.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => setSelectedIndex((p) => p + 1)}
                    className="font-label-mono inline-flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#244D73] hover:text-[#102B46]"
                  >
                    <span>Next Stage ({String(selectedIndex + 2).padStart(2, '0')})</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={onNextScene}
                    className="font-label-mono inline-flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#102B46] hover:text-[#9E783B]"
                  >
                    <span>Continue to Summary</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
