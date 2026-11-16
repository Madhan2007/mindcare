import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  psychologistRepository,
  reviewRepository,
  type PsychologistUpdate,
} from '@/data/repositories';
import { queryKeys } from '@/lib/queryKeys';

export function usePsychologists(options?: { includeInactive?: boolean }) {
  return useQuery({
    queryKey: queryKeys.psychologists,
    queryFn: () => psychologistRepository.list(options),
  });
}

export function usePsychologistBySlug(slug: string | undefined) {
  return useQuery({
    queryKey: queryKeys.psychologist(slug ?? ''),
    queryFn: () => psychologistRepository.getBySlug(slug ?? ''),
    enabled: Boolean(slug),
  });
}

export function usePsychologistById(id: string | undefined) {
  return useQuery({
    queryKey: queryKeys.psychologistById(id ?? ''),
    queryFn: () => psychologistRepository.getById(id ?? ''),
    enabled: Boolean(id),
  });
}

export function useApprovedReviews(psychologistId: string | undefined) {
  return useQuery({
    queryKey: [...queryKeys.reviews, 'psychologist', psychologistId ?? ''],
    queryFn: () => reviewRepository.listApprovedForPsychologist(psychologistId ?? ''),
    enabled: Boolean(psychologistId),
  });
}

export function useUpdatePsychologist() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, patch }: { id: string; patch: PsychologistUpdate }) =>
      psychologistRepository.update(id, patch),
    onSuccess: (psychologist) => {
      queryClient.setQueryData(queryKeys.psychologistById(psychologist.id), psychologist);
      queryClient.setQueryData(queryKeys.psychologist(psychologist.slug), psychologist);
      void queryClient.invalidateQueries({ queryKey: queryKeys.psychologists });
      void queryClient.invalidateQueries({ queryKey: ['psychologist'] });
    },
  });
}
