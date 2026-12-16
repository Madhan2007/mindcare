import { useCallback, useMemo, useState, type ReactNode } from 'react';
import type { AuthUser, Role } from '@/types/domain';
import { AuthContext } from './context';

const PREVIEW_IDENTITIES: Record<Role, AuthUser> = {
  patient: {
    id: 'pat-meera-iyer',
    name: 'Meera Iyer',
    email: 'meera.iyer@example.invalid',
    role: 'patient',
  },
  psychologist: {
    id: 'psy-ananya-rao',
    name: 'Ananya Rao',
    email: 'ananya.rao@example.invalid',
    role: 'psychologist',
    psychologistId: 'psy-ananya-rao',
  },
  admin: {
    id: 'admin-demo',
    name: 'MindCare Admin',
    email: 'admin@example.invalid',
    role: 'admin',
  },
};

/**
 * In-memory demo session provider. Initializes as `null` (no localStorage session
 * persistence); production connects to Supabase Auth with database RLS.
 */
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);

  const signInAs = useCallback((role: Role): AuthUser => {
    const nextUser = PREVIEW_IDENTITIES[role];
    setUser(nextUser);
    return nextUser;
  }, []);

  const signOut = useCallback(() => {
    setUser(null);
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
