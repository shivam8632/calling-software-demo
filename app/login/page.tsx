'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { FormEvent, useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useAuthStore } from '@/store/auth-store';
import { useAppStore } from '@/store/app-store';

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuthStore();
  const { setToast } = useAppStore();
  const [email, setEmail] = useState('admin@pulsedesk.com');
  const [password, setPassword] = useState('admin123');

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const result = login(email, password);
    if (!result.ok) {
      setToast({ message: result.message || 'Unable to login', type: 'error' });
      return;
    }
    setToast({ message: 'Login successful', type: 'success' });
    router.push(email.includes('agent') ? '/dashboard/agent' : '/dashboard/admin');
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-mesh p-4">
      <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="grid w-full max-w-6xl gap-6 lg:grid-cols-[1.1fr_.9fr]">
        <Card className="hidden p-8 lg:block">
          <div className="flex h-full flex-col justify-between">
            <div>
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-3xl bg-accent text-xl font-bold text-white">P</div>
              <h1 className="max-w-lg text-5xl font-semibold leading-tight">Premium cloud calling workspace for sales and support teams.</h1>
              <p className="mt-4 max-w-xl text-lg text-muted">This demo has working auth, agent management, contacts CRUD, call simulation, logs, notes, and recording playback.</p>
            </div>
            <div className="grid grid-cols-3 gap-4">
              {['Live call console', 'Admin analytics', 'Contacts + logs'].map((item) => (
                <div key={item} className="rounded-3xl border border-line bg-card/50 p-4 text-sm">{item}</div>
              ))}
            </div>
          </div>
        </Card>

        <Card className="p-8">
          <div className="mb-8">
            <div className="text-sm text-muted">Welcome back</div>
            <h2 className="mt-2 text-3xl font-semibold">Login to PulseDesk</h2>
          </div>
          <form className="space-y-4" onSubmit={onSubmit}>
            <Input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" />
            <Input value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" type="password" />
            <Button className="w-full py-3">Login</Button>
          </form>
          <div className="mt-6 rounded-2xl border border-line bg-card/60 p-4 text-sm text-muted">
            <div><strong>Admin:</strong> admin@pulsedesk.com / admin123</div>
            <div className="mt-1"><strong>Agent:</strong> agent@pulsedesk.com / agent123</div>
          </div>
          <div className="mt-6 text-sm text-muted">
            New workspace? <Link href="/signup" className="font-semibold text-accent">Create account</Link>
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
