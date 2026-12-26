import React, { createContext, useContext, useState, useCallback, useMemo } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { PRODUCTS, type Product } from '../data/products';

export interface CartEntry {
  productId: string;
  quantity: number;
}

export interface HydratedCartItem {
  product: Product;
  quantity: number;
  lineTotal: number;
}

interface StoreContextValue {
  cart: CartEntry[];
  hydratedCart: HydratedCartItem[];
  cartCount: number;
  cartSubtotal: number;
  wishlist: string[];
  wishlistProducts: Product[];
  isCartOpen: boolean;
  isWishlistOpen: boolean;
  isSearchOpen: boolean;
  quickViewProduct: Product | null;
  toastMessage: string | null;
  openCart: () => void;
  closeCart: () => void;
  openWishlist: () => void;
  closeWishlist: () => void;
  openSearch: () => void;
  closeSearch: () => void;
  openQuickView: (product: Product) => void;
  closeQuickView: () => void;
  addToCart: (productId: string, quantity?: number) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  showToast: (message: string) => void;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useLocalStorage<CartEntry[]>('ssd_diy_cart_v1', []);
  const [wishlist, setWishlist] = useLocalStorage<string[]>('ssd_diy_wishlist_v1', []);

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    window.setTimeout(() => {
      setToastMessage((current) => (current === message ? null : current));
    }, 2600);
  }, []);

  const addToCart = useCallback(
    (productId: string, quantity = 1) => {
      const product = PRODUCTS.find((p) => p.id === productId);
      if (!product || product.availability === 'Out of Stock') return;

      setCart((prev) => {
        const existing = prev.find((item) => item.productId === productId);
        if (existing) {
          return prev.map((item) =>
            item.productId === productId
              ? { ...item, quantity: Math.min(item.quantity + quantity, 99) }
              : item
          );
        }
        return [...prev, { productId, quantity }];
      });
      showToast(`Added "${product.name}" to enquiry cart`);
    },
    [setCart, showToast]
  );

  const updateQuantity = useCallback(
    (productId: string, quantity: number) => {
      if (quantity <= 0) {
        setCart((prev) => prev.filter((item) => item.productId !== productId));
        return;
      }
      setCart((prev) =>
        prev.map((item) =>
          item.productId === productId ? { ...item, quantity: Math.min(quantity, 99) } : item
        )
      );
    },
    [setCart]
  );

  const removeFromCart = useCallback(
    (productId: string) => {
      setCart((prev) => prev.filter((item) => item.productId !== productId));
    },
    [setCart]
  );

  const clearCart = useCallback(() => {
    setCart([]);
  }, [setCart]);

  const toggleWishlist = useCallback(
    (productId: string) => {
      const product = PRODUCTS.find((p) => p.id === productId);
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        if (exists) {
          if (product) showToast(`Removed "${product.name}" from wishlist`);
          return prev.filter((id) => id !== productId);
        }
        if (product) showToast(`Saved "${product.name}" to wishlist`);
        return [...prev, productId];
      });
    },
    [setWishlist, showToast]
  );

  const isInWishlist = useCallback(
    (productId: string) => wishlist.includes(productId),
    [wishlist]
  );

  const hydratedCart = useMemo<HydratedCartItem[]>(() => {
    return cart
      .map((entry) => {
        const product = PRODUCTS.find((p) => p.id === entry.productId);
        if (!product) return null;
        return {
          product,
          quantity: entry.quantity,
          lineTotal: product.price * entry.quantity,
        };
      })
      .filter((item): item is HydratedCartItem => item !== null);
  }, [cart]);

  const cartCount = useMemo(
    () => hydratedCart.reduce((acc, item) => acc + item.quantity, 0),
    [hydratedCart]
  );

  const cartSubtotal = useMemo(
    () => hydratedCart.reduce((acc, item) => acc + item.lineTotal, 0),
    [hydratedCart]
  );

  const wishlistProducts = useMemo(
    () => PRODUCTS.filter((p) => wishlist.includes(p.id)),
    [wishlist]
  );

  const value: StoreContextValue = {
    cart,
    hydratedCart,
    cartCount,
    cartSubtotal,
    wishlist,
    wishlistProducts,
    isCartOpen,
    isWishlistOpen,
    isSearchOpen,
    quickViewProduct,
    toastMessage,
    openCart: () => setIsCartOpen(true),
    closeCart: () => setIsCartOpen(false),
    openWishlist: () => setIsWishlistOpen(true),
    closeWishlist: () => setIsWishlistOpen(false),
    openSearch: () => setIsSearchOpen(true),
    closeSearch: () => setIsSearchOpen(false),
    openQuickView: (product) => setQuickViewProduct(product),
    closeQuickView: () => setQuickViewProduct(null),
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    toggleWishlist,
    isInWishlist,
    showToast,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
