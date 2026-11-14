import { Link, useLocation, isRouteErrorResponse, useRouteError } from 'react-router-dom';
import { AlertTriangle, Compass, LockKeyhole } from 'lucide-react';
import { Container, buttonClasses } from '@/components/ui';
import { useAuth } from '@/features/auth/context';
import { ROLE_LABELS } from '@/features/auth/demoUsers';
import { useDocumentTitle } from '@/features/appointments/utils';

const PORTAL_HOME: Record<string, string> = {
  patient: '/patient/dashboard',
  psychologist: '/psychologist/dashboard',
  admin: '/admin/dashboard',
};

export function NotFoundPage() {
  useDocumentTitle('Page not found');
  return (
    <Container className="flex min-h-[60vh] flex-col items-center justify-center py-16 text-center">
      <p className="font-display text-6xl text-sage">404</p>
      <h1 className="mt-2 text-3xl">We could not find that page</h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
        The link may be out of date, or the page may have moved. You can start again from the home
        page or browse our psychologists.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link to="/" className={buttonClasses('primary', 'md')}>
          Back to home
        </Link>
        <Link to="/psychologists" className={buttonClasses('secondary', 'md')}>
          <Compass aria-hidden="true" className="size-4" />
          Browse psychologists
        </Link>
      </div>
    </Container>
  );
}

export function AccessDeniedPage() {
  useDocumentTitle('Access denied');
  const { user, signOut } = useAuth();
  const location = useLocation();

  return (
    <Container className="flex min-h-[60vh] flex-col items-center justify-center py-16 text-center">
      <span className="flex size-14 items-center justify-center rounded-full bg-sage-light text-forest">
        <LockKeyhole aria-hidden="true" className="size-6" />
      </span>
      <h1 className="mt-5 text-3xl">That area is not open to your role</h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
        {user
          ? `You are signed in as a ${ROLE_LABELS[user.role].toLowerCase()}. ${location.pathname} belongs to another role area.`
          : 'You need to be signed in with the right role to view this area.'}
      </p>
      <p className="mt-2 max-w-md text-xs leading-relaxed text-muted">
        This is a demo role boundary. In production, permissions are enforced in the database, not
        only in the browser.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        {user ? (
          <Link to={PORTAL_HOME[user.role] ?? '/'} className={buttonClasses('primary', 'md')}>
            Go to my portal
          </Link>
        ) : (
          <Link to="/login" className={buttonClasses('primary', 'md')}>
            Choose a demo role
          </Link>
        )}
        {user ? (
          <button
            type="button"
            onClick={signOut}
            className={buttonClasses('secondary', 'md')}
          >
            Sign out
          </button>
        ) : null}
        <Link to="/" className={buttonClasses('quiet', 'md')}>
          Back to home
        </Link>
      </div>
    </Container>
  );
}

/**
 * Router error boundary. Shows a calm branded message and never leaks stack traces or internal
 * details to the visitor.
 */
export function RouteErrorPage() {
  const error = useRouteError();
  useDocumentTitle('Something went wrong');

  const heading = isRouteErrorResponse(error)
    ? `${error.status} — ${error.statusText || 'Request failed'}`
    : 'Something unexpected happened';

  return (
    <Container className="flex min-h-dvh flex-col items-center justify-center bg-cream py-16 text-center">
      <span className="flex size-14 items-center justify-center rounded-full bg-danger/10 text-danger">
        <AlertTriangle aria-hidden="true" className="size-6" />
      </span>
      <h1 className="mt-5 text-3xl">{heading}</h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
        The demo could not render this page. Try going home, or reload to restore the in-browser
        demo data.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link to="/" className={buttonClasses('primary', 'md')}>
          Back to home
        </Link>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className={buttonClasses('secondary', 'md')}
        >
          Reload page
        </button>
      </div>
    </Container>
  );
}
