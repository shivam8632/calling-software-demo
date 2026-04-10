'use client';

import { useEffect, useMemo, useState } from 'react';
import { AppShell } from '@/components/layout/app-shell';
import { AuthGuard } from '@/components/layout/auth-guard';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useAuthStore } from '@/store/auth-store';
import { useCallsStore } from '@/store/calls-store';
import { formatDateTime, formatDuration } from '@/lib/utils';

export default function LogsPage() {
  const { user } = useAuthStore();
  const { logs, load } = useCallsStore();
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (user) load(user.tenantId);
  }, [load, user]);

  const filtered = useMemo(
    () => logs.filter((log) => `${log.to} ${log.from} ${log.notes || ''}`.toLowerCase().includes(query.toLowerCase())),
    [logs, query]
  );

  return (
    <AuthGuard>
      <AppShell>
        <Card className="p-5">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h3 className="text-xl font-semibold">Call history</h3>
              <div className="text-sm text-muted">Filter by number, notes, or caller.</div>
            </div>
            <Input className="w-full md:max-w-sm" placeholder="Search logs" value={query} onChange={(e) => setQuery(e.target.value)} />
          </div>

          <div className="mt-5 space-y-3">
            {filtered.map((log) => (
              <div key={log.id} className="rounded-3xl border border-line p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="font-medium">{log.direction === 'OUTBOUND' ? log.to : log.from}</div>
                    <div className="text-sm text-muted">{formatDateTime(log.createdAt)}</div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge tone={log.status === 'ended' ? 'success' : log.status === 'missed' ? 'danger' : 'info'}>{log.status}</Badge>
                    <div className="font-medium">{formatDuration(log.duration)}</div>
                  </div>
                </div>
                {log.notes && <div className="mt-3 text-sm text-muted">{log.notes}</div>}
                {log.recordingUrl && (
                  <div className="mt-4">
                    <audio controls className="w-full">
                      <source src={log.recordingUrl} type="audio/mpeg" />
                    </audio>
                  </div>
                )}
              </div>
            ))}
          </div>
        </Card>
      </AppShell>
    </AuthGuard>
  );
}
