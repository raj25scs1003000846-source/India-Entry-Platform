import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, ShieldCheck } from 'lucide-react';
import tajMahalHero from '../../assets/taj-mahal-hero.jpg';
import { Button } from '../common/Button';

interface HomeHeroProps {
  isPrimaryHeading?: boolean;
}

export const HomeHero: React.FC<HomeHeroProps> = ({ isPrimaryHeading = true }) => {
  const scrollToNext = () => {
    const el = document.getElementById('platform-intro');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      aria-label="Hero"
      className="relative min-h-[680px] sm:min-h-[760px] lg:min-h-[88vh] max-h-[960px] flex items-center overflow-hidden bg-[#0A1B2E] text-white pt-[74px]"
    >
      {/* Taj Mahal Authentic Architectural Background */}
      <img
        src={tajMahalHero}
        alt="Taj Mahal at dawn symbolizing global business expansion and market entry into India"
        className="absolute inset-0 h-full w-full object-cover object-[70%_38%] sm:object-[68%_42%]"
      />

      {/* Carefully balanced editorial overlay preserving Taj Mahal visibility */}
      <div className="pointer-events-none absolute inset-0 hero-taj-overlay" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0A1B2E]/65 to-transparent" />

      <div className="relative z-10 mx-auto w-full max-w-[1320px] px-5 sm:px-8 py-16 sm:py-24">
        <div className="max-w-[660px]">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2.5 rounded-full border border-[#D9B67A]/40 bg-[#0A1B2E]/45 px-4 py-1.5 backdrop-blur-sm"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#C69A55]" aria-hidden="true" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F3DFB8]">
              Global Business. Indian Opportunities.
            </span>
          </motion.div>

          {isPrimaryHeading ? (
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08 }}
              className="mt-6 font-display text-[34px] sm:text-[46px] lg:text-[54px] font-bold leading-[1.1] tracking-[-0.028em] text-white"
            >
              India Market Entry &amp; Foreign Company Registration Platform.
            </motion.h1>
          ) : (
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08 }}
              className="mt-6 font-display text-[34px] sm:text-[46px] lg:text-[54px] font-bold leading-[1.1] tracking-[-0.028em] text-white"
            >
              India Market Entry &amp; Foreign Company Registration Platform.
            </motion.h2>
          )}

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16 }}
            className="mt-5 text-[15.5px] sm:text-[17px] leading-[1.68] text-[#E6ECF2] max-w-[580px]"
          >
            Navigate India’s market entry landscape with confidence. Explore FDI
            eligibility, foreign company registration, FEMA compliance, and
            independent Indian CA/CS professionals — all in one integrated platform.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.24 }}
            className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3.5"
          >
            <Button to="/diagnostic" variant="gold" size="lg" withArrow>
              Start Your India Journey
            </Button>
            <Button to="/services" variant="outlineLight" size="lg">
              Explore Our Services
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.34 }}
            className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-[#DCE4EE]"
          >
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-[#D9B67A]" />
              From initial eligibility assessment to incorporation and ongoing compliance,
              simplify your entire India-entry journey.
            </span>
          </motion.div>
        </div>

        {/* Subtle Corridor Strip */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-12 inline-flex flex-wrap items-center gap-x-4 gap-y-2 rounded-lg border border-white/15 bg-[#0A1B2E]/50 px-4 py-2.5 text-xs text-white/85 backdrop-blur-sm"
        >
          <span className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#D9B67A]">
            Priority Corridors
          </span>
          <span className="text-white/30">|</span>
          <span>🇯🇵 Japan</span>
          <span>🇺🇸 United States</span>
          <span>🇸🇬 Singapore</span>
          <span>🇲🇺 Mauritius</span>
        </motion.div>
      </div>

      {/* Subtle Scroll Indicator */}
      <button
        type="button"
        onClick={scrollToNext}
        aria-label="Scroll to explore"
        className="hidden sm:inline-flex absolute bottom-6 left-1/2 -translate-x-1/2 flex-col items-center gap-1 text-white/75 transition hover:text-white"
      >
        <span className="text-[10px] font-semibold uppercase tracking-[0.18em]">
          Scroll
        </span>
        <ChevronDown className="h-4 w-4 animate-bounce" />
      </button>
    </section>
  );
};
