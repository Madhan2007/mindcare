import type { ReactNode } from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import type { Role } from '@/types/domain';
import { useAuth } from './context';

interface RequireRoleProps {
  allow: ReadonlyArray<Role>;
  children?: ReactNode;
}

/**
 * Client route guard. This is a UX boundary only — never a security boundary.
 * Production access control must be enforced by database RLS and trusted server functions.
 */
export function RequireRole({ allow, children }: RequireRoleProps) {
  const { user } = useAuth();
  const location = useLocation();

  if (!user) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: `${location.pathname}${location.search}`, requiredRole: allow[0] }}
      />
    );
  }

  if (!allow.includes(user.role)) {
    return <Navigate to="/access-denied" replace />;
  }

  return children ?? <Outlet />;
}
