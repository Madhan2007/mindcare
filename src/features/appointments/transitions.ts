import type { Appointment, AppointmentStatus } from '@/types/domain';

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

/** Statuses that are structurally valid and can be recorded at `now`. */
export function availableStatusActions(
  appointment: Pick<Appointment, 'status' | 'startsAt'>,
  now: Date = new Date(),
): ReadonlyArray<AppointmentStatus> {
  return ALLOWED_TRANSITIONS[appointment.status].filter((next) =>
    canTransition(appointment, next, now),
  );
}

/**
 * A transition must be structurally allowed, and completion or no-show can only be recorded
 * once the appointment has started. The mock repository calls this before writing.
 */
export function canTransition(
  appointment: Pick<Appointment, 'status' | 'startsAt'>,
  next: AppointmentStatus,
  now: Date = new Date(),
): boolean {
  if (!ALLOWED_TRANSITIONS[appointment.status].includes(next)) return false;
  if (next === 'completed' || next === 'no_show') {
    return new Date(appointment.startsAt).getTime() <= now.getTime();
  }
  return true;
}
