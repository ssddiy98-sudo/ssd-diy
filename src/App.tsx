import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'motion/react';
import { StoreProvider } from './context/StoreContext';
import { AnnouncementBar } from './components/layout/AnnouncementBar';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { CartDrawer } from './components/layout/CartDrawer';
import { WishlistDrawer } from './components/layout/WishlistDrawer';
import { SearchModal } from './components/layout/SearchModal';
import { ProductQuickViewModal } from './components/products/ProductQuickViewModal';
import { ScrollToTop } from './components/common/ScrollToTop';
import { Toast } from './components/common/Toast';

import { HomePage } from './pages/Home/HomePage';
import { ShopAllPage } from './pages/ShopAll/ShopAllPage';
import { ResinMouldsPage } from './pages/ResinMoulds/ResinMouldsPage';
import { DIYPaintingPage } from './pages/DIYPainting/DIYPaintingPage';
import { HomeDecorPage } from './pages/HomeDecor/HomeDecorPage';
import { GiftsPage } from './pages/Gifts/GiftsPage';
import { AboutPage } from './pages/About/AboutPage';
import { ContactPage } from './pages/Contact/ContactPage';

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<HomePage />} />
        <Route path="/shop" element={<ShopAllPage />} />
        <Route path="/resin-moulds" element={<ResinMouldsPage />} />
        <Route path="/diy-painting" element={<DIYPaintingPage />} />
        <Route path="/home-decor" element={<HomeDecorPage />} />
        <Route path="/gifts" element={<GiftsPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <StoreProvider>
        <div className="min-h-screen flex flex-col bg-[#FFFEFA] text-[#17243A]">
          <ScrollToTop />
          <AnnouncementBar />
          <Navbar />

          <main className="flex-1">
            <AnimatedRoutes />
          </main>

          <Footer />

          {/* Interactive Overlays */}
          <CartDrawer />
          <WishlistDrawer />
          <SearchModal />
          <ProductQuickViewModal />
          <Toast />
        </div>
      </StoreProvider>
    </BrowserRouter>
  );
}
