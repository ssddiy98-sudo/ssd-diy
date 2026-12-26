import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { PRODUCTS } from '../../data/products';
import { ProductCard } from '../products/ProductCard';
import { SectionHeading } from '../common/SectionHeading';
import { BiIcon } from '../common/BiIcon';
import { staggerContainerVariants, defaultViewport } from '../../animations/variants';

export interface StudioSectionConfig {
  id: string;
  tabLabel: string;
  kicker: string;
  leadTitle: string;
  accentTitle: string;
  subtitle: string;
  ctaLabel: string;
  ctaTo: string;
  productIds: string[];
}

export const STUDIO_SECTIONS: StudioSectionConfig[] = [
  {
    id: 'dino-animal-trays',
    tabLabel: 'Dino & Safari Trays',
    kicker: 'Painted Look · Unpainted DIY Plaster',
    leadTitle: 'Paintable Dino &',
    accentTitle: 'Safari Figurine Trays',
    subtitle:
      'Crisply molded T-Rex, Triceratops, smiling lion, and teddy bear trays—delivered in smooth matte white plaster ready for your personal color palette.',
    ctaLabel: 'Browse DIY Painting',
    ctaTo: '/diy-painting',
    productIds: [
      'prod-dino-studio-ref',
      'prod-safari-trio-tray',
      'prod-dino-duo-explorer',
    ],
  },
  {
    id: 'festive-gifts',
    tabLabel: 'Festive & Holiday',
    kicker: 'Seasonal Keepsakes · Custom Gifting',
    leadTitle: 'Christmas &',
    accentTitle: 'Holiday Keepsake Trays',
    subtitle:
      'Santa Claus, gingerbread, snowflake, snowman, floral kitty, and guardian angel trays crafted to paint with family or gift as memorable holiday centerpieces.',
    ctaLabel: 'View All Gifts',
    ctaTo: '/gifts',
    productIds: [
      'prod-christmas-figurine-tray',
      'prod-angel-kitty-santa-tray',
      'prod-holiday-trio-collector',
    ],
  },
  {
    id: 'decor-angels',
    tabLabel: 'Angel & Home Décor',
    kicker: 'Serene Sculptures · Tabletop Vanity Trays',
    leadTitle: 'Guardian Angel &',
    accentTitle: 'Sculptural Décor',
    subtitle:
      'Finely feathered guardian angel sculptures and keepsake trays—style in minimalist alabaster white or paint in soft pastel and gold tones.',
    ctaLabel: 'Shop Home Décor',
    ctaTo: '/home-decor',
    productIds: [
      'prod-guardian-angel-tray',
      'prod-angel-kitty-santa-tray',
      'prod-holiday-trio-collector',
    ],
  },
];

interface SectionWiseBandProps {
  section: StudioSectionConfig;
  surface?: 'white' | 'sand';
  columns?: 3 | 4;
}

export function SectionWiseBand({
  section,
  surface = 'white',
  columns = 3,
}: SectionWiseBandProps) {
  const prefersReduced = useReducedMotion();
  const items = section.productIds
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const gridColsClass =
    columns === 4
      ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
      : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';

  return (
    <section
      id={section.id}
      className={
        surface === 'sand'
          ? 'bg-[#F7F5F0]/80 border-y border-[#102C59]/8 py-14 sm:py-16'
          : 'py-14 sm:py-16'
      }
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#009C91] mb-2">
              {section.kicker}
            </p>
            <SectionHeading
              lead={section.leadTitle}
              accent={section.accentTitle}
              subtitle={section.subtitle}
              showLinePrefix
            />
          </div>
          <Link
            to={section.ctaTo}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#70258F] hover:text-[#5B1D75] whitespace-nowrap shrink-0 group"
          >
            <span>{section.ctaLabel}</span>
            <BiIcon
              name="arrow-right"
              className="text-sm transition-transform duration-200 group-hover:translate-x-1"
            />
          </Link>
        </div>

        <motion.div
          variants={prefersReduced ? undefined : staggerContainerVariants}
          initial={prefersReduced ? false : 'hidden'}
          whileInView="visible"
          viewport={defaultViewport}
          className={`grid ${gridColsClass} gap-6`}
        >
          {items.map((product) => (
            <ProductCard key={product.id} product={product} viewMode="grid" />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export function InteractiveStudioShowcase() {
  const [activeId, setActiveId] = useState<string>('all');
  const prefersReduced = useReducedMotion();

  const activeSection = STUDIO_SECTIONS.find((s) => s.id === activeId);
  const displayedProducts =
    activeId === 'all'
      ? PRODUCTS
      : (activeSection?.productIds || [])
          .map((id) => PRODUCTS.find((p) => p.id === id))
          .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <section className="bg-[#FFFEFA] py-14 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#102C59]/10 pb-6 mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F58220] mb-1.5">
              Before &amp; After Studio Gallery
            </p>
            <SectionHeading
              lead="Hand-Cast DIY"
              accent="Figurine Tray Sets"
              subtitle="Every set shows our hand-painted finish on the left beside the crisp white casting plaster you receive on the right. Click any set to inspect both views."
              showLinePrefix
            />
          </div>

          <div
            className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#F7F5F0] rounded-xl border border-[#102C59]/10 self-start lg:self-auto"
            role="tablist"
            aria-label="Filter studio collections"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeId === 'all'}
              onClick={() => setActiveId('all')}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                activeId === 'all'
                  ? 'bg-[#70258F] text-white shadow-xs'
                  : 'text-[#102C59] hover:bg-white/70'
              }`}
            >
              All Collections ({PRODUCTS.length})
            </button>
            {STUDIO_SECTIONS.map((sec) => (
              <button
                key={sec.id}
                type="button"
                role="tab"
                aria-selected={activeId === sec.id}
                onClick={() => setActiveId(sec.id)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  activeId === sec.id
                    ? 'bg-[#70258F] text-white shadow-xs'
                    : 'text-[#102C59] hover:bg-white/70'
                }`}
              >
                {sec.tabLabel}
              </button>
            ))}
          </div>
        </div>

        <motion.div
          key={activeId}
          variants={prefersReduced ? undefined : staggerContainerVariants}
          initial={prefersReduced ? false : 'hidden'}
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {displayedProducts.map((product) => (
            <ProductCard key={product.id} product={product} viewMode="grid" />
          ))}
        </motion.div>

        <div className="mt-10 flex justify-center">
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#102C59] hover:bg-[#70258F] text-white text-sm font-semibold transition-colors shadow-sm group"
          >
            <span>Browse Full Catalog with Filters</span>
            <BiIcon
              name="arrow-right"
              className="text-sm transition-transform duration-200 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
