/**
 * Repository composition root.
 *
 * Feature hooks import from here, never from mock arrays directly, so the Phase 7 Supabase
 * swap only replaces this file's implementations.
 */
export * from './types';
export { mockPsychologistRepository as psychologistRepository } from './mock/psychologists';
export { mockServiceRepository as serviceRepository } from './mock/services';
export { mockAvailabilityRepository as availabilityRepository, clinicToday } from './mock/availability';
export { mockAppointmentRepository as appointmentRepository } from './mock/appointments';
export { mockPatientRepository as patientRepository } from './mock/patients';
export { mockNotificationRepository as notificationRepository } from './mock/notifications';
export { mockReviewRepository as reviewRepository } from './mock/reviews';
export { mockClinicRepository as clinicRepository } from './mock/clinic';
export { resetDemoState } from '@/data/demoStore';
