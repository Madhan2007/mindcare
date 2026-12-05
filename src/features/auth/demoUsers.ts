import type { AuthUser, Role } from '@/types/domain';

/**
 * Demo identities. Clerk-managed? No — these are hard-coded demo personas so the role-based
 * shells can be reviewed without a backend. Real authentication arrives with Supabase Auth.
 */
export const DEMO_USERS: Record<Role, AuthUser> = {
  patient: {
    id: 'pat-meera-iyer',
    name: 'Meera Iyer',
    email: 'meera.iyer@example.invalid',
    role: 'patient',
    isDemo: true,
  },
  psychologist: {
    id: 'psy-ananya-rao',
    name: 'Ananya Rao',
    email: 'ananya.rao@example.invalid',
    role: 'psychologist',
    psychologistId: 'psy-ananya-rao',
    isDemo: true,
  },
  admin: {
    id: 'admin-demo',
    name: 'MindCare Admin',
    email: 'admin@example.invalid',
    role: 'admin',
    isDemo: true,
  },
};

export const ROLE_LABELS: Record<Role, string> = {
  patient: 'Client',
  psychologist: 'Support team',
  admin: 'MindCare admin',
};

export function isRole(value: unknown): value is Role {
  return value === 'patient' || value === 'psychologist' || value === 'admin';
}
