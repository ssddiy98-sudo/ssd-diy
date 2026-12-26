import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PageTransition } from '../../components/common/PageTransition';
import { PageHeroBanner } from '../../components/common/PageHeroBanner';
import { CatalogCollectionView } from '../../components/products/CatalogCollectionView';
import { SectionWiseBand, STUDIO_SECTIONS } from '../../components/sections/SectionWiseShowcase';
import { PromotionalBanner } from '../../components/common/PromotionalBanner';
import { NewsletterSection } from '../../components/common/NewsletterSection';
import { PRODUCTS } from '../../data/products';
import { HOME_DECOR_SUBCATEGORIES } from '../../data/categories';
import { useDocumentMeta } from '../../utils/seo';

export function HomeDecorPage() {
  useDocumentMeta({
    title: 'Home Décor – Guardian Angel & Sculptural Trays | SSD. DIY COLORS',
    description:
      'Discover guardian angel vanity trays and sculptural tabletop centerpieces—style in serene alabaster white or hand-painted pastel finishes.',
  });

  const [searchParams] = useSearchParams();
  const initialSub = searchParams.get('sub') || 'all';

  const decorProducts = useMemo(
    () =>
      PRODUCTS.filter(
        (p) => p.category === 'home-decor' || p.subcategory === 'handmade-gifts'
      ),
    []
  );

  const decorAngelSection = STUDIO_SECTIONS.find((s) => s.id === 'decor-angels')!;

  return (
    <PageTransition>
      <PageHeroBanner
        leadTitle="Home"
        accentTitle="Décor"
        subtitle="Sculpted guardian angel vanity trays and mantel centerpieces—display in serene matte white plaster or hand-painted pastel hues."
        image="/assets/aistudio/04_angel_figurine_369501ae.png"
        imageAlt="Painted and unpainted Praying Guardian Angel and oval vanity tray"
        highlights={[
          { iconName: 'house-heart-fill', label: 'Stylish & Unique Designs', colorClass: 'bg-[#70258F]/10 text-[#70258F]' },
          { iconName: 'flower1', label: 'Handmade Look & Feel', colorClass: 'bg-[#009C91]/10 text-[#009C91]' },
          { iconName: 'gem', label: 'Perfect for Home & Gifting', colorClass: 'bg-[#F58220]/10 text-[#F58220]' },
        ]}
      />

      <SectionWiseBand section={decorAngelSection} surface="sand" columns={3} />

      <CatalogCollectionView
        title="Home Décor Trays"
        products={decorProducts}
        subcategories={HOME_DECOR_SUBCATEGORIES}
        initialSubcategory={initialSub}
        priceCeiling={800}
      />

      <PromotionalBanner
        leadTitle="Custom Home Décor for"
        accentTitle="Your Space"
        imageSrc="/assets/aistudio/02_angel_cat_santa_44a05da7.png"
        imageAlt="Angel, Blossom Kitty & Santa Collector Tray"
        features={[
          { iconName: 'hammer', label: 'Personalized Designs' },
          { iconName: 'house-heart-fill', label: 'Made with Quality Materials' },
          { iconName: 'gift-fill', label: 'Home, Office & Gifting' },
        ]}
        ctaLabel="Request Custom Order"
        ctaTo="/contact"
      />

      <NewsletterSection />
    </PageTransition>
  );
}
