import type { AppointmentStatus } from '@/types/domain';

/**
 * Permitted appointment status transitions.
 *
 * Shared by the mock repository (which enforces them before writing) and the portal UI (which
 * only offers valid actions). Production must enforce the same rules in a trusted server path.
 */
export const ALLOWED_TRANSITIONS: Record<
  AppointmentStatus,
  ReadonlyArray<AppointmentStatus>
> = {
  requested: ['confirmed', 'cancelled'],
  confirmed: ['completed', 'cancelled', 'no_show'],
  completed: [],
  cancelled: [],
  no_show: [],
};

export const APPOINTMENT_STATUSES: ReadonlyArray<AppointmentStatus> = [
  'requested',
  'confirmed',
  'completed',
  'cancelled',
  'no_show',
];

export function allowedNextStatuses(status: AppointmentStatus): ReadonlyArray<AppointmentStatus> {
  return ALLOWED_TRANSITIONS[status];
}
