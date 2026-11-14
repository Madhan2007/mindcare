import type {
  Appointment,
  AppointmentFilter,
  AppointmentRequestInput,
  AppointmentRequestResult,
  AppointmentStatus,
  AvailabilityException,
  AvailabilityRule,
  ClinicProfile,
  DayAvailability,
  NotificationItem,
  PatientProfile,
  Psychologist,
  Review,
  Service,
} from '@/types/domain';

export interface PsychologistUpdate {
  headline?: string;
  biography?: string;
  approach?: string;
  specialties?: string[];
  languages?: string[];
  yearsExperience?: number;
  availability?: AvailabilityRule[];
  isActive?: boolean;
}

export interface ServiceInput {
  name: string;
  shortDescription: string;
  description: string;
  suitableFor: string;
  durationMinutes: number;
  feeInr: number | null;
  isActive: boolean;
}

export interface PatientUpdate {
  fullName: string;
  email: string;
  phone: string;
  communicationPreference: PatientProfile['communicationPreference'];
}

export interface PsychologistRepository {
  list(options?: { includeInactive?: boolean }): Promise<ReadonlyArray<Psychologist>>;
  getById(id: string): Promise<Psychologist | null>;
  getBySlug(slug: string): Promise<Psychologist | null>;
  update(id: string, patch: PsychologistUpdate): Promise<Psychologist>;
}

export interface ServiceRepository {
  list(options?: { includeInactive?: boolean }): Promise<ReadonlyArray<Service>>;
  getById(id: string): Promise<Service | null>;
  create(input: ServiceInput): Promise<Service>;
  update(id: string, input: ServiceInput): Promise<Service>;
  setActive(id: string, isActive: boolean): Promise<Service>;
}

export interface AvailabilityRepository {
  forDay(psychologistId: string, serviceId: string, dateKey: string): Promise<DayAvailability>;
  nextAvailableDate(
    psychologistId: string,
    serviceId: string,
    fromDateKey: string,
  ): Promise<string | null>;
  listExceptions(): Promise<ReadonlyArray<AvailabilityException>>;
  addException(input: Omit<AvailabilityException, 'id'>): Promise<AvailabilityException>;
  removeException(id: string): Promise<void>;
}

export interface AppointmentRepository {
  listForPatient(patientId: string): Promise<ReadonlyArray<Appointment>>;
  listForPsychologist(psychologistId: string): Promise<ReadonlyArray<Appointment>>;
  listAll(filter?: AppointmentFilter): Promise<ReadonlyArray<Appointment>>;
  getById(id: string): Promise<Appointment | null>;
  request(input: AppointmentRequestInput): Promise<AppointmentRequestResult>;
  updateStatus(id: string, status: AppointmentStatus, actorId?: string): Promise<Appointment>;
  reschedule(id: string, startsAt: string, actorId?: string): Promise<Appointment>;
}

export interface PatientRepository {
  list(): Promise<ReadonlyArray<PatientProfile>>;
  getById(id: string): Promise<PatientProfile | null>;
  update(id: string, patch: PatientUpdate): Promise<PatientProfile>;
}

export interface NotificationRepository {
  listForPatient(patientId: string): Promise<ReadonlyArray<NotificationItem>>;
  markAllRead(patientId: string): Promise<void>;
}

export interface ReviewRepository {
  listAll(): Promise<ReadonlyArray<Review>>;
  listApprovedForPsychologist(psychologistId: string): Promise<ReadonlyArray<Review>>;
  moderate(id: string, moderationStatus: Review['moderationStatus']): Promise<Review>;
}

export interface ClinicRepository {
  get(): Promise<ClinicProfile>;
  update(patch: Partial<ClinicProfile>): Promise<ClinicProfile>;
}
