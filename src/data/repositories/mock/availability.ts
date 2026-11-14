import { getDemoState, mutateDemoState, simulateLatency } from '@/data/demoStore';
import { DomainError } from '@/lib/errors';
import { addDaysToDateKey, toDateKey } from '@/lib/datetime';
import { generateDayAvailability, isSlotBlockingStatus } from '@/features/availability/slots';
import type { AvailabilityException } from '@/types/domain';
import type { AvailabilityRepository } from '../types';
import { createDemoId, findPsychologist, findService } from './shared';

export const mockAvailabilityRepository: AvailabilityRepository = {
  async forDay(psychologistId, serviceId, dateKey) {
    await simulateLatency();
    const state = getDemoState();
    const psychologist = findPsychologist(psychologistId);
    if (!psychologist) {
      throw new DomainError('PSYCHOLOGIST_UNAVAILABLE', 'That psychologist is not available.');
    }
    const service = findService(serviceId);
    if (!service) throw new DomainError('SERVICE_INACTIVE');

    return generateDayAvailability({
      psychologistId,
      dateKey,
      rules: psychologist.availability,
      durationMinutes: service.durationMinutes,
      exceptions: state.exceptions,
      existingAppointments: state.appointments.filter(
        (appointment) =>
          appointment.psychologistId === psychologistId && isSlotBlockingStatus(appointment.status),
      ),
      timezone: state.clinic.timezone,
      now: new Date(),
    });
  },

  async nextAvailableDate(psychologistId, serviceId, fromDateKey) {
    await simulateLatency();
    const state = getDemoState();
    const psychologist = findPsychologist(psychologistId);
    const service = findService(serviceId);
    if (!psychologist || !service) return null;
    const blocking = state.appointments.filter(
      (appointment) =>
        appointment.psychologistId === psychologistId && isSlotBlockingStatus(appointment.status),
    );

    for (let offset = 0; offset < 30; offset += 1) {
      const dateKey = addDaysToDateKey(fromDateKey, offset);
      const day = generateDayAvailability({
        psychologistId,
        dateKey,
        rules: psychologist.availability,
        durationMinutes: service.durationMinutes,
        exceptions: state.exceptions,
        existingAppointments: blocking,
        timezone: state.clinic.timezone,
        now: new Date(),
      });
      if (day.slots.some((slot) => slot.isAvailable)) return dateKey;
    }
    return null;
  },

  async listExceptions() {
    await simulateLatency();
    return getDemoState().exceptions;
  },

  async addException(input) {
    await simulateLatency();
    const exception: AvailabilityException = { ...input, id: createDemoId('exc') };
    mutateDemoState((state) => {
      state.exceptions.push(exception);
    });
    return exception;
  },

  async removeException(id) {
    await simulateLatency();
    mutateDemoState((state) => {
      state.exceptions = state.exceptions.filter((exception) => exception.id !== id);
    });
  },
};

/** Clinic-local today, used by pages that need a starting point for availability. */
export function clinicToday(): string {
  return toDateKey(new Date(), getDemoState().clinic.timezone);
}
