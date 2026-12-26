import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PageTransition } from '../../components/common/PageTransition';
import { PageHeroBanner } from '../../components/common/PageHeroBanner';
import { CatalogCollectionView } from '../../components/products/CatalogCollectionView';
import { PromotionalBanner } from '../../components/common/PromotionalBanner';
import { NewsletterSection } from '../../components/common/NewsletterSection';
import { PRODUCTS } from '../../data/products';
import { type SubcategoryOption } from '../../data/categories';
import { useDocumentMeta } from '../../utils/seo';

export function ShopAllPage() {
  useDocumentMeta({
    title: 'Shop All Collections – SSD. DIY COLORS',
    description:
      'Explore all hand-cast DIY painting figurine trays, guardian angel décor, and Christmas keepsake sets at SSD. DIY COLORS.',
  });

  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'all';
  const initialQuery = searchParams.get('q') || '';

  const categoryOptions: SubcategoryOption[] = useMemo(
    () => [
      {
        id: 'all',
        label: 'All Sets',
        image: '/assets/aistudio/07_approved_dinosaur_style_reference_b17d6667.png',
      },
      {
        id: 'diy-painting',
        label: 'DIY Dino & Safari Trays',
        image: '/assets/aistudio/03_dinosaur_lion_teddy_set_92cf589d.png',
      },
      {
        id: 'home-decor',
        label: 'Guardian Angel & Décor',
        image: '/assets/aistudio/04_angel_figurine_369501ae.png',
      },
      {
        id: 'gifts',
        label: 'Festive & Holiday Gifts',
        image: '/assets/aistudio/01_christmas_figurine_set_8e02c071.png',
      },
    ],
    []
  );

  return (
    <PageTransition>
      <PageHeroBanner
        leadTitle="Shop All"
        accentTitle="Collections"
        subtitle="Explore our curated studio range of smooth matte plaster figurine trays—shown side-by-side with hand-painted inspiration and crisp unpainted casts."
        image="/assets/aistudio/07_approved_dinosaur_style_reference_b17d6667.png"
        imageAlt="Painted and unpainted T-Rex and Triceratops DIY plaster tray set"
      />

      <CatalogCollectionView
        title="All Products"
        products={PRODUCTS}
        subcategories={categoryOptions}
        initialSubcategory={initialCategory}
        initialSearch={initialQuery}
        filterByCategorySlug
        priceCeiling={800}
      />

      <PromotionalBanner
        leadTitle="Custom Orders &"
        accentTitle="Bulk Packs"
        imageSrc="/assets/aistudio/05_angel_cat_santa_alternate_a91d1d9d.png"
        imageAlt="Guardian Angel, Floral Kitty & Santa keepsake tray"
        features={[
          { iconName: 'stars', label: 'Studio-Checked Quality' },
          { iconName: 'gift-fill', label: 'Custom Gift Packaging' },
          { iconName: 'truck', label: 'Pan India Shipping' },
        ]}
        ctaLabel="Contact Our Studio"
        ctaTo="/contact"
      />

      <NewsletterSection />
    </PageTransition>
  );
}
