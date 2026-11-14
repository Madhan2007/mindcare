import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  HeartHandshake,
  MapPin,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  Badge,
  Card,
  Container,
  LoadingPanel,
  Section,
  SectionHeading,
  buttonClasses,
} from '@/components/ui';
import { EmergencyNotice } from '@/components/shared/Notices';
import { FaqList, type FaqItem } from '@/components/shared/FaqList';
import { ClinicRoomScene } from '@/components/shared/ClinicRoomScene';
import { usePsychologists } from '@/features/psychologists/hooks';
import { useServices } from '@/features/services/hooks';
import { PsychologistCard } from '@/features/psychologists/components/PsychologistCard';
import { ServiceCard } from '@/features/services/components/ServiceCard';
import { useDocumentTitle } from '@/features/appointments/utils';
import { clinicProfile } from '@/data/mock/clinic';

const trustPoints = [
  {
    icon: MapPin,
    title: 'In-person, always',
    body: 'A calm, private clinic room. No video calls, no chat-only sessions.',
  },
  {
    icon: ShieldCheck,
    title: 'Qualified professionals',
    body: 'Profiles show the approach, languages and specialities you can review before booking.',
  },
  {
    icon: CalendarCheck,
    title: 'Clear policies',
    body: 'Cancellation, privacy and emergency expectations are stated before you book.',
  },
  {
    icon: HeartHandshake,
    title: 'No pressure',
    body: 'No online payments, no upsells and no promised outcomes. You decide the pace.',
  },
] as const;

const firstVisitSteps = [
  {
    title: 'Choose a psychologist and service',
    body: 'Read profiles, compare approach and language, then pick a service that matches what you need.',
  },
  {
    title: 'Pick a time that works',
    body: 'See the clinic’s working hours and available in-person slots. This demo shows sample availability.',
  },
  {
    title: 'Review before submitting',
    body: 'Check the psychologist, service, time and location. In this demo, requests are saved only in your browser.',
  },
] as const;

const faqs: ReadonlyArray<FaqItem> = [
  {
    question: 'Is what I talk about confidential?',
    answer:
      'Your psychologist will explain confidentiality and its professional limits at your first appointment. The clinic’s full confidentiality policy will be published once the clinic owner and legal advisers have reviewed it.',
  },
  {
    question: 'How do I choose the right psychologist?',
    answer:
      'Start with the concern you would like support with and the language you are most comfortable speaking. Every profile lists specialities, languages and approach. If you are unsure, the clinic can help you choose when you call.',
  },
  {
    question: 'Can I book for someone else?',
    answer:
      'Yes. Please enter the contact details of the person attending, and note who is making the request in the logistics field. A parent or guardian must make the request for anyone under 18.',
  },
  {
    question: 'Do you offer online or video sessions?',
    answer:
      'No. MindCare is an in-person clinic only. Appointments take place in the clinic’s consulting rooms.',
  },
  {
    question: 'What happens if I need to cancel?',
    answer:
      'The demo booking flow uses a 24-hour notice placeholder for cancellations. The final notice period and any fee implications must be confirmed by the clinic before launch.',
  },
  {
    question: 'Is this website an emergency service?',
    answer:
      'No. This website cannot help in a crisis. If you or someone else is in immediate danger, contact your local emergency number or go to the nearest emergency department.',
  },
];

export function HomePage() {
  useDocumentTitle('A safe space to understand yourself');
  const psychologistsQuery = usePsychologists();
  const servicesQuery = useServices();

  const highlightedPsychologists = (psychologistsQuery.data ?? []).slice(0, 3);
  const highlightedServices = (servicesQuery.data ?? []).slice(0, 4);

  return (
    <>
      <section className="surface-wash relative overflow-hidden">
        <Container className="relative grid gap-12 py-14 sm:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16 lg:py-24">
          <div className="animate-fade">
            <p className="inline-flex items-center gap-2 rounded-full border border-sage/30 bg-paper/70 px-3 py-1.5 text-[0.68rem] font-semibold tracking-[0.18em] text-forest uppercase">
              <Sparkles aria-hidden="true" className="size-3.5 text-sage" />
              Psychology &amp; Wellness Clinic
            </p>
            <h1 className="mt-6 text-[2.35rem] leading-[1.05] sm:text-5xl lg:text-[3.6rem]">
              A little support can make room for a lot of change.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-ink/75 sm:text-lg">
              Thoughtful, professional counselling in a welcoming space. Find a psychologist and
              book an in-person visit at a time that works for you.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link to="/book" className={buttonClasses('primary', 'lg')}>
                Book an appointment
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
              <Link to="/psychologists" className={buttonClasses('secondary', 'lg')}>
                Meet our psychologists
              </Link>
            </div>
            <dl className="mt-10 grid max-w-xl grid-cols-2 gap-x-6 gap-y-4 border-t border-forest/10 pt-6 text-sm sm:grid-cols-3">
              <div>
                <dt className="text-xs tracking-wide text-muted uppercase">Format</dt>
                <dd className="mt-1 font-medium text-forest">In-person only</dd>
              </div>
              <div>
                <dt className="text-xs tracking-wide text-muted uppercase">Clinic</dt>
                <dd className="mt-1 font-medium text-forest">
                  {clinicProfile.city}
                  <span className="block text-xs font-normal text-muted">Address placeholder</span>
                </dd>
              </div>
              <div>
                <dt className="text-xs tracking-wide text-muted uppercase">Hours</dt>
                <dd className="mt-1 font-medium text-forest">Mon–Sat</dd>
              </div>
            </dl>
          </div>

          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-sage/10 blur-2xl" />
            <ClinicRoomScene className="w-full rounded-panel shadow-lift" />
            <div className="absolute -bottom-5 left-4 right-4 rounded-card border border-border bg-paper/95 p-4 shadow-lift backdrop-blur sm:left-6 sm:right-auto sm:max-w-[15rem]">
              <p className="text-[0.65rem] font-semibold tracking-[0.16em] text-muted uppercase">
                This demo
              </p>
              <p className="mt-1.5 text-sm leading-snug text-ink/80">
                Sample psychologists, hours and availability. No real appointments are created.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <Section tone="paper" className="py-12 sm:py-14 lg:py-16">
        <Container>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {trustPoints.map((point) => (
              <li key={point.title} className="flex gap-3.5">
                <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full bg-sage-light text-forest">
                  <point.icon aria-hidden="true" className="size-4" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-forest">{point.title}</p>
                  <p className="mt-1 text-sm leading-snug text-muted">{point.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section tone="cream" id="services">
        <Container>
          <SectionHeading
            eyebrow="How we can help"
            title="Support that fits the shape of your week."
            description="Start with a first conversation, then continue at a rhythm you and your psychologist agree on."
            action={
              <Link to="/services" className={buttonClasses('secondary', 'md')}>
                All services
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            }
          />
          <div className="mt-10">
            {servicesQuery.isPending ? (
              <LoadingPanel label="Loading services" />
            ) : servicesQuery.isError ? (
              <Card tone="cream">
                <p className="text-sm text-muted">
                  Services could not be loaded. Please refresh the page to try again.
                </p>
              </Card>
            ) : (
              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                {highlightedServices.map((service) => (
                  <ServiceCard key={service.id} service={service} />
                ))}
              </div>
            )}
          </div>
        </Container>
      </Section>

      <Section tone="paper" id="psychologists">
        <Container>
          <SectionHeading
            eyebrow="Our team"
            title="Psychologists you can get to know first."
            description="Read about each psychologist’s approach, languages and specialities before you choose. All profiles in this preview are fictional."
            action={
              <Link to="/psychologists" className={buttonClasses('secondary', 'md')}>
                View directory
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            }
          />
          <div className="mt-10">
            {psychologistsQuery.isPending ? (
              <LoadingPanel label="Loading psychologists" />
            ) : (
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {highlightedPsychologists.map((psychologist) => (
                  <PsychologistCard key={psychologist.id} psychologist={psychologist} />
                ))}
              </div>
            )}
          </div>
        </Container>
      </Section>

      <Section tone="sage">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <SectionHeading
              eyebrow="Your first visit"
              title="Simple, unhurried, and clear about what happens next."
              description="No forms asking for symptoms or history. Just enough detail to arrange the visit."
            />
            <ol className="space-y-4">
              {firstVisitSteps.map((step, index) => (
                <li key={step.title}>
                  <Card padding="md" className="flex gap-4">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-forest font-display text-base text-paper">
                      {index + 1}
                    </span>
                    <div>
                      <h3 className="text-lg leading-snug">{step.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted">{step.body}</p>
                    </div>
                  </Card>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </Section>

      <Section tone="cream">
        <Container>
          <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <SectionHeading
                eyebrow="The clinic"
                title="A quiet room, close to the city centre."
                description="Appointments take place in a private consulting room. Exact clinic contact details are placeholders in this preview and must be supplied by the clinic owner."
              />
              <dl className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-card border border-border bg-paper p-4">
                  <dt className="text-xs font-semibold tracking-wide text-muted uppercase">
                    Address
                  </dt>
                  <dd className="mt-1.5 text-sm leading-snug text-ink/80">
                    Clinic address to be confirmed
                    <br />
                    {clinicProfile.city} {clinicProfile.postalCode}
                  </dd>
                </div>
                <div className="rounded-card border border-border bg-paper p-4">
                  <dt className="text-xs font-semibold tracking-wide text-muted uppercase">
                    Opening hours
                  </dt>
                  <dd className="mt-1.5 space-y-1 text-sm leading-snug text-ink/80">
                    {clinicProfile.openingHours.map((entry) => (
                      <p key={entry.days}>
                        <span className="font-medium text-forest">{entry.days}</span>
                        <br />
                        {entry.hours}
                      </p>
                    ))}
                  </dd>
                </div>
              </dl>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link to="/contact" className={buttonClasses('primary', 'md')}>
                  Contact &amp; directions
                </Link>
                <Link to="/about" className={buttonClasses('secondary', 'md')}>
                  About the clinic
                </Link>
              </div>
            </div>

            <div className="space-y-4">
              <div className="rounded-card border border-border bg-paper p-6">
                <div className="flex items-center gap-2">
                  <CheckCircle2 aria-hidden="true" className="size-4 text-success" />
                  <p className="text-sm font-semibold text-forest">What we do not do</p>
                </div>
                <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted">
                  <li>No diagnosis, symptom scoring or treatment recommendations online.</li>
                  <li>No clinical notes or medical records in the booking form.</li>
                  <li>No online payments in this preview.</li>
                  <li>No promises of a cure or a guaranteed outcome.</li>
                </ul>
              </div>
              <EmergencyNotice />
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="paper">
        <Container className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
          <SectionHeading
            eyebrow="Questions"
            title="A few things people ask first."
            description="If your question is not here, the clinic can answer it directly."
          />
          <div>
            <FaqList items={faqs} />
            <div className="mt-6 flex items-center gap-3">
              <Badge tone="sage">Demo content</Badge>
              <Link
                to="/contact"
                className="text-sm font-medium text-forest underline underline-offset-4"
              >
                Ask the clinic a question
              </Link>
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="forest" className="py-16 sm:py-20">
        <Container>
          <div className="grid items-center gap-8 lg:grid-cols-[1.3fr_0.7fr]">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] text-sage uppercase">
                Ready when you are
              </p>
              <h2 className="mt-3 max-w-xl text-3xl leading-tight text-paper sm:text-4xl">
                Start with a profile, or see every service first.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-paper/70">
                You can review every detail before anything is submitted. This preview saves demo
                requests only in your browser and never contacts the clinic.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <Link to="/book" className={buttonClasses('secondary', 'lg', 'justify-center')}>
                Book an appointment
              </Link>
              <Link
                to="/services"
                className={buttonClasses(
                  'ghost',
                  'lg',
                  'justify-center border border-paper/25 text-paper hover:bg-paper/10',
                )}
              >
                Explore services
              </Link>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
