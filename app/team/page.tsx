'use client';

import { FormEvent, useState } from 'react';
import { AppShell } from '@/components/layout/app-shell';
import { AuthGuard } from '@/components/layout/auth-guard';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useAuthStore } from '@/store/auth-store';
import { useAppStore } from '@/store/app-store';

export default function TeamPage() {
  const { getAgents, createAgent } = useAuthStore();
  const { setToast } = useAppStore();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const agents = getAgents();

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const result = createAgent(form);
    if (!result.ok) {
      setToast({ message: result.message || 'Could not create agent', type: 'error' });
      return;
    }
    setToast({ message: 'Agent created successfully', type: 'success' });
    setForm({ name: '', email: '', password: '' });
  };

  return (
    <AuthGuard>
      <AppShell>
        <div className="grid gap-4 xl:grid-cols-[.85fr_1.15fr]">
          <Card className="p-5">
            <h3 className="text-xl font-semibold">Create agent</h3>
            <form className="mt-4 space-y-4" onSubmit={onSubmit}>
              <Input placeholder="Agent name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
              <Input placeholder="Agent email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
              <Input placeholder="Temporary password" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
              <Button className="w-full">Create agent</Button>
            </form>
          </Card>

          <Card className="p-5">
            <h3 className="text-xl font-semibold">Workspace agents</h3>
            <div className="mt-4 space-y-3">
              {agents.map((agent) => (
                <div key={agent.id} className="flex items-center justify-between rounded-2xl border border-line p-4">
                  <div>
                    <div className="font-medium">{agent.name}</div>
                    <div className="text-sm text-muted">{agent.email}</div>
                  </div>
                  <div className="rounded-full bg-success/15 px-3 py-1 text-xs font-semibold text-success">Active</div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </AppShell>
    </AuthGuard>
  );
}
