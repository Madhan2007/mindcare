export type Role = 'patient' | 'psychologist' | 'admin';

export type AppointmentStatus = 'requested' | 'confirmed' | 'completed' | 'cancelled' | 'no_show';

export type Weekday = 0 | 1 | 2 | 3 | 4 | 5 | 6;

export const WEEKDAY_LABELS: Record<Weekday, string> = {
  0: 'Sunday',
  1: 'Monday',
  2: 'Tuesday',
  3: 'Wednesday',
  4: 'Thursday',
  5: 'Friday',
  6: 'Saturday',
};

export interface ClinicProfile {
  name: string;
  descriptor: string;
  tagline: string;
  addressLines: string[];
  city: string;
  postalCode: string;
  phone: string;
  email: string;
  timezone: string;
  openingHours: ReadonlyArray<{ days: string; hours: string }>;
  confirmationPolicy: 'manual' | 'automatic';
  cancellationNoticeHours: number;
  paymentPolicy: string;
  /** True while the clinic owner has not supplied real contact details. */
  isPlaceholder: boolean;
}

export interface Qualification {
  title: string;
  institution: string;
  year?: number;
  /** Demo profiles must never imply a real professional registration. */
  isDemo: boolean;
}

export interface Psychologist {
  id: string;
  slug: string;
  name: string;
  professionalTitle: string;
  headline: string;
  biography: string;
  approach: string;
  qualifications: ReadonlyArray<Qualification>;
  specialties: ReadonlyArray<string>;
  languages: ReadonlyArray<string>;
  yearsExperience: number;
  serviceIds: ReadonlyArray<string>;
  availability: ReadonlyArray<AvailabilityRule>;
  isActive: boolean;
  verificationStatus: 'demo' | 'verified';
  /** Neutral initials avatar — no invented portraits. */
  avatarTone: 'sage' | 'sand' | 'forest' | 'clay';
}

export interface AvailabilityRule {
  id: string;
  weekday: Weekday;
  startTime: string;
  endTime: string;
}

export interface AvailabilityException {
  id: string;
  /** null = clinic-wide closure. */
  psychologistId: string | null;
  dateKey: string;
  type: 'leave' | 'break' | 'clinic_closed';
  reason: string;
  startTime?: string;
  endTime?: string;
}

export interface Service {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  suitableFor: string;
  durationMinutes: number;
  /** null = fees are shared by the clinic on enquiry. */
  feeInr: number | null;
  isActive: boolean;
  isDemo: boolean;
}

export interface PatientProfile {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  communicationPreference: 'email' | 'whatsapp' | 'google-meet' | 'phone';
  createdAt: string;
}

export interface Appointment {
  id: string;
  reference: string;
  patientId: string;
  psychologistId: string;
  serviceId: string;
  startsAt: string;
  endsAt: string;
  status: AppointmentStatus;
  createdAt: string;
  updatedAt: string;
  patientSnapshot: {
    fullName: string;
    email: string;
    phone: string;
  };
  /** Non-clinical logistics only, e.g. "arriving with a support person". */
  logisticsNote?: string;
  timezone: string;
  isDemo: boolean;
}

export interface AppointmentFilter {
  status?: AppointmentStatus | 'all';
  psychologistId?: string | 'all';
  dateKey?: string;
  query?: string;
}

export interface NotificationItem {
  id: string;
  patientId: string;
  title: string;
  body: string;
  createdAt: string;
  read: boolean;
  kind: 'appointment' | 'clinic';
}

export interface Review {
  id: string;
  psychologistId: string;
  patientDisplayName: string;
  rating: 1 | 2 | 3 | 4 | 5;
  text: string;
  consentToPublish: boolean;
  moderationStatus: 'pending' | 'approved' | 'rejected';
  createdAt: string;
  isSample: boolean;
}

export interface TimeSlot {
  start: string;
  end: string;
  label: string;
  isAvailable: boolean;
  unavailableReason?: string;
}

export interface DayAvailability {
  dateKey: string;
  slots: ReadonlyArray<TimeSlot>;
  isClinicClosed: boolean;
  note?: string;
}

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: Role;
  psychologistId?: string;
  isDemo: boolean;
}

export interface AppointmentRequestInput {
  psychologistId: string;
  serviceId: string;
  startsAt: string;
  patient: {
    fullName: string;
    email: string;
    phone: string;
  };
  /**
   * Demo-only convenience so a signed-in demo patient sees their own new request.
   * In production the patient is always derived from the authenticated session, never the client.
   */
  existingPatientId?: string;
  logisticsNote?: string;
}

export interface AppointmentRequestResult {
  appointment: Appointment;
  /** Always true in the frontend demo. Never presented as a real clinic request. */
  isDemo: boolean;
}
