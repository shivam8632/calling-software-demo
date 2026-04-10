import { InputHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export function Input(props: InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={cn('w-full rounded-2xl border border-line bg-card/80 px-4 py-3 outline-none focus:ring-2 focus:ring-accent/50', props.className)} />;
}
