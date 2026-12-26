import { AnimatePresence, motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { useStore } from '../../context/StoreContext';
import { formatINR, buildWhatsAppLink } from '../../utils/format';
import { getStudioBackdropClass } from '../../utils/studioBackdrop';
import { ResilientImage } from '../common/ResilientImage';
import { BiIcon } from '../common/BiIcon';

export function CartDrawer() {
  const {
    isCartOpen,
    closeCart,
    hydratedCart,
    cartCount,
    cartSubtotal,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useStore();

  const whatsAppCartText = hydratedCart.length
    ? `Hello SSD. DIY COLORS! I would like to enquire about these items from my cart:\n\n${hydratedCart
        .map(
          (item, idx) =>
            `${idx + 1}. ${item.product.name} × ${item.quantity} (${formatINR(item.lineTotal)})`
        )
        .join('\n')}\n\nEstimated Subtotal: ${formatINR(cartSubtotal)}\nPlease share availability and customization details.`
    : '';

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeCart}
            className="fixed inset-0 z-50 bg-[#102C59]/40 backdrop-blur-[2px]"
            aria-hidden="true"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Enquiry Cart"
            className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-md bg-[#FFFEFA] shadow-2xl flex flex-col border-l border-[#102C59]/10"
          >
            {/* Header */}
            <div className="px-5 py-4 bg-white border-b border-[#102C59]/10 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <BiIcon name="bag-heart-fill" className="text-xl text-[#70258F]" />
                <h2 className="font-serif text-xl font-bold text-[#102C59]">
                  Enquiry Cart <span className="text-sm font-sans font-medium text-[#737373] tabular-nums">({cartCount})</span>
                </h2>
              </div>
              <button
                type="button"
                onClick={closeCart}
                aria-label="Close cart"
                className="w-9 h-9 rounded-full hover:bg-[#F7F5F0] text-[#102C59] flex items-center justify-center cursor-pointer"
              >
                <BiIcon name="x-lg" className="text-base" />
              </button>
            </div>

            {/* Frontend Enquiry Notice */}
            <div className="px-5 py-2.5 bg-[#70258F]/8 border-b border-[#70258F]/15 flex items-start gap-2 text-xs text-[#102C59]">
              <BiIcon name="info-circle-fill" className="text-sm text-[#70258F] shrink-0 mt-0.5" />
              <span>
                Frontend enquiry cart saved in your browser. No online payment is taken here—send your
                curated list via WhatsApp or our Contact page to place an order.
              </span>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
              {hydratedCart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-16 h-16 rounded-2xl bg-[#F7F5F0] flex items-center justify-center text-[#70258F] mb-4">
                    <BiIcon name="bag" className="text-2xl" />
                  </div>
                  <h3 className="font-serif text-lg font-bold text-[#102C59]">
                    Your enquiry cart is empty
                  </h3>
                  <p className="text-sm text-[#737373] mt-1 max-w-xs">
                    Explore our resin moulds, DIY painting figurines, home décor, and gifts to start
                    building your enquiry list.
                  </p>
                  <Link
                    to="/shop"
                    onClick={closeCart}
                    className="mt-5 px-5 py-2.5 rounded-xl bg-[#70258F] text-white text-sm font-semibold hover:bg-[#5B1D75] transition-colors"
                  >
                    Browse All Products
                  </Link>
                </div>
              ) : (
                hydratedCart.map(({ product, quantity, lineTotal }) => (
                  <div
                    key={product.id}
                    className="flex gap-3.5 p-3 rounded-xl bg-white border border-[#102C59]/10"
                  >
                    <div
                      className={`w-20 h-20 rounded-lg overflow-hidden shrink-0 ring-1 ring-inset ring-[#102C59]/8 ${getStudioBackdropClass(
                        product.category,
                        product.fit || 'cover'
                      )}`}
                    >
                      <ResilientImage
                        src={product.image}
                        alt={product.name}
                        objectPosition={product.imagePosition}
                        scale={product.imageScale}
                        fit={product.fit || 'cover'}
                        className={product.fit === 'contain' ? '!p-1.5' : ''}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="text-sm font-semibold text-[#102C59] leading-snug line-clamp-2">
                          {product.name}
                        </h4>
                        <button
                          type="button"
                          onClick={() => removeFromCart(product.id)}
                          aria-label={`Remove ${product.name}`}
                          className="text-[#737373] hover:text-red-600 p-1 cursor-pointer shrink-0"
                        >
                          <BiIcon name="trash3" className="text-sm" />
                        </button>
                      </div>
                      <p className="text-xs text-[#737373] mt-0.5">{product.categoryLabel}</p>

                      <div className="mt-2.5 flex items-center justify-between">
                        <div className="inline-flex items-center rounded-lg border border-[#102C59]/15 bg-[#FFFEFA]">
                          <button
                            type="button"
                            onClick={() => updateQuantity(product.id, quantity - 1)}
                            aria-label="Decrease quantity"
                            className="w-7 h-7 flex items-center justify-center text-[#102C59] hover:bg-[#F7F5F0] cursor-pointer"
                          >
                            <BiIcon name="dash" className="text-sm" />
                          </button>
                          <span className="px-2.5 text-xs font-semibold tabular-nums text-[#102C59]">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(product.id, quantity + 1)}
                            aria-label="Increase quantity"
                            className="w-7 h-7 flex items-center justify-center text-[#102C59] hover:bg-[#F7F5F0] cursor-pointer"
                          >
                            <BiIcon name="plus" className="text-sm" />
                          </button>
                        </div>

                        <span className="text-sm font-bold text-[#102C59] tabular-nums">
                          {formatINR(lineTotal)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {hydratedCart.length > 0 && (
              <div className="p-5 bg-white border-t border-[#102C59]/10 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-[#17243A]">Estimated Subtotal</span>
                  <span className="text-xl font-bold text-[#102C59] tabular-nums">
                    {formatINR(cartSubtotal)}
                  </span>
                </div>

                <a
                  href={buildWhatsAppLink(whatsAppCartText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-4 rounded-xl bg-[#009C91] hover:bg-[#008278] text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors shadow-sm"
                >
                  <BiIcon name="whatsapp" className="text-base" />
                  <span>Send Order Enquiry on WhatsApp</span>
                </a>

                <div className="flex items-center justify-between gap-3 pt-1">
                  <Link
                    to="/contact"
                    onClick={closeCart}
                    className="flex-1 py-2.5 px-3 rounded-xl border border-[#102C59]/15 text-center text-xs font-semibold text-[#102C59] hover:bg-[#F7F5F0] transition-colors inline-flex items-center justify-center gap-1.5"
                  >
                    <BiIcon name="envelope" className="text-xs" />
                    <span>Enquire via Email Form</span>
                  </Link>
                  <button
                    type="button"
                    onClick={clearCart}
                    className="py-2.5 px-3 rounded-xl text-xs font-medium text-[#737373] hover:text-red-600 transition-colors cursor-pointer"
                  >
                    Clear Cart
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
