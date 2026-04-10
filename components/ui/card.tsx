import { PropsWithChildren } from 'react';
import { cn } from '@/lib/utils';

export function Card({ children, className }: PropsWithChildren<{ className?: string }>) {
  return <div className={cn('glass rounded-3xl border border-line/60 shadow-glass', className)}>{children}</div>;
}
