'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { BarChart3, BookUser, LayoutDashboard, LogOut, Phone, PhoneCall, Users } from 'lucide-react';
import { ThemeToggle } from '@/components/ui/theme-toggle';
import { useAuthStore } from '@/store/auth-store';
import { Button } from '@/components/ui/button';
import { initials } from '@/lib/utils';
import { cn } from '@/lib/utils';

const adminNav = [
  { href: '/dashboard/admin', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/calling', label: 'Calling', icon: PhoneCall },
  { href: '/contacts', label: 'Contacts', icon: BookUser },
  { href: '/logs', label: 'Call Logs', icon: BarChart3 },
  { href: '/team', label: 'Agents', icon: Users },
];

const agentNav = [
  { href: '/dashboard/agent', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/calling', label: 'Calling', icon: Phone },
  { href: '/contacts', label: 'Contacts', icon: BookUser },
  { href: '/logs', label: 'Call Logs', icon: BarChart3 },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuthStore();
  const links = user?.role === 'ADMIN' ? adminNav : agentNav;

  return (
    <div className="min-h-screen bg-mesh">
      <div className="mx-auto grid min-h-screen max-w-[1600px] grid-cols-1 gap-6 p-4 lg:grid-cols-[280px_1fr] lg:p-6">
        <aside className="glass rounded-3xl border border-line/60 p-5 shadow-glass">
          <div className="mb-8 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent text-lg font-bold text-white">P</div>
            <div>
              <div className="text-lg font-semibold">PulseDesk</div>
              <div className="text-sm text-muted">Cloud calling workspace</div>
            </div>
          </div>

          <nav className="space-y-2">
            {links.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition',
                    pathname === item.href ? 'bg-accent text-white shadow-soft' : 'hover:bg-white/5'
                  )}
                >
                  <Icon className="h-5 w-5" />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-8 rounded-3xl border border-line/60 bg-card/60 p-4">
            <div className="mb-3 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent/20 font-semibold text-accent">{initials(user?.name || 'PD')}</div>
              <div>
                <div className="font-semibold">{user?.name}</div>
                <div className="text-sm text-muted">{user?.role}</div>
              </div>
            </div>
            <div className="text-xs text-muted">Demo login credentials are seeded and persisted in local storage for client presentation.</div>
          </div>
        </aside>

        <main className="space-y-6">
          <header className="glass flex items-center justify-between rounded-3xl border border-line/60 p-4 shadow-glass">
            <div>
              <div className="text-sm text-muted">Welcome back</div>
              <h1 className="text-2xl font-semibold">{pathname.includes('admin') ? 'Admin Command Center' : pathname.includes('agent') ? 'Agent Workspace' : 'PulseDesk Operations'}</h1>
            </div>
            <div className="flex items-center gap-3">
              <ThemeToggle />
              <Button
                variant="secondary"
                onClick={() => {
                  logout();
                  router.push('/login');
                }}
                className="inline-flex items-center gap-2"
              >
                <LogOut className="h-4 w-4" />
                Logout
              </Button>
            </div>
          </header>
          {children}
        </main>
      </div>
    </div>
  );
}
