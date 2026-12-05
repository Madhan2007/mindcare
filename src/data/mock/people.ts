import type { PatientProfile, Review } from '@/types/domain';

/** Fictional demo patients. Minimum operational details only — no clinical information. */
export const patients: ReadonlyArray<PatientProfile> = [
  {
    id: 'pat-meera-iyer',
    fullName: 'Meera Iyer',
    email: 'meera.iyer@example.invalid',
    phone: '+91 90000 11001',
    communicationPreference: 'email',
    createdAt: '2025-11-02T06:30:00.000Z',
  },
  {
    id: 'pat-rahul-deshpande',
    fullName: 'Rahul Deshpande',
    email: 'rahul.d@example.invalid',
    phone: '+91 90000 11002',
    communicationPreference: 'whatsapp',
    createdAt: '2026-01-18T11:10:00.000Z',
  },
  {
    id: 'pat-fatima-sheikh',
    fullName: 'Fatima Sheikh',
    email: 'fatima.sheikh@example.invalid',
    phone: '+91 90000 11003',
    communicationPreference: 'phone',
    createdAt: '2026-02-24T05:45:00.000Z',
  },
  {
    id: 'pat-nikhil-menon',
    fullName: 'Nikhil Menon',
    email: 'nikhil.menon@example.invalid',
    phone: '+91 90000 11004',
    communicationPreference: 'email',
    createdAt: '2026-03-30T09:05:00.000Z',
  },
  {
    id: 'pat-sara-thomas',
    fullName: 'Sara Thomas',
    email: 'sara.thomas@example.invalid',
    phone: '+91 90000 11005',
    communicationPreference: 'email',
    createdAt: '2026-05-12T13:20:00.000Z',
  },
];

export const patientById = new Map(patients.map((patient) => [patient.id, patient]));

/** Sample reviews — clearly labelled as sample content in the UI. */
export const reviews: ReadonlyArray<Review> = [
  {
    id: 'rev-demo-1',
    psychologistId: 'psy-ananya-rao',
    patientDisplayName: 'Sample patient A.',
    rating: 5,
    text: 'Placeholder testimonial for layout review. Replace with a consented, verified review before publishing.',
    consentToPublish: true,
    moderationStatus: 'approved',
    createdAt: '2026-08-04T07:00:00.000Z',
    isSample: true,
  },
  {
    id: 'rev-demo-2',
    psychologistId: 'psy-kiran-mehta',
    patientDisplayName: 'Sample patient B.',
    rating: 4,
    text: 'Placeholder testimonial for layout review. Replace with a consented, verified review before publishing.',
    consentToPublish: true,
    moderationStatus: 'approved',
    createdAt: '2026-09-10T07:00:00.000Z',
    isSample: true,
  },
  {
    id: 'rev-demo-3',
    psychologistId: 'psy-rhea-nair',
    patientDisplayName: 'Sample guardian C.',
    rating: 5,
    text: 'Awaiting moderation. This row exists so the clinic can review the moderation workflow.',
    consentToPublish: false,
    moderationStatus: 'pending',
    createdAt: '2026-10-22T07:00:00.000Z',
    isSample: true,
  },
];
