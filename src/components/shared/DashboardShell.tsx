import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { ChevronDown, ExternalLink, LogOut, Menu, X } from 'lucide-react';
import { cn } from '@/lib/cn';
import { Avatar, Badge, Button } from '@/components/ui';
import { useAuth } from '@/features/auth/context';
import { ROLE_LABELS } from '@/features/auth/demoUsers';
import { findNavItem, type NavItem } from '@/app/router/routes';
import { useFocusTrap } from '@/hooks/useFocusTrap';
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

/**
 * Groups navigation items by their optional `group` field, rendering a section
 * heading above each group. Items without a group render under a single default
 * group so ungrouped nav arrays keep working unchanged.
 */
function groupNavItems(nav: ReadonlyArray<NavItem>) {
  const groups: Array<{ title: string; items: Array<NavItem> }> = [];
  const ungrouped: Array<NavItem> = [];
  nav.forEach((item) => {
    if (!item.group) ungrouped.push(item);
  });

  const seen = new Set<string>();
  nav.forEach((item) => {
    if (item.group && !seen.has(item.group)) {
      seen.add(item.group);
      groups.push({ title: item.group, items: [] });
    }
  });
  nav.forEach((item) => {
    if (item.group) {
      const group = groups.find((g) => g.title === item.group);
      if (group) group.items.push(item);
    }
  });
  if (ungrouped.length) groups.unshift({ title: '', items: ungrouped });
  return groups;
}

function SidebarGroup({
  title,
  items,
  onNavigate,
}: {
  title: string;
  items: ReadonlyArray<NavItem>;
  onNavigate?: () => void;
}) {
  return (
    <section className="flex flex-col gap-1 py-1.5">
      {title ? (
        <p className="px-3 pb-1 text-[0.7rem] font-semibold tracking-[0.14em] text-muted uppercase">
          {title}
        </p>
      ) : null}
      {items.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          onClick={onNavigate}
          className={({ isActive }) =>
            cn(
              'group relative flex min-h-[44px] items-center gap-3 rounded-control px-3 py-2 text-sm transition-colors duration-fast',
              isActive
                ? 'bg-sage-light font-semibold text-forest'
                : 'font-medium text-ink/80 hover:bg-cream hover:text-forest',
            )
          }
        >
          {({ isActive }) => (
            <>
              {isActive ? (
                <span
                  aria-hidden="true"
                  className="absolute top-2 bottom-2 left-0 w-1 rounded-r-full bg-forest"
                />
              ) : null}
              <item.icon aria-hidden="true" className="size-4 shrink-0" />
              <span>{item.label}</span>
            </>
          )}
        </NavLink>
      ))}
    </section>
  );
}

function SidebarNav({ nav, onNavigate }: { nav: ReadonlyArray<NavItem>; onNavigate?: () => void }) {
  return (
    <nav aria-label="Portal navigation" className="flex flex-col gap-2 px-3">
      {groupNavItems(nav).map((group) => (
        <SidebarGroup
          key={group.title || 'default'}
          title={group.title}
          items={group.items}
          onNavigate={onNavigate}
        />
      ))}
    </nav>
  );
}

export function DashboardShell({ nav, areaLabel, tone, children }: DashboardShellProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);
  const profileContainerRef = useRef<HTMLDivElement>(null);
  const profileTriggerRef = useRef<HTMLButtonElement>(null);
  const profileMenuRef = useRef<HTMLDivElement>(null);
  const { user, signOut } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const current = findNavItem(nav, location.pathname);

  useFocusTrap({
    open: drawerOpen,
    containerRef: drawerRef,
    onEscape: () => setDrawerOpen(false),
  });

  useEffect(() => {
    if (!drawerOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [drawerOpen]);

  useEffect(() => {
    if (!profileMenuOpen) return;

    const firstItem = profileMenuRef.current?.querySelector<HTMLElement>('[role="menuitem"]');
    firstItem?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setProfileMenuOpen(false);
        profileTriggerRef.current?.focus();
      }
    };

    const onPointerDown = (event: MouseEvent) => {
      if (
        profileContainerRef.current &&
        !profileContainerRef.current.contains(event.target as Node)
      ) {
        setProfileMenuOpen(false);
      }
    };

    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onPointerDown);
    };
  }, [profileMenuOpen]);

  const handleSignOut = () => {
    setProfileMenuOpen(false);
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
          <p className="text-[0.7rem] font-semibold tracking-[0.16em] text-muted uppercase">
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
            className="absolute inset-0 bg-forest-deep/40 backdrop-blur-[1px] animate-fade"
            onClick={() => setDrawerOpen(false)}
          />
          <div
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-label={`${areaLabel} navigation`}
            tabIndex={-1}
            className="relative flex h-full w-[84%] max-w-xs flex-col bg-paper shadow-lift animate-fade focus:outline-none"
          >
            <div className={cn('h-1 w-full', toneBar[tone])} />
            <div className="flex items-center justify-between px-4 py-4">
              <Wordmark compact />
              <button
                type="button"
                aria-label="Close menu"
                className="inline-flex size-11 items-center justify-center rounded-full text-muted transition-colors hover:bg-cream hover:text-forest"
                onClick={() => setDrawerOpen(false)}
              >
                <X aria-hidden="true" className="size-5" />
              </button>
            </div>
            <p className="px-5 text-[0.7rem] font-semibold tracking-[0.16em] text-muted uppercase">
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
              type="button"
              className="inline-flex size-11 items-center justify-center rounded-control border border-border bg-paper text-forest transition-colors hover:bg-sage-light/60 lg:hidden"
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              onClick={() => setDrawerOpen(true)}
            >
              <Menu aria-hidden="true" className="size-5" />
            </button>
            <div className="min-w-0 flex-1">
              <p className="text-[0.7rem] font-semibold tracking-[0.14em] text-muted uppercase">
                {areaLabel}
              </p>
              <h2 className="truncate font-sans text-lg font-semibold tracking-tight text-forest">
                {current?.label ?? 'Overview'}
              </h2>
            </div>

            <div ref={profileContainerRef} className="relative">
              <button
                ref={profileTriggerRef}
                type="button"
                aria-haspopup="menu"
                aria-expanded={profileMenuOpen}
                aria-label="Profile menu"
                className="flex min-h-[44px] items-center gap-2 rounded-full border border-border bg-paper py-1 pr-3 pl-1 transition-colors duration-fast hover:border-sage hover:bg-sage-light/60"
                onClick={() => setProfileMenuOpen((open) => !open)}
              >
                <Avatar name={user?.name ?? 'Demo user'} size="sm" className="size-8 text-xs" />
                <span className="max-w-28 truncate text-xs font-medium text-forest">
                  {user?.name ?? 'Demo'}
                </span>
                <ChevronDown
                  aria-hidden="true"
                  className={cn(
                    'size-3.5 shrink-0 text-muted transition-transform duration-fast',
                    profileMenuOpen && 'rotate-180',
                  )}
                />
              </button>
              {profileMenuOpen ? (
                <div
                  ref={profileMenuRef}
                  role="menu"
                  aria-label="User actions"
                  className="absolute right-0 z-50 mt-2 w-60 overflow-hidden rounded-card border border-border bg-paper py-1.5 shadow-lift animate-fade"
                >
                  <div className="border-b border-border/70 px-3.5 py-2.5">
                    <p className="truncate text-sm font-semibold text-forest">
                      {user?.name ?? 'Demo user'}
                    </p>
                    <div className="mt-1 flex items-center gap-2">
                      <Badge tone="sage">
                        {user ? ROLE_LABELS[user.role] : 'Preview'}
                      </Badge>
                      <span className="text-xs text-muted">Demo session</span>
                    </div>
                  </div>
                  <Link
                    to="/"
                    role="menuitem"
                    className="flex min-h-[44px] items-center gap-2.5 px-3.5 py-2 text-sm text-ink/85 transition-colors hover:bg-cream hover:text-forest"
                    onClick={() => setProfileMenuOpen(false)}
                  >
                    <ExternalLink aria-hidden="true" className="size-4 shrink-0 text-sage-deep" />
                    View public site
                  </Link>
                  <button
                    role="menuitem"
                    type="button"
                    className="flex min-h-[44px] w-full items-center gap-2.5 border-t border-border/60 px-3.5 py-2 text-sm text-ink/85 transition-colors hover:bg-cream hover:text-forest"
                    onClick={handleSignOut}
                  >
                    <LogOut aria-hidden="true" className="size-4 shrink-0 text-sage-deep" />
                    Sign out
                  </button>
                </div>
              ) : null}
            </div>
          </div>
        </header>

        <div className="border-b border-sand/40 bg-sand/10 px-4 py-2 text-center text-xs text-ink/75 sm:px-6">
          Demo workspace: every record is fictional and stored only in this browser. Nothing is
          sent to MindCare or any third party.
        </div>

        <main id="main" className="flex-1 px-4 py-7 sm:px-6 lg:px-8 lg:py-9" tabIndex={-1}>
          <div className="mx-auto w-full max-w-[92rem]">{children}</div>
        </main>
      </div>
    </div>
  );
}
