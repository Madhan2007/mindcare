import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  appointmentRepository,
  availabilityRepository,
  notificationRepository,
} from '@/data/repositories';
import { queryKeys } from '@/lib/queryKeys';
import type {
  AppointmentFilter,
  AppointmentRequestInput,
  AppointmentStatus,
} from '@/types/domain';

function useInvalidateAppointmentData() {
  const queryClient = useQueryClient();
  return (patientId?: string) => {
    void queryClient.invalidateQueries({ queryKey: queryKeys.appointments });
    void queryClient.invalidateQueries({ queryKey: ['availability'] });
    if (patientId) {
      void queryClient.invalidateQueries({ queryKey: queryKeys.notifications(patientId) });
    }
  };
}

export function useDayAvailability(
  psychologistId: string | undefined,
  serviceId: string | undefined,
  dateKey: string,
  enabled = true,
) {
  return useQuery({
    queryKey: queryKeys.availability(psychologistId ?? '', serviceId ?? '', dateKey),
    queryFn: () => availabilityRepository.forDay(psychologistId ?? '', serviceId ?? '', dateKey),
    enabled: enabled && Boolean(psychologistId) && Boolean(serviceId) && Boolean(dateKey),
  });
}

export function useNextAvailableDate(
  psychologistId: string | undefined,
  serviceId: string | undefined,
  fromDateKey: string,
) {
  return useQuery({
    queryKey: queryKeys.nextAvailable(psychologistId ?? '', serviceId ?? '', fromDateKey),
    queryFn: () =>
      availabilityRepository.nextAvailableDate(psychologistId ?? '', serviceId ?? '', fromDateKey),
    enabled: Boolean(psychologistId) && Boolean(serviceId),
  });
}

export function usePatientAppointments(patientId: string | undefined) {
  return useQuery({
    queryKey: queryKeys.patientAppointments(patientId ?? ''),
    queryFn: () => appointmentRepository.listForPatient(patientId ?? ''),
    enabled: Boolean(patientId),
  });
}

export function usePsychologistAppointments(psychologistId: string | undefined) {
  return useQuery({
    queryKey: queryKeys.psychologistAppointments(psychologistId ?? ''),
    queryFn: () => appointmentRepository.listForPsychologist(psychologistId ?? ''),
    enabled: Boolean(psychologistId),
  });
}

export function useAllAppointments(filter: AppointmentFilter = {}, enabled = true) {
  return useQuery({
    queryKey: [...queryKeys.appointments, 'all', filter] as const,
    queryFn: () => appointmentRepository.listAll(filter),
    enabled,
  });
}

export function useAppointment(id: string | undefined) {
  return useQuery({
    queryKey: queryKeys.appointment(id ?? ''),
    queryFn: () => appointmentRepository.getById(id ?? ''),
    enabled: Boolean(id),
  });
}

export function useRequestAppointment() {
  const invalidate = useInvalidateAppointmentData();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: AppointmentRequestInput) => appointmentRepository.request(input),
    onSuccess: (result) => {
      invalidate(result.appointment.patientId);
      void queryClient.invalidateQueries({ queryKey: queryKeys.psychologists });
    },
  });
}

export function useUpdateAppointmentStatus() {
  const invalidate = useInvalidateAppointmentData();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: AppointmentStatus }) =>
      appointmentRepository.updateStatus(id, status),
    onSuccess: (appointment) => {
      invalidate(appointment.patientId);
      void queryClient.invalidateQueries({ queryKey: queryKeys.appointment(appointment.id) });
    },
  });
}

export function useRescheduleAppointment() {
  const invalidate = useInvalidateAppointmentData();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, startsAt }: { id: string; startsAt: string }) =>
      appointmentRepository.reschedule(id, startsAt),
    onSuccess: (appointment) => {
      invalidate(appointment.patientId);
      void queryClient.invalidateQueries({ queryKey: queryKeys.appointment(appointment.id) });
    },
  });
}

export function useNotifications(patientId: string | undefined) {
  return useQuery({
    queryKey: queryKeys.notifications(patientId ?? ''),
    queryFn: () => notificationRepository.listForPatient(patientId ?? ''),
    enabled: Boolean(patientId),
  });
}

export function useMarkNotificationsRead(patientId: string | undefined) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => notificationRepository.markAllRead(patientId ?? ''),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: queryKeys.notifications(patientId ?? '') });
    },
  });
}
