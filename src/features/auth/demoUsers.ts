export const ROLE_LABELS: Record<'patient' | 'psychologist' | 'admin', string> = {
  patient: 'Client',
  psychologist: 'Support team',
  admin: 'MindCare admin',
};

export function isRole(value: unknown): value is 'patient' | 'psychologist' | 'admin' {
  return value === 'patient' || value === 'psychologist' || value === 'admin';
}