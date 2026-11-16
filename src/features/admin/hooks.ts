import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  availabilityRepository,
  clinicRepository,
  patientRepository,
  reviewRepository,
  type PatientUpdate,
} from '@/data/repositories';
import { queryKeys } from '@/lib/queryKeys';
import type { AvailabilityException, ClinicProfile, Review } from '@/types/domain';

export function usePatients() {
  return useQuery({ queryKey: queryKeys.patients, queryFn: () => patientRepository.list() });
}

export function usePatient(id: string | undefined) {
  return useQuery({
    queryKey: [...queryKeys.patients, id],
    queryFn: () => patientRepository.getById(id ?? ''),
    enabled: Boolean(id),
  });
}

export function useUpdatePatient() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, patch }: { id: string; patch: PatientUpdate }) =>
      patientRepository.update(id, patch),
    onSuccess: (patient) => {
      queryClient.setQueryData([...queryKeys.patients, patient.id], patient);
      void queryClient.invalidateQueries({ queryKey: queryKeys.patients });
    },
  });
}

export function useClinic() {
  return useQuery({ queryKey: queryKeys.clinic, queryFn: () => clinicRepository.get() });
}

export function useUpdateClinic() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (patch: Partial<ClinicProfile>) => clinicRepository.update(patch),
    onSuccess: (clinic) => {
      queryClient.setQueryData(queryKeys.clinic, clinic);
      void queryClient.invalidateQueries({ queryKey: queryKeys.clinic });
    },
  });
}

export function useReviews() {
  return useQuery({ queryKey: queryKeys.reviews, queryFn: () => reviewRepository.listAll() });
}

export function useModerateReview() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      moderationStatus,
    }: {
      id: string;
      moderationStatus: Review['moderationStatus'];
    }) => reviewRepository.moderate(id, moderationStatus),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: queryKeys.reviews });
    },
  });
}

export function useAvailabilityExceptions() {
  return useQuery({
    queryKey: ['availability-exceptions'],
    queryFn: () => availabilityRepository.listExceptions(),
  });
}

export function useAddAvailabilityException() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: Omit<AvailabilityException, 'id'>) =>
      availabilityRepository.addException(input),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['availability-exceptions'] });
      void queryClient.invalidateQueries({ queryKey: ['availability'] });
    },
  });
}

export function useRemoveAvailabilityException() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => availabilityRepository.removeException(id),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['availability-exceptions'] });
      void queryClient.invalidateQueries({ queryKey: ['availability'] });
    },
  });
}
