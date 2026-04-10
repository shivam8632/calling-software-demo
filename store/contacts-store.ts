'use client';

import { create } from 'zustand';
import { Contact } from '@/lib/types';
import { db } from '@/lib/storage';
import { uid } from '@/lib/utils';

interface ContactsStore {
  contacts: Contact[];
  load: (tenantId: string) => void;
  create: (payload: Omit<Contact, 'id' | 'createdAt'>) => void;
  update: (id: string, payload: Partial<Contact>) => void;
  remove: (id: string) => void;
}

export const useContactsStore = create<ContactsStore>((set, get) => ({
  contacts: [],
  load: (tenantId) => {
    db.bootstrap();
    set({ contacts: db.contacts.all().filter((item) => item.tenantId === tenantId) });
  },
  create: (payload) => {
    const contacts = db.contacts.all();
    contacts.unshift({ ...payload, id: uid('contact'), createdAt: new Date().toISOString() });
    db.contacts.save(contacts);
    set({ contacts: contacts.filter((item) => item.tenantId === payload.tenantId) });
  },
  update: (id, payload) => {
    const contacts = db.contacts.all().map((item) => (item.id === id ? { ...item, ...payload } : item));
    db.contacts.save(contacts);
    const current = get().contacts[0]?.tenantId;
    set({ contacts: current ? contacts.filter((item) => item.tenantId === current) : contacts });
  },
  remove: (id) => {
    const contacts = db.contacts.all().filter((item) => item.id !== id);
    db.contacts.save(contacts);
    set({ contacts: get().contacts.filter((item) => item.id !== id) });
  },
}));
