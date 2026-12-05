import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Compass,
  HeartHandshake,
  Leaf,
  MessageCircle,
  ShieldCheck,
  Sparkles,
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
    icon: Sparkles,
    title: 'Self-awareness',
    body: 'We encourage gentle reflection, not self-judgement or quick fixes.',
  },
  {
    icon: Compass,
    title: 'Accessible support',
    body: 'Online conversations reduce travel and make it easier to fit support around life.',
  },
] as const;

const approach = [
  {
    title: 'A conversation, not an assessment',
    body: 'We start by listening. There is no intake questionnaire, no symptom scoring and no diagnosis in this service.',
  },
  {
    title: 'Online, at a pace that works',
    body: 'Conversations may happen through WhatsApp or Google Meet. We agree the channel and time together before anything is arranged.',
  },
  {
    title: 'Clear next steps',
    body: 'If clinical or emergency support is more appropriate, we will say so and encourage you to contact a qualified professional or local service.',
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
            <Badge tone="neutral">WhatsApp &amp; Google Meet</Badge>
          </div>
        </Container>
      </section>

      <Section tone="paper">
        <Container>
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
        </Container>
      </Section>

      <Section tone="cream">
        <Container>
          <SectionHeading
            eyebrow="Our approach"
            title="Three things you can expect."
            description="No surprises, no pressure and no clinical claims."
          />
          <div className="mt-9 grid gap-5 lg:grid-cols-3">
            {approach.map((item, index) => (
              <Card key={item.title} padding="lg" className="h-full">
                <span className="flex size-9 items-center justify-center rounded-full bg-sage-light font-display text-base text-forest">
                  {index + 1}
                </span>
                <h3 className="mt-4 text-xl leading-snug">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.body}</p>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="paper">
        <Container>
          <SectionHeading
            eyebrow="What we value"
            title="Six commitments we try to keep visible."
            align="center"
          />
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((value) => (
              <li key={value.title}>
                <Card padding="lg" className="h-full">
                  <span className="flex size-11 items-center justify-center rounded-full bg-sage-light text-forest">
                    <value.icon aria-hidden="true" className="size-5" />
                  </span>
                  <h3 className="mt-4 text-lg leading-snug">{value.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{value.body}</p>
                </Card>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section tone="sage">
        <Container>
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
                  <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
                <Link to="/services" className={buttonClasses('secondary', 'md')}>
                  Explore support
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
                <ArrowRight aria-hidden="true" className="size-3.5" />
              </Link>
            </Card>
          </div>
          <div className="mt-8">
            <EmergencyNotice />
          </div>
        </Container>
      </Section>
    </>
  );
}
