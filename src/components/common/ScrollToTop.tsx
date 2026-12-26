import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { BiIcon } from './BiIcon';

export function ScrollToTop() {
  const { pathname, search } = useLocation();
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname, search]);

  useEffect(() => {
    const onScroll = () => {
      setShowButton(window.scrollY > 420);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {showButton && (
        <motion.button
          type="button"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.18 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll back to top"
          className="fixed bottom-5 right-5 z-40 w-11 h-11 rounded-full bg-[#102C59] text-white shadow-md hover:bg-[#70258F] transition-colors flex items-center justify-center cursor-pointer"
        >
          <BiIcon name="arrow-up" className="text-lg" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
