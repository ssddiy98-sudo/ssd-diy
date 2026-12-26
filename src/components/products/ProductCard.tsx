import { motion, useReducedMotion } from 'motion/react';
import type { Product } from '../../data/products';
import { formatINR, getDiscountPercent } from '../../utils/format';
import { useStore } from '../../context/StoreContext';
import { ResilientImage } from '../common/ResilientImage';
import { BiIcon } from '../common/BiIcon';
import { staggerItemVariants } from '../../animations/variants';

interface ProductCardProps {
  product: Product;
  viewMode?: 'grid' | 'list';
}

export function ProductCard({ product, viewMode = 'grid' }: ProductCardProps) {
  const { addToCart, toggleWishlist, isInWishlist, openQuickView } = useStore();
  const prefersReduced = useReducedMotion();
  const wishlisted = isInWishlist(product.id);
  const discount = getDiscountPercent(product.price, product.originalPrice);
  const outOfStock = product.availability === 'Out of Stock';

  const badgeStyles =
    product.badge === 'Bestseller'
      ? 'bg-[#F58220] text-white'
      : product.badge === 'Custom'
      ? 'bg-[#009C91] text-white'
      : 'bg-[#70258F] text-white';

  if (viewMode === 'list') {
    return (
      <motion.article
        variants={prefersReduced ? undefined : staggerItemVariants}
        className="group bg-white rounded-2xl border border-[#102C59]/10 p-4 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col sm:flex-row gap-5 items-stretch"
      >
        <div
          onClick={() => openQuickView(product)}
          className="relative w-full sm:w-64 aspect-[3/2] sm:h-44 rounded-xl overflow-hidden shrink-0 cursor-pointer bg-[#EFE5D5] ring-1 ring-inset ring-[#102C59]/10"
        >
          <ResilientImage
            src={product.image}
            alt={product.name}
            objectPosition={product.imagePosition}
            scale={product.imageScale}
            fit="cover"
            className="transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
          {product.isBeforeAfter && (
            <div className="pointer-events-none absolute inset-x-0 bottom-0 px-2.5 py-1.5 bg-gradient-to-t from-[#102C59]/75 via-[#102C59]/30 to-transparent flex items-center justify-between text-[10px] font-semibold tracking-wide text-white">
              <span>Painted Idea</span>
              <span>Unpainted Plaster</span>
            </div>
          )}
          {product.badge && (
            <span
              className={`absolute top-2.5 left-2.5 z-[2] px-2.5 py-0.5 rounded-md text-[11px] font-semibold tracking-wide shadow-xs ${badgeStyles}`}
            >
              {product.badge}
            </span>
          )}
        </div>

        <div className="flex-1 flex flex-col justify-between min-w-0">
          <div>
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-[#737373]">
                  {product.categoryLabel} · {product.availability}
                </p>
                <h3
                  onClick={() => openQuickView(product)}
                  className="font-serif text-lg sm:text-xl font-bold text-[#102C59] mt-0.5 hover:text-[#70258F] transition-colors cursor-pointer"
                >
                  {product.name}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
                className={`w-9 h-9 rounded-full border flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                  wishlisted
                    ? 'bg-[#70258F]/10 border-[#70258F]/30 text-[#70258F]'
                    : 'bg-white border-[#102C59]/10 text-[#737373] hover:text-[#70258F]'
                }`}
              >
                <BiIcon name={wishlisted ? 'heart-fill' : 'heart'} className="text-sm" />
              </button>
            </div>

            <p className="text-sm text-[#737373] mt-2 line-clamp-2 leading-relaxed">
              {product.description}
            </p>
          </div>

          <div className="mt-4 pt-3 border-t border-[#102C59]/8 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-baseline gap-2.5">
              <span className="text-lg font-bold text-[#102C59] tabular-nums">
                {formatINR(product.price)}
              </span>
              {product.originalPrice && (
                <span className="text-sm text-[#737373] line-through tabular-nums">
                  {formatINR(product.originalPrice)}
                </span>
              )}
              {discount && (
                <span className="text-xs font-semibold text-[#F58220] tabular-nums">
                  -{discount}%
                </span>
              )}
              <span className="inline-flex items-center gap-1 text-xs font-medium text-[#17243A] ml-2 tabular-nums">
                <BiIcon name="star-fill" className="text-[11px] text-[#F58220]" />
                {product.rating.toFixed(1)} ({product.reviewCount})
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => openQuickView(product)}
                className="px-3.5 py-2 rounded-xl border border-[#102C59]/15 text-xs font-semibold text-[#102C59] hover:bg-[#F7F5F0] inline-flex items-center gap-1.5 cursor-pointer"
              >
                <BiIcon name="zoom-in" className="text-sm" />
                <span>Compare Views</span>
              </button>
              <button
                type="button"
                disabled={outOfStock}
                onClick={() => addToCart(product.id, 1)}
                className="px-4 py-2 rounded-xl bg-[#70258F] hover:bg-[#5B1D75] disabled:bg-gray-300 text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer disabled:cursor-not-allowed"
              >
                <BiIcon name="cart-plus" className="text-sm" />
                <span>{outOfStock ? 'Out of Stock' : 'Add to Cart'}</span>
              </button>
            </div>
          </div>
        </div>
      </motion.article>
    );
  }

  return (
    <motion.article
      variants={prefersReduced ? undefined : staggerItemVariants}
      className="group bg-white rounded-2xl border border-[#102C59]/10 p-3 shadow-sm hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5 flex flex-col"
    >
      <div className="relative aspect-[3/2] rounded-xl overflow-hidden bg-[#EFE5D5] ring-1 ring-inset ring-[#102C59]/10">
        <button
          type="button"
          onClick={() => openQuickView(product)}
          aria-label={`View details for ${product.name}`}
          className="relative z-[1] w-full h-full block cursor-pointer text-left"
        >
          <ResilientImage
            src={product.image}
            alt={product.name}
            objectPosition={product.imagePosition}
            scale={product.imageScale}
            fit="cover"
            className="transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
        </button>

        {product.isBeforeAfter && (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] px-3 py-2 bg-gradient-to-t from-[#102C59]/75 via-[#102C59]/25 to-transparent flex items-center justify-between text-[11px] font-semibold tracking-wide text-white">
            <span>Painted Idea</span>
            <span>Unpainted Plaster</span>
          </div>
        )}

        {product.badge && (
          <span
            className={`absolute top-2.5 left-2.5 z-[2] px-2.5 py-0.5 rounded-md text-[11px] font-semibold tracking-wide pointer-events-none shadow-xs ${badgeStyles}`}
          >
            {product.badge}
          </span>
        )}

        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          className={`absolute top-2.5 right-2.5 z-[2] w-8 h-8 rounded-full shadow-xs border border-[#102C59]/10 flex items-center justify-center transition-colors cursor-pointer ${
            wishlisted
              ? 'bg-white text-[#70258F]'
              : 'bg-white/95 text-[#737373] hover:text-[#70258F]'
          }`}
        >
          <BiIcon name={wishlisted ? 'heart-fill' : 'heart'} className="text-sm" />
        </button>

        <button
          type="button"
          onClick={() => openQuickView(product)}
          aria-label={`Quick inspect ${product.name}`}
          className="absolute bottom-9 right-2.5 z-[3] opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 focus-visible:opacity-100 focus-visible:translate-y-0 transition-all duration-200 px-2.5 py-1.5 rounded-lg bg-white/95 backdrop-blur-xs border border-[#102C59]/12 shadow-sm text-[11px] font-semibold text-[#102C59] hover:text-[#70258F] inline-flex items-center gap-1 cursor-pointer"
        >
          <BiIcon name="zoom-in" className="text-xs" />
          <span>Inspect</span>
        </button>
      </div>

      <div className="pt-3.5 px-1 pb-1 flex-1 flex flex-col justify-between">
        <div>
          <p className="text-[11px] font-medium text-[#737373] truncate">
            {product.categoryLabel}
            {outOfStock ? ' · Out of Stock' : ' · Ready to Paint'}
          </p>
          <h3 className="mt-1">
            <button
              type="button"
              onClick={() => openQuickView(product)}
              className="font-serif text-base font-bold text-[#102C59] hover:text-[#70258F] transition-colors text-left leading-snug line-clamp-2 cursor-pointer"
            >
              {product.name}
            </button>
          </h3>

          <div className="mt-1.5 flex items-center gap-1.5 text-xs text-[#737373] tabular-nums">
            <BiIcon name="star-fill" className="text-[11px] text-[#F58220] shrink-0" />
            <span className="font-semibold text-[#17243A]">{product.rating.toFixed(1)}</span>
            <span>({product.reviewCount})</span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{product.dimensions.split('+')[0].trim()}</span>
          </div>
        </div>

        <div className="mt-3.5 pt-3 border-t border-[#102C59]/8 flex items-center justify-between gap-2">
          <div className="flex items-baseline gap-1.5 flex-wrap">
            <span className="text-lg font-bold text-[#102C59] tabular-nums">
              {formatINR(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-[#737373] line-through tabular-nums">
                {formatINR(product.originalPrice)}
              </span>
            )}
            {discount && (
              <span className="text-xs font-semibold text-[#F58220] tabular-nums">
                -{discount}%
              </span>
            )}
          </div>

          <button
            type="button"
            disabled={outOfStock}
            onClick={() => addToCart(product.id, 1)}
            aria-label={outOfStock ? `${product.name} is out of stock` : `Add ${product.name} to cart`}
            className="px-3.5 h-9 rounded-xl bg-[#70258F] hover:bg-[#5B1D75] disabled:bg-gray-300 text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 shrink-0 transition-colors cursor-pointer disabled:cursor-not-allowed"
          >
            <BiIcon name="cart-plus" className="text-sm" />
            <span>Add</span>
          </button>
        </div>
      </div>
    </motion.article>
  );
}
