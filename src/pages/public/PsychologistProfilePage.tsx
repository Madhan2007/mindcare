import { Link, useParams } from 'react-router-dom';
import {
  ArrowRight,
  BadgeCheck,
  CalendarDays,
  Clock,
  GraduationCap,
  Languages,
  MapPin,
  Quote,
  Star,
} from 'lucide-react';
import {
  Avatar,
  Badge,
  Card,
  Container,
  EmptyState,
  ErrorState,
  Section,
  Skeleton,
  buttonClasses,
} from '@/components/ui';
import { DemoDataNotice } from '@/components/shared/Notices';
import { usePsychologistBySlug, useApprovedReviews } from '@/features/psychologists/hooks';
import { useServices } from '@/features/services/hooks';
import { useDocumentTitle } from '@/features/appointments/utils';
import { WEEKDAY_LABELS, type Weekday } from '@/types/domain';
import { clinicProfile } from '@/data/mock/clinic';
import { formatInr } from '@/lib/format';

const WEEK_ORDER: ReadonlyArray<Weekday> = [1, 2, 3, 4, 5, 6, 0];

export function PsychologistProfilePage() {
  const { slug } = useParams<{ slug: string }>();
  const psychologistQuery = usePsychologistBySlug(slug);
  const servicesQuery = useServices();
  const reviewsQuery = useApprovedReviews(psychologistQuery.data?.id);
  const psychologist = psychologistQuery.data;

  useDocumentTitle(psychologist ? psychologist.name : 'Psychologist profile');

  if (psychologistQuery.isPending) {
    return (
      <Container className="py-14">
        <div className="grid gap-8 lg:grid-cols-[1.4fr_0.6fr]">
          <div>
            <Skeleton className="h-6 w-40" />
            <Skeleton className="mt-6 h-14 w-3/4" />
            <Skeleton className="mt-4 h-5 w-1/2" />
            <Skeleton className="mt-10 h-40 w-full" />
          </div>
          <Skeleton className="h-80 w-full" />
        </div>
      </Container>
    );
  }

  if (psychologistQuery.isError) {
    return (
      <Container className="py-14">
        <ErrorState
          title="Profile could not be loaded"
          description="The demo profile failed to load. Please try again."
          onRetry={() => void psychologistQuery.refetch()}
        />
      </Container>
    );
  }

  if (!psychologist) {
    return (
      <Container className="py-16">
        <EmptyState
          title="We could not find that profile"
          description="The psychologist may have moved or the link may be out of date. Browse the directory to find someone else."
          action={
            <Link to="/psychologists" className={buttonClasses('primary', 'md')}>
              Back to directory
            </Link>
          }
        />
      </Container>
    );
  }

  const offeredServices = (servicesQuery.data ?? []).filter((service) =>
    psychologist.serviceIds.includes(service.id),
  );

  const availabilityByWeekday = new Map<Weekday, string[]>();
  for (const rule of psychologist.availability) {
    const existing = availabilityByWeekday.get(rule.weekday) ?? [];
    existing.push(`${rule.startTime}–${rule.endTime}`);
    availabilityByWeekday.set(rule.weekday, existing);
  }

  const reviews = reviewsQuery.data ?? [];

  return (
    <>
      <section className="surface-wash border-b border-border/70">
        <Container className="py-10 sm:py-14">
          <Link
            to="/psychologists"
            className="text-sm font-medium text-forest underline-offset-4 hover:underline"
          >
            ← All psychologists
          </Link>

          <div className="mt-7 grid gap-10 lg:grid-cols-[1.45fr_0.55fr] lg:gap-14">
            <div>
              <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                <Avatar name={psychologist.name} tone={psychologist.avatarTone} size="xl" />
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge tone="sage">
                      <BadgeCheck aria-hidden="true" className="size-3" />
                      Demo profile
                    </Badge>
                    <Badge tone="neutral">In-person only</Badge>
                  </div>
                  <h1 className="mt-3 text-3xl leading-tight sm:text-4xl lg:text-[2.9rem]">
                    {psychologist.name}
                  </h1>
                  <p className="mt-1 text-base text-muted">{psychologist.professionalTitle}</p>
                  <p className="mt-4 max-w-xl text-base leading-relaxed text-ink/75">
                    {psychologist.headline}
                  </p>
                </div>
              </div>

              <dl className="mt-8 grid gap-4 sm:grid-cols-3">
                <div className="rounded-card border border-border bg-paper p-4">
                  <dt className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-muted uppercase">
                    <Languages aria-hidden="true" className="size-3.5" />
                    Languages
                  </dt>
                  <dd className="mt-1.5 text-sm text-ink/80">{psychologist.languages.join(', ')}</dd>
                </div>
                <div className="rounded-card border border-border bg-paper p-4">
                  <dt className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-muted uppercase">
                    <Clock aria-hidden="true" className="size-3.5" />
                    Experience
                  </dt>
                  <dd className="mt-1.5 text-sm text-ink/80">
                    {psychologist.yearsExperience} years (demo)
                  </dd>
                </div>
                <div className="rounded-card border border-border bg-paper p-4">
                  <dt className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-muted uppercase">
                    <MapPin aria-hidden="true" className="size-3.5" />
                    Where
                  </dt>
                  <dd className="mt-1.5 text-sm text-ink/80">
                    {clinicProfile.city} clinic
                    <span className="block text-xs text-muted">Address placeholder</span>
                  </dd>
                </div>
              </dl>
            </div>

            <Card padding="lg" className="h-fit lg:sticky lg:top-24">
              <p className="text-xs font-semibold tracking-[0.16em] text-sage uppercase">
                Book a visit
              </p>
              <h2 className="mt-2 text-xl leading-snug">Request an in-person appointment</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Choose a service and an available time, then review the details before submitting.
              </p>
              <Link
                to={`/book/${psychologist.id}`}
                className={buttonClasses('primary', 'md', 'mt-5 w-full')}
              >
                Book with {psychologist.name.split(' ')[0]}
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
              <div className="mt-4 space-y-2 border-t border-border/80 pt-4 text-xs text-muted">
                <p className="flex items-start gap-2">
                  <MapPin aria-hidden="true" className="mt-0.5 size-3.5 shrink-0" />
                  {clinicProfile.city} — exact address confirmed by the clinic
                </p>
                <p className="flex items-start gap-2">
                  <CalendarDays aria-hidden="true" className="mt-0.5 size-3.5 shrink-0" />
                  Demo mode: no real request is sent
                </p>
              </div>
            </Card>
          </div>
        </Container>
      </section>

      <Section tone="cream" className="py-12 sm:py-16">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1.45fr_0.55fr] lg:gap-14">
            <div className="space-y-8">
              <Card padding="lg">
                <h2 className="text-2xl">About</h2>
                <div className="mt-3 space-y-3 text-sm leading-relaxed text-ink/80">
                  <p>{psychologist.biography}</p>
                </div>
              </Card>

              <Card padding="lg">
                <h2 className="text-2xl">Approach</h2>
                <p className="mt-3 text-sm leading-relaxed text-ink/80">{psychologist.approach}</p>
              </Card>

              <Card padding="lg">
                <h2 className="text-2xl">Areas of focus</h2>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {psychologist.specialties.map((specialty) => (
                    <li key={specialty}>
                      <Badge tone="sage">{specialty}</Badge>
                    </li>
                  ))}
                </ul>
                <h3 className="mt-6 text-lg">Services offered</h3>
                {servicesQuery.isPending ? (
                  <p className="mt-2 text-sm text-muted">Loading services…</p>
                ) : offeredServices.length === 0 ? (
                  <p className="mt-2 text-sm text-muted">
                    No services are currently listed for this psychologist. Please contact the
                    clinic.
                  </p>
                ) : (
                  <ul className="mt-3 divide-y divide-border/80">
                    {offeredServices.map((service) => (
                      <li key={service.id} className="flex flex-wrap items-center justify-between gap-2 py-3">
                        <div>
                          <p className="text-sm font-medium text-forest">{service.name}</p>
                          <p className="text-xs text-muted">{service.durationMinutes} minutes</p>
                        </div>
                        <p className="text-sm text-ink/80">{formatInr(service.feeInr)}</p>
                      </li>
                    ))}
                  </ul>
                )}
              </Card>

              <Card padding="lg">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="text-2xl">Credentials</h2>
                  <Badge tone="warning">Demo only — not verified</Badge>
                </div>
                <ul className="mt-4 space-y-4">
                  {psychologist.qualifications.map((qualification) => (
                    <li key={qualification.title} className="flex gap-3">
                      <GraduationCap aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-sage" />
                      <div>
                        <p className="text-sm font-medium text-forest">{qualification.title}</p>
                        <p className="text-sm text-muted">
                          {qualification.institution}
                          {qualification.year ? ` · ${qualification.year}` : ''}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 rounded-control bg-cream px-3 py-2 text-xs leading-relaxed text-muted">
                  These qualifications are fictional placeholders. Production profiles must show
                  verified registration details supplied by the clinic, never invented credentials.
                </p>
              </Card>

              <Card padding="lg">
                <h2 className="text-2xl">Sample reviews</h2>
                <p className="mt-2 text-sm text-muted">
                  Only consented, moderated reviews are intended to appear here. The entries below
                  are sample placeholders for layout review.
                </p>
                {reviewsQuery.isPending ? (
                  <p className="mt-4 text-sm text-muted">Loading sample reviews…</p>
                ) : reviews.length === 0 ? (
                  <p className="mt-4 rounded-control border border-dashed border-border px-3 py-4 text-sm text-muted">
                    No published reviews for this profile.
                  </p>
                ) : (
                  <ul className="mt-4 space-y-3">
                    {reviews.map((review) => (
                      <li key={review.id} className="rounded-control border border-border bg-cream/60 p-4">
                        <div className="flex items-center gap-2">
                          <Quote aria-hidden="true" className="size-4 text-sage" />
                          <div className="flex items-center gap-0.5" aria-label={`${review.rating} out of 5 sample rating`}>
                            {Array.from({ length: 5 }, (_, index) => (
                              <Star
                                key={index}
                                aria-hidden="true"
                                className={
                                  index < review.rating
                                    ? 'size-3.5 fill-sand text-sand'
                                    : 'size-3.5 text-border'
                                }
                              />
                            ))}
                          </div>
                          <Badge tone="neutral">Sample</Badge>
                        </div>
                        <p className="mt-2 text-sm leading-relaxed text-ink/80">{review.text}</p>
                        <p className="mt-2 text-xs text-muted">{review.patientDisplayName}</p>
                      </li>
                    ))}
                  </ul>
                )}
              </Card>
            </div>

            <div className="space-y-5">
              <Card padding="lg">
                <h2 className="text-lg">Sample working pattern</h2>
                <p className="mt-1 text-xs text-muted">
                  Demo hours. Live availability is confirmed in the booking flow.
                </p>
                <ul className="mt-4 space-y-2 text-sm">
                  {WEEK_ORDER.map((weekday) => {
                    const windows = availabilityByWeekday.get(weekday);
                    return (
                      <li
                        key={weekday}
                        className="flex items-baseline justify-between gap-3 border-b border-border/60 pb-2 last:border-0 last:pb-0"
                      >
                        <span className={windows ? 'text-ink/80' : 'text-muted/70'}>
                          {WEEKDAY_LABELS[weekday]}
                        </span>
                        <span className={windows ? 'text-right text-xs text-muted' : 'text-xs text-muted/70'}>
                          {windows ? windows.join(', ') : 'Not available'}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </Card>

              <Card tone="sage" padding="lg">
                <h2 className="text-lg">Before your first visit</h2>
                <ul className="mt-3 space-y-2 text-sm leading-relaxed text-ink/80">
                  <li>The clinic will confirm your appointment by email or phone.</li>
                  <li>Arrive a few minutes early; the waiting area is private.</li>
                  <li>You do not need a referral or a diagnosis to book.</li>
                </ul>
                <Link
                  to="/policies/cancellation"
                  className="mt-4 inline-block text-sm font-medium text-forest underline underline-offset-4"
                >
                  Read the cancellation policy
                </Link>
              </Card>

              <DemoDataNotice />
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
