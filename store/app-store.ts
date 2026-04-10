'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { ThemeMode } from '@/lib/types';

interface AppStore {
  theme: ThemeMode;
  toggleTheme: () => void;
  toast: { message: string; type: 'success' | 'error' | 'info' } | null;
  setToast: (toast: AppStore['toast']) => void;
}

export const useAppStore = create<AppStore>()(
  persist(
    (set) => ({
      theme: 'dark',
      toggleTheme: () => set((state) => ({ theme: state.theme === 'dark' ? 'light' : 'dark' })),
      toast: null,
      setToast: (toast) => set({ toast }),
    }),
    { name: 'pulsedesk_app' }
  )
);
