import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export function Badge({ children, tone = 'default' }: { children: ReactNode; tone?: 'default' | 'success' | 'danger' | 'info' }) {
  const style = {
    default: 'bg-white/10 text-text border border-line',
    success: 'bg-success/15 text-success border border-success/20',
    danger: 'bg-danger/15 text-danger border border-danger/20',
    info: 'bg-accent/15 text-accent border border-accent/20',
  }[tone];
  return <span className={cn('inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold', style)}>{children}</span>;
}
