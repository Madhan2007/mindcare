import type { AvailabilityRule, Psychologist, Weekday } from '@/types/domain';

const rule = (
  id: string,
  weekday: Weekday,
  startTime: string,
  endTime: string,
): AvailabilityRule => ({ id, weekday, startTime, endTime });

/**
 * Fictional demo psychologists. Names, qualifications and experience are placeholders and are
 * surfaced in the UI with a visible "demo profile" label. No real clinician is represented.
 */
export const psychologists: ReadonlyArray<Psychologist> = [
  {
    id: 'psy-ananya-rao',
    slug: 'ananya-rao',
    name: 'Ananya Rao',
    professionalTitle: 'Counselling Psychologist',
    headline: 'Steady support for worry, work stress and turning points.',
    biography:
      'Ananya works with adults who feel stretched by worry, workload or a change they did not choose. Her sessions are conversational and practical: you set the agenda, and she helps you notice patterns without judgement.',
    approach:
      'An integrative, conversation-led approach with a focus on day-to-day coping, boundaries and self-understanding. Progress is reviewed together every few sessions.',
    qualifications: [
      {
        title: 'M.A. Counselling Psychology',
        institution: 'Fictional Institute of Behavioural Studies',
        year: 2015,
        isDemo: true,
      },
      {
        title: 'Certificate in Cognitive Behavioural Approaches',
        institution: 'Demo Continuing Education Programme',
        year: 2018,
        isDemo: true,
      },
    ],
    specialties: ['Anxiety & stress', 'Workplace burnout', 'Life transitions'],
    languages: ['English', 'Hindi', 'Kannada'],
    yearsExperience: 9,
    serviceIds: ['svc-initial', 'svc-individual', 'svc-followup'],
    availability: [
      rule('av-ananya-1', 1, '10:00', '13:00'),
      rule('av-ananya-2', 1, '14:00', '17:30'),
      rule('av-ananya-3', 3, '10:00', '13:00'),
      rule('av-ananya-4', 5, '10:00', '16:00'),
    ],
    isActive: true,
    verificationStatus: 'demo',
    avatarTone: 'sage',
  },
  {
    id: 'psy-kiran-mehta',
    slug: 'kiran-mehta',
    name: 'Dr. Kiran Mehta',
    professionalTitle: 'Clinical Psychologist',
    headline: 'Thoughtful work with relationships, grief and major change.',
    biography:
      'Kiran sees adults and couples navigating relationship strain, loss and identity shifts. He is interested in the stories people tell about themselves, and in making room for a kinder, more accurate version.',
    approach:
      'A reflective, collaborative style informed by narrative and systemic ideas. Couples work is structured, with agreed ground rules for respectful conversation.',
    qualifications: [
      {
        title: 'M.Phil. Clinical Psychology',
        institution: 'Sample University (fictional)',
        year: 2012,
        isDemo: true,
      },
      {
        title: 'Ph.D. Psychology',
        institution: 'Fictional Research Institute',
        year: 2017,
        isDemo: true,
      },
    ],
    specialties: ['Relationships', 'Grief & loss', 'Life transitions'],
    languages: ['English', 'Hindi', 'Marathi'],
    yearsExperience: 13,
    serviceIds: ['svc-initial', 'svc-individual', 'svc-couples', 'svc-followup'],
    availability: [
      rule('av-kiran-1', 2, '11:00', '14:00'),
      rule('av-kiran-2', 2, '15:00', '19:00'),
      rule('av-kiran-3', 4, '11:00', '14:00'),
      rule('av-kiran-4', 4, '15:00', '19:00'),
      rule('av-kiran-5', 6, '09:30', '13:30'),
    ],
    isActive: true,
    verificationStatus: 'demo',
    avatarTone: 'forest',
  },
  {
    id: 'psy-rhea-nair',
    slug: 'rhea-nair',
    name: 'Rhea Nair',
    professionalTitle: 'Counselling Psychologist',
    headline: 'A calm, practical space for young people and their families.',
    biography:
      'Rhea works with teenagers and young adults on school pressure, friendships, sleep and family expectations. She keeps guardians involved in a way that respects the young person’s privacy and growing independence.',
    approach:
      'Warm and structured sessions that combine conversation with small, realistic experiments between appointments. Guardian involvement is agreed openly at the start.',
    qualifications: [
      {
        title: 'M.Sc. Psychology',
        institution: 'Demo State University',
        year: 2016,
        isDemo: true,
      },
      {
        title: 'Certificate in Adolescent Wellbeing',
        institution: 'Fictional Child & Family Centre',
        year: 2020,
        isDemo: true,
      },
    ],
    specialties: ['Adolescent wellbeing', 'Anxiety & stress', 'Sleep & routine'],
    languages: ['English', 'Malayalam', 'Tamil'],
    yearsExperience: 8,
    serviceIds: ['svc-initial', 'svc-individual', 'svc-adolescent', 'svc-followup'],
    availability: [
      rule('av-rhea-1', 1, '15:00', '19:00'),
      rule('av-rhea-2', 3, '15:00', '19:00'),
      rule('av-rhea-3', 4, '10:00', '13:00'),
      rule('av-rhea-4', 6, '09:00', '13:00'),
    ],
    isActive: true,
    verificationStatus: 'demo',
    avatarTone: 'sand',
  },
  {
    id: 'psy-arjun-verma',
    slug: 'arjun-verma',
    name: 'Arjun Verma',
    professionalTitle: 'Counselling Psychologist',
    headline: 'Space to think about work, pressure and what comes next.',
    biography:
      'Arjun works with professionals and students who are rethinking their relationship with work. Sessions focus on sustainable routines, clear boundaries and the stories people carry about achievement.',
    approach:
      'Goal-focused but unhurried. Short reviews every few sessions keep the work honest about what is helping and what needs to change.',
    qualifications: [
      {
        title: 'M.A. Psychology',
        institution: 'Sample Institute (fictional)',
        year: 2018,
        isDemo: true,
      },
    ],
    specialties: ['Workplace burnout', 'Career & work concerns', 'Anxiety & stress'],
    languages: ['English', 'Hindi', 'Punjabi'],
    yearsExperience: 6,
    serviceIds: ['svc-initial', 'svc-individual', 'svc-followup'],
    availability: [
      rule('av-arjun-1', 2, '08:00', '11:00'),
      rule('av-arjun-2', 4, '08:00', '11:00'),
      rule('av-arjun-3', 5, '14:00', '18:00'),
    ],
    isActive: true,
    verificationStatus: 'demo',
    avatarTone: 'clay',
  },
];

export const psychologistById = new Map(
  psychologists.map((psychologist) => [psychologist.id, psychologist]),
);

export const psychologistBySlug = new Map(
  psychologists.map((psychologist) => [psychologist.slug, psychologist]),
);

export const SPECIALTIES: ReadonlyArray<string> = Array.from(
  new Set(psychologists.flatMap((psychologist) => psychologist.specialties)),
).sort((a, b) => a.localeCompare(b));

export const LANGUAGES: ReadonlyArray<string> = Array.from(
  new Set(psychologists.flatMap((psychologist) => psychologist.languages)),
).sort((a, b) => a.localeCompare(b));
