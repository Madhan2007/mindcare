/**
 * Timezone-safe date helpers.
 *
 * Rules from docs/architecture.md §9:
 * - Timestamps are stored/compared as ISO UTC strings.
 * - Slots are generated and displayed in the clinic timezone (default Asia/Kolkata).
 * - Never parse locale-dependent date strings.
 *
 * The clinic timezone is configurable. Offset calculation uses Intl so the helpers stay
 * correct for zones with daylight saving time, even though India currently has none.
 */

export const CLINIC_TIMEZONE_FALLBACK = 'Asia/Kolkata';

/** `YYYY-MM-DD` key for a wall-clock date in the given timezone. */
export function toDateKey(date: Date, timeZone: string = CLINIC_TIMEZONE_FALLBACK): string {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(date);
  const read = (type: Intl.DateTimeFormatPartTypes): string =>
    parts.find((part) => part.type === type)?.value ?? '';
  return `${read('year')}-${read('month')}-${read('day')}`;
}

export function fromDateKey(dateKey: string): { year: number; month: number; day: number } {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateKey);
  if (!match) throw new Error(`Invalid date key: ${dateKey}`);
  const [, year, month, day] = match;
  return { year: Number(year), month: Number(month), day: Number(day) };
}

export function isValidDateKey(dateKey: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateKey)) return false;
  const { year, month, day } = fromDateKey(dateKey);
  const probe = new Date(Date.UTC(year, month - 1, day));
  return (
    probe.getUTCFullYear() === year && probe.getUTCMonth() === month - 1 && probe.getUTCDate() === day
  );
}

/** Offset of `timeZone` at the given instant, in milliseconds (local − UTC). */
export function getTimeZoneOffsetMs(date: Date, timeZone: string): number {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    hourCycle: 'h23',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  }).formatToParts(date);
  const read = (type: Intl.DateTimeFormatPartTypes): number =>
    Number(parts.find((part) => part.type === type)?.value ?? '0');
  const asUtc = Date.UTC(
    read('year'),
    read('month') - 1,
    read('day'),
    read('hour'),
    read('minute'),
    read('second'),
  );
  return asUtc - Math.floor(date.getTime() / 1000) * 1000;
}

/**
 * Convert a clinic wall-clock date + time (`YYYY-MM-DD`, `HH:mm`) into a UTC Date.
 * Applies the zone offset twice so DST transitions resolve predictably.
 */
export function clinicWallTimeToUtc(
  dateKey: string,
  time: string,
  timeZone: string = CLINIC_TIMEZONE_FALLBACK,
): Date {
  if (!isValidDateKey(dateKey)) throw new Error(`Invalid date key: ${dateKey}`);
  if (!/^([01]\d|2[0-3]):([0-5]\d)$/.test(time)) throw new Error(`Invalid time: ${time}`);
  const { year, month, day } = fromDateKey(dateKey);
  const [hour, minute] = time.split(':').map(Number) as [number, number];
  const utcGuess = Date.UTC(year, month - 1, day, hour, minute, 0);
  const firstOffset = getTimeZoneOffsetMs(new Date(utcGuess), timeZone);
  const secondOffset = getTimeZoneOffsetMs(new Date(utcGuess - firstOffset), timeZone);
  return new Date(utcGuess - secondOffset);
}

/** `HH:mm` wall-clock time in the clinic timezone. */
export function toClinicTime(
  date: Date,
  timeZone: string = CLINIC_TIMEZONE_FALLBACK,
): string {
  return new Intl.DateTimeFormat('en-GB', {
    timeZone,
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).format(date);
}

/** Add whole days to a date key without timezone drift. */
export function addDaysToDateKey(dateKey: string, days: number): string {
  const { year, month, day } = fromDateKey(dateKey);
  const shifted = new Date(Date.UTC(year, month - 1, day + days));
  return shifted.toISOString().slice(0, 10);
}

export function startOfClinicDay(dateKey: string, timeZone: string): Date {
  return clinicWallTimeToUtc(dateKey, '00:00', timeZone);
}

/** Human label, e.g. "Tue, 24 Nov 2026". Deterministic regardless of user locale. */
export function formatDateLong(date: Date, timeZone: string = CLINIC_TIMEZONE_FALLBACK): string {
  return new Intl.DateTimeFormat('en-GB', {
    timeZone,
    weekday: 'short',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(date);
}

export function formatDateShort(date: Date, timeZone: string = CLINIC_TIMEZONE_FALLBACK): string {
  return new Intl.DateTimeFormat('en-GB', {
    timeZone,
    day: '2-digit',
    month: 'short',
  }).format(date);
}

export function formatWeekday(date: Date, timeZone: string = CLINIC_TIMEZONE_FALLBACK): string {
  return new Intl.DateTimeFormat('en-GB', { timeZone, weekday: 'short' }).format(date);
}

/** Day-of-month, e.g. "24". Used by compact appointment date blocks. */
export function formatDayOfMonth(date: Date, timeZone: string = CLINIC_TIMEZONE_FALLBACK): string {
  return new Intl.DateTimeFormat('en-GB', { timeZone, day: '2-digit' }).format(date);
}

/** Short month, e.g. "Nov". */
export function formatMonthShort(date: Date, timeZone: string = CLINIC_TIMEZONE_FALLBACK): string {
  return new Intl.DateTimeFormat('en-GB', { timeZone, month: 'short' }).format(date);
}

export function formatTimeRange(
  start: Date,
  end: Date,
  timeZone: string = CLINIC_TIMEZONE_FALLBACK,
): string {
  const formatter = new Intl.DateTimeFormat('en-GB', {
    timeZone,
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  });
  return `${formatter.format(start)}–${formatter.format(end)}`;
}

export function formatTime(date: Date, timeZone: string = CLINIC_TIMEZONE_FALLBACK): string {
  return new Intl.DateTimeFormat('en-GB', {
    timeZone,
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).format(date);
}

/** Short timezone abbreviation for a given IANA zone, e.g. "IST" for Asia/Kolkata. */
export function formatTimezoneShort(
  date: Date,
  timeZone: string = CLINIC_TIMEZONE_FALLBACK,
): string {
  try {
    const parts = new Intl.DateTimeFormat('en-IN', {
      timeZone,
      timeZoneName: 'short',
    }).formatToParts(date);
    return parts.find((part) => part.type === 'timeZoneName')?.value ?? timeZone;
  } catch {
    return timeZone;
  }
}

export function formatDateTime(
  date: Date,
  timeZone: string = CLINIC_TIMEZONE_FALLBACK,
): string {
  return `${formatDateLong(date, timeZone)}, ${formatTime(date, timeZone)}`;
}

/** Stable weekday index (0 = Sunday) for a date key. */
export function weekdayIndexForDateKey(dateKey: string): number {
  const { year, month, day } = fromDateKey(dateKey);
  return new Date(Date.UTC(year, month - 1, day)).getUTCDay();
}

export function addMinutes(date: Date, minutes: number): Date {
  return new Date(date.getTime() + minutes * 60_000);
}

export function minutesSinceMidnight(time: string): number {
  const [hour, minute] = time.split(':').map(Number) as [number, number];
  return hour * 60 + minute;
}

export function timeFromMinutes(minutes: number): string {
  const normalized = ((minutes % 1440) + 1440) % 1440;
  const hour = Math.floor(normalized / 60);
  const minute = normalized % 60;
  return `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;
}

export function minutesBetween(start: Date, end: Date): number {
  return Math.round((end.getTime() - start.getTime()) / 60_000);
}

export function formatDuration(minutes: number): string {
  if (minutes < 60) return `${minutes} min`;
  const hours = Math.floor(minutes / 60);
  const remainder = minutes % 60;
  return remainder === 0 ? `${hours} hr` : `${hours} hr ${remainder} min`;
}

export function relativeDayLabel(date: Date, timeZone: string, now: Date = new Date()): string {
  const target = toDateKey(date, timeZone);
  const today = toDateKey(now, timeZone);
  if (target === today) return 'Today';
  if (target === addDaysToDateKey(today, 1)) return 'Tomorrow';
  if (target === addDaysToDateKey(today, -1)) return 'Yesterday';
  return formatWeekday(date, timeZone);
}

export const CLINIC_TIMEZONE_LABEL = 'IST (Asia/Kolkata)';
