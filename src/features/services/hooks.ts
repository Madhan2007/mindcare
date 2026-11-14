import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { serviceRepository, type ServiceInput } from '@/data/repositories';
import { queryKeys } from '@/lib/queryKeys';

export function useServices(options?: { includeInactive?: boolean }) {
  return useQuery({
    queryKey: [...queryKeys.services, options?.includeInactive ?? false],
    queryFn: () => serviceRepository.list(options),
  });
}

export function useCreateService() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: ServiceInput) => serviceRepository.create(input),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: queryKeys.services });
    },
  });
}

export function useUpdateService() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, input }: { id: string; input: ServiceInput }) =>
      serviceRepository.update(id, input),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: queryKeys.services });
    },
  });
}

export function useSetServiceActive() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, isActive }: { id: string; isActive: boolean }) =>
      serviceRepository.setActive(id, isActive),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: queryKeys.services });
    },
  });
}
