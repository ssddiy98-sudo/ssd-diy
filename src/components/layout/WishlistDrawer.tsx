import { AnimatePresence, motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { useStore } from '../../context/StoreContext';
import { formatINR } from '../../utils/format';
import { getStudioBackdropClass } from '../../utils/studioBackdrop';
import { ResilientImage } from '../common/ResilientImage';
import { BiIcon } from '../common/BiIcon';

export function WishlistDrawer() {
  const {
    isWishlistOpen,
    closeWishlist,
    wishlistProducts,
    toggleWishlist,
    addToCart,
    openCart,
  } = useStore();

  return (
    <AnimatePresence>
      {isWishlistOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeWishlist}
            className="fixed inset-0 z-50 bg-[#102C59]/40 backdrop-blur-[2px]"
            aria-hidden="true"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Saved Wishlist"
            className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-md bg-[#FFFEFA] shadow-2xl flex flex-col border-l border-[#102C59]/10"
          >
            <div className="px-5 py-4 bg-white border-b border-[#102C59]/10 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <BiIcon name="heart-fill" className="text-lg text-[#F58220]" />
                <h2 className="font-serif text-xl font-bold text-[#102C59]">
                  Wishlist{' '}
                  <span className="text-sm font-sans font-medium text-[#737373] tabular-nums">
                    ({wishlistProducts.length})
                  </span>
                </h2>
              </div>
              <button
                type="button"
                onClick={closeWishlist}
                aria-label="Close wishlist"
                className="w-9 h-9 rounded-full hover:bg-[#F7F5F0] text-[#102C59] flex items-center justify-center cursor-pointer"
              >
                <BiIcon name="x-lg" className="text-base" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3.5">
              {wishlistProducts.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-16 h-16 rounded-2xl bg-[#F7F5F0] flex items-center justify-center text-[#F58220] mb-4">
                    <BiIcon name="heart" className="text-2xl" />
                  </div>
                  <h3 className="font-serif text-lg font-bold text-[#102C59]">
                    No saved favourites yet
                  </h3>
                  <p className="text-sm text-[#737373] mt-1 max-w-xs">
                    Tap the heart icon on any resin mould, painting kit, or gift to keep it here for later.
                  </p>
                  <Link
                    to="/shop"
                    onClick={closeWishlist}
                    className="mt-5 px-5 py-2.5 rounded-xl bg-[#70258F] text-white text-sm font-semibold hover:bg-[#5B1D75] transition-colors"
                  >
                    Explore Products
                  </Link>
                </div>
              ) : (
                wishlistProducts.map((product) => (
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
                          onClick={() => toggleWishlist(product.id)}
                          aria-label={`Remove ${product.name} from wishlist`}
                          className="text-[#737373] hover:text-red-600 p-1 cursor-pointer shrink-0"
                        >
                          <BiIcon name="trash3" className="text-sm" />
                        </button>
                      </div>
                      <p className="text-sm font-bold text-[#102C59] tabular-nums mt-1">
                        {formatINR(product.price)}
                      </p>

                      <div className="mt-2">
                        <button
                          type="button"
                          disabled={product.availability === 'Out of Stock'}
                          onClick={() => {
                            addToCart(product.id, 1);
                            closeWishlist();
                            openCart();
                          }}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#70258F] disabled:bg-gray-300 text-white text-xs font-semibold hover:bg-[#5B1D75] transition-colors cursor-pointer disabled:cursor-not-allowed"
                        >
                          <BiIcon name="cart-plus" className="text-sm" />
                          <span>
                            {product.availability === 'Out of Stock'
                              ? 'Out of Stock'
                              : 'Move to Cart'}
                          </span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
