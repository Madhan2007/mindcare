import {
  addMinutes,
  clinicWallTimeToUtc,
  formatTime,
  minutesSinceMidnight,
  timeFromMinutes,
  toDateKey,
  weekdayIndexForDateKey,
} from '@/lib/datetime';
import type {
  AvailabilityException,
  AvailabilityRule,
  DayAvailability,
  TimeSlot,
  Weekday,
} from '@/types/domain';

export const SLOT_STEP_MINUTES = 30;
export const DEFAULT_MIN_NOTICE_MINUTES = 120;
export const MAX_ADVANCE_DAYS = 30;

/** Statuses that hold a slot. Cancelled / completed / no-show appointments free their slot. */
export const SLOT_BLOCKING_STATUSES = ['requested', 'confirmed'] as const;

export interface SlotContext {
  psychologistId: string;
  dateKey: string;
  rules: ReadonlyArray<AvailabilityRule>;
  durationMinutes: number;
  exceptions: ReadonlyArray<AvailabilityException>;
  /** Only active (requested/confirmed) appointments should be passed in. */
  existingAppointments: ReadonlyArray<{ startsAt: string; endsAt: string }>;
  timezone: string;
  now: Date;
  minimumNoticeMinutes?: number;
}

export function isSlotBlockingStatus(status: string): boolean {
  return (SLOT_BLOCKING_STATUSES as ReadonlyArray<string>).includes(status);
}

function toTimeLabel(start: Date, timezone: string): string {
  return formatTime(start, timezone);
}

/**
 * Deterministic slot generation for one psychologist, one day.
 *
 * Availability display is advisory. The appointment repository re-runs this logic before
 * accepting a request, mirroring the server-side re-check required in production.
 */
export function generateDayAvailability(context: SlotContext): DayAvailability {
  const {
    psychologistId,
    dateKey,
    rules,
    durationMinutes,
    exceptions,
    existingAppointments,
    timezone,
    now,
  } = context;
  const minimumNoticeMinutes = context.minimumNoticeMinutes ?? DEFAULT_MIN_NOTICE_MINUTES;

  const clinicClosedException = exceptions.find(
    (exception) =>
      exception.psychologistId === null &&
      exception.type === 'clinic_closed' &&
      exception.dateKey === dateKey,
  );

  if (clinicClosedException) {
    return {
      dateKey,
      slots: [],
      isClinicClosed: true,
      note: clinicClosedException.reason,
    };
  }

  const weekday = weekdayIndexForDateKey(dateKey) as Weekday;
  const dayRules = rules
    .filter((rule) => rule.weekday === weekday)
    .slice()
    .sort((a, b) => a.startTime.localeCompare(b.startTime));

  if (dayRules.length === 0) {
    return {
      dateKey,
      slots: [],
      isClinicClosed: true,
      note: 'No clinic hours for this psychologist on this day.',
    };
  }

  const dayExceptions = exceptions.filter(
    (exception) =>
      exception.dateKey === dateKey &&
      exception.type !== 'clinic_closed' &&
      (exception.psychologistId === null || exception.psychologistId === psychologistId),
  );

  const blockedWindows = dayExceptions
    .filter((exception) => exception.startTime && exception.endTime)
    .map((exception) => ({
      start: clinicWallTimeToUtc(dateKey, exception.startTime ?? '00:00', timezone),
      end: clinicWallTimeToUtc(dateKey, exception.endTime ?? '23:59', timezone),
      reason: exception.reason,
    }));

  const bookedWindows = existingAppointments.map((appointment) => ({
    start: new Date(appointment.startsAt),
    end: new Date(appointment.endsAt),
    reason: 'Already booked',
  }));

  const noticeLimit = new Date(now.getTime() + minimumNoticeMinutes * 60_000);
  const slots = new Map<string, TimeSlot>();

  for (const rule of dayRules) {
    const ruleStart = minutesSinceMidnight(rule.startTime);
    const ruleEnd = minutesSinceMidnight(rule.endTime);

    for (let minute = ruleStart; minute + durationMinutes <= ruleEnd; minute += SLOT_STEP_MINUTES) {
      const start = clinicWallTimeToUtc(dateKey, timeFromMinutes(minute), timezone);
      if (toDateKey(start, timezone) !== dateKey) continue;
      const end = addMinutes(start, durationMinutes);
      const key = start.toISOString();

      let unavailableReason: string | undefined;
      if (start.getTime() < noticeLimit.getTime()) {
        unavailableReason =
          start.getTime() < now.getTime()
            ? 'This time has already passed.'
            : `Too soon to request — please choose a time at least ${Math.round(minimumNoticeMinutes / 60)} hours from now.`;
      }

      if (!unavailableReason) {
        const conflict = [...blockedWindows, ...bookedWindows].find(
          (window) => start < window.end && end > window.start,
        );
        if (conflict) {
          unavailableReason =
            conflict.reason === 'Already booked'
              ? 'This time is already taken.'
              : 'The psychologist is unavailable at this time.';
        }
      }

      const existing = slots.get(key);
      if (existing && (existing.isAvailable || unavailableReason)) continue;

      slots.set(key, {
        start: key,
        end: end.toISOString(),
        label: toTimeLabel(start, timezone),
        isAvailable: unavailableReason === undefined,
        unavailableReason,
      });
    }
  }

  const ordered = Array.from(slots.values()).sort(
    (a, b) => new Date(a.start).getTime() - new Date(b.start).getTime(),
  );

  const allUnavailable = ordered.length > 0 && ordered.every((slot) => !slot.isAvailable);

  return {
    dateKey,
    slots: ordered,
    isClinicClosed: ordered.length === 0,
    note:
      ordered.length === 0
        ? 'No appointment times are configured for this day.'
        : allUnavailable
          ? 'This day is fully booked or has passed. Try another date.'
          : undefined,
  };
}

/** First date (within the booking window) with at least one available slot. */
export function findNextAvailableDate(
  context: Omit<SlotContext, 'dateKey'>,
  fromDateKey: string,
  searchDays = MAX_ADVANCE_DAYS,
): string | null {
  for (let offset = 0; offset < searchDays; offset += 1) {
    const dateKey = shiftDateKey(fromDateKey, offset);
    const day = generateDayAvailability({ ...context, dateKey });
    if (day.slots.some((slot) => slot.isAvailable)) return dateKey;
  }
  return null;
}

export function shiftDateKey(dateKey: string, days: number): string {
  const [year, month, day] = dateKey.split('-').map(Number) as [number, number, number];
  return new Date(Date.UTC(year, month - 1, day + days)).toISOString().slice(0, 10);
}

export function countAvailableSlots(day: DayAvailability): number {
  return day.slots.filter((slot) => slot.isAvailable).length;
}
