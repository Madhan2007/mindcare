import { getDemoState, mutateDemoState, simulateLatency } from '@/data/demoStore';
import { DomainError } from '@/lib/errors';
import type { PatientRepository } from '../types';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^[+()\d][\d\s\-()]{6,19}$/;

export const mockPatientRepository: PatientRepository = {
  async list() {
    await simulateLatency();
    return getDemoState().patients;
  },

  async getById(id) {
    await simulateLatency();
    return getDemoState().patients.find((patient) => patient.id === id) ?? null;
  },

  async update(id, patch) {
    await simulateLatency();
    if (patch.fullName.trim().length < 2) {
      throw new DomainError('VALIDATION_ERROR', 'Please enter a full name.');
    }
    if (!EMAIL_PATTERN.test(patch.email.trim())) {
      throw new DomainError('VALIDATION_ERROR', 'Please enter a valid email address.');
    }
    if (!PHONE_PATTERN.test(patch.phone.trim())) {
      throw new DomainError('VALIDATION_ERROR', 'Please enter a valid phone number.');
    }
    let updated = null;
    mutateDemoState((state) => {
      const index = state.patients.findIndex((patient) => patient.id === id);
      const current = index === -1 ? undefined : state.patients[index];
      if (!current) return;
      updated = { ...current, ...patch };
      state.patients[index] = updated;
    });
    if (!updated) throw new DomainError('NOT_FOUND', 'That profile could not be found.');
    return updated;
  },
};
