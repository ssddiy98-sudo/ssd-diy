import { motion, useReducedMotion } from 'motion/react';
import { BrushUnderline } from './BrushUnderline';
import { ResilientImage } from './ResilientImage';
import { BiIcon } from './BiIcon';
import {
  heroStaggerContainer,
  heroChildVariants,
  heroImageVariants,
} from '../../animations/variants';

export interface HeroHighlight {
  iconName: string;
  label: string;
  colorClass?: string;
}

interface PageHeroBannerProps {
  kicker?: string;
  leadTitle: string;
  accentTitle: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  highlights?: HeroHighlight[];
}

export function PageHeroBanner({
  kicker,
  leadTitle,
  accentTitle,
  subtitle,
  image,
  imageAlt,
  imagePosition = 'center center',
  highlights,
}: PageHeroBannerProps) {
  const prefersReduced = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-[#F7F5F0] via-[#FFFEFA] to-[#F7F5F0] border-b border-[#102C59]/8">
      <div
        className="pointer-events-none absolute -top-16 -left-16 w-64 h-64 rounded-full bg-[#70258F]/8 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-16 left-1/4 w-56 h-56 rounded-full bg-[#009C91]/8 blur-3xl"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <motion.div
            variants={heroStaggerContainer}
            initial={prefersReduced ? false : 'hidden'}
            animate="visible"
            className="lg:col-span-6 space-y-4"
          >
            {kicker && (
              <motion.span
                variants={heroChildVariants}
                className="inline-block px-3 py-1 rounded-md bg-[#70258F] text-white text-xs font-semibold tracking-wider uppercase"
              >
                {kicker}
              </motion.span>
            )}

            <motion.h1
              variants={heroChildVariants}
              className="font-serif text-3xl sm:text-4xl lg:text-[2.85rem] font-bold text-[#102C59] leading-[1.12]"
            >
              <span>{leadTitle}</span>{' '}
              <span className="relative inline-block italic text-[#70258F] font-semibold">
                {accentTitle}
                <BrushUnderline className="mt-0.5" />
              </span>
            </motion.h1>

            <motion.p
              variants={heroChildVariants}
              className="text-sm sm:text-base text-[#17243A]/80 max-w-xl leading-relaxed"
            >
              {subtitle}
            </motion.p>

            {highlights && highlights.length > 0 && (
              <motion.div
                variants={heroChildVariants}
                className="pt-2 grid grid-cols-2 sm:grid-cols-4 gap-3"
              >
                {highlights.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center gap-2.5 bg-white/85 rounded-xl border border-[#102C59]/8 px-3 py-2"
                  >
                    <span
                      className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                        item.colorClass || 'bg-[#70258F]/10 text-[#70258F]'
                      }`}
                    >
                      <BiIcon name={item.iconName} className="text-base" />
                    </span>
                    <span className="text-xs font-medium text-[#102C59] leading-tight">
                      {item.label}
                    </span>
                  </div>
                ))}
              </motion.div>
            )}
          </motion.div>

          <motion.div
            variants={heroImageVariants}
            initial={prefersReduced ? false : 'hidden'}
            animate="visible"
            className="lg:col-span-6"
          >
            <div className="relative aspect-[3/2] rounded-2xl overflow-hidden shadow-md ring-1 ring-inset ring-[#102C59]/12 bg-[#EFE5D5]">
              <ResilientImage
                src={image}
                alt={imageAlt}
                objectPosition={imagePosition}
                fit="cover"
                loading="eager"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
