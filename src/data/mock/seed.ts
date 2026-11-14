import {
  addDaysToDateKey,
  addMinutes,
  clinicWallTimeToUtc,
  formatDateLong,
  formatTime,
  toDateKey,
} from '@/lib/datetime';
import type {
  Appointment,
  AppointmentStatus,
  AvailabilityException,
  NotificationItem,
  PatientProfile,
  Psychologist,
  Review,
  Service,
} from '@/types/domain';
import { clinicProfile } from './clinic';
import { patients } from './people';
import { psychologists } from './psychologists';
import { reviews as baseReviews } from './people';
import { services } from './services';

const TZ = clinicProfile.timezone;

export interface DemoState {
  version: number;
  appointments: Appointment[];
  patients: PatientProfile[];
  notifications: NotificationItem[];
  reviews: Review[];
  services: Service[];
  psychologists: Psychologist[];
  exceptions: AvailabilityException[];
  clinic: typeof clinicProfile;
}

export const DEMO_STATE_VERSION = 3;

interface SeedAppointment {
  reference: string;
  patientId: string;
  psychologistId: string;
  serviceId: string;
  dayOffset: number;
  time: string;
  status: AppointmentStatus;
  logisticsNote?: string;
}

const seedAppointments: ReadonlyArray<SeedAppointment> = [
  // Today — Kiran Mehta works Saturdays in the demo availability.
  {
    reference: 'MC-240101',
    patientId: 'pat-rahul-deshpande',
    psychologistId: 'psy-kiran-mehta',
    serviceId: 'svc-individual',
    dayOffset: 0,
    time: '10:00',
    status: 'confirmed',
  },
  {
    reference: 'MC-240102',
    patientId: 'pat-fatima-sheikh',
    psychologistId: 'psy-kiran-mehta',
    serviceId: 'svc-initial',
    dayOffset: 0,
    time: '11:30',
    status: 'requested',
    logisticsNote: 'Would prefer a ground-floor room if available.',
  },
  // Upcoming
  {
    reference: 'MC-240103',
    patientId: 'pat-meera-iyer',
    psychologistId: 'psy-ananya-rao',
    serviceId: 'svc-individual',
    dayOffset: 3,
    time: '11:00',
    status: 'confirmed',
  },
  {
    reference: 'MC-240104',
    patientId: 'pat-nikhil-menon',
    psychologistId: 'psy-rhea-nair',
    serviceId: 'svc-individual',
    dayOffset: 2,
    time: '16:00',
    status: 'confirmed',
  },
  {
    reference: 'MC-240105',
    patientId: 'pat-sara-thomas',
    psychologistId: 'psy-arjun-verma',
    serviceId: 'svc-initial',
    dayOffset: 5,
    time: '09:00',
    status: 'requested',
  },
  {
    reference: 'MC-240106',
    patientId: 'pat-meera-iyer',
    psychologistId: 'psy-kiran-mehta',
    serviceId: 'svc-couples',
    dayOffset: 9,
    time: '15:00',
    status: 'requested',
  },
  // Past
  {
    reference: 'MC-240107',
    patientId: 'pat-meera-iyer',
    psychologistId: 'psy-kiran-mehta',
    serviceId: 'svc-individual',
    dayOffset: -21,
    time: '11:00',
    status: 'completed',
  },
  {
    reference: 'MC-240108',
    patientId: 'pat-meera-iyer',
    psychologistId: 'psy-rhea-nair',
    serviceId: 'svc-individual',
    dayOffset: -35,
    time: '16:00',
    status: 'cancelled',
  },
  {
    reference: 'MC-240109',
    patientId: 'pat-rahul-deshpande',
    psychologistId: 'psy-ananya-rao',
    serviceId: 'svc-individual',
    dayOffset: -7,
    time: '10:00',
    status: 'completed',
  },
  {
    reference: 'MC-240110',
    patientId: 'pat-fatima-sheikh',
    psychologistId: 'psy-kiran-mehta',
    serviceId: 'svc-initial',
    dayOffset: -12,
    time: '12:00',
    status: 'no_show',
  },
];

function buildAppointment(seed: SeedAppointment, now: Date): Appointment {
  const dateKey = addDaysToDateKey(toDateKey(now, TZ), seed.dayOffset);
  const startsAt = clinicWallTimeToUtc(dateKey, seed.time, TZ);
  const service = services.find((item) => item.id === seed.serviceId);
  const duration = service?.durationMinutes ?? 50;
  const patient = patients.find((item) => item.id === seed.patientId);
  const createdAt =
    seed.dayOffset < 0
      ? addDaysUtc(startsAt, -6).toISOString()
      : addDaysUtc(now, -2).toISOString();

  return {
    id: `apt-${seed.reference.toLowerCase()}`,
    reference: seed.reference,
    patientId: seed.patientId,
    psychologistId: seed.psychologistId,
    serviceId: seed.serviceId,
    startsAt: startsAt.toISOString(),
    endsAt: addMinutes(startsAt, duration).toISOString(),
    status: seed.status,
    createdAt,
    updatedAt: createdAt,
    patientSnapshot: {
      fullName: patient?.fullName ?? 'Demo patient',
      email: patient?.email ?? 'demo@example.invalid',
      phone: patient?.phone ?? '+91 00000 00000',
    },
    logisticsNote: seed.logisticsNote,
    timezone: TZ,
    isDemo: true,
  };
}

function addDaysUtc(date: Date, days: number): Date {
  return new Date(date.getTime() + days * 86_400_000);
}

export function createDemoState(now: Date = new Date()): DemoState {
  const appointments = seedAppointments.map((seed) => buildAppointment(seed, now));
  const meeraUpcoming = appointments.find((item) => item.reference === 'MC-240103');
  const today = toDateKey(now, TZ);

  const upcomingWhen = meeraUpcoming
    ? `${formatDateLong(new Date(meeraUpcoming.startsAt), TZ)} at ${formatTime(new Date(meeraUpcoming.startsAt), TZ)}`
    : 'your agreed date';

  const notifications: NotificationItem[] = [
    {
      id: 'ntf-1',
      patientId: 'pat-meera-iyer',
      title: 'Appointment confirmed',
      body: `Your appointment with Ananya Rao is confirmed for ${upcomingWhen}.`,
      createdAt: addDaysUtc(now, -1).toISOString(),
      read: false,
      kind: 'appointment',
    },
    {
      id: 'ntf-2',
      patientId: 'pat-meera-iyer',
      title: 'Request received',
      body: 'We received your request for a couples counselling appointment. The clinic will confirm it shortly.',
      createdAt: addDaysUtc(now, -2).toISOString(),
      read: false,
      kind: 'appointment',
    },
    {
      id: 'ntf-3',
      patientId: 'pat-meera-iyer',
      title: 'A note about this demo',
      body: 'This portal is a frontend demo with fictional data. No real requests, messages or reminders are sent.',
      createdAt: addDaysUtc(now, -4).toISOString(),
      read: true,
      kind: 'clinic',
    },
  ];

  const exceptions: AvailabilityException[] = [
    {
      id: 'exc-1',
      psychologistId: null,
      dateKey: addDaysToDateKey(today, 10),
      type: 'clinic_closed',
      reason: 'Staff training day (demo)',
    },
    {
      id: 'exc-2',
      psychologistId: 'psy-rhea-nair',
      dateKey: addDaysToDateKey(today, 4),
      type: 'leave',
      reason: 'Planned leave (demo)',
    },
    {
      id: 'exc-3',
      psychologistId: 'psy-ananya-rao',
      dateKey: addDaysToDateKey(today, 1),
      type: 'break',
      reason: 'Supervision (demo)',
      startTime: '11:00',
      endTime: '12:00',
    },
  ];

  return {
    version: DEMO_STATE_VERSION,
    appointments,
    patients: [...patients],
    notifications,
    reviews: [...baseReviews],
    services: [...services],
    psychologists: [...psychologists],
    exceptions,
    clinic: clinicProfile,
  };
}

