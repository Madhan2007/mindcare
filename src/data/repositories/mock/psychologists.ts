import { getDemoState, mutateDemoState, simulateLatency } from '@/data/demoStore';
import { DomainError } from '@/lib/errors';
import type { Psychologist } from '@/types/domain';
import type { PsychologistRepository, PsychologistUpdate } from '../types';
import { findPsychologist } from './shared';

export const mockPsychologistRepository: PsychologistRepository = {
  async list(options) {
    await simulateLatency();
    const psychologists = getDemoState().psychologists.filter(
      (psychologist) => options?.includeInactive || psychologist.isActive,
    );
    return psychologists;
  },

  async getById(id) {
    await simulateLatency();
    return findPsychologist(id, { includeInactive: true });
  },

  async getBySlug(slug) {
    await simulateLatency();
    return getDemoState().psychologists.find((item) => item.slug === slug) ?? null;
  },

  async update(id, patch: PsychologistUpdate) {
    await simulateLatency();
    let updated: Psychologist | undefined;
    mutateDemoState((state) => {
      const index = state.psychologists.findIndex((item) => item.id === id);
      if (index === -1) return;
      const current = state.psychologists[index];
      if (!current) return;
      updated = {
        ...current,
        ...patch,
        availability: patch.availability ?? current.availability,
        specialties: patch.specialties ?? current.specialties,
        languages: patch.languages ?? current.languages,
      };
      state.psychologists[index] = updated;
    });
    if (!updated) throw new DomainError('NOT_FOUND', 'That psychologist profile could not be found.');
    return updated;
  },
};
