import { useCallback, useMemo, useState, type ReactNode } from 'react';
import type { AuthUser, Role } from '@/types/domain';
import { AuthContext } from './context';
import { DEMO_USERS, isRole } from './demoUsers';

const SESSION_KEY = 'mindcare.demo-session';

function readStoredSession(): AuthUser | null {
  try {
    const raw = window.localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== 'object' || parsed === null) return null;
    const role = (parsed as { role?: unknown }).role;
    return isRole(role) ? DEMO_USERS[role] : null;
  } catch {
    return null;
  }
}

/**
 * Demo-only session provider.
 * Role switching exists purely so reviewers can inspect each portal. It is NOT authentication:
 * production authorization must come from Supabase Auth plus database RLS.
 */
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(() => readStoredSession());

  const signInAs = useCallback((role: Role): AuthUser => {
    const nextUser = DEMO_USERS[role];
    setUser(nextUser);
    try {
      window.localStorage.setItem(SESSION_KEY, JSON.stringify({ role, demo: true }));
    } catch {
      // Ignore storage failures — the in-memory session still works.
    }
    return nextUser;
  }, []);

  const signOut = useCallback(() => {
    setUser(null);
    try {
      window.localStorage.removeItem(SESSION_KEY);
    } catch {
      // Ignore.
    }
  }, []);

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: user !== null,
      signInAs,
      signOut,
    }),
    [user, signInAs, signOut],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
