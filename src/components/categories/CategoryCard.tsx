import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import type { CategoryItem } from '../../data/categories';
import { staggerItemVariants } from '../../animations/variants';
import { ResilientImage } from '../common/ResilientImage';
import { BiIcon } from '../common/BiIcon';

interface CategoryCardProps {
  category: CategoryItem;
}

const accentRingMap: Record<CategoryItem['accentColor'], string> = {
  purple: 'hover:border-[#70258F]/40 group-hover:text-[#70258F]',
  orange: 'hover:border-[#F58220]/40 group-hover:text-[#F58220]',
  teal: 'hover:border-[#009C91]/40 group-hover:text-[#009C91]',
  navy: 'hover:border-[#102C59]/40 group-hover:text-[#102C59]',
};

const accentIconBg: Record<CategoryItem['accentColor'], string> = {
  purple: 'bg-[#70258F] text-white',
  orange: 'bg-[#F58220] text-white',
  teal: 'bg-[#009C91] text-white',
  navy: 'bg-[#102C59] text-white',
};

export function CategoryCard({ category }: CategoryCardProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div variants={prefersReduced ? undefined : staggerItemVariants}>
      <Link
        to={category.route}
        className={`group block rounded-2xl bg-white border border-[#102C59]/10 p-3 shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 ${accentRingMap[category.accentColor]}`}
      >
        <div className="relative aspect-[3/2] rounded-xl overflow-hidden mb-3.5 bg-[#EFE5D5] ring-1 ring-inset ring-[#102C59]/10">
          <ResilientImage
            src={category.image}
            alt={category.name}
            objectPosition={category.imagePosition}
            fit="cover"
            className="transition-transform duration-500 ease-out group-hover:scale-[1.05]"
          />
        </div>

        <div className="px-1 pb-1 flex items-end justify-between gap-2">
          <div className="min-w-0">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#737373] block">
              {category.itemCountLabel}
            </span>
            <h3 className="font-serif text-lg font-bold text-[#102C59] mt-0.5 truncate">
              {category.name}
            </h3>
            <p className="text-xs text-[#737373] mt-1 line-clamp-2 leading-relaxed">
              {category.shortDescription}
            </p>
          </div>
          <span
            className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 ${accentIconBg[category.accentColor]}`}
            aria-hidden="true"
          >
            <BiIcon name="arrow-right" className="text-sm" />
          </span>
        </div>
      </Link>
    </motion.div>
  );
}

interface SubcategoryStripCardProps {
  label: string;
  image?: string;
  imagePosition?: string;
  imageFit?: 'cover' | 'contain';
  active: boolean;
  onClick: () => void;
}

export function SubcategoryStripCard({
  label,
  image,
  imagePosition = 'center center',
  active,
  onClick,
}: SubcategoryStripCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group flex items-center gap-3 px-3.5 py-2 rounded-xl border text-left transition-all duration-150 cursor-pointer shrink-0 ${
        active
          ? 'bg-[#70258F] border-[#70258F] text-white shadow-sm'
          : 'bg-white border-[#102C59]/10 text-[#102C59] hover:border-[#70258F]/40 hover:bg-[#F7F5F0]/60'
      }`}
    >
      {image && (
        <div className="w-14 h-10 rounded-lg overflow-hidden shrink-0 bg-[#EFE5D5] ring-1 ring-inset ring-[#102C59]/10">
          <ResilientImage
            src={image}
            alt={label}
            objectPosition={imagePosition}
            fit="cover"
            className="transition-transform duration-300 group-hover:scale-105"
          />
        </div>
      )}
      <span className="text-xs sm:text-sm font-semibold whitespace-nowrap">{label}</span>
      <span
        className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 ${
          active ? 'bg-white/20 text-white' : 'bg-[#70258F]/10 text-[#70258F]'
        }`}
        aria-hidden="true"
      >
        <BiIcon name="arrow-right" className="text-xs" />
      </span>
    </button>
  );
}
