import { motion, useReducedMotion } from 'motion/react';
import { Link } from 'react-router-dom';
import { fadeUpVariants, defaultViewport } from '../../animations/variants';
import { BrushUnderline } from './BrushUnderline';
import { ResilientImage } from './ResilientImage';
import { BiIcon } from './BiIcon';

export interface BannerFeatureItem {
  iconName: string;
  label: string;
}

interface PromotionalBannerProps {
  leadTitle: string;
  accentTitle: string;
  features: BannerFeatureItem[];
  ctaLabel: string;
  ctaTo?: string;
  ctaHref?: string;
  ctaIconName?: string;
  imageSrc: string;
  imageAlt: string;
}

export function PromotionalBanner({
  leadTitle,
  accentTitle,
  features,
  ctaLabel,
  ctaTo,
  ctaHref,
  ctaIconName = 'arrow-right',
  imageSrc,
  imageAlt,
}: PromotionalBannerProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.section
      variants={fadeUpVariants}
      initial={prefersReduced ? false : 'hidden'}
      whileInView="visible"
      viewport={defaultViewport}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-12"
    >
      <div className="relative overflow-hidden rounded-2xl bg-[#F7F5F0] border border-[#102C59]/10 px-6 py-7 sm:px-10 sm:py-8 shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-6">
          {/* Left Studio Photo + Title */}
          <div className="lg:col-span-5 flex items-center gap-4 sm:gap-5">
            <div className="w-28 sm:w-32 aspect-[3/2] rounded-xl overflow-hidden shrink-0 ring-1 ring-inset ring-[#102C59]/12 shadow-xs bg-[#EFE5D5]">
              <ResilientImage
                src={imageSrc}
                alt={imageAlt}
                fit="cover"
              />
            </div>
            <div>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#102C59] leading-snug">
                {leadTitle}{' '}
                <span className="relative inline-block italic text-[#70258F] font-semibold">
                  {accentTitle}
                  <BrushUnderline className="mt-0.5" />
                </span>
              </h3>
            </div>
          </div>

          {/* Center Features */}
          <div className="lg:col-span-4 grid grid-cols-3 gap-3 sm:gap-4 border-y lg:border-y-0 lg:border-x border-[#102C59]/10 py-4 lg:py-0 lg:px-5">
            {features.map((feat) => (
              <div key={feat.label} className="flex flex-col items-center text-center gap-1.5">
                <div className="w-9 h-9 rounded-lg bg-[#70258F]/10 text-[#70258F] flex items-center justify-center">
                  <BiIcon name={feat.iconName} className="text-base" />
                </div>
                <span className="text-xs font-medium text-[#17243A] leading-tight">
                  {feat.label}
                </span>
              </div>
            ))}
          </div>

          {/* Right CTA */}
          <div className="lg:col-span-3 flex lg:justify-end">
            {ctaHref ? (
              <a
                href={ctaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#70258F] hover:bg-[#5B1D75] text-white font-semibold text-sm transition-colors shadow-sm whitespace-nowrap shrink-0 w-full sm:w-auto group"
              >
                {ctaIconName === 'whatsapp' && (
                  <BiIcon name="whatsapp" className="text-base" />
                )}
                <span>{ctaLabel}</span>
                {ctaIconName !== 'whatsapp' && (
                  <BiIcon
                    name={ctaIconName}
                    className="text-sm transition-transform duration-200 group-hover:translate-x-1"
                  />
                )}
              </a>
            ) : (
              <Link
                to={ctaTo || '/contact'}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#70258F] hover:bg-[#5B1D75] text-white font-semibold text-sm transition-colors shadow-sm whitespace-nowrap shrink-0 w-full sm:w-auto group"
              >
                <span>{ctaLabel}</span>
                <BiIcon
                  name={ctaIconName}
                  className="text-sm transition-transform duration-200 group-hover:translate-x-1"
                />
              </Link>
            )}
          </div>
        </div>
      </div>
    </motion.section>
  );
}
