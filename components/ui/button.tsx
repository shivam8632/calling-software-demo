'use client';

import { ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'success';
}

export function Button({ className, variant = 'primary', ...props }: Props) {
  const styles = {
    primary: 'bg-accent text-white hover:opacity-90',
    secondary: 'bg-card text-text border border-line hover:bg-white/5',
    ghost: 'bg-transparent text-text hover:bg-white/5',
    danger: 'bg-danger text-white hover:opacity-90',
    success: 'bg-success text-white hover:opacity-90',
  }[variant];

  return (
    <button
      className={cn('rounded-2xl px-4 py-2.5 font-medium transition shadow-soft disabled:opacity-50 disabled:cursor-not-allowed', styles, className)}
      {...props}
    />
  );
}
