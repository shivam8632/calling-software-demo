'use client';

import { seedCallLogs, seedContacts, seedUsers } from './seed';
import { CallLog, Contact, User } from './types';

const USERS_KEY = 'pulsedesk_users';
const CONTACTS_KEY = 'pulsedesk_contacts';
const CALLS_KEY = 'pulsedesk_calls';

function isBrowser() {
  return typeof window !== 'undefined';
}

function read<T>(key: string, fallback: T): T {
  if (!isBrowser()) return fallback;
  const raw = localStorage.getItem(key);
  if (!raw) {
    localStorage.setItem(key, JSON.stringify(fallback));
    return fallback;
  }
  try {
    return JSON.parse(raw) as T;
  } catch {
    localStorage.setItem(key, JSON.stringify(fallback));
    return fallback;
  }
}

function write<T>(key: string, value: T) {
  if (!isBrowser()) return;
  localStorage.setItem(key, JSON.stringify(value));
}

export const db = {
  bootstrap() {
    read<User[]>(USERS_KEY, seedUsers);
    read<Contact[]>(CONTACTS_KEY, seedContacts);
    read<CallLog[]>(CALLS_KEY, seedCallLogs);
  },
  users: {
    all: () => read<User[]>(USERS_KEY, seedUsers),
    save: (users: User[]) => write(USERS_KEY, users),
  },
  contacts: {
    all: () => read<Contact[]>(CONTACTS_KEY, seedContacts),
    save: (contacts: Contact[]) => write(CONTACTS_KEY, contacts),
  },
  calls: {
    all: () => read<CallLog[]>(CALLS_KEY, seedCallLogs),
    save: (calls: CallLog[]) => write(CALLS_KEY, calls),
  },
};
