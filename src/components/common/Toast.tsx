import { AnimatePresence, motion } from 'motion/react';
import { useStore } from '../../context/StoreContext';
import { BiIcon } from './BiIcon';

export function Toast() {
  const { toastMessage } = useStore();

  return (
    <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 pointer-events-none px-4">
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.2 }}
            role="status"
            aria-live="polite"
            className="flex items-center gap-2.5 bg-[#102C59] text-white px-4 py-2.5 rounded-xl shadow-lg text-sm font-medium whitespace-nowrap"
          >
            <BiIcon name="check-circle-fill" className="text-base text-[#009C91] shrink-0" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
