import { useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { BrandLogo } from '../common/BrandLogo';
import { BiIcon } from '../common/BiIcon';
import { NAVIGATION_ITEMS } from '../../data/navigation';
import { useStore } from '../../context/StoreContext';

export function Navbar() {
  const { cartCount, wishlistProducts, openCart, openWishlist, openSearch } = useStore();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#102C59]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[68px] flex items-center justify-between gap-4">
        <BrandLogo />

        {/* Desktop Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden lg:flex items-center gap-1 xl:gap-2"
        >
          {NAVIGATION_ITEMS.map((item) => {
            const hasDropdown = Boolean(item.dropdown && item.dropdown.length > 0);
            const isActive =
              item.to === '/'
                ? location.pathname === '/'
                : location.pathname.startsWith(item.to);

            return (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => hasDropdown && setOpenDropdown(item.label)}
                onMouseLeave={() => hasDropdown && setOpenDropdown(null)}
              >
                <NavLink
                  to={item.to}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isActive
                      ? 'bg-[#70258F] text-white'
                      : 'text-[#102C59] hover:text-[#70258F] hover:bg-[#70258F]/6'
                  }`}
                >
                  <span>{item.label}</span>
                  {hasDropdown && (
                    <BiIcon
                      name="chevron-down"
                      className={`text-[11px] transition-transform duration-150 ${
                        openDropdown === item.label ? 'rotate-180' : ''
                      }`}
                    />
                  )}
                </NavLink>

                <AnimatePresence>
                  {hasDropdown && openDropdown === item.label && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 4 }}
                      transition={{ duration: 0.16 }}
                      className="absolute left-0 top-full pt-1.5 z-50 min-w-[230px]"
                    >
                      <div className="bg-white rounded-xl border border-[#102C59]/10 shadow-lg py-2 px-1.5">
                        {item.dropdown!.map((sub) => (
                          <Link
                            key={sub.to}
                            to={sub.to}
                            onClick={() => setOpenDropdown(null)}
                            className="block px-3 py-2 rounded-lg text-sm text-[#102C59] hover:bg-[#F7F5F0] hover:text-[#70258F] transition-colors"
                          >
                            <span className="font-medium block">{sub.label}</span>
                            {sub.description && (
                              <span className="text-xs text-[#737373] block mt-0.5">
                                {sub.description}
                              </span>
                            )}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={openSearch}
            aria-label="Search products"
            className="w-10 h-10 rounded-full text-[#102C59] hover:bg-[#F7F5F0] hover:text-[#70258F] transition-colors flex items-center justify-center cursor-pointer"
          >
            <BiIcon name="search" className="text-[17px]" />
          </button>

          <button
            type="button"
            onClick={openWishlist}
            aria-label={`Open wishlist (${wishlistProducts.length} items)`}
            className="relative w-10 h-10 rounded-full text-[#102C59] hover:bg-[#F7F5F0] hover:text-[#70258F] transition-colors flex items-center justify-center cursor-pointer"
          >
            <BiIcon name="heart" className="text-[18px]" />
            {wishlistProducts.length > 0 && (
              <span className="absolute top-1 right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#F58220] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                {wishlistProducts.length}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={openCart}
            aria-label={`Open enquiry cart (${cartCount} items)`}
            className="relative w-10 h-10 rounded-full text-[#102C59] hover:bg-[#F7F5F0] hover:text-[#70258F] transition-colors flex items-center justify-center cursor-pointer"
          >
            <BiIcon name="cart3" className="text-[19px]" />
            {cartCount > 0 && (
              <span className="absolute top-1 right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#70258F] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                {cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden w-10 h-10 rounded-full text-[#102C59] hover:bg-[#F7F5F0] flex items-center justify-center cursor-pointer"
          >
            <BiIcon name={mobileMenuOpen ? 'x-lg' : 'list'} className="text-xl" />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="lg:hidden border-t border-[#102C59]/10 bg-white overflow-hidden"
          >
            <nav aria-label="Mobile navigation" className="px-4 py-4 space-y-1">
              {NAVIGATION_ITEMS.map((item) => {
                const isActive =
                  item.to === '/'
                    ? location.pathname === '/'
                    : location.pathname.startsWith(item.to);
                return (
                  <Link
                    key={item.label}
                    to={item.to}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition-colors ${
                      isActive
                        ? 'bg-[#70258F] text-white'
                        : 'text-[#102C59] hover:bg-[#F7F5F0]'
                    }`}
                  >
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
