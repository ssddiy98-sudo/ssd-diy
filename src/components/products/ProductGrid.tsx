import { motion, useReducedMotion } from 'motion/react';
import type { Product } from '../../data/products';
import { ProductCard } from './ProductCard';
import { staggerContainerVariants } from '../../animations/variants';
import { BiIcon } from '../common/BiIcon';

interface ProductGridProps {
  products: Product[];
  viewMode: 'grid' | 'list';
  onResetFilters?: () => void;
  columns?: 3 | 4;
}

export function ProductGrid({
  products,
  viewMode,
  onResetFilters,
  columns = 4,
}: ProductGridProps) {
  const prefersReduced = useReducedMotion();

  if (products.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-[#102C59]/10 py-14 px-6 text-center">
        <div className="w-14 h-14 rounded-2xl bg-[#F7F5F0] text-[#70258F] flex items-center justify-center mx-auto mb-3">
          <BiIcon name="box2-heart" className="text-2xl" />
        </div>
        <h3 className="font-serif text-xl font-bold text-[#102C59]">
          No matching craft products
        </h3>
        <p className="text-sm text-[#737373] mt-1.5 max-w-md mx-auto">
          Try widening your price range, clearing search keywords, or switching categories.
        </p>
        {onResetFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-5 px-5 py-2.5 rounded-xl bg-[#70258F] hover:bg-[#5B1D75] text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            Reset All Filters
          </button>
        )}
      </div>
    );
  }

  const gridColsClass =
    columns === 3
      ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
      : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4';

  return (
    <motion.div
      key={`${viewMode}-${products.map((p) => p.id).join(',')}`}
      variants={prefersReduced ? undefined : staggerContainerVariants}
      initial={prefersReduced ? false : 'hidden'}
      animate="visible"
      className={viewMode === 'list' ? 'space-y-4' : `grid ${gridColsClass} gap-5`}
    >
      {products.map((product) => (
        <ProductCard key={product.id} product={product} viewMode={viewMode} />
      ))}
    </motion.div>
  );
}
