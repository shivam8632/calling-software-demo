# PulseDesk Working Demo

A polished Next.js client demo for a cloud calling SaaS platform inspired by RingCentral, Aircall, and Dialpad.

## What works in this demo

- Login and signup
- Admin and agent dashboards
- Admin creates agents
- Contacts CRUD with local persistence
- Click-to-call from contacts
- Dial pad and outgoing call simulation
- Incoming call simulation with accept/decline modal
- Live call screen with mute, hold, end, timer
- Call notes on end call
- Call logs with audio playback
- Dark and light mode
- Toast notifications
- Recharts analytics cards

## Demo credentials

- Admin: `admin@pulsedesk.com` / `admin123`
- Agent: `agent@pulsedesk.com` / `agent123`

## Tech stack

- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Zustand
- Framer Motion
- Recharts
- Lucide Icons

## Run locally

```bash
npm install
npm run dev
```

Then open:

```bash
http://localhost:3000
```

## Notes

This is a working frontend demo intended for client presentation. It uses browser localStorage instead of a real backend, database, or Twilio integration.

For the production version, the next phase should add:

- Node.js backend
- PostgreSQL + Prisma
- JWT auth
- Twilio Voice SDK token generation
- WebSocket sync with Socket.io
- Real call logging and recordings
