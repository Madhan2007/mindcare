import { Link } from 'react-router-dom';
import {
  Clock,
  Mail,
  MessageCircle,
  ShieldCheck,
  Video,
} from 'lucide-react';
import {
  Badge,
  Card,
  Container,
  Section,
  SectionHeading,
  buttonClasses,
} from '@/components/ui';
import { PageHeader } from '@/components/ui/PageHeader';
import { Reveal } from '@/components/shared/Reveal';
import { EmergencyNotice } from '@/components/shared/Notices';
import { useDocumentTitle } from '@/features/appointments/utils';
import { contactConfig, whatsappHref, whatsappIsAvailable } from '@/config/contact';

const guidelines = [
  {
    title: 'Keep the first message simple',
    body: 'A short hello and the best way to reach you is enough. You do not need to explain your whole story.',
  },
  {
    title: 'Choose your comfort level',
    body: 'You can ask for a WhatsApp message, a Google Meet conversation or an email reply.',
  },
  {
    title: 'We will be honest',
    body: 'If MindCare is not the right kind of support, we will tell you and, where possible, point you toward appropriate help.',
  },
] as const;

export function ContactPage() {
  useDocumentTitle('Contact MindCare');
  const whatsappLink = whatsappHref(
    'Hello MindCare, I would like to ask about an online conversation.',
  );

  return (
    <>
      <section className="surface-wash border-b border-border/60">
        <Container className="py-12 sm:py-16">
          <Reveal variant="fade" once>
            <PageHeader
              eyebrow="Contact"
              title="You can start with a simple hello."
              description="Reach out through WhatsApp, email or the request form. We will talk about what you are looking for and how MindCare can help: no diagnosis, no pressure."
            />
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Badge tone="sage">Online support</Badge>
              <Badge tone="sand">Placeholder contact details</Badge>
            </div>
          </Reveal>
        </Container>
      </section>

      <Section tone="cream">
        <Container>
          <Reveal variant="rise" once>
            <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
            <div className="space-y-5">
              <Card padding="lg">
                <div className="flex items-start gap-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-sage-light text-forest">
                    <MessageCircle aria-hidden="true" className="size-5" />
                  </span>
                  <div className="min-w-0">
                    <h2 className="text-2xl">WhatsApp</h2>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      A simple way to ask a question or start arranging a conversation.
                    </p>
                    <p className="mt-4 text-base font-semibold text-forest">
                      {contactConfig.whatsappNumber ?? contactConfig.whatsappPlaceholder}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-muted">
                      {whatsappIsAvailable
                        ? 'Confirmed MindCare WhatsApp number.'
                        : 'Configuration placeholder: the client has not supplied a verified WhatsApp number yet. No WhatsApp link is created in this prototype.'}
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
                      <Link to="/book" className={buttonClasses('secondary', 'sm', 'mt-4')}>
                        Use the demo request form
                      </Link>
                    )}
                    <p className="mt-3 rounded-control bg-cream/80 px-3 py-2 text-xs leading-relaxed text-muted">
                      {contactConfig.privacyNote}
                    </p>
                  </div>
                </div>
              </Card>

              <Card padding="lg">
                <div className="flex items-start gap-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-sage-light text-forest">
                    <Video aria-hidden="true" className="size-5" />
                  </span>
                  <div>
                    <h2 className="text-2xl">Google Meet</h2>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      Some online conversations may take place over Google Meet. We agree a time
                      first and share the meeting details with you directly.
                    </p>
                    <p className="mt-3 rounded-control bg-cream/80 px-3 py-2 text-xs leading-relaxed text-muted">
                      {contactConfig.meetPolicy}
                    </p>
                  </div>
                </div>
              </Card>

              <Card padding="lg">
                <div className="flex items-start gap-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-sage-light text-forest">
                    <Mail aria-hidden="true" className="size-5" />
                  </span>
                  <div>
                    <h2 className="text-2xl">Email</h2>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      Prefer to write? Send a short note and we will reply with next steps.
                    </p>
                    <p className="mt-3 text-sm font-medium break-all text-forest">
                      {contactConfig.email}
                    </p>
                    <p className="mt-1 text-xs text-muted">
                      Example address only. Messages are not received in this prototype.
                    </p>
                  </div>
                </div>
              </Card>
            </div>

            <div className="space-y-5">
              <Card tone="sage" padding="lg">
                <h2 className="text-2xl">How to reach out</h2>
                <ul className="mt-5 space-y-4">
                  {guidelines.map((item) => (
                    <li key={item.title}>
                      <p className="text-sm font-semibold text-forest">{item.title}</p>
                      <p className="mt-0.5 text-sm leading-relaxed text-ink/75">{item.body}</p>
                    </li>
                  ))}
                </ul>
              </Card>

              <Card padding="lg">
                <div className="flex items-center gap-2">
                  <Clock aria-hidden="true" className="size-4 text-sage-deep" />
                  <h2 className="text-xl">When we reply</h2>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  MindCare is not a live chat or emergency service. Reply times are not guaranteed in
                  this prototype. In a live service, the team would share its actual response hours.
                </p>
              </Card>

              <Card padding="lg">
                <div className="flex items-center gap-2">
                  <ShieldCheck aria-hidden="true" className="size-4 text-sage-deep" />
                  <h2 className="text-xl">Privacy</h2>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  We ask only for what is needed to arrange a conversation. Please do not send
                  clinical records, diagnoses, medication details or other sensitive information in
                  a first message.
                </p>
                <Link
                  to="/policies/privacy"
                  className="mt-3 inline-block text-sm font-medium text-forest underline underline-offset-4"
                >
                  Read the privacy notice
                </Link>
              </Card>

              <Card tone="forest" padding="lg">
                <h2 className="text-2xl text-paper">Prefer a form?</h2>
                <p className="mt-2 text-sm leading-relaxed text-paper/75">
                  Share a few basic details and we will show you a clearly labelled demo request. No
                  message is actually sent.
                </p>
                <Link
                  to="/book"
                  className={buttonClasses('secondary', 'sm', 'mt-4 bg-paper')}
                >
                  Request a conversation
                </Link>
              </Card>
            </div>
          </div>

          <div className="mt-8">
            <EmergencyNotice />
          </div>
          </Reveal>
        </Container>
      </Section>

      <Section tone="paper">
        <Container>
          <Reveal variant="rise" once>
            <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <SectionHeading
              eyebrow="Before you write"
              title="You do not have to know what to say."
              description="“Hello, I would like to know more” is a perfectly good first message."
            />
            <div className="prose-mindcare space-y-4 text-base leading-relaxed text-ink/80">
              <p>
                It can feel daunting to contact a service for the first time. You may be unsure
                whether your situation is “serious enough”, what to ask, or whether support is right
                for you.
              </p>
              <p>
                You are welcome to ask those questions directly. We will not pressure you to share
                more than you are comfortable with, and we will not promise an outcome we cannot
                guarantee.
              </p>
              <p>
                If you are looking for diagnosis, clinical therapy, psychiatric care or urgent help,
                we will be honest that MindCare is not the right service and encourage you to seek
                qualified professional support.
              </p>
            </div>
          </div>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
