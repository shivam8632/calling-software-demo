'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { db } from '@/lib/storage';
import { AuthSession, User } from '@/lib/types';
import { uid } from '@/lib/utils';

interface AuthStore extends AuthSession {
  login: (email: string, password: string) => { ok: boolean; message?: string };
  signup: (name: string, email: string, password: string, companyName: string) => { ok: boolean; message?: string };
  logout: () => void;
  createAgent: (payload: { name: string; email: string; password: string }) => { ok: boolean; message?: string };
  getAgents: () => Omit<User, 'password'>[];
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      login: (email, password) => {
        db.bootstrap();
        const user = db.users.all().find((item) => item.email.toLowerCase() === email.toLowerCase() && item.password === password);
        if (!user) {
          return { ok: false, message: 'Invalid credentials' };
        }
        const { password: _password, ...safeUser } = user;
        set({ user: safeUser, isAuthenticated: true });
        return { ok: true };
      },
      signup: (name, email, password, companyName) => {
        db.bootstrap();
        const users = db.users.all();
        if (users.some((item) => item.email.toLowerCase() === email.toLowerCase())) {
          return { ok: false, message: 'Email already exists' };
        }
        const tenantId = uid(`tenant_${companyName.toLowerCase().replace(/\s+/g, '_')}`);
        const newUser: User = {
          id: uid('u'),
          name,
          email,
          password,
          role: 'ADMIN',
          tenantId,
        };
        users.push(newUser);
        db.users.save(users);
        const { password: _password, ...safeUser } = newUser;
        set({ user: safeUser, isAuthenticated: true });
        return { ok: true };
      },
      logout: () => set({ user: null, isAuthenticated: false }),
      createAgent: ({ name, email, password }) => {
        const current = get().user;
        if (!current || current.role !== 'ADMIN') {
          return { ok: false, message: 'Only admins can create agents' };
        }
        const users = db.users.all();
        if (users.some((item) => item.email.toLowerCase() === email.toLowerCase())) {
          return { ok: false, message: 'Agent email already exists' };
        }
        users.push({
          id: uid('u_agent'),
          name,
          email,
          password,
          role: 'AGENT',
          tenantId: current.tenantId,
        });
        db.users.save(users);
        return { ok: true };
      },
      getAgents: () => {
        const current = get().user;
        if (!current) return [];
        return db.users
          .all()
          .filter((item) => item.tenantId === current.tenantId && item.role === 'AGENT')
          .map(({ password, ...safe }) => safe);
      },
    }),
    { name: 'pulsedesk_auth' }
  )
);
