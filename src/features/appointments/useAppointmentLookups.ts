import { useMemo } from 'react';
import { usePsychologists } from '@/features/psychologists/hooks';
import { useServices } from '@/features/services/hooks';
import type { Psychologist, Service } from '@/types/domain';

/**
 * Lookup maps for joining appointments to their psychologist and service without letting page
 * components reach into mock arrays.
 */
export function useAppointmentLookups(): {
  psychologistById: Map<string, Psychologist>;
  serviceById: Map<string, Service>;
  isLoading: boolean;
} {
  const psychologistsQuery = usePsychologists({ includeInactive: true });
  const servicesQuery = useServices({ includeInactive: true });

  const psychologistById = useMemo(
    () => new Map((psychologistsQuery.data ?? []).map((item) => [item.id, item])),
    [psychologistsQuery.data],
  );
  const serviceById = useMemo(
    () => new Map((servicesQuery.data ?? []).map((item) => [item.id, item])),
    [servicesQuery.data],
  );

  return {
    psychologistById,
    serviceById,
    isLoading: psychologistsQuery.isPending || servicesQuery.isPending,
  };
}
