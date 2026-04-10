'use client';

import { useEffect, useMemo, useState } from 'react';
import { MicOff, PauseCircle, Phone, PhoneCall, PhoneOff, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { AppShell } from '@/components/layout/app-shell';
import { AuthGuard } from '@/components/layout/auth-guard';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useAuthStore } from '@/store/auth-store';
import { useCallsStore } from '@/store/calls-store';
import { useContactsStore } from '@/store/contacts-store';
import { useAppStore } from '@/store/app-store';
import { formatDuration } from '@/lib/utils';

const keypad = ['1','2','3','4','5','6','7','8','9','*','0','#'];

export default function CallingPage() {
  const { user } = useAuthStore();
  const { contacts, load: loadContacts } = useContactsStore();
  const { liveCall, startOutgoing, endCall, toggleHold, toggleMute, simulateIncoming } = useCallsStore();
  const { setToast } = useAppStore();
  const [dial, setDial] = useState('');
  const [notes, setNotes] = useState('');
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    if (user) loadContacts(user.tenantId);
  }, [loadContacts, user]);

  useEffect(() => {
    if (!liveCall || !liveCall.startedAt) {
      setSeconds(0);
      return;
    }
    const interval = setInterval(() => setSeconds(Math.floor((Date.now() - liveCall.startedAt!) / 1000)), 1000);
    return () => clearInterval(interval);
  }, [liveCall]);

  const quickContacts = useMemo(() => contacts.slice(0, 4), [contacts]);

  return (
    <AuthGuard>
      <AppShell>
        <div className="grid gap-4 xl:grid-cols-[.9fr_1.1fr]">
          <Card className="p-5">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h3 className="text-xl font-semibold">Dial pad</h3>
                <div className="text-sm text-muted">Click numbers or type directly.</div>
              </div>
              <Badge tone="info">Realtime demo</Badge>
            </div>
            <Input value={dial} onChange={(e) => setDial(e.target.value)} placeholder="Enter a phone number" />
            <div className="mt-4 grid grid-cols-3 gap-3">
              {keypad.map((item) => (
                <button key={item} onClick={() => setDial((prev) => prev + item)} className="rounded-3xl border border-line bg-card/70 px-4 py-6 text-xl font-semibold transition hover:scale-[1.02] hover:bg-white/5">
                  {item}
                </button>
              ))}
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <Button variant="secondary" onClick={() => setDial('')}>Clear</Button>
              <Button
                variant="success"
                onClick={() => {
                  if (!user || !dial) return;
                  startOutgoing({ tenantId: user.tenantId, agentId: user.id, phone: dial });
                  setToast({ message: `Dialing ${dial}`, type: 'success' });
                }}
              >
                <span className="inline-flex items-center gap-2"><Phone className="h-4 w-4" /> Start call</span>
              </Button>
            </div>

            <div className="mt-6 rounded-3xl border border-line p-4">
              <div className="mb-3 flex items-center gap-2 text-sm text-muted"><Sparkles className="h-4 w-4" /> Quick dial contacts</div>
              <div className="grid gap-3">
                {quickContacts.map((contact) => (
                  <button key={contact.id} onClick={() => setDial(contact.phone)} className="flex items-center justify-between rounded-2xl border border-line p-3 text-left hover:bg-white/5">
                    <div>
                      <div className="font-medium">{contact.name}</div>
                      <div className="text-sm text-muted">{contact.phone}</div>
                    </div>
                    <PhoneCall className="h-4 w-4" />
                  </button>
                ))}
              </div>
            </div>
          </Card>

          <div className="space-y-4">
            <Card className="p-5">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-semibold">Call screen</h3>
                  <div className="text-sm text-muted">Incoming, active and call control states.</div>
                </div>
                {liveCall && <Badge tone={liveCall.status === 'in-progress' ? 'success' : 'info'}>{liveCall.status}</Badge>}
              </div>

              {liveCall ? (
                <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="rounded-[32px] border border-line bg-card/50 p-8 text-center">
                  <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-accent/20 text-3xl font-semibold text-accent">{(liveCall.contactName || liveCall.phone).slice(0,1)}</div>
                  <div className="mt-4 text-sm text-muted">{liveCall.direction}</div>
                  <div className="mt-2 text-3xl font-semibold">{liveCall.contactName || liveCall.phone}</div>
                  <div className="mt-1 text-muted">{liveCall.phone}</div>
                  <div className="mt-4 text-xl font-medium">{liveCall.status === 'in-progress' ? formatDuration(seconds) : 'Connecting...'}</div>
                  <div className="mt-6 flex justify-center gap-3">
                    <Button variant="secondary" onClick={toggleMute}><MicOff className="h-4 w-4" /></Button>
                    <Button variant="secondary" onClick={toggleHold}><PauseCircle className="h-4 w-4" /></Button>
                    <Button variant="danger" onClick={() => { endCall(notes); setNotes(''); }}><PhoneOff className="h-4 w-4" /></Button>
                  </div>
                  <Input className="mt-6" placeholder="Add call note before ending" value={notes} onChange={(e) => setNotes(e.target.value)} />
                </motion.div>
              ) : (
                <div className="rounded-[32px] border border-dashed border-line p-12 text-center text-muted">No active call. Start one from the dial pad or simulate an incoming call.</div>
              )}
            </Card>

            <Card className="p-5">
              <h3 className="text-xl font-semibold">Demo actions</h3>
              <div className="mt-4 grid gap-3 md:grid-cols-2">
                <Button
                  variant="secondary"
                  onClick={() => {
                    if (!user) return;
                    simulateIncoming({ tenantId: user.tenantId, agentId: user.id, phone: '+1 212 555 0146', contactName: 'Michael Ross' });
                    setToast({ message: 'Incoming call simulated', type: 'info' });
                  }}
                >
                  Simulate incoming call
                </Button>
                <Button
                  variant="secondary"
                  onClick={() => {
                    setDial('+44 20 7946 0120');
                    setToast({ message: 'Demo number added to dial pad', type: 'info' });
                  }}
                >
                  Load sample number
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </AppShell>
    </AuthGuard>
  );
}
