import { LucideIcon } from 'lucide-react';
import { Card } from './card';

export function StatCard({ label, value, hint, icon: Icon }: { label: string; value: string; hint: string; icon: LucideIcon }) {
  return (
    <Card className="p-5">
      <div className="flex items-start justify-between">
        <div>
          <div className="text-sm text-muted">{label}</div>
          <div className="mt-2 text-3xl font-semibold">{value}</div>
          <div className="mt-2 text-sm text-muted">{hint}</div>
        </div>
        <div className="rounded-2xl bg-accent/15 p-3 text-accent">
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </Card>
  );
}
