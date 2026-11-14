import { getDemoState, mutateDemoState, simulateLatency } from '@/data/demoStore';
import { DomainError } from '@/lib/errors';
import type { Review } from '@/types/domain';
import type { ReviewRepository } from '../types';

export const mockReviewRepository: ReviewRepository = {
  async listAll() {
    await simulateLatency();
    return getDemoState().reviews;
  },

  async listApprovedForPsychologist(psychologistId) {
    await simulateLatency();
    return getDemoState().reviews.filter(
      (review) =>
        review.psychologistId === psychologistId &&
        review.moderationStatus === 'approved' &&
        review.consentToPublish &&
        review.isSample,
    );
  },

  async moderate(id, moderationStatus) {
    await simulateLatency();
    let updated: Review | undefined;
    mutateDemoState((state) => {
      const index = state.reviews.findIndex((review) => review.id === id);
      const current = index === -1 ? undefined : state.reviews[index];
      if (!current) return;
      updated = { ...current, moderationStatus };
      state.reviews[index] = updated;
    });
    if (!updated) throw new DomainError('NOT_FOUND', 'That review could not be found.');
    return updated;
  },
};
