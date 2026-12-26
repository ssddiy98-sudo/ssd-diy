import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PageTransition } from '../../components/common/PageTransition';
import { PageHeroBanner } from '../../components/common/PageHeroBanner';
import { CatalogCollectionView } from '../../components/products/CatalogCollectionView';
import { PromotionalBanner } from '../../components/common/PromotionalBanner';
import { NewsletterSection } from '../../components/common/NewsletterSection';
import { PRODUCTS } from '../../data/products';
import { RESIN_MOULD_SUBCATEGORIES } from '../../data/categories';
import { useDocumentMeta } from '../../utils/seo';
import { buildWhatsAppLink } from '../../utils/format';

export function ResinMouldsPage() {
  useDocumentMeta({
    title: 'Castings & Mould Series – SSD. DIY COLORS',
    description:
      'Explore all crisp plaster tray designs crafted from our precision silicone moulds—available unpainted, hand-painted, or as custom studio batches.',
  });

  const [searchParams] = useSearchParams();
  const initialSub = searchParams.get('sub') || 'all';

  const castProducts = useMemo(() => PRODUCTS, []);

  return (
    <PageTransition>
      <PageHeroBanner
        kicker="Cast · Sand · Paint"
        leadTitle="Castings &"
        accentTitle="Mould Series"
        subtitle="Precision-molded plaster figurines and oval display trays with crisp feather, ridge, and relief detail—order ready-to-paint casts or enquire for bulk mould batches."
        image="/assets/aistudio/05_angel_cat_santa_alternate_a91d1d9d.png"
        imageAlt="Crisp white plaster casts alongside hand-painted angel, kitty, and Santa figurines"
        highlights={[
          { iconName: 'layers-fill', label: 'Crisp Mould Relief', colorClass: 'bg-[#70258F]/10 text-[#70258F]' },
          { iconName: 'shield-check', label: 'Bubble-Free Casts', colorClass: 'bg-[#009C91]/10 text-[#009C91]' },
          { iconName: 'palette-fill', label: 'Ready for Acrylics', colorClass: 'bg-[#F58220]/10 text-[#F58220]' },
          { iconName: 'stars', label: 'Beginner Friendly', colorClass: 'bg-[#102C59]/10 text-[#102C59]' },
        ]}
      />

      <CatalogCollectionView
        title="Studio Cast Designs"
        products={castProducts}
        subcategories={RESIN_MOULD_SUBCATEGORIES}
        initialSubcategory={initialSub}
        priceCeiling={800}
      />

      <PromotionalBanner
        leadTitle="Studio & Workshop"
        accentTitle="Bulk Batches"
        imageSrc="/assets/aistudio/07_approved_dinosaur_style_reference_b17d6667.png"
        imageAlt="Jurassic T-Rex and Triceratops cast tray set"
        features={[
          { iconName: 'layers-fill', label: 'Crisp Detail Casts' },
          { iconName: 'palette-fill', label: 'Paintable Surfaces' },
          { iconName: 'shield-check', label: 'Bulk Studio Pricing' },
        ]}
        ctaLabel="Enquire Bulk Orders"
        ctaIconName="whatsapp"
        ctaHref={buildWhatsAppLink(
          'Hello SSD. DIY COLORS! I would like to enquire about bulk plaster castings or matching silicone moulds.'
        )}
      />

      <NewsletterSection />
    </PageTransition>
  );
}
