"use client";

import { create } from "zustand";
import { CallLog, LiveCall } from "@/lib/types";
import { db } from "@/lib/storage";
import { uid } from "@/lib/utils";

interface CallsStore {
  logs: CallLog[];
  liveCall: LiveCall | null;
  incomingQueue: LiveCall[];
  load: (tenantId: string) => void;
  startOutgoing: (payload: {
    tenantId: string;
    agentId: string;
    phone: string;
    contactName?: string;
    contactId?: string;
  }) => void;
  acceptIncoming: () => void;
  rejectIncoming: () => void;
  endCall: (notes?: string) => void;
  toggleMute: () => void;
  toggleHold: () => void;
  simulateIncoming: (payload: {
    tenantId: string;
    agentId: string;
    phone: string;
    contactName?: string;
  }) => void;
}

export const useCallsStore = create<CallsStore>((set, get) => ({
  logs: [],
  liveCall: null,
  incomingQueue: [],
  load: (tenantId) => {
    db.bootstrap();
    set({
      logs: db.calls
        .all()
        .filter((item) => item.tenantId === tenantId)
        .sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt)),
    });
  },
  startOutgoing: ({ tenantId, agentId, phone, contactName, contactId }) => {
    const callId = uid("call");
    set({
      liveCall: {
        id: callId,
        status: "ringing",
        phone,
        contactName,
        direction: "OUTBOUND",
        muted: false,
        hold: false,
      },
    });

    setTimeout(() => {
      const current = get().liveCall;
      if (!current || current.id !== callId || current.direction !== "OUTBOUND")
        return;
      const startedAt = Date.now();
      const calls = db.calls
        .all()
        .map((item) =>
          item.id === current.id
            ? { ...item, status: "in-progress" as const }
            : item,
        );
      db.calls.save(calls);
      set({ liveCall: { ...current, status: "in-progress", startedAt } });
    }, 1800);

    const calls = db.calls.all();
    calls.unshift({
      id: callId,
      tenantId,
      agentId,
      contactId,
      from: "Browser Agent",
      to: phone,
      direction: "OUTBOUND",
      status: "ringing",
      duration: 0,
      createdAt: new Date().toISOString(),
    });
    db.calls.save(calls);
    get().load(tenantId);
  },
  acceptIncoming: () => {
    const incoming = get().incomingQueue[0];
    if (!incoming) return;
    const calls = db.calls
      .all()
      .map((item) =>
        item.id === incoming.id
          ? { ...item, status: "in-progress" as const }
          : item,
      );
    db.calls.save(calls);
    set({
      incomingQueue: get().incomingQueue.slice(1),
      liveCall: { ...incoming, status: "in-progress", startedAt: Date.now() },
    });
  },
  rejectIncoming: () => {
    const incoming = get().incomingQueue[0];
    if (!incoming) return;
    const calls = db.calls.all();
    const existing = calls.find((item) => item.id === incoming.id);
    if (existing) {
      existing.status = "missed";
      db.calls.save(calls);
    }
    set({ incomingQueue: get().incomingQueue.slice(1) });
  },
  endCall: (notes) => {
    const call = get().liveCall;
    if (!call) return;
    const duration = call.startedAt
      ? Math.max(0, Math.floor((Date.now() - call.startedAt) / 1000))
      : 0;
    const calls = db.calls.all().map((item) =>
      item.id === call.id ||
      (item.to === call.phone &&
        item.status === "ringing" &&
        item.direction === call.direction)
        ? {
            ...item,
            status: "ended" as const,
            duration,
            notes: notes || item.notes,
            recordingUrl: "/sample-recording.wav",
          }
        : item,
    );
    db.calls.save(calls);
    const tenantId =
      calls.find((item) => item.id === call.id)?.tenantId || calls[0]?.tenantId;
    set({ liveCall: null });
    if (tenantId) get().load(tenantId);
  },
  toggleMute: () => {
    const liveCall = get().liveCall;
    if (!liveCall) return;
    set({ liveCall: { ...liveCall, muted: !liveCall.muted } });
  },
  toggleHold: () => {
    const liveCall = get().liveCall;
    if (!liveCall) return;
    set({ liveCall: { ...liveCall, hold: !liveCall.hold } });
  },
  simulateIncoming: ({ tenantId, agentId, phone, contactName }) => {
    const liveCall: LiveCall = {
      id: uid("call"),
      status: "ringing",
      phone,
      contactName,
      direction: "INBOUND",
      muted: false,
      hold: false,
    };
    const calls = db.calls.all();
    calls.unshift({
      id: liveCall.id,
      tenantId,
      agentId,
      from: phone,
      to: "Browser Agent",
      direction: "INBOUND",
      status: "ringing",
      duration: 0,
      createdAt: new Date().toISOString(),
    });
    db.calls.save(calls);
    set({ incomingQueue: [...get().incomingQueue, liveCall] });
    get().load(tenantId);
  },
}));
