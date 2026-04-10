'use client';

import { Moon, Sun } from 'lucide-react';
import { useAppStore } from '@/store/app-store';
import { Button } from './button';

export function ThemeToggle() {
  const { theme, toggleTheme } = useAppStore();
  return (
    <Button variant="secondary" onClick={toggleTheme} className="h-11 w-11 rounded-2xl p-0">
      {theme === 'dark' ? <Sun className="mx-auto h-5 w-5" /> : <Moon className="mx-auto h-5 w-5" />}
    </Button>
  );
}
