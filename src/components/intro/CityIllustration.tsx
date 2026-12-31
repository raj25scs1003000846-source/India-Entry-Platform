import React from 'react';
import { motion } from 'framer-motion';
import type { IntroCityId } from '../../data/introData';

import gatewayPng from '../../assets/monuments/gateway-of-india.png';
import indiaGatePng from '../../assets/monuments/india-gate.png';
import vidhanaSoudhaPng from '../../assets/monuments/vidhana-soudha.png';
import charminarPng from '../../assets/monuments/charminar.png';
import chennaiCentralPng from '../../assets/monuments/chennai-central.png';

interface CityIllustrationProps {
  cityId: IntroCityId;
  landmarkLabel: string;
  architecturalNote?: string;
}

const MONUMENT_ASSETS: Record<
  IntroCityId,
  { src: string; aspectClass: string; maxHeightClass: string }
> = {
  mumbai: {
    src: gatewayPng,
    aspectClass: 'aspect-[544/283]',
    maxHeightClass: 'max-h-[310px]',
  },
  'delhi-ncr': {
    src: indiaGatePng,
    aspectClass: 'aspect-[458/294]',
    maxHeightClass: 'max-h-[330px]',
  },
  bengaluru: {
    src: vidhanaSoudhaPng,
    aspectClass: 'aspect-[413/248]',
    maxHeightClass: 'max-h-[300px]',
  },
  hyderabad: {
    src: charminarPng,
    aspectClass: 'aspect-[265/278]',
    maxHeightClass: 'max-h-[340px]',
  },
  chennai: {
    src: chennaiCentralPng,
    aspectClass: 'aspect-[394/262]',
    maxHeightClass: 'max-h-[300px]',
  },
};

const EASE_IN_OUT_CUBIC = [0.65, 0, 0.35, 1] as const;

export const CityIllustration: React.FC<CityIllustrationProps> = ({
  cityId,
  landmarkLabel,
  architecturalNote,
}) => {
  const asset = MONUMENT_ASSETS[cityId];

  return (
    <motion.figure
      initial={{ opacity: 0, y: 12, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.56, delay: 0.1, ease: EASE_IN_OUT_CUBIC }}
      className="w-full select-none will-change-transform"
    >
      <div className="flex w-full items-center justify-center">
        <div
          className={`relative w-full ${asset.aspectClass} ${asset.maxHeightClass} mx-auto`}
        >
          <img
            src={asset.src}
            alt={`${landmarkLabel} architectural ink illustration`}
            className="h-full w-full object-contain"
            draggable={false}
          />
        </div>
      </div>

      <motion.figcaption
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.42, delay: 0.24, ease: EASE_IN_OUT_CUBIC }}
        className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-[#102B46]/15 pt-2"
      >
        <span className="font-label-mono text-[10.5px] font-medium uppercase tracking-[0.18em] text-[#102B46]">
          {landmarkLabel}
        </span>
        {architecturalNote && (
          <span className="font-label-mono text-[10px] tracking-[0.1em] text-[#466A9A]">
            {architecturalNote}
          </span>
        )}
      </motion.figcaption>
    </motion.figure>
  );
};
