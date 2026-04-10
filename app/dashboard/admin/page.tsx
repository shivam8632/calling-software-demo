'use client';

import { useEffect, useMemo } from 'react';
import { BarChart3, PhoneCall, Timer, Users } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, Tooltip, PieChart, Pie, Cell } from 'recharts';
import { AppShell } from '@/components/layout/app-shell';
import { AuthGuard } from '@/components/layout/auth-guard';
import { Card } from '@/components/ui/card';
import { StatCard } from '@/components/ui/stat-card';
import { useAuthStore } from '@/store/auth-store';
import { useCallsStore } from '@/store/calls-store';
import { formatDuration, formatDateTime } from '@/lib/utils';

export default function AdminDashboardPage() {
  const { user, getAgents } = useAuthStore();
  const { logs, liveCall, load } = useCallsStore();

  useEffect(() => {
    if (user) load(user.tenantId);
  }, [load, user]);

  const totalDuration = useMemo(() => logs.reduce((sum, item) => sum + item.duration, 0), [logs]);
  const chartData = useMemo(() => {
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    return days.map((day, index) => ({ day, calls: (logs[index]?.duration || 0) / 10 + index + 3 }));
  }, [logs]);
  const callSplit = [
    { name: 'Outbound', value: logs.filter((l) => l.direction === 'OUTBOUND').length },
    { name: 'Inbound', value: logs.filter((l) => l.direction === 'INBOUND').length },
  ];

  return (
    <AuthGuard>
      <AppShell>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <StatCard label="Total calls" value={String(logs.length)} hint="Across your workspace" icon={PhoneCall} />
          <StatCard label="Talk time" value={formatDuration(totalDuration)} hint="Combined call duration" icon={Timer} />
          <StatCard label="Agents" value={String(getAgents().length)} hint="Active workspace seats" icon={Users} />
          <StatCard label="Active calls" value={liveCall ? '1' : '0'} hint="Live command center" icon={BarChart3} />
        </div>

        <div className="grid gap-4 xl:grid-cols-[1.25fr_.75fr]">
          <Card className="p-5">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h3 className="text-xl font-semibold">Call trend</h3>
                <div className="text-sm text-muted">Weekly conversation activity</div>
              </div>
            </div>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="colorCalls" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="currentColor" stopOpacity={0.35}/>
                      <stop offset="95%" stopColor="currentColor" stopOpacity={0.03}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="day" stroke="currentColor" opacity={0.5} />
                  <Tooltip />
                  <Area type="monotone" dataKey="calls" stroke="currentColor" fillOpacity={1} fill="url(#colorCalls)" className="text-indigo-500" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <Card className="p-5">
            <h3 className="text-xl font-semibold">Call mix</h3>
            <div className="mt-4 h-72">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={callSplit} dataKey="value" innerRadius={70} outerRadius={110} paddingAngle={4}>
                    {callSplit.map((_, index) => (
                      <Cell key={index} fill={index === 0 ? '#6366f1' : '#22c55e'} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              {callSplit.map((item) => (
                <div key={item.name} className="rounded-2xl border border-line p-3">
                  <div className="text-muted">{item.name}</div>
                  <div className="mt-1 text-xl font-semibold">{item.value}</div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <Card className="p-5">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="text-xl font-semibold">Active calls panel</h3>
              <div className="text-sm text-muted">Live operator status and latest call activity</div>
            </div>
          </div>
          {liveCall ? (
            <div className="rounded-3xl border border-success/20 bg-success/10 p-5">
              <div className="text-sm text-success">LIVE NOW</div>
              <div className="mt-2 text-2xl font-semibold">{liveCall.contactName || liveCall.phone}</div>
              <div className="mt-1 text-muted">{liveCall.direction} • {liveCall.status}</div>
            </div>
          ) : (
            <div className="rounded-3xl border border-line p-6 text-muted">No active calls at the moment.</div>
          )}

          <div className="mt-5 space-y-3">
            {logs.slice(0, 5).map((log) => (
              <div key={log.id} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line p-4">
                <div>
                  <div className="font-medium">{log.to}</div>
                  <div className="text-sm text-muted">{formatDateTime(log.createdAt)}</div>
                </div>
                <div className="text-sm text-muted">{log.direction}</div>
                <div className="text-sm font-medium">{formatDuration(log.duration)}</div>
              </div>
            ))}
          </div>
        </Card>
      </AppShell>
    </AuthGuard>
  );
}
