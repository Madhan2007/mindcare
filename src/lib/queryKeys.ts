export const queryKeys = {
  psychologists: ['psychologists'] as const,
  psychologist: (slug: string) => ['psychologist', slug] as const,
  psychologistById: (id: string) => ['psychologist', 'id', id] as const,
  services: ['services'] as const,
  availability: (psychologistId: string, serviceId: string, dateKey: string) =>
    ['availability', psychologistId, serviceId, dateKey] as const,
  nextAvailable: (psychologistId: string, serviceId: string, fromDateKey: string) =>
    ['availability', 'next', psychologistId, serviceId, fromDateKey] as const,
  appointments: ['appointments'] as const,
  patientAppointments: (patientId: string) => ['appointments', 'patient', patientId] as const,
  psychologistAppointments: (psychologistId: string) =>
    ['appointments', 'psychologist', psychologistId] as const,
  appointment: (id: string) => ['appointment', id] as const,
  notifications: (patientId: string) => ['notifications', patientId] as const,
  patients: ['patients'] as const,
  reviews: ['reviews'] as const,
  clinic: ['clinic'] as const,
};
