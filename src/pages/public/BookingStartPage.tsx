import { Link } from 'react-router-dom';
import { ArrowRight, CalendarCheck, ShieldCheck, UserRound } from 'lucide-react';
import {
  Avatar,
  Badge,
  Card,
  Container,
  EmptyState,
  ErrorState,
  Section,
  SectionHeading,
  buttonClasses,
  CardSkeletonGrid,
} from '@/components/ui';
import { PageHeader } from '@/components/ui/PageHeader';
import { usePsychologists } from '@/features/psychologists/hooks';
import { useDocumentTitle } from '@/features/appointments/utils';
import { useClinic } from '@/features/admin/hooks';

const flow = [
  { title: 'Choose a service', body: 'Pick the appointment type that fits what you need.' },
  { title: 'Pick a date & time', body: 'See in-person slots in clinic time (IST).' },
  { title: 'Add contact details', body: 'Only what is needed to coordinate the visit.' },
  { title: 'Review & submit', body: 'Check everything before you send the demo request.' },
] as const;

export function BookingStartPage() {
  useDocumentTitle('Book an appointment');
  const psychologistsQuery = usePsychologists();
  const clinicQuery = useClinic();

  return (
    <>
      <section className="surface-wash border-b border-border/70">
        <Container className="py-12 sm:py-16">
          <PageHeader
            eyebrow="Book an appointment"
            title="Start by choosing a psychologist."
            description="You will choose a service next, then a time that works. Nothing is submitted until you review the full summary."
          />
        </Container>
      </section>

      <Section tone="cream" className="py-10 sm:py-12">
        <Container>
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {flow.map((step, index) => (
              <li key={step.title} className="flex gap-3 rounded-card border border-border bg-paper p-4">
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-sage-light text-xs font-semibold text-forest">
                  {index + 1}
                </span>
                <div>
                  <p className="text-sm font-semibold text-forest">{step.title}</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-muted">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-8 flex flex-wrap items-center gap-3 rounded-control border border-sand/50 bg-sand/10 px-4 py-3">
            <Badge tone="warning">Demo booking</Badge>
            <p className="text-sm text-ink/80">
              This preview saves requests in your browser only. No real appointment, email or SMS is
              created.
            </p>
          </div>
        </Container>
      </Section>

      <Section tone="paper" className="pt-0">
        <Container>
          <SectionHeading
            eyebrow="Step 1"
            title="Who would you like to see?"
            description={`All appointments are in person at the ${clinicQuery.data?.city ?? 'Bengaluru'} clinic. All profiles are fictional demo placeholders.`}
          />

          <div className="mt-8">
            {psychologistsQuery.isPending ? (
              <CardSkeletonGrid count={4} />
            ) : psychologistsQuery.isError ? (
              <ErrorState
                title="Psychologists could not be loaded"
                description="The demo directory failed to load. Please retry."
                onRetry={() => void psychologistsQuery.refetch()}
              />
            ) : psychologistsQuery.data.length === 0 ? (
              <EmptyState
                title="No psychologists are currently listed"
                description="Please contact the clinic to arrange an appointment."
              />
            ) : (
              <ul className="space-y-4">
                {psychologistsQuery.data.map((psychologist) => (
                  <li key={psychologist.id}>
                    <Card padding="md" className="flex flex-col gap-4 sm:flex-row sm:items-center">
                      <Avatar name={psychologist.name} tone={psychologist.avatarTone} size="md" />
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-lg leading-snug">
                            <Link
                              to={`/psychologists/${psychologist.slug}`}
                              className="hover:text-forest-deep"
                            >
                              {psychologist.name}
                            </Link>
                          </h3>
                          <Badge tone="sage">{psychologist.professionalTitle}</Badge>
                        </div>
                        <p className="mt-1 text-sm text-muted">{psychologist.headline}</p>
                        <p className="mt-1.5 text-xs text-muted">
                          {psychologist.specialties.join(' · ')} —{' '}
                          {psychologist.languages.join(', ')}
                        </p>
                      </div>
                      <div className="flex shrink-0 gap-2">
                        <Link
                          to={`/psychologists/${psychologist.slug}`}
                          className={buttonClasses('quiet', 'sm')}
                        >
                          <UserRound aria-hidden="true" className="size-4" />
                          Profile
                        </Link>
                        <Link
                          to={`/book/${psychologist.id}`}
                          className={buttonClasses('primary', 'sm')}
                        >
                          Choose
                          <ArrowRight aria-hidden="true" className="size-4" />
                        </Link>
                      </div>
                    </Card>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <Card tone="sage" padding="md" className="flex gap-3">
              <ShieldCheck aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-forest" />
              <p className="text-sm leading-relaxed text-ink/80">
                We ask only for contact details. Please do not share symptoms or medical history in
                the booking form.
              </p>
            </Card>
            <Card padding="md" className="flex gap-3">
              <CalendarCheck aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-sage" />
              <p className="text-sm leading-relaxed text-ink/80">
                All times are shown in clinic time (IST, Asia/Kolkata). Slots are sample data in this
                preview.
              </p>
            </Card>
          </div>
        </Container>
      </Section>
    </>
  );
}
