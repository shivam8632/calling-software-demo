'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useEffect } from 'react';
import { useAppStore } from '@/store/app-store';

export function Toast() {
  const { toast, setToast } = useAppStore();

  useEffect(() => {
    if (!toast) return;
    const timeout = setTimeout(() => setToast(null), 2500);
    return () => clearTimeout(timeout);
  }, [toast, setToast]);

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          className="fixed bottom-5 right-5 z-50 rounded-2xl border border-line bg-card px-4 py-3 shadow-glass"
        >
          <div className="font-medium">{toast.message}</div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
