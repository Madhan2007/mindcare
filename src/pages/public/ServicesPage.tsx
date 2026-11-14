import { Link } from 'react-router-dom';
import { ArrowRight, Info } from 'lucide-react';
import {
  Card,
  Container,
  EmptyState,
  ErrorState,
  Section,
  SectionHeading,
  buttonClasses,
} from '@/components/ui';
import { PageHeader } from '@/components/ui/PageHeader';
import { ServiceCard } from '@/features/services/components/ServiceCard';
import { useServices } from '@/features/services/hooks';
import { useDocumentTitle } from '@/features/appointments/utils';

const notOffered = [
  'Diagnosis, psychiatric assessment or medication advice.',
  'Emergency or crisis support.',
  'Video, audio or chat-only counselling.',
  'Session notes, reports or clinical records shared online.',
] as const;

export function ServicesPage() {
  useDocumentTitle('Services');
  const servicesQuery = useServices();

  return (
    <>
      <section className="surface-wash border-b border-border/70">
        <Container className="py-12 sm:py-16">
          <PageHeader
            eyebrow="Services"
            title="Choose the kind of support you are looking for."
            description="Every appointment is in person at the clinic. Durations and fees below are sample values for this preview; the clinic will confirm the final service list."
          />
        </Container>
      </section>

      <Section tone="cream">
        <Container>
          {servicesQuery.isPending ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" aria-hidden="true">
              {Array.from({ length: 6 }, (_, index) => (
                <Card key={index} padding="lg" className="h-72">
                  <div className="h-full animate-pulse rounded bg-sage-light/70" />
                </Card>
              ))}
            </div>
          ) : servicesQuery.isError ? (
            <ErrorState
              title="Services could not be loaded"
              description="The demo service catalogue failed to load. Please retry."
              onRetry={() => void servicesQuery.refetch()}
            />
          ) : servicesQuery.data.length === 0 ? (
            <EmptyState
              title="No services listed yet"
              description="The clinic has not published any services. Please check back later or contact the clinic."
            />
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {servicesQuery.data.map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>
          )}
        </Container>
      </Section>

      <Section tone="paper">
        <Container>
          <div className="grid gap-8 lg:grid-cols-2">
            <Card padding="lg">
              <div className="flex items-center gap-2">
                <Info aria-hidden="true" className="size-4 text-forest" />
                <h2 className="text-xl">Fees and payment</h2>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Fees shown on service cards are sample values. No payment is collected on this
                website. Online payment is not available yet, and this preview never displays a
                payment success state.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                The clinic will confirm its final fee display policy and how payment is handled
                before launch.
              </p>
            </Card>
            <Card tone="sage" padding="lg">
              <h2 className="text-xl">What we do not offer</h2>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-ink/80">
                {notOffered.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-forest/50" />
                    {item}
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </Container>
      </Section>

      <Section tone="cream">
        <Container>
          <SectionHeading
            eyebrow="Next step"
            title="Not sure which service fits?"
            description="Browse psychologist profiles and their areas of focus, or contact the clinic and ask. There is no wrong first question."
            action={
              <Link to="/psychologists" className={buttonClasses('primary', 'md')}>
                Browse psychologists
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            }
          />
        </Container>
      </Section>
    </>
  );
}
