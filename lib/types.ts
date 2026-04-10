export type Role = 'ADMIN' | 'AGENT';
export type ThemeMode = 'light' | 'dark';
export type CallDirection = 'INBOUND' | 'OUTBOUND';
export type CallStatus = 'idle' | 'ringing' | 'in-progress' | 'ended' | 'missed';

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  role: Role;
  tenantId: string;
}

export interface Contact {
  id: string;
  name: string;
  company?: string;
  phone: string;
  email?: string;
  tags: string[];
  tenantId: string;
  ownerId: string;
  createdAt: string;
}

export interface CallLog {
  id: string;
  tenantId: string;
  agentId: string;
  contactId?: string;
  from: string;
  to: string;
  direction: CallDirection;
  status: Exclude<CallStatus, 'idle'>;
  duration: number;
  createdAt: string;
  notes?: string;
  recordingUrl?: string;
}

export interface AuthSession {
  user: Omit<User, 'password'> | null;
  isAuthenticated: boolean;
}

export interface LiveCall {
  id: string;
  status: CallStatus;
  phone: string;
  contactName?: string;
  direction: CallDirection;
  startedAt?: number;
  muted: boolean;
  hold: boolean;
}
