import { useEffect, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { m } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { cn } from '@/lib/cn';
import { buttonClasses } from '@/components/ui/Button';
import { useAuth } from '@/features/auth/context';
import { ROLE_LABELS } from '@/features/auth/demoUsers';
import { publicNav } from '@/app/router/routes';
import { useFocusTrap } from '@/hooks/useFocusTrap';
import { Wordmark } from './Wordmark';

const PORTAL_HOME: Record<string, string> = {
  patient: '/patient/dashboard',
  psychologist: '/psychologist/dashboard',
  admin: '/admin/dashboard',
};

export function PublicHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const { user } = useAuth();

  const reduceMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useFocusTrap({
    open,
    containerRef: panelRef,
    onEscape: () => setOpen(false),
  });

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  const portalHome = user ? PORTAL_HOME[user.role] : null;

  return (
    <header
      className={cn(
        'sticky top-0 z-40 border-b backdrop-blur-md transition-[background-color,border-color,box-shadow] duration-base',
        scrolled
          ? 'border-border bg-paper/94 shadow-soft'
          : 'border-border/60 bg-cream/86',
      )}
    >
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
                  'relative rounded-control px-3.5 py-2 text-sm font-medium transition-colors duration-fast',
                  isActive
                    ? 'text-forest'
                    : 'text-ink/75 hover:bg-sand-light/45 hover:text-forest',
                )
              }
            >
              {({ isActive }) => (
                <>
                  {isActive ? (
                    reduceMotion ? (
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 -z-10 rounded-control bg-sand-light/85"
                      />
                    ) : (
                      <m.span
                        layoutId="public-nav-pill"
                        transition={{ duration: 0.22, ease: [0.22, 0.61, 0.36, 1] }}
                        aria-hidden="true"
                        className="absolute inset-0 -z-10 rounded-control bg-sand-light/85"
                      />
                    )
                  ) : null}
                  {item.label}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          {user && portalHome ? (
            <Link
              to={portalHome}
              className="rounded-control px-3 py-2 text-sm font-medium text-forest transition-colors hover:bg-sand-light/60"
            >
              {ROLE_LABELS[user.role]} area
            </Link>
          ) : (
            <Link
              to="/login"
              className="rounded-control px-3 py-2 text-sm font-medium text-muted transition-colors hover:text-forest"
            >
              Sign in
            </Link>
          )}
          <Link to="/book" className={buttonClasses('primary', 'sm', 'px-4')}>
            Request a conversation
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex size-11 items-center justify-center rounded-control border border-border bg-paper text-forest transition-colors hover:bg-sage-light/50 lg:hidden"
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
            className="absolute inset-0 bg-forest-deep/35 backdrop-blur-[1px] animate-fade"
            onClick={() => setOpen(false)}
          />
          <div
            ref={panelRef}
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            tabIndex={-1}
            className="relative max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-b border-border bg-paper px-5 pt-4 pb-8 shadow-lift animate-rise focus:outline-none"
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
                      'flex min-h-[44px] items-center justify-between border-b border-border/70 py-3 text-base font-medium transition-colors',
                      isActive ? 'text-forest font-semibold' : 'text-ink/80 hover:text-forest',
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span>{item.label}</span>
                      {isActive ? (
                        <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-forest" />
                      ) : null}
                    </>
                  )}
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
                  Sign in (demo)
                </Link>
              )}
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
