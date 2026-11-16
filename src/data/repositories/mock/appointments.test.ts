import { beforeEach, describe, expect, it } from 'vitest';
import {
  appointmentRepository,
  availabilityRepository,
  clinicToday,
  resetDemoState,
} from '@/data/repositories';
import { addDaysToDateKey } from '@/lib/datetime';
import { DomainError } from '@/lib/errors';
import { mutateDemoState } from '@/data/demoStore';
import type { AppointmentRequestInput } from '@/types/domain';

const PSYCHOLOGIST = 'psy-ananya-rao';
const SERVICE = 'svc-individual';

async function findAvailableSlot(fromDateKey: string): Promise<{ start: string; dateKey: string }> {
  const dateKey = await availabilityRepository.nextAvailableDate(
    PSYCHOLOGIST,
    SERVICE,
    fromDateKey,
  );
  if (!dateKey) throw new Error('Test setup: no available date found in the demo window.');
  const day = await availabilityRepository.forDay(PSYCHOLOGIST, SERVICE, dateKey);
  const available = day.slots.filter((slot) => slot.isAvailable);
  const slot = available[available.length - 1];
  if (!slot) throw new Error('Test setup: no available slot found on the chosen date.');
  return { start: slot.start, dateKey };
}

function buildInput(startsAt: string, overrides: Partial<AppointmentRequestInput> = {}): AppointmentRequestInput {
  return {
    psychologistId: PSYCHOLOGIST,
    serviceId: SERVICE,
    startsAt,
    patient: {
      fullName: 'Test Patient',
      email: 'test.patient@example.invalid',
      phone: '+91 90000 12345',
    },
    ...overrides,
  };
}

beforeEach(() => {
  resetDemoState();
});

describe('demo appointment repository', () => {
  it('saves a requested appointment for a valid slot', async () => {
    const { start } = await findAvailableSlot(addDaysToDateKey(clinicToday(), 2));
    const result = await appointmentRepository.request(buildInput(start));

    expect(result.isDemo).toBe(true);
    expect(result.appointment.status).toBe('requested');
    expect(result.appointment.reference).toMatch(/^MC-\d{6}$/);
    expect(result.appointment.isDemo).toBe(true);

    const forPatient = await appointmentRepository.listForPatient(result.appointment.patientId);
    expect(forPatient.map((appointment) => appointment.id)).toContain(result.appointment.id);
  });

  it('prevents a second booking for the same slot', async () => {
    const { start } = await findAvailableSlot(addDaysToDateKey(clinicToday(), 2));
    await appointmentRepository.request(buildInput(start));

    await expect(
      appointmentRepository.request(
        buildInput(start, {
          patient: {
            fullName: 'Another Patient',
            email: 'another.patient@example.invalid',
            phone: '+91 90000 54321',
          },
        }),
      ),
    ).rejects.toMatchObject({ code: 'SLOT_UNAVAILABLE' });
  });

  it('validates contact details before writing', async () => {
    const { start } = await findAvailableSlot(addDaysToDateKey(clinicToday(), 2));
    await expect(
      appointmentRepository.request(
        buildInput(start, {
          patient: { fullName: 'Test Patient', email: 'not-an-email', phone: '+91 90000 12345' },
        }),
      ),
    ).rejects.toMatchObject({ code: 'VALIDATION_ERROR' });
  });

  it('rejects a service the psychologist does not offer', async () => {
    const { start } = await findAvailableSlot(addDaysToDateKey(clinicToday(), 2));
    await expect(
      appointmentRepository.request(
        buildInput(start, { serviceId: 'svc-couples' }),
      ),
    ).rejects.toMatchObject({ code: 'SERVICE_INACTIVE' });
  });

  it('enforces allowed status transitions', async () => {
    const { start } = await findAvailableSlot(addDaysToDateKey(clinicToday(), 2));
    const { appointment } = await appointmentRepository.request(buildInput(start));

    // requested → completed is not an allowed transition.
    await expect(
      appointmentRepository.updateStatus(appointment.id, 'completed'),
    ).rejects.toMatchObject({ code: 'VALIDATION_ERROR' });

    const confirmed = await appointmentRepository.updateStatus(appointment.id, 'confirmed');
    expect(confirmed.status).toBe('confirmed');

    // A future visit cannot be completed or marked no-show yet.
    await expect(
      appointmentRepository.updateStatus(appointment.id, 'completed'),
    ).rejects.toMatchObject({ code: 'VALIDATION_ERROR' });

    const cancelled = await appointmentRepository.updateStatus(appointment.id, 'cancelled');
    expect(cancelled.status).toBe('cancelled');

    // Cancelled appointments are terminal.
    await expect(
      appointmentRepository.updateStatus(appointment.id, 'completed'),
    ).rejects.toBeInstanceOf(DomainError);
  });

  it('completes a confirmed appointment once it has started', async () => {
    const { start } = await findAvailableSlot(addDaysToDateKey(clinicToday(), 2));
    const { appointment } = await appointmentRepository.request(buildInput(start));
    await appointmentRepository.updateStatus(appointment.id, 'confirmed');

    mutateDemoState((state) => {
      const entry = state.appointments.find((item) => item.id === appointment.id);
      if (!entry) return;
      entry.startsAt = new Date(Date.now() - 60 * 60 * 1000).toISOString();
      entry.endsAt = new Date(Date.now() - 10 * 60 * 1000).toISOString();
    });

    const completed = await appointmentRepository.updateStatus(appointment.id, 'completed');
    expect(completed.status).toBe('completed');
  });

  it('reschedules into a free slot and rejects an occupied one', async () => {
    const first = await findAvailableSlot(addDaysToDateKey(clinicToday(), 2));
    const { appointment: moving } = await appointmentRepository.request(buildInput(first.start));

    const second = await findAvailableSlot(addDaysToDateKey(first.dateKey, 1));
    const { appointment: blocking } = await appointmentRepository.request(buildInput(second.start));

    await expect(
      appointmentRepository.reschedule(moving.id, second.start),
    ).rejects.toMatchObject({ code: 'SLOT_UNAVAILABLE' });

    const third = await findAvailableSlot(addDaysToDateKey(second.dateKey, 1));
    const moved = await appointmentRepository.reschedule(moving.id, third.start);
    expect(moved.startsAt).toBe(third.start);
    expect(moved.id).toBe(moving.id);

    // The blocking appointment is untouched.
    const stillThere = await appointmentRepository.getById(blocking.id);
    expect(stillThere?.startsAt).toBe(second.start);
  });

  it('scopes patient lists to the owning patient only', async () => {
    const meeraAppointments = await appointmentRepository.listForPatient('pat-meera-iyer');
    expect(meeraAppointments.length).toBeGreaterThan(0);
    expect(meeraAppointments.every((appointment) => appointment.patientId === 'pat-meera-iyer')).toBe(
      true,
    );

    const { start } = await findAvailableSlot(addDaysToDateKey(clinicToday(), 2));
    const { appointment } = await appointmentRepository.request(
      buildInput(start, {
        patient: {
          fullName: 'New Demo Patient',
          email: 'new.demo.patient@example.invalid',
          phone: '+91 90000 77777',
        },
      }),
    );

    const updatedMeeraList = await appointmentRepository.listForPatient('pat-meera-iyer');
    expect(updatedMeeraList.map((item) => item.id)).not.toContain(appointment.id);
  });
});
