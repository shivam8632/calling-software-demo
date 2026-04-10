'use client';

import { useEffect, useMemo, useState } from 'react';
import { PhoneCall, Timer, TrendingUp } from 'lucide-react';
import { AppShell } from '@/components/layout/app-shell';
import { AuthGuard } from '@/components/layout/auth-guard';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { StatCard } from '@/components/ui/stat-card';
import { useAuthStore } from '@/store/auth-store';
import { useCallsStore } from '@/store/calls-store';
import { useAppStore } from '@/store/app-store';
import { formatDuration } from '@/lib/utils';

export default function AgentDashboardPage() {
  const { user } = useAuthStore();
  const { logs, load, startOutgoing } = useCallsStore();
  const { setToast } = useAppStore();
  const [phone, setPhone] = useState('');

  useEffect(() => {
    if (user) load(user.tenantId);
  }, [load, user]);

  const ownLogs = useMemo(() => logs.filter((log) => log.agentId === user?.id), [logs, user?.id]);
  const totalDuration = ownLogs.reduce((sum, item) => sum + item.duration, 0);

  return (
    <AuthGuard>
      <AppShell>
        <div className="grid gap-4 md:grid-cols-3">
          <StatCard label="Your calls" value={String(ownLogs.length)} hint="Handled by you" icon={PhoneCall} />
          <StatCard label="Talk time" value={formatDuration(totalDuration)} hint="Personal performance" icon={Timer} />
          <StatCard label="Connected" value={`${ownLogs.filter((i) => i.duration > 0).length}`} hint="Successful conversations" icon={TrendingUp} />
        </div>

        <div className="grid gap-4 xl:grid-cols-[1fr_.9fr]">
          <Card className="p-5">
            <h3 className="text-xl font-semibold">Quick dial</h3>
            <div className="mt-4 flex gap-3">
              <Input placeholder="Enter phone number" value={phone} onChange={(e) => setPhone(e.target.value)} />
              <Button
                onClick={() => {
                  if (!user || !phone) return;
                  startOutgoing({ tenantId: user.tenantId, agentId: user.id, phone });
                  setToast({ message: `Calling ${phone}`, type: 'success' });
                  setPhone('');
                }}
              >
                Call now
              </Button>
            </div>
          </Card>

          <Card className="p-5">
            <h3 className="text-xl font-semibold">Today focus</h3>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-line p-4">
                <div className="text-sm text-muted">Open follow-ups</div>
                <div className="mt-1 text-2xl font-semibold">8</div>
              </div>
              <div className="rounded-2xl border border-line p-4">
                <div className="text-sm text-muted">Avg duration</div>
                <div className="mt-1 text-2xl font-semibold">03:12</div>
              </div>
            </div>
          </Card>
        </div>

        <Card className="p-5">
          <h3 className="text-xl font-semibold">Recent conversations</h3>
          <div className="mt-4 space-y-3">
            {ownLogs.slice(0, 6).map((log) => (
              <div key={log.id} className="flex items-center justify-between rounded-2xl border border-line p-4">
                <div>
                  <div className="font-medium">{log.to}</div>
                  <div className="text-sm text-muted">{log.direction}</div>
                </div>
                <div className="font-medium">{formatDuration(log.duration)}</div>
              </div>
            ))}
          </div>
        </Card>
      </AppShell>
    </AuthGuard>
  );
}
