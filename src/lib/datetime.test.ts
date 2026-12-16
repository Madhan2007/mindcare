import { describe, expect, it } from 'vitest';
import {
  addDaysToDateKey,
  clinicWallTimeToUtc,
  formatDateLong,
  formatDuration,
  formatTime,
  formatTimezoneShort,
  isValidDateKey,
  minutesSinceMidnight,
  timeFromMinutes,
  toClinicTime,
  toDateKey,
  weekdayIndexForDateKey,
} from './datetime';

const KOLKATA = 'Asia/Kolkata';

describe('clinicWallTimeToUtc', () => {
  it('converts a Kolkata wall-clock time to UTC', () => {
    expect(clinicWallTimeToUtc('2026-11-16', '10:00', KOLKATA).toISOString()).toBe(
      '2026-11-16T04:30:00.000Z',
    );
  });

  it('handles a daylight-saving zone in summer and winter', () => {
    expect(clinicWallTimeToUtc('2026-03-08', '10:00', 'America/New_York').toISOString()).toBe(
      '2026-03-08T14:00:00.000Z',
    );
    expect(clinicWallTimeToUtc('2026-01-15', '10:00', 'America/New_York').toISOString()).toBe(
      '2026-01-15T15:00:00.000Z',
    );
  });

  it('rejects invalid date keys and times', () => {
    expect(() => clinicWallTimeToUtc('2026-02-30', '10:00', KOLKATA)).toThrow(/Invalid date key/);
    expect(() => clinicWallTimeToUtc('2026-11-16', '25:00', KOLKATA)).toThrow(/Invalid time/);
  });
});

describe('date keys', () => {
  it('round-trips a UTC instant across the clinic date boundary', () => {
    // 20:00 UTC is 01:30 the next day in Kolkata.
    expect(toDateKey(new Date('2026-11-16T20:00:00.000Z'), KOLKATA)).toBe('2026-11-17');
    expect(toClinicTime(new Date('2026-11-16T20:00:00.000Z'), KOLKATA)).toBe('01:30');
  });

  it('adds days without timezone drift, including month and year boundaries', () => {
    expect(addDaysToDateKey('2026-12-31', 1)).toBe('2027-01-01');
    expect(addDaysToDateKey('2026-03-01', -1)).toBe('2026-02-28');
    expect(addDaysToDateKey('2028-02-28', 1)).toBe('2028-02-29');
  });

  it('validates real calendar dates only', () => {
    expect(isValidDateKey('2026-11-16')).toBe(true);
    expect(isValidDateKey('2026-02-30')).toBe(false);
    expect(isValidDateKey('16-11-2026')).toBe(false);
  });

  it('returns a stable weekday index', () => {
    expect(weekdayIndexForDateKey('2026-11-16')).toBe(1); // Monday
    expect(weekdayIndexForDateKey('2026-11-15')).toBe(0); // Sunday
  });
});

describe('time helpers', () => {
  it('converts between minutes and HH:mm', () => {
    expect(minutesSinceMidnight('09:30')).toBe(570);
    expect(timeFromMinutes(570)).toBe('09:30');
    expect(timeFromMinutes(1440)).toBe('00:00');
    expect(timeFromMinutes(-30)).toBe('23:30');
  });

  it('formats deterministic clinic labels', () => {
    const date = new Date('2026-11-16T04:30:00.000Z');
    expect(formatTime(date, KOLKATA)).toBe('10:00');
    expect(formatDateLong(date, KOLKATA)).toBe('Mon, 16 Nov 2026');
    expect(formatDuration(90)).toBe('1 hr 30 min');
    expect(formatDuration(45)).toBe('45 min');
    expect(formatTimezoneShort(date, KOLKATA)).toBe('IST');
    expect(formatTimezoneShort(date, 'UTC')).toBe('UTC');
  });
});
