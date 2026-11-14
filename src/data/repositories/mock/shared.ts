import { getDemoState } from '@/data/demoStore';
import { clinicProfile } from '@/data/mock/clinic';
import { generateDayAvailability, isSlotBlockingStatus } from '@/features/availability/slots';
import type { Appointment, Psychologist, Service } from '@/types/domain';

export const DEMO_MIN_NOTICE_MINUTES = 120;

export function activeAppointmentsFor(
  appointments: ReadonlyArray<Appointment>,
  psychologistId: string,
): Appointment[] {
  return appointments.filter(
    (appointment) =>
      appointment.psychologistId === psychologistId && isSlotBlockingStatus(appointment.status),
  );
}

export function findPsychologist(
  psychologistId: string,
  options: { includeInactive?: boolean } = {},
): Psychologist | null {
  const found = getDemoState().psychologists.find((item) => item.id === psychologistId) ?? null;
  if (!found) return null;
  if (!options.includeInactive && !found.isActive) return null;
  return found;
}

export function findService(serviceId: string, options: { includeInactive?: boolean } = {}): Service | null {
  const found = getDemoState().services.find((item) => item.id === serviceId) ?? null;
  if (!found) return null;
  if (!options.includeInactive && !found.isActive) return null;
  return found;
}

export function psychologistOffersService(psychologist: Psychologist, service: Service): boolean {
  return psychologist.serviceIds.includes(service.id);
}

export function buildDayAvailability(
  psychologist: Psychologist,
  service: Service,
  dateKey: string,
  now: Date = new Date(),
) {
  const state = getDemoState();
  return generateDayAvailability({
    psychologistId: psychologist.id,
    dateKey,
    rules: psychologist.availability,
    durationMinutes: service.durationMinutes,
    exceptions: state.exceptions,
    existingAppointments: activeAppointmentsFor(state.appointments, psychologist.id),
    timezone: state.clinic.timezone || clinicProfile.timezone,
    now,
    minimumNoticeMinutes: DEMO_MIN_NOTICE_MINUTES,
  });
}

export function sortByStartAsc<T extends { startsAt: string }>(items: ReadonlyArray<T>): T[] {
  return items
    .slice()
    .sort((a, b) => new Date(a.startsAt).getTime() - new Date(b.startsAt).getTime());
}

export function sortByStartDesc<T extends { startsAt: string }>(items: ReadonlyArray<T>): T[] {
  return items
    .slice()
    .sort((a, b) => new Date(b.startsAt).getTime() - new Date(a.startsAt).getTime());
}

export function createDemoId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
}

export function createBookingReference(): string {
  const suffix = Math.floor(100000 + Math.random() * 900000);
  return `MC-${suffix}`;
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}
