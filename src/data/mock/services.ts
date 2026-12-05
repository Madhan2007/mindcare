import type { Service } from '@/types/domain';

/**
 * Demo support formats for the online, non-clinical service model.
 *
 * Duration and fee fields are retained because the operational demo uses them internally,
 * but the public UI deliberately shows neither: the client has not confirmed consultation
 * length or pricing. Public copy says "Contact us to enquire" instead.
 */
export const services: ReadonlyArray<Service> = [
  {
    id: 'svc-intro',
    slug: 'introductory-conversation',
    name: 'An introductory conversation',
    shortDescription:
      'A gentle first chat to ask questions, share what brought you here and see whether MindCare feels right.',
    description:
      'This is a no-pressure first conversation. You can ask how MindCare works, say as much or as little as you like, and decide whether you would like to continue. There is no assessment, diagnosis or obligation to book anything further.',
    suitableFor:
      'Anyone considering emotional wellness support for the first time, or returning after a break.',
    durationMinutes: 30,
    feeInr: null,
    isActive: true,
    isDemo: true,
  },
  {
    id: 'svc-ongoing',
    slug: 'ongoing-conversations',
    name: 'Ongoing conversations',
    shortDescription:
      'A regular online space to talk through everyday stress, change and the way you are feeling.',
    description:
      'A consistent, non-clinical space to express yourself and feel heard. Together you can decide how often to speak and what feels useful. This is emotional wellness support, not psychotherapy or clinical treatment.',
    suitableFor:
      'People who would value regular, unhurried conversations with someone who listens.',
    durationMinutes: 45,
    feeInr: null,
    isActive: true,
    isDemo: true,
  },
  {
    id: 'svc-reflection',
    slug: 'reflection-check-in',
    name: 'A reflection check-in',
    shortDescription:
      'A shorter conversation to pause, think aloud and make sense of a particular situation.',
    description:
      'Sometimes it helps to have one conversation about a decision, a transition or a week that felt heavy. A check-in offers space to reflect and gently explore what might help next.',
    suitableFor:
      'Anyone who wants a quiet space to think through a specific situation or transition.',
    durationMinutes: 30,
    feeInr: null,
    isActive: true,
    isDemo: true,
  },
  {
    id: 'svc-selfcare',
    slug: 'everyday-self-care-guidance',
    name: 'Everyday self-care guidance',
    shortDescription:
      'A conversation focused on simple routines, boundaries and everyday coping ideas.',
    description:
      'A practical, non-clinical conversation about everyday wellbeing: rest, boundaries, routines and small ways to be kinder to yourself. It is not treatment, diagnosis or medical advice.',
    suitableFor:
      'People looking for general emotional wellness ideas rather than clinical support.',
    durationMinutes: 30,
    feeInr: null,
    isActive: true,
    isDemo: true,
  },
];

export const serviceById = new Map(services.map((service) => [service.id, service]));
export const serviceBySlug = new Map(services.map((service) => [service.slug, service]));
