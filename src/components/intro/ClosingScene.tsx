import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUp, Compass, Users } from 'lucide-react';
import indiaMapImg from '../../assets/intro-india-map.jpg';

interface ClosingSceneProps {
  onEnterWebsite: () => void;
  onExploreJourney: () => void;
  onRestart: () => void;
  onExploreMarketplace?: () => void;
}

export const ClosingScene: React.FC<ClosingSceneProps> = ({
  onEnterWebsite,
  onExploreJourney,
  onRestart,
  onExploreMarketplace,
}) => {
  return (
    <section
      aria-label="Continue to full platform"
      className="relative overflow-hidden border-t border-[#102B46]/12 bg-[#FAF8F3] px-6 py-20 sm:py-24 text-center"
    >
      {/* Subtle gold geometric India map watermark behind finale */}
      <img
        src={indiaMapImg}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 m-auto h-[82%] max-h-[480px] w-auto object-contain opacity-[0.18] intro-sketch-blend"
      />

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto max-w-2xl space-y-5"
      >
        <div className="font-label-mono inline-flex items-center gap-2.5 text-[10.5px] uppercase tracking-[0.24em] text-[#9E783B]">
          <span className="h-[1px] w-6 bg-[#C69A55]" aria-hidden="true" />
          <span>India Entry Platform</span>
          <span className="h-[1px] w-6 bg-[#C69A55]" aria-hidden="true" />
        </div>

        <h2 className="font-editorial text-[34px] sm:text-[48px] lg:text-[54px] font-medium leading-[1.08] text-[#102B46]">
          From Global Ambition to an Indian Business Presence.
        </h2>

        <p className="mx-auto max-w-xl text-[14.5px] sm:text-[16px] leading-relaxed text-[#4A5568]">
          Understand the Indian market, prepare your documents, connect with qualified
          professionals, and manage your India-entry journey through one integrated
          platform.
        </p>

        <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 pt-3">
          <button
            type="button"
            onClick={onEnterWebsite}
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-[#102B46] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F7F4ED] shadow-sm transition hover:bg-[#1C3F64]"
          >
            <span>Enter Main Platform</span>
            <ArrowRight className="h-4 w-4 text-[#D9B67A]" />
          </button>

          <button
            type="button"
            onClick={onExploreJourney}
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-[#102B46]/28 bg-white/90 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#102B46] transition hover:border-[#102B46]"
          >
            <Compass className="h-4 w-4 text-[#9E783B]" />
            <span>Start Entry Diagnostic</span>
          </button>

          {onExploreMarketplace && (
            <button
              type="button"
              onClick={onExploreMarketplace}
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-[#C69A55]/55 bg-[#F7F4ED]/90 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#7D5E29] transition hover:border-[#102B46] hover:text-[#102B46]"
            >
              <Users className="h-4 w-4 text-[#9E783B]" />
              <span>Find a CA / CS</span>
            </button>
          )}
        </div>

        <div className="pt-3">
          <button
            type="button"
            onClick={onRestart}
            className="font-label-mono inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-[#667085] transition hover:text-[#102B46]"
          >
            <ArrowUp className="h-3 w-3" />
            <span>Back to Top</span>
          </button>
        </div>
      </motion.div>
    </section>
  );
};
