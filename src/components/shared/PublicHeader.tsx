import { useEffect, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ArrowRight, Menu, X } from 'lucide-react';
import { cn } from '@/lib/cn';
import { buttonClasses } from '@/components/ui/Button';
import { useAuth } from '@/features/auth/context';
import { ROLE_LABELS } from '@/features/auth/demoUsers';
import { publicNav } from '@/app/router/routes';
import { Wordmark } from './Wordmark';

const PORTAL_HOME: Record<string, string> = {
  patient: '/patient/dashboard',
  psychologist: '/psychologist/dashboard',
  admin: '/admin/dashboard',
};

export function PublicHeader() {
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const { user } = useAuth();

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTarget = panelRef.current?.querySelector<HTMLElement>('a, button');
    focusTarget?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      triggerRef.current?.focus();
    };
  }, [open]);

  const portalHome = user ? PORTAL_HOME[user.role] : null;

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-cream/88 backdrop-blur-md">
      <div className="mx-auto flex h-18 w-full max-w-[78rem] items-center justify-between gap-4 px-5 sm:px-7 lg:px-10">
        <Wordmark />

        <nav aria-label="Main navigation" className="hidden items-center gap-0.5 lg:flex">
          {publicNav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                cn(
                  'rounded-full px-3 py-2 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-sand-light/80 text-forest'
                    : 'text-ink/75 hover:bg-sand-light/50 hover:text-forest',
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          {user && portalHome ? (
            <Link
              to={portalHome}
              className="rounded-full px-3 py-2 text-sm font-medium text-forest hover:bg-sand-light/60"
            >
              {ROLE_LABELS[user.role]} area
            </Link>
          ) : (
            <Link
              to="/login"
              className="rounded-full px-3 py-2 text-sm font-medium text-muted transition-colors hover:text-forest"
            >
              Sign in
            </Link>
          )}
          <Link to="/book" className={buttonClasses('primary', 'sm', 'px-4')}>
            Request a conversation
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>

        <button
          ref={triggerRef}
          type="button"
          className="inline-flex size-11 items-center justify-center rounded-control border border-border bg-paper text-forest lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? (
            <X aria-hidden="true" className="size-5" />
          ) : (
            <Menu aria-hidden="true" className="size-5" />
          )}
        </button>
      </div>

      {open ? (
        <div className="fixed inset-x-0 top-18 bottom-0 z-40 lg:hidden">
          <button
            type="button"
            aria-label="Close menu"
            tabIndex={-1}
            className="absolute inset-0 bg-forest-deep/30"
            onClick={() => setOpen(false)}
          />
          <div
            ref={panelRef}
            id="mobile-navigation"
            className="relative max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-b border-border bg-paper px-5 pt-4 pb-8 shadow-lift animate-fade"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col">
              {publicNav.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      'flex items-center justify-between border-b border-border/70 py-3.5 text-base font-medium',
                      isActive ? 'text-forest' : 'text-ink/80',
                    )
                  }
                >
                  {item.label}
                  <ArrowRight aria-hidden="true" className="size-4 text-sage" />
                </NavLink>
              ))}
            </nav>
            <div className="mt-6 flex flex-col gap-3">
              <Link
                to="/book"
                onClick={() => setOpen(false)}
                className={buttonClasses('primary', 'md', 'w-full')}
              >
                Request a conversation
              </Link>
              <Link
                to="/contact"
                onClick={() => setOpen(false)}
                className={buttonClasses('secondary', 'md', 'w-full')}
              >
                Contact MindCare
              </Link>
              {user && portalHome ? (
                <Link
                  to={portalHome}
                  onClick={() => setOpen(false)}
                  className={buttonClasses('quiet', 'md', 'w-full')}
                >
                  Go to {ROLE_LABELS[user.role]} area
                </Link>
              ) : (
                <Link
                  to="/login"
                  onClick={() => setOpen(false)}
                  className={buttonClasses('quiet', 'md', 'w-full')}
                >
                  Demo sign in
                </Link>
              )}
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
