import { motion, useReducedMotion } from 'motion/react';
import { Link } from 'react-router-dom';
import { PageTransition } from '../../components/common/PageTransition';
import { PageHeroBanner } from '../../components/common/PageHeroBanner';
import { SectionHeading } from '../../components/common/SectionHeading';
import { NewsletterSection } from '../../components/common/NewsletterSection';
import { ResilientImage } from '../../components/common/ResilientImage';
import { BiIcon } from '../../components/common/BiIcon';
import { ABOUT_STATS, WHY_CHOOSE_US, HOW_WE_WORK_STEPS } from '../../data/siteContent';
import { useDocumentMeta } from '../../utils/seo';
import {
  fadeLeftVariants,
  fadeRightVariants,
  fadeUpVariants,
  staggerContainerVariants,
  staggerItemVariants,
  defaultViewport,
} from '../../animations/variants';

const whyIconNames = ['gem', 'flower1', 'gift-fill', 'headset'];
const howIconNames = ['cart3', 'palette-fill', 'stars', 'gift-fill'];
const howColors = [
  'bg-[#70258F]/12 text-[#70258F]',
  'bg-[#009C91]/12 text-[#009C91]',
  'bg-[#F58220]/15 text-[#F58220]',
  'bg-[#102C59]/12 text-[#102C59]',
];

export function AboutPage() {
  useDocumentMeta({
    title: 'About Us – SSD. DIY COLORS',
    description:
      'Learn about SSD. DIY COLORS—our story, creative mission, and commitment to accessible resin moulds, DIY painting products, home décor, and handmade gifts.',
  });

  const prefersReduced = useReducedMotion();

  return (
    <PageTransition>
      <PageHeroBanner
        leadTitle="About"
        accentTitle="Us"
        subtitle="A Creative Space for Makers, Decorators and Gift Lovers across India."
        image="/assets/aistudio/07_approved_dinosaur_style_reference_b17d6667.png"
        imageAlt="Side-by-side painted and unpainted Jurassic T-Rex and Triceratops DIY plaster tray set"
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <motion.div
            variants={fadeLeftVariants}
            initial={prefersReduced ? false : 'hidden'}
            whileInView="visible"
            viewport={defaultViewport}
            className="lg:col-span-4"
          >
            <div className="relative aspect-[3/2] rounded-2xl overflow-hidden shadow-md ring-1 ring-inset ring-[#102C59]/12 bg-[#EFE5D5]">
              <ResilientImage
                src="/assets/aistudio/04_angel_figurine_369501ae.png"
                alt="Painted and unpainted Praying Guardian Angel and oval decorative tray"
                fit="cover"
              />
            </div>
          </motion.div>

          <motion.div
            variants={fadeRightVariants}
            initial={prefersReduced ? false : 'hidden'}
            whileInView="visible"
            viewport={defaultViewport}
            className="lg:col-span-5 space-y-4"
          >
            <SectionHeading lead="Our" accent="Story" showLinePrefix />
            <p className="text-sm sm:text-base text-[#17243A]/85 leading-relaxed">
              SSD. DIY COLORS started with a simple idea — to make creativity accessible to
              everyone. We bring together high-quality silicone resin moulds, DIY painting
              figurines, dinosaur &amp; animal tray sets, home décor pieces, and thoughtful gift
              products that help you create, decorate, and express your imagination.
            </p>
            <p className="text-sm text-[#737373] leading-relaxed">
              Whether you are pouring your very first resin coaster or preparing personalized
              return gifts for a milestone celebration, our curated studio collection is tested for
              reliability and vibrant colour results.
            </p>
          </motion.div>

          <motion.div
            variants={fadeUpVariants}
            initial={prefersReduced ? false : 'hidden'}
            whileInView="visible"
            viewport={defaultViewport}
            className="lg:col-span-3 lg:border-l lg:border-[#102C59]/10 lg:pl-7 grid grid-cols-3 lg:grid-cols-1 gap-5"
          >
            {ABOUT_STATS.map((stat) => (
              <div key={stat.label} className="text-center lg:text-left">
                <p className="font-serif text-2xl sm:text-3xl font-bold text-[#70258F] tabular-nums">
                  {stat.value}
                </p>
                <p className="text-xs sm:text-sm font-medium text-[#102C59] mt-0.5">
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <motion.div
          variants={fadeUpVariants}
          initial={prefersReduced ? false : 'hidden'}
          whileInView="visible"
          viewport={defaultViewport}
          className="rounded-2xl bg-[#F7F5F0] border border-[#102C59]/10 px-6 py-7 sm:px-10"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-3">
              <SectionHeading lead="Why Choose" accent="SSD. DIY COLORS?" />
            </div>

            <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:border-l lg:border-[#102C59]/10 lg:pl-8">
              {WHY_CHOOSE_US.map((item, idx) => (
                <div key={item.title} className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#70258F]/10 text-[#70258F] flex items-center justify-center shrink-0">
                    <BiIcon name={whyIconNames[idx % whyIconNames.length]} className="text-lg" />
                  </div>
                  <div>
                    <h3 className="font-sans text-sm font-bold text-[#102C59]">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#737373] mt-0.5 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <motion.div
            variants={fadeLeftVariants}
            initial={prefersReduced ? false : 'hidden'}
            whileInView="visible"
            viewport={defaultViewport}
            className="lg:col-span-3 hidden lg:block"
          >
            <div className="relative aspect-[3/2] rounded-2xl overflow-hidden shadow-md ring-1 ring-inset ring-[#102C59]/12 bg-[#EFE5D5]">
              <ResilientImage
                src="/assets/aistudio/03_dinosaur_lion_teddy_set_92cf589d.png"
                alt="Painted and unpainted Dinosaur, Lion, and Teddy Safari DIY tray set"
                fit="cover"
              />
            </div>
          </motion.div>

          <motion.div
            variants={staggerContainerVariants}
            initial={prefersReduced ? false : 'hidden'}
            whileInView="visible"
            viewport={defaultViewport}
            className="lg:col-span-5 space-y-6"
          >
            <SectionHeading lead="How We" accent="Work" showLinePrefix />

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-4">
              {HOW_WE_WORK_STEPS.map((step, idx) => (
                <motion.div
                  key={step.step}
                  variants={prefersReduced ? undefined : staggerItemVariants}
                  className="p-4 rounded-2xl bg-white border border-[#102C59]/10 shadow-xs flex flex-col items-start gap-2.5"
                >
                  <div className="flex items-center justify-between w-full">
                    <span
                      className={`w-11 h-11 rounded-full flex items-center justify-center ${
                        howColors[idx % howColors.length]
                      }`}
                    >
                      <BiIcon name={howIconNames[idx % howIconNames.length]} className="text-lg" />
                    </span>
                    <BiIcon name="chevron-right" className="text-xs text-[#737373]" />
                  </div>
                  <div>
                    <h3 className="font-sans text-sm font-bold text-[#102C59]">
                      {step.title}
                    </h3>
                    <p className="text-xs text-[#737373] mt-1 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            variants={fadeRightVariants}
            initial={prefersReduced ? false : 'hidden'}
            whileInView="visible"
            viewport={defaultViewport}
            className="lg:col-span-4 lg:border-l lg:border-[#102C59]/10 lg:pl-7 space-y-6"
          >
            <div className="flex items-start gap-3.5">
              <div className="w-11 h-11 rounded-full bg-[#F58220]/15 text-[#F58220] flex items-center justify-center shrink-0">
                <BiIcon name="bullseye" className="text-xl" />
              </div>
              <div>
                <h3 className="font-serif text-xl font-bold text-[#102C59]">Our Mission</h3>
                <p className="text-sm text-[#17243A]/80 mt-1 leading-relaxed">
                  To inspire everyday creativity by offering high-quality, accessible, and unique
                  DIY craft products, resin moulds, and handmade gifts.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="w-11 h-11 rounded-full bg-[#F58220]/15 text-[#F58220] flex items-center justify-center shrink-0">
                <BiIcon name="eye-fill" className="text-xl" />
              </div>
              <div>
                <h3 className="font-serif text-xl font-bold text-[#102C59]">Our Vision</h3>
                <p className="text-sm text-[#17243A]/80 mt-1 leading-relaxed">
                  To become a trusted and loved creative lifestyle brand for resin art, DIY crafts,
                  and thoughtful handmade gifting across India.
                </p>
              </div>
            </div>

            <div className="pt-2">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#70258F] hover:bg-[#5B1D75] text-white text-sm font-semibold transition-colors"
              >
                <span>Explore Our Collections</span>
                <BiIcon name="arrow-right" className="text-sm" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <NewsletterSection />
    </PageTransition>
  );
}
