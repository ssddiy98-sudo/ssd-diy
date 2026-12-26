import { useState, useMemo, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../../context/StoreContext';
import { PRODUCTS } from '../../data/products';
import { formatINR } from '../../utils/format';
import { getStudioBackdropClass } from '../../utils/studioBackdrop';
import { ResilientImage } from '../common/ResilientImage';
import { BiIcon } from '../common/BiIcon';

export function SearchModal() {
  const { isSearchOpen, closeSearch, openQuickView } = useStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isSearchOpen) {
      window.setTimeout(() => inputRef.current?.focus(), 60);
    } else {
      setQuery('');
    }
  }, [isSearchOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isSearchOpen) closeSearch();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isSearchOpen, closeSearch]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 6);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
    ).slice(0, 8);
  }, [query]);

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={closeSearch}
            className="fixed inset-0 z-50 bg-[#102C59]/45 backdrop-blur-xs"
            aria-hidden="true"
          />

          <motion.div
            initial={{ opacity: 0, y: -18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            role="dialog"
            aria-modal="true"
            aria-label="Search SSD. DIY COLORS catalog"
            className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[94%] max-w-2xl bg-white rounded-2xl shadow-2xl border border-[#102C59]/10 overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#102C59]/10">
              <BiIcon name="search" className="text-lg text-[#70258F] shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search dino trays, angel decor, christmas kits, craft packs..."
                className="flex-1 text-sm sm:text-base text-[#102C59] placeholder:text-[#737373] focus:outline-none"
              />
              <button
                type="button"
                onClick={closeSearch}
                aria-label="Close search"
                className="w-8 h-8 rounded-full hover:bg-[#F7F5F0] text-[#737373] flex items-center justify-center cursor-pointer"
              >
                <BiIcon name="x-lg" className="text-sm" />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto p-4 space-y-2">
              <div className="flex items-center justify-between px-1 pb-1">
                <span className="text-xs font-semibold text-[#737373] uppercase tracking-wider">
                  {query.trim() ? `Matches (${results.length})` : 'Popular Products'}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const q = query.trim();
                    closeSearch();
                    navigate(q ? `/shop?q=${encodeURIComponent(q)}` : '/shop');
                  }}
                  className="text-xs font-semibold text-[#70258F] hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>View in Shop</span>
                  <BiIcon name="arrow-right" className="text-xs" />
                </button>
              </div>

              {results.length === 0 ? (
                <p className="py-8 text-center text-sm text-[#737373]">
                  No products found matching &ldquo;{query}&rdquo;. Try &ldquo;dinosaur&rdquo;,
                  &ldquo;angel&rdquo;, &ldquo;christmas&rdquo;, or &ldquo;craft kit&rdquo;.
                </p>
              ) : (
                results.map((product) => (
                  <button
                    key={product.id}
                    type="button"
                    onClick={() => {
                      closeSearch();
                      openQuickView(product);
                    }}
                    className="w-full flex items-center gap-3.5 p-2.5 rounded-xl hover:bg-[#F7F5F0] text-left transition-colors cursor-pointer"
                  >
                    <div
                      className={`w-14 h-14 rounded-lg overflow-hidden shrink-0 ring-1 ring-inset ring-[#102C59]/8 ${getStudioBackdropClass(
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
                        className={product.fit === 'contain' ? '!p-1' : ''}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-semibold text-[#102C59] truncate">
                        {product.name}
                      </h4>
                      <p className="text-xs text-[#737373]">{product.categoryLabel}</p>
                    </div>
                    <span className="text-sm font-bold text-[#70258F] tabular-nums shrink-0">
                      {formatINR(product.price)}
                    </span>
                  </button>
                ))
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
