import { useCallback, useMemo, useState, type ReactNode } from 'react';
import type { AuthUser } from '@/types/domain';
import { AuthContext } from './context';

export function AuthProvider({ children }: { children: ReactNode }) {
  // Session state is initialized null; production should connect to
  // Supabase Auth or another auth provider. No hard-coded demo users
  // or localStorage persistence are used here.
  const [user, setUser] = useState<AuthUser | null>(null);

  const signInAs = useCallback((role: 'patient' | 'psychologist' | 'admin'): AuthUser => {
    // Stub: production role-based sign-in should use Supabase Auth.
    // Return a minimal user matching the requested role.
    return {
      id: `${role}-demo`,
      name: role,
      email: `${role}@example.invalid`,
      role,
    };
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