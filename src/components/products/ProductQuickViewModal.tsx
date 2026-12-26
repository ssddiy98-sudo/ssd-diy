import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useStore } from '../../context/StoreContext';
import { formatINR, getDiscountPercent, buildWhatsAppLink } from '../../utils/format';
import { BiIcon } from '../common/BiIcon';

type PreviewSide = 'split' | 'painted' | 'unpainted';

export function ProductQuickViewModal() {
  const {
    quickViewProduct,
    closeQuickView,
    addToCart,
    toggleWishlist,
    isInWishlist,
    openCart,
  } = useStore();

  const [qty, setQty] = useState(1);
  const [previewSide, setPreviewSide] = useState<PreviewSide>('split');

  useEffect(() => {
    setQty(1);
    setPreviewSide('split');
  }, [quickViewProduct]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && quickViewProduct) closeQuickView();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [quickViewProduct, closeQuickView]);

  if (!quickViewProduct) return null;

  const product = quickViewProduct;
  const discount = getDiscountPercent(product.price, product.originalPrice);
  const wishlisted = isInWishlist(product.id);
  const outOfStock = product.availability === 'Out of Stock';

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={closeQuickView}
        className="fixed inset-0 z-50 bg-[#102C59]/45 backdrop-blur-xs flex items-center justify-center p-4"
        role="dialog"
        aria-modal="true"
        aria-label={product.name}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 8 }}
          transition={{ duration: 0.22 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-white rounded-2xl max-w-4xl w-full overflow-hidden shadow-2xl border border-[#102C59]/10 grid grid-cols-1 md:grid-cols-12"
        >
          {/* Image Side */}
          <div className="md:col-span-6 bg-[#F7F5F0] p-4 sm:p-5 flex flex-col justify-between gap-3">
            <div className="relative aspect-[3/2] md:aspect-[4/3] rounded-xl overflow-hidden bg-[#EFE5D5] ring-1 ring-inset ring-[#102C59]/10">
              {previewSide === 'split' ? (
                <img
                  src={product.image}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-all duration-300"
                />
              ) : (
                <div className="w-full h-full overflow-hidden">
                  <img
                    src={product.image}
                    alt={`${product.name} (${previewSide === 'painted' ? 'Hand-painted look' : 'Unpainted plaster cast'})`}
                    referrerPolicy="no-referrer"
                    className={`w-[200%] h-full max-w-none object-cover object-[50%_74%] transition-transform duration-300 ease-out ${
                      previewSide === 'painted' ? 'translate-x-0' : '-translate-x-1/2'
                    }`}
                  />
                </div>
              )}

              {product.badge && (
                <span className="absolute top-3 left-3 z-[2] px-2.5 py-1 rounded-md bg-[#F58220] text-white text-xs font-semibold shadow-xs">
                  {product.badge}
                </span>
              )}

              <div className="pointer-events-none absolute inset-x-0 bottom-0 px-3 py-2 bg-gradient-to-t from-[#102C59]/75 via-[#102C59]/25 to-transparent flex items-center justify-between text-[11px] font-semibold text-white">
                {previewSide === 'split' ? (
                  <>
                    <span>Painted Idea</span>
                    <span>Unpainted Plaster</span>
                  </>
                ) : previewSide === 'painted' ? (
                  <span>Hand-Painted Studio Inspiration</span>
                ) : (
                  <span>Pure White Plaster Cast (Included)</span>
                )}
              </div>
            </div>

            {product.isBeforeAfter && (
              <div
                className="grid grid-cols-3 gap-1.5 p-1 bg-white rounded-xl border border-[#102C59]/10"
                role="tablist"
                aria-label="Inspect painted or unpainted finish"
              >
                {(
                  [
                    { id: 'split', label: 'Side by Side', icon: 'layout-split' },
                    { id: 'painted', label: 'Painted Idea', icon: 'palette-fill' },
                    { id: 'unpainted', label: 'White Cast', icon: 'stars' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={previewSide === tab.id}
                    onClick={() => setPreviewSide(tab.id)}
                    className={`py-2 px-2 rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer ${
                      previewSide === tab.id
                        ? 'bg-[#70258F] text-white shadow-xs'
                        : 'text-[#102C59] hover:bg-[#F7F5F0]'
                    }`}
                  >
                    <BiIcon name={tab.icon} className="text-xs shrink-0" />
                    <span>{tab.label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info Side */}
          <div className="md:col-span-6 p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#009C91]">
                  {product.categoryLabel}
                </p>
                <button
                  type="button"
                  onClick={closeQuickView}
                  aria-label="Close quick view"
                  className="w-8 h-8 rounded-full hover:bg-[#F7F5F0] text-[#737373] flex items-center justify-center cursor-pointer -mt-1 -mr-1"
                >
                  <BiIcon name="x-lg" className="text-sm" />
                </button>
              </div>

              <h2 className="font-serif text-2xl font-bold text-[#102C59] mt-1">
                {product.name}
              </h2>

              <div className="mt-2 flex items-center gap-3 text-xs text-[#737373] tabular-nums">
                <span className="inline-flex items-center gap-1 font-semibold text-[#17243A]">
                  <BiIcon name="star-fill" className="text-xs text-[#F58220]" />
                  {product.rating.toFixed(1)}
                </span>
                <span>{product.reviewCount} reviews</span>
                <span>·</span>
                <span
                  className={`font-semibold ${
                    outOfStock ? 'text-red-600' : 'text-[#009C91]'
                  }`}
                >
                  {product.availability}
                </span>
              </div>

              <div className="mt-4 flex items-baseline gap-2.5">
                <span className="text-2xl font-bold text-[#102C59] tabular-nums">
                  {formatINR(product.price)}
                </span>
                {product.originalPrice && (
                  <span className="text-sm text-[#737373] line-through tabular-nums">
                    {formatINR(product.originalPrice)}
                  </span>
                )}
                {discount && (
                  <span className="text-xs font-bold text-[#F58220] tabular-nums">
                    Save {discount}%
                  </span>
                )}
              </div>

              <p className="mt-4 text-sm text-[#17243A]/85 leading-relaxed">
                {product.description}
              </p>

              <dl className="mt-4 pt-3 border-t border-[#102C59]/10 space-y-1.5 text-xs">
                <div className="flex justify-between gap-4">
                  <dt className="text-[#737373]">Material</dt>
                  <dd className="font-medium text-[#102C59] text-right">{product.material}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#737373]">Dimensions</dt>
                  <dd className="font-medium text-[#102C59] text-right">{product.dimensions}</dd>
                </div>
                {product.customizable && (
                  <div className="flex items-center gap-1.5 text-[#70258F] font-medium pt-1">
                    <BiIcon name="stars" className="text-xs" />
                    <span>Available unpainted for DIY or custom hand-painted to order</span>
                  </div>
                )}
              </dl>
            </div>

            <div className="mt-6 pt-4 border-t border-[#102C59]/10 space-y-2.5">
              <div className="flex items-center gap-2.5">
                <div className="inline-flex items-center rounded-xl border border-[#102C59]/15 bg-[#FFFEFA] h-11">
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="w-9 h-full flex items-center justify-center text-[#102C59] hover:bg-[#F7F5F0] cursor-pointer"
                  >
                    <BiIcon name="dash" className="text-base" />
                  </button>
                  <span className="px-3 text-sm font-semibold tabular-nums text-[#102C59]">
                    {qty}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.min(99, q + 1))}
                    aria-label="Increase quantity"
                    className="w-9 h-full flex items-center justify-center text-[#102C59] hover:bg-[#F7F5F0] cursor-pointer"
                  >
                    <BiIcon name="plus" className="text-base" />
                  </button>
                </div>

                <button
                  type="button"
                  disabled={outOfStock}
                  onClick={() => {
                    addToCart(product.id, qty);
                    closeQuickView();
                    openCart();
                  }}
                  className="flex-1 h-11 px-4 rounded-xl bg-[#70258F] hover:bg-[#5B1D75] disabled:bg-gray-300 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:cursor-not-allowed"
                >
                  <BiIcon name="cart-plus" className="text-base" />
                  <span>{outOfStock ? 'Out of Stock' : 'Add to Enquiry Cart'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  aria-label="Toggle wishlist"
                  className={`w-11 h-11 rounded-xl border flex items-center justify-center transition-colors cursor-pointer ${
                    wishlisted
                      ? 'bg-[#70258F]/10 border-[#70258F]/30 text-[#70258F]'
                      : 'border-[#102C59]/15 text-[#102C59] hover:bg-[#F7F5F0]'
                  }`}
                >
                  <BiIcon name={wishlisted ? 'heart-fill' : 'heart'} className="text-base" />
                </button>
              </div>

              <a
                href={buildWhatsAppLink(
                  `Hello SSD. DIY COLORS! I am interested in "${product.name}" (Qty: ${qty}, listed at ${formatINR(product.price)}). Could you share ordering/customization details?`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-10 rounded-xl border border-[#009C91]/35 bg-[#009C91]/8 hover:bg-[#009C91]/15 text-[#009C91] text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                <BiIcon name="whatsapp" className="text-base" />
                <span>Enquire About This Product on WhatsApp</span>
              </a>

              <p className="text-[11px] text-[#737373] flex items-center justify-center gap-1">
                <BiIcon name="check-circle-fill" className="text-[11px] text-[#009C91]" />
                <span>Hand-checked plaster casts &amp; bubble-wrapped Pan-India delivery</span>
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
