import { describe, expect, it } from 'vitest';
import type { AvailabilityException, AvailabilityRule } from '@/types/domain';
import { clinicWallTimeToUtc } from '@/lib/datetime';
import { generateDayAvailability, type SlotContext } from './slots';

const KOLKATA = 'Asia/Kolkata';
const DATE_KEY = '2026-11-16'; // Monday

const mondayRule = (startTime = '10:00', endTime = '13:00'): AvailabilityRule => ({
  id: 'rule-1',
  weekday: 1,
  startTime,
  endTime,
});

function buildContext(overrides: Partial<SlotContext> = {}): SlotContext {
  return {
    psychologistId: 'psy-demo',
    dateKey: DATE_KEY,
    rules: [mondayRule()],
    durationMinutes: 50,
    exceptions: [],
    existingAppointments: [],
    timezone: KOLKATA,
    now: clinicWallTimeToUtc(DATE_KEY, '00:00', KOLKATA),
    minimumNoticeMinutes: 0,
    ...overrides,
  };
}

describe('generateDayAvailability', () => {
  it('generates 30-minute starts that fit the window and service duration', () => {
    const day = generateDayAvailability(buildContext());
    expect(day.isClinicClosed).toBe(false);
    expect(day.slots.map((slot) => slot.label)).toEqual([
      '10:00',
      '10:30',
      '11:00',
      '11:30',
      '12:00',
    ]);
    expect(day.slots.every((slot) => slot.isAvailable)).toBe(true);
  });

  it('marks slots inside the minimum notice window as unavailable', () => {
    const now = clinicWallTimeToUtc(DATE_KEY, '09:30', KOLKATA);
    const day = generateDayAvailability(
      buildContext({ now, minimumNoticeMinutes: 120 }),
    );
    const availability = day.slots.map((slot) => [slot.label, slot.isAvailable]);
    expect(availability).toEqual([
      ['10:00', false],
      ['10:30', false],
      ['11:00', false],
      ['11:30', true],
      ['12:00', true],
    ]);
    expect(day.slots[0]?.unavailableReason).toMatch(/at least 2 hours/);
  });

  it('blocks slots that overlap an existing appointment', () => {
    const startsAt = clinicWallTimeToUtc(DATE_KEY, '10:00', KOLKATA);
    const day = generateDayAvailability(
      buildContext({
        existingAppointments: [
          {
            startsAt: startsAt.toISOString(),
            endsAt: new Date(startsAt.getTime() + 50 * 60_000).toISOString(),
          },
        ],
      }),
    );
    const blocked = day.slots.filter((slot) => !slot.isAvailable).map((slot) => slot.label);
    expect(blocked).toEqual(['10:00', '10:30']);
    expect(day.slots.find((slot) => slot.label === '10:00')?.unavailableReason).toMatch(
      /already taken/,
    );
  });

  it('respects a break exception for the psychologist', () => {
    const exception: AvailabilityException = {
      id: 'exc-break',
      psychologistId: 'psy-demo',
      dateKey: DATE_KEY,
      type: 'break',
      reason: 'Supervision',
      startTime: '11:00',
      endTime: '12:00',
    };
    const day = generateDayAvailability(buildContext({ exceptions: [exception] }));
    expect(day.slots.find((slot) => slot.label === '10:00')?.isAvailable).toBe(true);
    expect(day.slots.find((slot) => slot.label === '11:00')?.isAvailable).toBe(false);
    // A slot starting exactly when the break ends is available again.
    expect(day.slots.find((slot) => slot.label === '12:00')?.isAvailable).toBe(true);
  });

  it('closes the whole day for a clinic-wide closure', () => {
    const exception: AvailabilityException = {
      id: 'exc-closed',
      psychologistId: null,
      dateKey: DATE_KEY,
      type: 'clinic_closed',
      reason: 'Staff training',
    };
    const day = generateDayAvailability(buildContext({ exceptions: [exception] }));
    expect(day.isClinicClosed).toBe(true);
    expect(day.slots).toHaveLength(0);
    expect(day.note).toBe('Staff training');
  });

  it('reports a closed day when the psychologist has no rule for that weekday', () => {
    const day = generateDayAvailability(
      buildContext({
        rules: [{ id: 'rule-2', weekday: 2, startTime: '10:00', endTime: '13:00' }],
      }),
    );
    expect(day.isClinicClosed).toBe(true);
    expect(day.slots).toHaveLength(0);
  });

  it('ignores a break that belongs to another psychologist', () => {
    const exception: AvailabilityException = {
      id: 'exc-other',
      psychologistId: 'psy-other',
      dateKey: DATE_KEY,
      type: 'break',
      reason: 'Not this clinician',
      startTime: '10:00',
      endTime: '13:00',
    };
    const day = generateDayAvailability(buildContext({ exceptions: [exception] }));
    expect(day.slots.every((slot) => slot.isAvailable)).toBe(true);
  });
});
