'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { FormEvent, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useAuthStore } from '@/store/auth-store';
import { useAppStore } from '@/store/app-store';

export default function SignupPage() {
  const router = useRouter();
  const { signup } = useAuthStore();
  const { setToast } = useAppStore();
  const [form, setForm] = useState({ name: '', email: '', password: '', companyName: '' });

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const result = signup(form.name, form.email, form.password, form.companyName);
    if (!result.ok) {
      setToast({ message: result.message || 'Unable to create account', type: 'error' });
      return;
    }
    setToast({ message: 'Workspace created successfully', type: 'success' });
    router.push('/dashboard/admin');
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-mesh p-4">
      <Card className="w-full max-w-xl p-8">
        <div className="mb-8">
          <div className="text-sm text-muted">Create a new workspace</div>
          <h1 className="mt-2 text-3xl font-semibold">Start your cloud calling demo</h1>
        </div>
        <form className="space-y-4" onSubmit={onSubmit}>
          <Input placeholder="Full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          <Input placeholder="Company name" value={form.companyName} onChange={(e) => setForm({ ...form, companyName: e.target.value })} required />
          <Input placeholder="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
          <Input placeholder="Password" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
          <Button className="w-full py-3">Create workspace</Button>
        </form>
        <div className="mt-6 text-sm text-muted">Already have an account? <Link href="/login" className="font-semibold text-accent">Login</Link></div>
      </Card>
    </div>
  );
}
