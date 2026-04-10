'use client';

import { FormEvent, useEffect, useMemo, useState } from 'react';
import { PhoneCall, Search, Trash2 } from 'lucide-react';
import { AppShell } from '@/components/layout/app-shell';
import { AuthGuard } from '@/components/layout/auth-guard';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useAuthStore } from '@/store/auth-store';
import { useContactsStore } from '@/store/contacts-store';
import { useCallsStore } from '@/store/calls-store';
import { useAppStore } from '@/store/app-store';

export default function ContactsPage() {
  const { user } = useAuthStore();
  const { contacts, load, create, remove } = useContactsStore();
  const { startOutgoing } = useCallsStore();
  const { setToast } = useAppStore();
  const [query, setQuery] = useState('');
  const [form, setForm] = useState({ name: '', company: '', phone: '', email: '', tags: '' });

  useEffect(() => {
    if (user) load(user.tenantId);
  }, [load, user]);

  const filtered = useMemo(() => contacts.filter((contact) => `${contact.name} ${contact.company} ${contact.phone}`.toLowerCase().includes(query.toLowerCase())), [contacts, query]);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!user) return;
    create({
      name: form.name,
      company: form.company,
      phone: form.phone,
      email: form.email,
      tags: form.tags.split(',').map((t) => t.trim()).filter(Boolean),
      tenantId: user.tenantId,
      ownerId: user.id,
    });
    setToast({ message: 'Contact added', type: 'success' });
    setForm({ name: '', company: '', phone: '', email: '', tags: '' });
  };

  return (
    <AuthGuard>
      <AppShell>
        <div className="grid gap-4 xl:grid-cols-[.8fr_1.2fr]">
          <Card className="p-5">
            <h3 className="text-xl font-semibold">Add contact</h3>
            <form className="mt-4 space-y-4" onSubmit={onSubmit}>
              <Input placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
              <Input placeholder="Company" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} />
              <Input placeholder="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} required />
              <Input placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              <Input placeholder="Tags (comma separated)" value={form.tags} onChange={(e) => setForm({ ...form, tags: e.target.value })} />
              <Button className="w-full">Save contact</Button>
            </form>
          </Card>

          <Card className="p-5">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <h3 className="text-xl font-semibold">Contacts</h3>
                <div className="text-sm text-muted">Search, manage and click to call.</div>
              </div>
              <div className="relative w-full md:max-w-sm">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                <Input className="pl-10" placeholder="Search contacts" value={query} onChange={(e) => setQuery(e.target.value)} />
              </div>
            </div>

            <div className="mt-5 overflow-hidden rounded-3xl border border-line">
              <div className="grid grid-cols-[1.2fr_1fr_1fr_.7fr] bg-card/60 px-4 py-3 text-sm text-muted">
                <div>Name</div><div>Company</div><div>Phone</div><div>Actions</div>
              </div>
              <div className="divide-y divide-line">
                {filtered.map((contact) => (
                  <div key={contact.id} className="grid grid-cols-[1.2fr_1fr_1fr_.7fr] items-center gap-3 px-4 py-4">
                    <div>
                      <div className="font-medium">{contact.name}</div>
                      <div className="mt-2 flex flex-wrap gap-2">{contact.tags.map((tag) => <Badge key={tag}>{tag}</Badge>)}</div>
                    </div>
                    <div>{contact.company || '-'}</div>
                    <div>{contact.phone}</div>
                    <div className="flex gap-2">
                      <Button
                        variant="secondary"
                        className="px-3"
                        onClick={() => {
                          if (!user) return;
                          startOutgoing({ tenantId: user.tenantId, agentId: user.id, phone: contact.phone, contactName: contact.name, contactId: contact.id });
                          setToast({ message: `Calling ${contact.name}`, type: 'success' });
                        }}
                      >
                        <PhoneCall className="h-4 w-4" />
                      </Button>
                      <Button variant="danger" className="px-3" onClick={() => remove(contact.id)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>
      </AppShell>
    </AuthGuard>
  );
}
