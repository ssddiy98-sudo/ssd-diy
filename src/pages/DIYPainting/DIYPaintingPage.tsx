import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PageTransition } from '../../components/common/PageTransition';
import { PageHeroBanner } from '../../components/common/PageHeroBanner';
import { CatalogCollectionView } from '../../components/products/CatalogCollectionView';
import { SectionWiseBand, STUDIO_SECTIONS } from '../../components/sections/SectionWiseShowcase';
import { PromotionalBanner } from '../../components/common/PromotionalBanner';
import { NewsletterSection } from '../../components/common/NewsletterSection';
import { PRODUCTS } from '../../data/products';
import { DIY_PAINTING_SUBCATEGORIES } from '../../data/categories';
import { useDocumentMeta } from '../../utils/seo';

export function DIYPaintingPage() {
  useDocumentMeta({
    title: 'DIY Painting Figurines & Trays – SSD. DIY COLORS',
    description:
      'Explore smooth white plaster dinosaur, safari animal, guardian angel, and festive figurine trays ready to paint at home or in workshops.',
  });

  const [searchParams] = useSearchParams();
  const initialSub = searchParams.get('sub') || 'all';

  const paintingProducts = useMemo(() => PRODUCTS, []);
  const dinoAnimalSection = STUDIO_SECTIONS.find((s) => s.id === 'dino-animal-trays')!;

  return (
    <PageTransition>
      <PageHeroBanner
        kicker="DIY"
        leadTitle="DIY"
        accentTitle="Painting"
        subtitle="Paint · Personalize · Display. Every plaster figurine tray arrives smooth and crisp white—ready for acrylics, gouache, or pastels."
        image="/assets/aistudio/03_dinosaur_lion_teddy_set_92cf589d.png"
        imageAlt="Painted and unpainted Dinosaur, Lion, and Teddy Bear DIY plaster tray set"
        highlights={[
          { iconName: 'palette-fill', label: 'Paintable for All Ages', colorClass: 'bg-[#F58220]/10 text-[#F58220]' },
          { iconName: 'layers-fill', label: 'Smooth Plaster Casts', colorClass: 'bg-[#70258F]/10 text-[#70258F]' },
          { iconName: 'flower1', label: 'Kid-Friendly Surfaces', colorClass: 'bg-[#009C91]/10 text-[#009C91]' },
          { iconName: 'gem', label: 'Great for Return Gifts', colorClass: 'bg-[#102C59]/10 text-[#102C59]' },
        ]}
      />

      <SectionWiseBand section={dinoAnimalSection} surface="sand" columns={3} />

      <CatalogCollectionView
        title="All Paintable Tray Sets"
        products={paintingProducts}
        subcategories={DIY_PAINTING_SUBCATEGORIES}
        initialSubcategory={initialSub}
        priceCeiling={800}
      />

      <PromotionalBanner
        leadTitle="DIY Painting Sets for"
        accentTitle="Creative Minds"
        imageSrc="/assets/aistudio/06_dinosaur_duo_9049a6cd.png"
        imageAlt="T-Rex & Triceratops Explorer DIY plaster tray"
        features={[
          { iconName: 'people-fill', label: 'Kids & Adults' },
          { iconName: 'gift-fill', label: 'Party Return Kits' },
          { iconName: 'stars', label: 'Fun & Relaxing' },
        ]}
        ctaLabel="Explore All Sets"
        ctaTo="/shop"
      />

      <NewsletterSection />
    </PageTransition>
  );
}
