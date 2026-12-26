import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { PageTransition } from '../../components/common/PageTransition';
import { HeroSection } from '../../components/home/HeroSection';
import { SectionHeading } from '../../components/common/SectionHeading';
import { CategoryCard } from '../../components/categories/CategoryCard';
import { InteractiveStudioShowcase } from '../../components/sections/SectionWiseShowcase';
import { PromotionalBanner } from '../../components/common/PromotionalBanner';
import { NewsletterSection } from '../../components/common/NewsletterSection';
import { ResilientImage } from '../../components/common/ResilientImage';
import { BiIcon } from '../../components/common/BiIcon';
import { MAIN_CATEGORIES } from '../../data/categories';
import { WHY_CHOOSE_US, ABOUT_STATS } from '../../data/siteContent';
import { useDocumentMeta } from '../../utils/seo';
import { buildWhatsAppLink } from '../../utils/format';
import {
  staggerContainerVariants,
  fadeLeftVariants,
  fadeRightVariants,
  defaultViewport,
} from '../../animations/variants';

export function HomePage() {
  useDocumentMeta({
    title: 'SSD. DIY COLORS – Resin Moulds, DIY Painting, Home Décor & Handmade Gifts',
    description:
      'Shop silicone resin moulds, DIY paintable craft kits, dinosaur & animal figurine trays, home décor sculptures, and personalized gifts at SSD. DIY COLORS.',
  });

  const prefersReduced = useReducedMotion();

  return (
    <PageTransition>
      <HeroSection />

      {/* Explore Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 border-b border-[#102C59]/8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <SectionHeading
            lead="Explore Our"
            accent="Creative Worlds"
            subtitle="Curated essentials for resin artists, DIY painters, decorators, and gift givers."
            showLinePrefix
          />
          <Link
            to="/shop"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#70258F] hover:text-[#5B1D75] whitespace-nowrap shrink-0 group"
          >
            <span>View All Collections</span>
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
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {MAIN_CATEGORIES.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </motion.div>
      </section>

      {/* Section-Wise Studio Gallery */}
      <InteractiveStudioShowcase />

      {/* Brand Story & Full Collection Split */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 border-t border-[#102C59]/8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <motion.div
            variants={fadeLeftVariants}
            initial={prefersReduced ? false : 'hidden'}
            whileInView="visible"
            viewport={defaultViewport}
            className="lg:col-span-5"
          >
            <div className="relative aspect-[3/2] rounded-2xl overflow-hidden shadow-md ring-1 ring-inset ring-[#102C59]/12 bg-[#EFE5D5]">
              <ResilientImage
                src="/assets/aistudio/05_angel_cat_santa_alternate_a91d1d9d.png"
                alt="Side-by-side hand-painted and unpainted white plaster Guardian Angel, Floral Kitty, and Santa keepsake tray"
                fit="cover"
              />
            </div>
          </motion.div>

          <motion.div
            variants={fadeRightVariants}
            initial={prefersReduced ? false : 'hidden'}
            whileInView="visible"
            viewport={defaultViewport}
            className="lg:col-span-7 space-y-6"
          >
            <SectionHeading
              lead="Crafted for"
              accent="Makers & Gift Lovers"
              showLinePrefix
              subtitle="SSD. DIY COLORS brings together durable silicone moulds, crisp paintable figurines, home décor accents, and thoughtful keepsakes—empowering hobbyists and studios across India."
            />

            <div className="grid grid-cols-3 gap-4 py-4 border-y border-[#102C59]/10">
              {ABOUT_STATS.map((stat) => (
                <div key={stat.label}>
                  <p className="font-serif text-2xl sm:text-3xl font-bold text-[#102C59] tabular-nums">
                    {stat.value}
                  </p>
                  <p className="text-xs sm:text-sm text-[#737373] mt-0.5">{stat.label}</p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {WHY_CHOOSE_US.map((item) => (
                <div
                  key={item.title}
                  className="p-4 rounded-xl bg-[#F7F5F0] border border-[#102C59]/8"
                >
                  <h3 className="font-sans text-sm font-bold text-[#102C59] flex items-center gap-2">
                    <BiIcon name="star-fill" className="text-xs text-[#F58220] shrink-0" />
                    <span>{item.title}</span>
                  </h3>
                  <p className="text-xs text-[#737373] mt-1 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-1 flex flex-wrap gap-3">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#102C59] hover:bg-[#70258F] text-white text-sm font-semibold transition-colors"
              >
                <span>Read Our Story</span>
                <BiIcon name="arrow-right" className="text-sm" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[#102C59]/20 hover:bg-[#F7F5F0] text-[#102C59] text-sm font-semibold transition-colors"
              >
                <span>Contact Studio</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <PromotionalBanner
        leadTitle="Looking for"
        accentTitle="Custom Crafts?"
        imageSrc="/assets/aistudio/03_dinosaur_lion_teddy_set_92cf589d.png"
        imageAlt="Dino, Lion & Teddy Safari DIY plaster tray set"
        features={[
          { iconName: 'gem', label: 'Custom Color Themes' },
          { iconName: 'palette-fill', label: 'Workshop & Bulk Kits' },
          { iconName: 'gift-fill', label: 'Return Gift Packing' },
        ]}
        ctaLabel="Enquire on WhatsApp"
        ctaIconName="whatsapp"
        ctaHref={buildWhatsAppLink(
          'Hello SSD. DIY COLORS! I would like to enquire about custom crafts or bulk orders.'
        )}
      />

      <NewsletterSection />
    </PageTransition>
  );
}
