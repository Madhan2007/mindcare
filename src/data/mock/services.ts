import type { Service } from '@/types/domain';

/**
 * Demo services. Durations and fee display are sample values for the frontend milestone and
 * must be confirmed by the clinic owner before launch.
 */
export const services: ReadonlyArray<Service> = [
  {
    id: 'svc-initial',
    slug: 'initial-consultation',
    name: 'Initial consultation',
    shortDescription:
      'A first conversation to understand what brings you in and agree on next steps.',
    description:
      'A longer first appointment with a psychologist. It is a space to describe what you are looking for, ask questions about how counselling works, and decide together whether continuing sessions here feels right.',
    suitableFor:
      'Anyone meeting a MindCare psychologist for the first time, or returning after a long break.',
    durationMinutes: 60,
    feeInr: 1800,
    isActive: true,
    isDemo: true,
  },
  {
    id: 'svc-individual',
    slug: 'individual-counselling',
    name: 'Individual counselling',
    shortDescription: 'Ongoing one-to-one sessions at a steady, agreed rhythm.',
    description:
      'Regular one-to-one appointments focused on the concerns you choose to work on. Your psychologist will agree a review point with you so the pace and direction stay useful.',
    suitableFor:
      'Adults looking for a consistent space to talk through stress, worry, low mood, transitions or relationships.',
    durationMinutes: 50,
    feeInr: 1500,
    isActive: true,
    isDemo: true,
  },
  {
    id: 'svc-couples',
    slug: 'couples-counselling',
    name: 'Couples counselling',
    shortDescription: 'A shared space for two people to be heard and find a way forward.',
    description:
      'Sessions for two people in a relationship who want a structured space to talk. The psychologist helps both people be heard; the focus is communication and understanding, not assigning blame.',
    suitableFor:
      'Couples who want support with communication, conflict patterns or a significant change.',
    durationMinutes: 75,
    feeInr: 2400,
    isActive: true,
    isDemo: true,
  },
  {
    id: 'svc-adolescent',
    slug: 'adolescent-counselling',
    name: 'Adolescent counselling',
    shortDescription:
      'Support for young people aged 13–17, with a guardian involved in booking.',
    description:
      'A confidential space for teenagers, with clear agreement about what is shared with a parent or guardian. A guardian must complete the appointment request for anyone under 18.',
    suitableFor:
      'Young people aged 13–17 and their families, where school, friendships, mood or family change feels hard.',
    durationMinutes: 50,
    feeInr: 1600,
    isActive: true,
    isDemo: true,
  },
  {
    id: 'svc-followup',
    slug: 'follow-up-review',
    name: 'Follow-up review',
    shortDescription: 'A shorter check-in for people already seeing a MindCare psychologist.',
    description:
      'Available to existing patients for a brief review between regular appointments. Your psychologist will suggest this only when it is clinically appropriate.',
    suitableFor: 'Existing MindCare patients, on your psychologist’s suggestion.',
    durationMinutes: 30,
    feeInr: 900,
    isActive: true,
    isDemo: true,
  },
];

export const serviceById = new Map(services.map((service) => [service.id, service]));
export const serviceBySlug = new Map(services.map((service) => [service.slug, service]));
