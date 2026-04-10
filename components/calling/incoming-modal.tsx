'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { PhoneCall, PhoneOff } from 'lucide-react';
import { useCallsStore } from '@/store/calls-store';
import { Button } from '@/components/ui/button';

export function IncomingModal() {
  const { incomingQueue, acceptIncoming, rejectIncoming } = useCallsStore();
  const incoming = incomingQueue[0];

  return (
    <AnimatePresence>
      {incoming && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
        >
          <motion.div
            initial={{ scale: 0.95, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: 20 }}
            className="glass w-full max-w-md rounded-[32px] border border-line p-8 text-center shadow-glass"
          >
            <div className="mx-auto mb-4 flex h-20 w-20 animate-pulse items-center justify-center rounded-full bg-success/20 text-success">
              <PhoneCall className="h-9 w-9" />
            </div>
            <div className="text-sm text-muted">Incoming call</div>
            <h3 className="mt-2 text-2xl font-semibold">{incoming.contactName || incoming.phone}</h3>
            <div className="mt-1 text-muted">{incoming.phone}</div>
            <div className="mt-8 grid grid-cols-2 gap-3">
              <Button variant="danger" onClick={rejectIncoming} className="py-3">
                <span className="inline-flex items-center gap-2"><PhoneOff className="h-4 w-4" /> Decline</span>
              </Button>
              <Button variant="success" onClick={acceptIncoming} className="py-3">
                <span className="inline-flex items-center gap-2"><PhoneCall className="h-4 w-4" /> Accept</span>
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
