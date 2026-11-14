import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { LogOut, Menu, X } from 'lucide-react';
import { cn } from '@/lib/cn';
import { Avatar, Button } from '@/components/ui';
import { useAuth } from '@/features/auth/context';
import { ROLE_LABELS } from '@/features/auth/demoUsers';
import { findNavItem, type NavItem } from '@/app/router/routes';
import { Wordmark } from './Wordmark';

interface DashboardShellProps {
  nav: ReadonlyArray<NavItem>;
  areaLabel: string;
  tone: 'patient' | 'psychologist' | 'admin';
  children: ReactNode;
}

const toneBar: Record<DashboardShellProps['tone'], string> = {
  patient: 'bg-sage',
  psychologist: 'bg-forest',
  admin: 'bg-sand',
};

function SidebarNav({ nav, onNavigate }: { nav: ReadonlyArray<NavItem>; onNavigate?: () => void }) {
  return (
    <nav aria-label="Portal navigation" className="flex flex-col gap-1 px-3">
      {nav.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          onClick={onNavigate}
          className={({ isActive }) =>
            cn(
              'group flex items-start gap-3 rounded-control px-3 py-2.5 text-sm transition-colors',
              isActive
                ? 'bg-sage-light font-semibold text-forest'
                : 'font-medium text-ink/75 hover:bg-cream hover:text-forest',
            )
          }
        >
          <item.icon aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
          <span>{item.label}</span>
        </NavLink>
      ))}
    </nav>
  );
}

export function DashboardShell({ nav, areaLabel, tone, children }: DashboardShellProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const { user, signOut } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const current = findNavItem(nav, location.pathname);

  useEffect(() => {
    setDrawerOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!drawerOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    drawerRef.current?.querySelector<HTMLElement>('a, button')?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setDrawerOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
      triggerRef.current?.focus();
    };
  }, [drawerOpen]);

  const handleSignOut = () => {
    signOut();
    navigate('/');
  };

  return (
    <div className="flex min-h-dvh bg-cream">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:rounded-control focus:bg-forest focus:px-4 focus:py-2 focus:text-paper"
      >
        Skip to content
      </a>

      <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 flex-col border-r border-border bg-paper lg:flex">
        <div className={cn('h-1 w-full', toneBar[tone])} />
        <div className="px-5 py-5">
          <Wordmark compact />
        </div>
        <div className="px-5">
          <p className="text-[0.65rem] font-semibold tracking-[0.16em] text-muted uppercase">
            {areaLabel}
          </p>
        </div>
        <div className="mt-4 flex-1 overflow-y-auto pb-4">
          <SidebarNav nav={nav} />
        </div>
        <div className="border-t border-border p-4">
          <div className="mb-3 flex items-center gap-2.5">
            <Avatar name={user?.name ?? 'Demo user'} size="sm" />
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-forest">{user?.name}</p>
              <p className="truncate text-xs text-muted">
                {user ? ROLE_LABELS[user.role] : 'Not signed in'}
              </p>
            </div>
          </div>
          <Button variant="quiet" size="sm" className="w-full justify-start" onClick={handleSignOut}>
            <LogOut aria-hidden="true" className="size-4" />
            Sign out
          </Button>
        </div>
      </aside>

      {drawerOpen ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Close menu"
            tabIndex={-1}
            className="absolute inset-0 bg-forest-deep/40"
            onClick={() => setDrawerOpen(false)}
          />
          <div
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-label={`${areaLabel} navigation`}
            className="relative flex h-full w-[84%] max-w-xs flex-col bg-paper shadow-lift animate-fade"
          >
            <div className={cn('h-1 w-full', toneBar[tone])} />
            <div className="flex items-center justify-between px-4 py-4">
              <Wordmark compact />
              <button
                type="button"
                aria-label="Close menu"
                className="rounded-full p-2 text-muted hover:bg-cream hover:text-forest"
                onClick={() => setDrawerOpen(false)}
              >
                <X aria-hidden="true" className="size-5" />
              </button>
            </div>
            <p className="px-5 text-[0.65rem] font-semibold tracking-[0.16em] text-muted uppercase">
              {areaLabel}
            </p>
            <div className="mt-4 flex-1 overflow-y-auto">
              <SidebarNav nav={nav} onNavigate={() => setDrawerOpen(false)} />
            </div>
            <div className="border-t border-border p-4">
              <Button variant="secondary" size="sm" className="w-full" onClick={handleSignOut}>
                <LogOut aria-hidden="true" className="size-4" />
                Sign out
              </Button>
            </div>
          </div>
        </div>
      ) : null}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 border-b border-border bg-cream/92 backdrop-blur">
          <div className="flex h-16 items-center gap-3 px-4 sm:px-6 lg:px-8">
            <button
              ref={triggerRef}
              type="button"
              className="inline-flex size-10 items-center justify-center rounded-control border border-border bg-paper text-forest lg:hidden"
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              onClick={() => setDrawerOpen(true)}
            >
              <Menu aria-hidden="true" className="size-5" />
            </button>
            <div className="min-w-0 flex-1">
              <p className="text-[0.65rem] font-semibold tracking-[0.16em] text-muted uppercase">
                {areaLabel}
              </p>
              <p className="truncate text-lg font-semibold tracking-tight text-forest">
                {current?.label ?? 'Overview'}
              </p>
            </div>
            <Link
              to="/"
              className="hidden rounded-full px-3 py-1.5 text-xs font-medium text-muted transition-colors hover:bg-sage-light hover:text-forest sm:inline-flex"
            >
              View public site
            </Link>
            <div className="flex items-center gap-2 rounded-full border border-border bg-paper py-1 pr-3 pl-1">
              <Avatar name={user?.name ?? 'Demo user'} size="sm" className="size-8 text-xs" />
              <span className="max-w-28 truncate text-xs font-medium text-forest">
                {user?.name ?? 'Demo'}
              </span>
            </div>
          </div>
        </header>

        <div className="border-b border-sand/40 bg-sand/10 px-4 py-2 text-center text-xs text-ink/70 sm:px-6">
          Demo workspace — every record is fictional and stored only in this browser. Nothing is
          sent to a clinic.
        </div>

        <main id="main" className="flex-1 px-4 py-7 sm:px-6 lg:px-8 lg:py-9">
          <div className="mx-auto w-full max-w-[86rem]">{children}</div>
        </main>
      </div>
    </div>
  );
}
