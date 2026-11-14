import { getDemoState, mutateDemoState, simulateLatency } from '@/data/demoStore';
import type { ClinicProfile } from '@/types/domain';
import type { ClinicRepository } from '../types';

export const mockClinicRepository: ClinicRepository = {
  async get() {
    await simulateLatency();
    return getDemoState().clinic;
  },

  async update(patch: Partial<ClinicProfile>) {
    await simulateLatency();
    let updated: ClinicProfile | undefined;
    mutateDemoState((state) => {
      updated = { ...state.clinic, ...patch };
      state.clinic = updated;
    });
    // The state always contains a clinic profile, so `updated` is defined after mutation.
    return updated ?? getDemoState().clinic;
  },
};
