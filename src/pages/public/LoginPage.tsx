import { Link, useLocation, useNavigate } from 'react-router-dom';
import { BriefcaseMedical, ShieldCheck, UserRound } from 'lucide-react';
import { Badge, Card, Container, buttonClasses } from '@/components/ui';
import { useAuth } from '@/features/auth/context';
import { Reveal } from '@/components/shared/Reveal';
import { ROLE_LABELS } from '@/features/auth/demoUsers';
import { useDocumentTitle } from '@/features/appointments/utils';
import type { Role } from '@/types/domain';

const destinations: Record<Role, string> = {
  patient: '/patient/dashboard',
  psychologist: '/psychologist/dashboard',
  admin: '/admin/dashboard',
};

const roles: ReadonlyArray<{
  role: Role;
  icon: typeof UserRound;
  title: string;
  cta: string;
  description: string;
}> = [
  {
    role: 'patient',
    icon: UserRound,
    title: 'Client',
    cta: 'Continue as client',
    description: 'See your next demo conversation, history, profile and updates.',
  },
  {
    role: 'psychologist',
    icon: BriefcaseMedical,
    title: 'Support team',
    cta: 'Continue as support team',
    description: 'Review today’s schedule, assigned conversations and availability settings.',
  },
  {
    role: 'admin',
    icon: ShieldCheck,
    title: 'MindCare admin',
    cta: 'Continue as MindCare admin',
    description: 'Manage conversations, team profiles, support formats, availability and settings.',
  },
];

function readRedirect(value: unknown): string | undefined {
  if (typeof value !== 'object' || value === null) return undefined;
  const from = (value as { from?: unknown }).from;
  return typeof from === 'string' && from.startsWith('/') ? from : undefined;
}

export function LoginPage() {
  useDocumentTitle('Sign in');
  const { user, signInAs, signOut } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const redirectTo = readRedirect(location.state);

  const handleSignIn = (role: Role) => {
    signInAs(role);
    navigate(redirectTo ?? destinations[role], { replace: true });
  };

  return (
    <div className="surface-wash flex min-h-[calc(100dvh-4.5rem)] items-center py-12 sm:py-16">
      <Container>
        <div className="mx-auto w-full max-w-3xl">
          <Card padding="lg" className="sm:p-10">
            <div className="text-center">
              <Badge tone="sage">Demo access</Badge>
              <h1 className="mt-4 text-3xl leading-tight sm:text-4xl">Choose a portal to preview</h1>
              <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-muted">
                Authentication is not connected in this frontend milestone. Pick a demo identity to
                inspect the role-based experience. No password is collected, and client-side role
                switching is never a security boundary.
              </p>
            </div>

            {redirectTo ? (
              <p
                role="status"
                className="mt-6 rounded-control border border-sand/50 bg-sand/10 px-4 py-2.5 text-sm text-ink/80"
              >
                That area needs a signed-in demo role. Choose one below to continue.
              </p>
            ) : null}

            <Reveal variant="rise" once>
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {roles.map((entry) => (
                  <button
                    key={entry.role}
                    type="button"
                    onClick={() => handleSignIn(entry.role)}
                    className="group flex h-full flex-col rounded-card border border-border bg-paper p-5 text-left transition-[border-color,box-shadow,transform] duration-base hover:-translate-y-0.5 hover:border-sage hover:shadow-soft focus-visible:border-forest"
                  >
                    <span className="flex size-10 items-center justify-center rounded-full bg-sage-light text-forest transition-colors group-hover:bg-forest group-hover:text-paper">
                      <entry.icon aria-hidden="true" className="size-5" />
                    </span>
                    <span className="mt-3 text-base font-semibold text-forest">
                      {entry.cta}
                    </span>
                    <span className="mt-1.5 text-xs leading-relaxed text-muted">
                      {entry.description}
                    </span>
                    <span className="mt-auto pt-4 text-xs font-medium text-sage-deep">
                      {entry.title} portal
                    </span>
                  </button>
                ))}
              </div>
            </Reveal>

            {user ? (
              <div className="mt-8 flex flex-col items-center justify-between gap-3 rounded-control border border-border bg-cream px-4 py-3 sm:flex-row">
                <p className="text-sm text-ink/80">
                  Currently signed in as <strong className="text-forest">{user.name}</strong> (
                  {ROLE_LABELS[user.role]}).
                </p>
                <div className="flex items-center gap-2">
                  <Link
                    to={destinations[user.role]}
                    className={buttonClasses('primary', 'sm')}
                  >
                    Continue
                  </Link>
                  <button
                    type="button"
                    onClick={signOut}
                    className="rounded-control px-3 py-2 text-sm font-medium text-muted hover:bg-paper hover:text-forest"
                  >
                    Sign out
                  </button>
                </div>
              </div>
            ) : null}

            <div className="mt-8 border-t border-border/80 pt-5 text-center text-sm text-muted">
              New to MindCare?{' '}
              <Link to="/register" className="font-medium text-forest underline underline-offset-4">
                See how registration will work
              </Link>
              <span className="mx-2 text-border">·</span>
              <Link to="/book" className="font-medium text-forest underline underline-offset-4">
                Request a conversation without an account
              </Link>
            </div>
          </Card>

          <p className="mx-auto mt-6 max-w-xl text-center text-xs leading-relaxed text-muted">
            In production, sign-in is handled by Supabase Auth. Client, support-team and admin
            permissions are enforced in the database with row-level security, not by this page.
          </p>
        </div>
      </Container>
    </div>
  );
}
