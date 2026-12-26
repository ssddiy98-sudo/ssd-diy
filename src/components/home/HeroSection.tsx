import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { BrushUnderline } from '../common/BrushUnderline';
import { ResilientImage } from '../common/ResilientImage';
import { BiIcon } from '../common/BiIcon';
import { PRODUCTS } from '../../data/products';
import { useStore } from '../../context/StoreContext';
import {
  heroStaggerContainer,
  heroChildVariants,
  heroImageVariants,
} from '../../animations/variants';
import { buildWhatsAppLink, formatINR } from '../../utils/format';

const HERO_SPOTLIGHT_IDS = [
  'prod-christmas-figurine-tray',
  'prod-guardian-angel-tray',
  'prod-safari-trio-tray',
];

export function HeroSection() {
  const prefersReduced = useReducedMotion();
  const { openQuickView } = useStore();

  const heroFeaturedProduct = PRODUCTS[0];
  const spotlightProducts = HERO_SPOTLIGHT_IDS.map((id) =>
    PRODUCTS.find((p) => p.id === id)
  ).filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#FFFEFA] via-[#F7F5F0] to-[#FFFEFA] border-b border-[#102C59]/8">
      <div
        className="pointer-events-none absolute -top-24 -left-24 w-80 h-80 rounded-full bg-[#70258F]/8 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 right-1/4 w-72 h-72 rounded-full bg-[#009C91]/8 blur-3xl"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <motion.div
            variants={heroStaggerContainer}
            initial={prefersReduced ? false : 'hidden'}
            animate="visible"
            className="lg:col-span-6 space-y-5"
          >
            <motion.p
              variants={heroChildVariants}
              className="text-xs font-semibold uppercase tracking-[0.16em] text-[#009C91]"
            >
              DIY Painting Trays · Angel Sculptures · Festive Keepsakes
            </motion.p>

            <motion.h1
              variants={heroChildVariants}
              className="font-serif text-4xl sm:text-5xl lg:text-[3.35rem] font-bold text-[#102C59] leading-[1.1]"
            >
              Craft Your{' '}
              <span className="relative inline-block italic text-[#70258F] font-semibold">
                Imagination
                <BrushUnderline className="mt-1" />
              </span>{' '}
              in Vivid Color
            </motion.h1>

            <motion.p
              variants={heroChildVariants}
              className="text-base sm:text-lg text-[#17243A]/80 leading-relaxed max-w-xl"
            >
              Hand-cast smooth plaster figurine trays—dinosaurs, safari friends, guardian angels,
              and Christmas keepsakes—ready for your brushwork or custom-finished by our studio.
            </motion.p>

            <motion.div
              variants={heroChildVariants}
              className="pt-1 flex flex-wrap items-center gap-3.5"
            >
              <Link
                to="/shop"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#70258F] hover:bg-[#5B1D75] text-white font-semibold text-sm shadow-sm transition-colors group"
              >
                <span>Shop All Collections</span>
                <BiIcon
                  name="arrow-right"
                  className="text-sm transition-transform duration-200 group-hover:translate-x-1"
                />
              </Link>

              <a
                href={buildWhatsAppLink(
                  'Hello SSD. DIY COLORS! I would like to enquire about DIY plaster figurine trays or custom painted gifts.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-[#102C59]/20 bg-white hover:bg-[#F7F5F0] text-[#102C59] font-semibold text-sm transition-colors"
              >
                <BiIcon name="whatsapp" className="text-base text-[#009C91]" />
                <span>Custom Order Enquiry</span>
              </a>
            </motion.div>

            <motion.div
              variants={heroChildVariants}
              className="pt-4 grid grid-cols-2 sm:grid-cols-4 gap-3 border-t border-[#102C59]/10"
            >
              {[
                { iconName: 'stars', label: '5,000+ Creators', color: 'text-[#70258F]' },
                { iconName: 'palette-fill', label: 'Ready to Paint', color: 'text-[#F58220]' },
                { iconName: 'gift-fill', label: 'Custom Gifting', color: 'text-[#009C91]' },
                { iconName: 'shield-check', label: '4.9 ★ Rated Studio', color: 'text-[#102C59]' },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-2 text-xs font-semibold text-[#102C59]">
                  <BiIcon name={item.iconName} className={`text-sm shrink-0 ${item.color}`} />
                  <span>{item.label}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            variants={heroImageVariants}
            initial={prefersReduced ? false : 'hidden'}
            animate="visible"
            className="lg:col-span-6"
          >
            <div className="space-y-3.5">
              {/* Main Featured Before & After Frame */}
              <div className="group relative aspect-[3/2] rounded-2xl overflow-hidden shadow-lg ring-1 ring-inset ring-[#102C59]/12 bg-[#EFE5D5]">
                <button
                  type="button"
                  onClick={() => heroFeaturedProduct && openQuickView(heroFeaturedProduct)}
                  className="w-full h-full block cursor-pointer text-left"
                  aria-label="Inspect Jurassic T-Rex and Triceratops DIY Tray Set"
                >
                  <ResilientImage
                    src="/assets/aistudio/07_approved_dinosaur_style_reference_b17d6667.png"
                    alt="Side-by-side painted and unpainted white plaster T-Rex and Triceratops DIY tray set"
                    fit="cover"
                    loading="eager"
                    className="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </button>
                <div className="pointer-events-none absolute inset-x-0 bottom-0 px-4 py-3 bg-gradient-to-t from-[#102C59]/80 via-[#102C59]/30 to-transparent flex items-end justify-between gap-2">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-white/85">
                      Painted Finish · Unpainted Plaster Cast
                    </p>
                    <p className="text-xs sm:text-sm font-semibold text-white">
                      {heroFeaturedProduct?.name}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/95 text-[#102C59] text-[11px] font-semibold shadow-xs shrink-0">
                    <BiIcon name="zoom-in" className="text-xs text-[#70258F]" />
                    <span>Compare</span>
                  </span>
                </div>
              </div>

              {/* 3 Interactive Spotlight Product Cards */}
              <div className="grid grid-cols-3 gap-3">
                {spotlightProducts.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => openQuickView(item)}
                    className="group bg-white rounded-xl border border-[#102C59]/10 p-2 shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 text-left cursor-pointer"
                  >
                    <div className="relative aspect-[3/2] rounded-lg overflow-hidden ring-1 ring-inset ring-[#102C59]/10 bg-[#EFE5D5]">
                      <ResilientImage
                        src={item.image}
                        alt={item.name}
                        fit="cover"
                        loading="eager"
                        className="transition-transform duration-400 ease-out group-hover:scale-[1.05]"
                      />
                    </div>
                    <div className="pt-2 px-0.5">
                      <p className="text-[11px] font-semibold text-[#102C59] truncate group-hover:text-[#70258F] transition-colors">
                        {item.name}
                      </p>
                      <p className="text-[11px] font-bold text-[#009C91] tabular-nums mt-0.5">
                        {formatINR(item.price)}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
