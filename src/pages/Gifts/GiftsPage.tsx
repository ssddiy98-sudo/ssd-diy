import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PageTransition } from '../../components/common/PageTransition';
import { PageHeroBanner } from '../../components/common/PageHeroBanner';
import { CatalogCollectionView } from '../../components/products/CatalogCollectionView';
import { SectionWiseBand, STUDIO_SECTIONS } from '../../components/sections/SectionWiseShowcase';
import { PromotionalBanner } from '../../components/common/PromotionalBanner';
import { NewsletterSection } from '../../components/common/NewsletterSection';
import { PRODUCTS } from '../../data/products';
import { GIFT_SUBCATEGORIES } from '../../data/categories';
import { useDocumentMeta } from '../../utils/seo';
import { buildWhatsAppLink } from '../../utils/format';

export function GiftsPage() {
  useDocumentMeta({
    title: 'Creative & Festive Gifts – SSD. DIY COLORS',
    description:
      'Shop Christmas figurine trays, angel keepsake sets, and kids’ dino & safari return gift trays at SSD. DIY COLORS.',
  });

  const [searchParams] = useSearchParams();
  const initialSub = searchParams.get('sub') || 'all';

  const giftProducts = useMemo(() => PRODUCTS, []);
  const festiveSection = STUDIO_SECTIONS.find((s) => s.id === 'festive-gifts')!;

  return (
    <PageTransition>
      <PageHeroBanner
        leadTitle="Creative"
        accentTitle="Gifts"
        subtitle="Festive holiday figurine trays, guardian angel keepsakes, and paintable kids’ return gift sets crafted for every celebration."
        image="/assets/aistudio/01_christmas_figurine_set_8e02c071.png"
        imageAlt="Painted and unpainted Festive Christmas 4-Figurine Display Tray"
        highlights={[
          { iconName: 'gift-fill', label: 'Handmade with Love', colorClass: 'bg-[#70258F]/10 text-[#70258F]' },
          { iconName: 'magic', label: 'Custom Personalization', colorClass: 'bg-[#F58220]/10 text-[#F58220]' },
          { iconName: 'gem', label: 'Unique & Thoughtful', colorClass: 'bg-[#009C91]/10 text-[#009C91]' },
          { iconName: 'heart-fill', label: 'Perfect for All Occasions', colorClass: 'bg-[#70258F]/10 text-[#70258F]' },
        ]}
      />

      <SectionWiseBand section={festiveSection} surface="sand" columns={3} />

      <CatalogCollectionView
        title="All Gift & Return Tray Sets"
        products={giftProducts}
        subcategories={GIFT_SUBCATEGORIES}
        initialSubcategory={initialSub}
        priceCeiling={800}
      />

      <PromotionalBanner
        leadTitle="Looking for a"
        accentTitle="Custom Gift?"
        imageSrc="/assets/aistudio/05_angel_cat_santa_alternate_a91d1d9d.png"
        imageAlt="Guardian Angel, Floral Kitty & Santa Keepsake Tray"
        features={[
          { iconName: 'pencil-square', label: 'Custom Paint Finishes' },
          { iconName: 'box-seam-fill', label: 'Bulk Orders Available' },
          { iconName: 'truck', label: 'Pan India Shipping' },
        ]}
        ctaLabel="Enquire Now"
        ctaIconName="whatsapp"
        ctaHref={buildWhatsAppLink(
          'Hello SSD. DIY COLORS! I would like to customize a gift order or enquire about bulk return gift trays.'
        )}
      />

      <NewsletterSection />
    </PageTransition>
  );
}
