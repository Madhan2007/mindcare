import { Link } from 'react-router-dom';
import {
  Compass,
  HeartHandshake,
  Leaf,
  MessageCircle,
  NotebookPen,
  ShieldCheck,
  Users,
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

const values = [
  {
    icon: HeartHandshake,
    title: 'Compassion first',
    body: 'We respond with care, patience and respect for whatever you are carrying.',
  },
  {
    icon: Users,
    title: 'Everyone deserves to be heard',
    body: 'You do not need a diagnosis, a referral or a “good enough” reason to reach out.',
  },
  {
    icon: ShieldCheck,
    title: 'Honesty about boundaries',
    body: 'We are clear about what emotional wellness support can and cannot offer.',
  },
  {
    icon: Leaf,
    title: 'Privacy and discretion',
    body: 'We ask only for what is needed to arrange a conversation and keep it limited.',
  },
  {
    icon: NotebookPen,
    title: 'Self-awareness',
    body: 'We encourage gentle reflection, not self-judgement or quick fixes.',
  },
  {
    icon: Compass,
    title: 'Accessible support',
    body: 'Online conversations reduce travel and make it easier to fit support around life.',
  },
] as const;

export function AboutPage() {
  useDocumentTitle('About MindCare');

  return (
    <>
      <section className="surface-wash border-b border-border/60">
        <Container className="py-12 sm:py-16">
          <PageHeader
            eyebrow="About MindCare"
            title="A calmer, kinder space to talk."
            description="MindCare is a non-clinical emotional and mental wellness service. We offer warm, online conversations for people who would value a space to pause, express themselves and feel understood."
          />
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Badge tone="sage">Online support</Badge>
            <Badge tone="sand">Non-clinical</Badge>
            <Badge tone="neutral">WhatsApp and Google Meet</Badge>
          </div>
        </Container>
      </section>

      <Section tone="paper">
        <Container>
          <Reveal variant="rise" once>
            <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <div>
              <SectionHeading
                eyebrow="What we stand for"
                title="Support that begins with listening."
                description="We are not here to label you, fix you or tell you who you should be. We are here to make room for your experience."
              />
            </div>
            <div className="prose-mindcare space-y-4 text-base leading-relaxed text-ink/80">
              <p>
                MindCare was created around a simple belief: everyone deserves a safe, compassionate
                space to express their feelings. Sometimes that space is enough to help us
                understand ourselves a little better.
              </p>
              <p>
                Our approach is conversational and non-clinical. We listen carefully, reflect what we
                hear, and offer gentle encouragement and everyday coping ideas. We do not diagnose,
                prescribe or provide clinical treatment through this service.
              </p>
              <p>
                We are honest about what we can offer. If you need clinical mental health support,
                we will encourage you to speak with a qualified professional. If you are in
                immediate danger, we will point you to emergency services.
              </p>
            </div>
            </div>
          </Reveal>
        </Container>
      </Section>

      <Section tone="cream">
        <Container>
          <Reveal variant="rise" once>
            <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            <SectionHeading
              eyebrow="Our approach"
              title="What you can expect."
              description="No surprises, no pressure and no clinical claims. MindCare was created around a simple sequence of steps to make starting a conversation as easy as possible."
            />
            <div className="prose-mindcare space-y-4 text-base leading-relaxed text-ink/80">
              <p>
                We start by listening. There is no intake questionnaire, no symptom scoring and no
                diagnosis in this service. Instead, we agree the channel and time together before
                anything is arranged.
              </p>
              <p>
                Conversations may happen through WhatsApp or Google Meet. If clinical or emergency
                support is more appropriate, we will say so and encourage you to contact a
                qualified professional or local service.
              </p>
            </div>
          </div>
          </Reveal>
        </Container>
      </Section>

      <Section tone="paper">
        <Container>
          <SectionHeading
            eyebrow="What we value"
            title="Six commitments we try to keep visible."
            align="center"
          />
          <Reveal variant="rise" once>
            <ul className="mt-10 grid gap-x-10 sm:grid-cols-2">
            {values.map((value, index) => (
              <li key={value.title} className="flex gap-4 border-t border-border/80 py-5">
                <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-forest text-paper font-semibold text-xs">
                  {index + 1}
                </span>
                <value.icon aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-sage-deep" />
                <div>
                  <h3 className="text-lg leading-snug">{value.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{value.body}</p>
                </div>
              </li>
            ))}
          </ul>
          </Reveal>
        </Container>
      </Section>

      <Section tone="sage">
        <Container>
          <Reveal variant="rise" once>
            <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            <div>
              <SectionHeading
                eyebrow="Our team"
                title="We are not publishing provider profiles yet."
                description="Provider qualifications, registrations and experience are still being confirmed by the client. We will not invent or display credentials before they are verified."
              />
              <p className="mt-5 max-w-xl text-sm leading-relaxed text-ink/75">
                In the meantime, you can contact us to ask who you would be speaking with, what the
                conversation involves, and whether it feels like the right fit.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link to="/contact" className={buttonClasses('primary', 'md')}>
                  Ask about the team
                </Link>
                <Link to="/services" className={buttonClasses('secondary', 'md')}>
                  See how support works
                </Link>
              </div>
            </div>
            <Card tone="forest" padding="lg">
              <MessageCircle aria-hidden="true" className="size-6 text-sand" />
              <h3 className="mt-4 text-2xl text-paper">A note on boundaries</h3>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-paper/75">
                <li>We are not a diagnosis or clinical assessment service.</li>
                <li>We are not a psychiatric or medication service.</li>
                <li>We are not an emergency or crisis service.</li>
                <li>We do not promise a particular outcome or absolute confidentiality.</li>
              </ul>
              <Link
                to="/policies/terms"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-paper underline underline-offset-4"
              >
                Read our terms
              </Link>
            </Card>
          </div>
          </Reveal>
          <div className="mt-8">
            <EmergencyNotice />
          </div>
        </Container>
      </Section>
    </>
  );
}
