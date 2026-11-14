import { getDemoState, mutateDemoState, simulateLatency } from '@/data/demoStore';
import { addMinutes, toDateKey } from '@/lib/datetime';
import { DomainError } from '@/lib/errors';
import { generateDayAvailability, isSlotBlockingStatus } from '@/features/availability/slots';
import { ALLOWED_TRANSITIONS } from '@/features/appointments/transitions';
import type {
  Appointment,
  AppointmentFilter,
  AppointmentRequestInput,
  AppointmentStatus,
  PatientProfile,
} from '@/types/domain';
import type { AppointmentRepository } from '../types';
import {
  createBookingReference,
  createDemoId,
  findPsychologist,
  findService,
  psychologistOffersService,
  sortByStartAsc,
  sortByStartDesc,
} from './shared';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^[+()\d][\d\s\-()]{6,19}$/;

function validatePatient(input: AppointmentRequestInput['patient']): void {
  if (input.fullName.trim().length < 2) {
    throw new DomainError('VALIDATION_ERROR', 'Please enter the patient’s full name.');
  }
  if (!EMAIL_PATTERN.test(input.email.trim())) {
    throw new DomainError('VALIDATION_ERROR', 'Please enter a valid email address.');
  }
  if (!PHONE_PATTERN.test(input.phone.trim())) {
    throw new DomainError('VALIDATION_ERROR', 'Please enter a valid phone number.');
  }
}

function matchesFilter(appointment: Appointment, filter: AppointmentFilter): boolean {
  if (filter.status && filter.status !== 'all' && appointment.status !== filter.status) return false;
  if (
    filter.psychologistId &&
    filter.psychologistId !== 'all' &&
    appointment.psychologistId !== filter.psychologistId
  ) {
    return false;
  }
  if (filter.dateKey && toDateKey(new Date(appointment.startsAt)) !== filter.dateKey) return false;
  if (filter.query) {
    const haystack =
      `${appointment.patientSnapshot.fullName} ${appointment.reference} ${appointment.id}`.toLowerCase();
    if (!haystack.includes(filter.query.trim().toLowerCase())) return false;
  }
  return true;
}

/**
 * Demo booking command.
 *
 * Re-validates every rule a server would enforce (service active, psychologist available,
 * slot free, minimum notice, no overlap) immediately before writing. There is still no real
 * transaction here: the frontend demo cannot guarantee concurrency safety, which is why the
 * confirmation is explicitly labelled as a demo request.
 */
export const mockAppointmentRepository: AppointmentRepository = {
  async listForPatient(patientId) {
    await simulateLatency();
    return sortByStartDesc(
      getDemoState().appointments.filter((appointment) => appointment.patientId === patientId),
    );
  },

  async listForPsychologist(psychologistId) {
    await simulateLatency();
    return sortByStartAsc(
      getDemoState().appointments.filter(
        (appointment) => appointment.psychologistId === psychologistId,
      ),
    );
  },

  async listAll(filter = {}) {
    await simulateLatency();
    return sortByStartAsc(
      getDemoState().appointments.filter((appointment) => matchesFilter(appointment, filter)),
    );
  },

  async getById(id) {
    await simulateLatency();
    return getDemoState().appointments.find((appointment) => appointment.id === id) ?? null;
  },

  async request(input) {
    await simulateLatency();
    validatePatient(input.patient);

    const state = getDemoState();
    const psychologist = findPsychologist(input.psychologistId);
    if (!psychologist) {
      throw new DomainError('PSYCHOLOGIST_UNAVAILABLE', 'That psychologist is not available.');
    }
    const service = findService(input.serviceId);
    if (!service) throw new DomainError('SERVICE_INACTIVE');
    if (!psychologistOffersService(psychologist, service)) {
      throw new DomainError(
        'SERVICE_INACTIVE',
        `${psychologist.name} does not offer ${service.name}. Please choose another service.`,
      );
    }

    const startsAt = new Date(input.startsAt);
    if (Number.isNaN(startsAt.getTime())) {
      throw new DomainError('VALIDATION_ERROR', 'Please choose a valid appointment time.');
    }
    const endsAt = addMinutes(startsAt, service.durationMinutes);
    const now = new Date();
    if (endsAt.getTime() <= now.getTime()) {
      throw new DomainError('SLOT_UNAVAILABLE', 'Please choose a time in the future.');
    }

    const dateKey = toDateKey(startsAt, state.clinic.timezone);
    const blocking = state.appointments.filter(
      (appointment) =>
        appointment.psychologistId === psychologist.id && isSlotBlockingStatus(appointment.status),
    );
    const day = generateDayAvailability({
      psychologistId: psychologist.id,
      dateKey,
      rules: psychologist.availability,
      durationMinutes: service.durationMinutes,
      exceptions: state.exceptions,
      existingAppointments: blocking,
      timezone: state.clinic.timezone,
      now,
    });

    if (day.isClinicClosed) {
      throw new DomainError('CLINIC_CLOSED', day.note ?? 'The clinic is closed on that day.');
    }

    const slot = day.slots.find((candidate) => candidate.start === startsAt.toISOString());
    if (!slot) {
      throw new DomainError(
        'OUTSIDE_WORKING_HOURS',
        'That time does not match an available appointment slot. Please choose another time.',
      );
    }
    if (!slot.isAvailable) {
      throw new DomainError('SLOT_UNAVAILABLE', slot.unavailableReason);
    }

    const patient = resolvePatient(input, state.patients, now);
    if (!state.patients.some((item) => item.id === patient.id)) state.patients.push(patient);

    const timestamp = now.toISOString();
    const appointment: Appointment = {
      id: createDemoId('apt'),
      reference: createBookingReference(),
      patientId: patient.id,
      psychologistId: psychologist.id,
      serviceId: service.id,
      startsAt: startsAt.toISOString(),
      endsAt: endsAt.toISOString(),
      status: 'requested',
      createdAt: timestamp,
      updatedAt: timestamp,
      patientSnapshot: {
        fullName: input.patient.fullName.trim(),
        email: input.patient.email.trim(),
        phone: input.patient.phone.trim(),
      },
      logisticsNote: input.logisticsNote?.trim() || undefined,
      timezone: state.clinic.timezone,
      isDemo: true,
    };

    mutateDemoState((draft) => {
      draft.appointments.push(appointment);
      draft.notifications.unshift({
        id: createDemoId('ntf'),
        patientId: patient.id,
        title: 'Demo request received',
        body: `Your demo request for ${service.name} with ${psychologist.name} was saved in this browser only. It has not been sent to the clinic.`,
        createdAt: timestamp,
        read: false,
        kind: 'appointment',
      });
    });

    return { appointment, isDemo: true };
  },

  async updateStatus(id, status, actorId) {
    await simulateLatency();
    let updated: Appointment | undefined;
    mutateDemoState((state) => {
      const index = state.appointments.findIndex((appointment) => appointment.id === id);
      const current = index === -1 ? undefined : state.appointments[index];
      if (!current) return;
      if (!ALLOWED_TRANSITIONS[current.status].includes(status)) {
        throw new DomainError(
          'VALIDATION_ERROR',
          `An appointment marked “${current.status}” cannot be changed to “${status}”.`,
        );
      }
      const timestamp = new Date().toISOString();
      const next: Appointment = {
        ...current,
        status,
        updatedAt: timestamp,
      };
      state.appointments[index] = next;
      state.notifications.unshift({
        id: createDemoId('ntf'),
        patientId: current.patientId,
        title: `Appointment ${status.replace('_', ' ')}`,
        body:
          status === 'cancelled'
            ? 'Your appointment was cancelled in this demo. No real cancellation was sent to the clinic.'
            : `Status updated to “${status.replace('_', ' ')}” in this demo only. No real notification was sent.`,
        createdAt: timestamp,
        read: false,
        kind: 'appointment',
      });
      updated = next;
    });
    if (!updated) throw new DomainError('NOT_FOUND', 'That appointment could not be found.');
    if (actorId) {
      // Demo audit trail placeholder: production records actor + timestamps in appointment_events.
    }
    return updated;
  },

  async reschedule(id, startsAtIso, actorId) {
    await simulateLatency();
    let updated: Appointment | undefined;
    mutateDemoState((state) => {
      const index = state.appointments.findIndex((appointment) => appointment.id === id);
      const current = index === -1 ? undefined : state.appointments[index];
      if (!current) return;
      if (current.status !== 'requested' && current.status !== 'confirmed') {
        throw new DomainError('VALIDATION_ERROR', 'Only upcoming appointments can be rescheduled.');
      }
      const psychologist = state.psychologists.find(
        (item) => item.id === current.psychologistId,
      );
      const service = state.services.find((item) => item.id === current.serviceId);
      if (!psychologist || !service) throw new DomainError('NOT_FOUND');

      const startsAt = new Date(startsAtIso);
      if (Number.isNaN(startsAt.getTime())) {
        throw new DomainError('VALIDATION_ERROR', 'Please choose a valid appointment time.');
      }
      const endsAt = addMinutes(startsAt, service.durationMinutes);
      const dateKey = toDateKey(startsAt, state.clinic.timezone);
      const day = generateDayAvailability({
        psychologistId: psychologist.id,
        dateKey,
        rules: psychologist.availability,
        durationMinutes: service.durationMinutes,
        exceptions: state.exceptions,
        existingAppointments: state.appointments.filter(
          (appointment) =>
            appointment.id !== id &&
            appointment.psychologistId === psychologist.id &&
            isSlotBlockingStatus(appointment.status),
        ),
        timezone: state.clinic.timezone,
        now: new Date(),
      });
      const slot = day.slots.find((candidate) => candidate.start === startsAt.toISOString());
      if (!slot || !slot.isAvailable) {
        throw new DomainError(
          'SLOT_UNAVAILABLE',
          slot?.unavailableReason ?? 'That time is not available. Please choose another slot.',
        );
      }

      const next: Appointment = {
        ...current,
        startsAt: startsAt.toISOString(),
        endsAt: endsAt.toISOString(),
        updatedAt: new Date().toISOString(),
      };
      state.appointments[index] = next;
      updated = next;
    });
    if (!updated) throw new DomainError('NOT_FOUND', 'That appointment could not be found.');
    if (actorId) {
      // Demo: production records the actor and previous slot in appointment_events.
    }
    return updated;
  },
};

function resolvePatient(
  input: AppointmentRequestInput,
  patients: ReadonlyArray<PatientProfile>,
  now: Date,
): PatientProfile {
  const typedEmail = input.patient.email.trim().toLowerCase();
  if (input.existingPatientId) {
    const existing = patients.find((patient) => patient.id === input.existingPatientId);
    if (existing) return existing;
  }
  const byEmail = patients.find((patient) => patient.email.toLowerCase() === typedEmail);
  if (byEmail) return byEmail;
  return {
    id: createDemoId('pat'),
    fullName: input.patient.fullName.trim(),
    email: input.patient.email.trim(),
    phone: input.patient.phone.trim(),
    communicationPreference: 'email',
    createdAt: now.toISOString(),
  };
}
