import { getDemoState, mutateDemoState, simulateLatency } from '@/data/demoStore';
import { DomainError } from '@/lib/errors';
import type { Service } from '@/types/domain';
import type { ServiceInput, ServiceRepository } from '../types';
import { createDemoId, findService, slugify } from './shared';

function validateServiceInput(input: ServiceInput): void {
  if (input.name.trim().length < 3) {
    throw new DomainError('VALIDATION_ERROR', 'Service name must be at least 3 characters.');
  }
  if (!Number.isFinite(input.durationMinutes) || input.durationMinutes < 15) {
    throw new DomainError('VALIDATION_ERROR', 'Duration must be at least 15 minutes.');
  }
  if (input.durationMinutes > 240) {
    throw new DomainError('VALIDATION_ERROR', 'Duration must be 240 minutes or less.');
  }
  if (input.feeInr !== null && (!Number.isFinite(input.feeInr) || input.feeInr < 0)) {
    throw new DomainError('VALIDATION_ERROR', 'Fee must be zero or more.');
  }
}

export const mockServiceRepository: ServiceRepository = {
  async list(options) {
    await simulateLatency();
    return getDemoState().services.filter((service) => options?.includeInactive || service.isActive);
  },

  async getById(id) {
    await simulateLatency();
    return findService(id, { includeInactive: true });
  },

  async create(input) {
    await simulateLatency();
    validateServiceInput(input);
    const slug = slugify(input.name);
    if (getDemoState().services.some((service) => service.slug === slug)) {
      throw new DomainError('VALIDATION_ERROR', 'A service with a similar name already exists.');
    }
    const service: Service = {
      id: createDemoId('svc'),
      slug,
      ...input,
      isDemo: true,
    };
    mutateDemoState((state) => {
      state.services.push(service);
    });
    return service;
  },

  async update(id, input) {
    await simulateLatency();
    validateServiceInput(input);
    let updated: Service | undefined;
    mutateDemoState((state) => {
      const index = state.services.findIndex((service) => service.id === id);
      const current = index === -1 ? undefined : state.services[index];
      if (!current) return;
      updated = { ...current, ...input };
      state.services[index] = updated;
    });
    if (!updated) throw new DomainError('NOT_FOUND', 'That service could not be found.');
    return updated;
  },

  async setActive(id, isActive) {
    await simulateLatency();
    let updated: Service | undefined;
    mutateDemoState((state) => {
      const index = state.services.findIndex((service) => service.id === id);
      const current = index === -1 ? undefined : state.services[index];
      if (!current) return;
      updated = { ...current, isActive };
      state.services[index] = updated;
    });
    if (!updated) throw new DomainError('NOT_FOUND', 'That service could not be found.');
    return updated;
  },
};
