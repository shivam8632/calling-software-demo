'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/auth-store';

export default function HomePage() {
  const router = useRouter();
  const { user, isAuthenticated } = useAuthStore();

  useEffect(() => {
    if (!isAuthenticated) router.replace('/login');
    else router.replace(user?.role === 'ADMIN' ? '/dashboard/admin' : '/dashboard/agent');
  }, [isAuthenticated, router, user]);

  return null;
}
