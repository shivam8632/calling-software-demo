'use client';

import './globals.css';
import { useEffect } from 'react';
import { useAppStore } from '@/store/app-store';
import { db } from '@/lib/storage';
import { Toast } from '@/components/ui/toast';
import { IncomingModal } from '@/components/calling/incoming-modal';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const { theme } = useAppStore();

  useEffect(() => {
    db.bootstrap();
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  return (
    <html lang="en">
      <body>
        {children}
        <Toast />
        <IncomingModal />
      </body>
    </html>
  );
}
