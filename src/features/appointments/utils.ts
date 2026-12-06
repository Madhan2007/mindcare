import { useEffect } from 'react';
import type { Appointment, AppointmentStatus } from '@/types/domain';
import { toDateKey } from '@/lib/datetime';

export function useDocumentTitle(title: string): void {
  useEffect(() => {
    const previous = document.title;
    const suffix = 'MindCare';
    document.title = title.includes(suffix) ? title : `${title} | ${suffix}`;
    return () => {
      document.title = previous;
    };
  }, [title]);
}

export const UPCOMING_STATUSES: ReadonlyArray<AppointmentStatus> = ['requested', 'confirmed'];

export function isUpcoming(appointment: Appointment, now: Date = new Date()): boolean {
  return (
    UPCOMING_STATUSES.includes(appointment.status) &&
    new Date(appointment.startsAt).getTime() >= now.getTime()
  );
}

export function splitAppointments(appointments: ReadonlyArray<Appointment>): {
  upcoming: Appointment[];
  past: Appointment[];
} {
  const upcoming: Appointment[] = [];
  const past: Appointment[] = [];
  for (const appointment of appointments) {
    if (isUpcoming(appointment)) upcoming.push(appointment);
    else past.push(appointment);
  }
  const byStartAsc = (a: Appointment, b: Appointment) =>
    new Date(a.startsAt).getTime() - new Date(b.startsAt).getTime();
  const byStartDesc = (a: Appointment, b: Appointment) =>
    new Date(b.startsAt).getTime() - new Date(a.startsAt).getTime();
  return {
    upcoming: upcoming.sort(byStartAsc),
    past: past.sort(byStartDesc),
  };
}

export function canCancel(appointment: Appointment, noticeHours: number): boolean {
  if (!UPCOMING_STATUSES.includes(appointment.status)) return false;
  const cutoff = new Date(appointment.startsAt).getTime() - noticeHours * 3_600_000;
  return Date.now() < cutoff;
}

export function canReschedule(appointment: Appointment, noticeHours: number): boolean {
  return canCancel(appointment, noticeHours);
}

/** Appointments whose clinic-local start date matches `dateKey`. */
export function appointmentsOnDate(
  appointments: ReadonlyArray<Appointment>,
  dateKey: string,
  timezone: string,
): Appointment[] {
  return appointments.filter(
    (appointment) => toDateKey(new Date(appointment.startsAt), timezone) === dateKey,
  );
}

export interface AppointmentDayGroup {
  dateKey: string;
  appointments: Appointment[];
}

/** Chronological day groups for agenda views. Cancelled records are excluded by default. */
export function groupAppointmentsByDate(
  appointments: ReadonlyArray<Appointment>,
  timezone: string,
  options: { includeCancelled?: boolean } = {},
): AppointmentDayGroup[] {
  const groups = new Map<string, Appointment[]>();
  const ordered = appointments
    .filter((appointment) => options.includeCancelled || appointment.status !== 'cancelled')
    .slice()
    .sort((a, b) => new Date(a.startsAt).getTime() - new Date(b.startsAt).getTime());

  for (const appointment of ordered) {
    const dateKey = toDateKey(new Date(appointment.startsAt), timezone);
    const bucket = groups.get(dateKey);
    if (bucket) bucket.push(appointment);
    else groups.set(dateKey, [appointment]);
  }

  return Array.from(groups.entries()).map(([dateKey, items]) => ({
    dateKey,
    appointments: items,
  }));
}
