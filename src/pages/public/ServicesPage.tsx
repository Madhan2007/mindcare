import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  Info,
  MessageCircle,
  ShieldAlert,
  Video,
} from 'lucide-react';
import {
  Badge,
  Card,
  Container,
  EmptyState,
  ErrorState,
  Section,
  SectionHeading,
  buttonClasses,
} from '@/components/ui';
import { PageHeader } from '@/components/ui/PageHeader';
import { Reveal } from '@/components/shared/Reveal';
import { EmergencyNotice } from '@/components/shared/Notices';
import { ServiceCard } from '@/features/services/components/ServiceCard';
import { useServices } from '@/features/services/hooks';
import { useDocumentTitle } from '@/features/appointments/utils';
import { contactConfig, whatsappHref, whatsappIsAvailable } from '@/config/contact';

const boundaries = [
  'We do not diagnose mental health conditions.',
  'We do not provide psychiatric care or medication advice.',
  'We do not provide clinical psychotherapy through this prototype.',
  'We are not an emergency or crisis service.',
] as const;

export function ServicesPage() {
  useDocumentTitle('Emotional wellness support');
  const servicesQuery = useServices();
  const whatsappLink = whatsappHref(
    'Hello MindCare, I would like to ask about an online conversation.',
  );

  return (
    <>
      <section className="surface-wash border-b border-border/60">
        <Container className="py-12 sm:py-16">
          <Reveal variant="fade" once>
            <PageHeader
              eyebrow="Our support"
              title="Emotional wellness support, online."
              description="Warm, non-clinical conversations through WhatsApp and Google Meet. A space to express yourself, understand your emotions and feel a little less alone."
              actions={
                <Link to="/book" className={buttonClasses('primary', 'md')}>
                  Request an introductory conversation
                </Link>
              }
            />
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Badge tone="sage">
                <MessageCircle aria-hidden="true" className="size-3.5" />
                WhatsApp
              </Badge>
              <Badge tone="sage">
                <Video aria-hidden="true" className="size-3.5" />
                Google Meet
              </Badge>
              <Badge tone="sand">Non-clinical</Badge>
            </div>
          </Reveal>
        </Container>
      </section>

      <Section tone="cream">
        <Container>
          <Reveal variant="rise" once>
            <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <SectionHeading
                eyebrow="How it works"
                title="A gentle start."
                description="There is no form asking for symptoms or clinical history. We only need enough information to arrange a conversation."
              />
            </div>
            <div className="prose-mindcare space-y-4 text-base leading-relaxed text-ink/80">
              <p>
                Starting a conversation is simple. Send a short message through the contact page or
                request form: you do not need to explain everything.
              </p>
              <p>
                We agree whether WhatsApp or Google Meet feels comfortable, and find a time that
                works. From there, we have a warm, non-clinical conversation at your pace. You
                decide what you would like to share.
              </p>
            </div>
          </div>
          </Reveal>
        </Container>
      </Section>

      <Section tone="paper">
        <Container>
          <Reveal variant="rise" once>
            <SectionHeading
              eyebrow="Ways to talk"
              title="Choose the kind of space you need."
            description="These are sample support formats for the review prototype. We will confirm the exact format, timing and any fees with you before anything is arranged."
          />

          <div className="mt-9">
            {servicesQuery.isPending ? (
              <div className="grid gap-5 sm:grid-cols-2" aria-hidden="true">
                {Array.from({ length: 4 }, (_, index) => (
                  <Card key={index} padding="lg" className="h-72">
                    <div className="h-full animate-pulse rounded bg-sage-light/70" />
                  </Card>
                ))}
              </div>
            ) : servicesQuery.isError ? (
              <ErrorState
                title="Support formats could not be loaded"
                description="The demo catalogue failed to load. Please retry."
                onRetry={() => void servicesQuery.refetch()}
              />
            ) : servicesQuery.data.length === 0 ? (
              <EmptyState
                title="No support formats listed yet"
                description="Please contact us and we will help you find the right starting point."
                action={
                  <Link to="/contact" className={buttonClasses('primary', 'md')}>
                    Contact MindCare
                  </Link>
                }
              />
            ) : (
              <div className="grid gap-5 sm:grid-cols-2">
                {servicesQuery.data.map((service, index) => (
                  <ServiceCard key={service.id} service={service} index={index} />
                ))}
              </div>
            )}
          </div>

          <p className="mt-6 flex items-start gap-2.5 rounded-card border border-sand/60 bg-sand-light/35 p-4 text-sm leading-relaxed text-ink/75">
            <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-warning" />
            Consultation length, provider details and pricing are not yet confirmed. Public copy uses
            “Contact us to enquire” rather than inventing those details.
          </p>
          </Reveal>
        </Container>
      </Section>

      <Section tone="cream">
        <Container>
          <Reveal variant="rise" once>
            <div className="grid gap-5 lg:grid-cols-2">
              <Card tone="sage" padding="lg">
              <h2 className="text-2xl">What this support is</h2>
              <ul className="mt-5 space-y-3 text-sm leading-relaxed text-ink/80">
                {[
                  'A safe, compassionate space to express yourself.',
                  'Empathetic listening without judgement.',
                  'Gentle reflection and everyday coping ideas.',
                  'Encouragement and a reminder that you are not alone.',
                  'General self-care resources you can explore at your own pace.',
                ].map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <CheckCircle2 aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-forest" />
                    {item}
                  </li>
                ))}
              </ul>
            </Card>

            <Card padding="lg" className="border-sand/80">
              <div className="flex items-center gap-2">
                <ShieldAlert aria-hidden="true" className="size-4 text-warning" />
                <h2 className="text-2xl">What it is not</h2>
              </div>
              <ul className="mt-5 space-y-3 text-sm leading-relaxed text-muted">
                {boundaries.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 size-1.5 shrink-0 rounded-full bg-danger/70"
                    />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-5 rounded-control bg-cream/80 px-3.5 py-3 text-xs leading-relaxed text-muted">
                Non-clinical emotional wellness support is not a substitute for professional mental
                healthcare. If you need clinical support, please speak with a qualified professional.
              </p>
            </Card>
          </div>

          <div className="mt-8 grid gap-5 lg:grid-cols-2">
            <Card padding="lg">
              <div className="flex items-center gap-2">
                <MessageCircle aria-hidden="true" className="size-5 text-sage-deep" />
                <h2 className="text-xl">WhatsApp</h2>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                WhatsApp is for short, simple messages to ask a question or arrange a conversation.
                {contactConfig.whatsappIsPlaceholder
                  ? ' The number shown in this prototype is a placeholder until the client confirms a verified business number.'
                  : ' The number below is the confirmed MindCare contact number.'}
              </p>
              <p className="mt-3 text-sm font-medium text-forest">
                {contactConfig.whatsappNumber ?? contactConfig.whatsappPlaceholder}
                {!whatsappIsAvailable ? (
                  <span className="mt-1 block text-xs font-normal text-muted">
                    Configuration placeholder: no WhatsApp link is created.
                  </span>
                ) : null}
              </p>
              {whatsappLink ? (
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className={buttonClasses('primary', 'sm', 'mt-4')}
                >
                  Message on WhatsApp
                </a>
              ) : (
                <Link to="/contact" className={buttonClasses('secondary', 'sm', 'mt-4')}>
                  Contact us to enquire
                </Link>
              )}
              <p className="mt-3 text-xs leading-relaxed text-muted">{contactConfig.privacyNote}</p>
            </Card>

            <Card padding="lg">
              <div className="flex items-center gap-2">
                <Video aria-hidden="true" className="size-5 text-sage-deep" />
                <h2 className="text-xl">Google Meet</h2>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Some conversations may take place over Google Meet. We will agree a time first and
                share the meeting details directly. This website does not create a meeting link or
                schedule a meeting on its own.
              </p>
              <p className="mt-3 rounded-control bg-cream/80 px-3.5 py-3 text-xs leading-relaxed text-muted">
                {contactConfig.meetPolicy}
              </p>
              <Link to="/book" className={buttonClasses('secondary', 'sm', 'mt-4')}>
                Request a conversation
              </Link>
            </Card>
          </div>

          <div className="mt-8">
            <EmergencyNotice />
          </div>
          </Reveal>
        </Container>
      </Section>

      <section className="surface-forest bg-forest py-16 text-paper sm:py-20">
        <Container>
          <Reveal variant="rise" once>
            <div className="grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <h2 className="text-3xl leading-tight text-paper sm:text-4xl">
                Not sure where to start? That is okay.
              </h2>
              <p className="mt-3 max-w-xl text-base leading-relaxed text-paper/70">
                You can simply say hello. We can talk about what you are looking for and whether
                MindCare feels like the right kind of support.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <Link to="/contact" className={buttonClasses('secondary', 'lg', 'justify-center bg-paper')}>
                Talk to us
              </Link>
              <Link
                to="/resources"
                className={buttonClasses(
                  'ghost',
                  'lg',
                  'justify-center border border-paper/25 text-paper hover:bg-paper/10',
                )}
              >
                Browse self-care resources
              </Link>
            </div>
          </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
