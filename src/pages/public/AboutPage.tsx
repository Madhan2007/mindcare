import { Link } from 'react-router-dom';
import { ArrowRight, Compass, HeartHandshake, Leaf, ShieldCheck, Users } from 'lucide-react';
import {
  Badge,
  Card,
  Container,
  LoadingPanel,
  Section,
  SectionHeading,
  buttonClasses,
} from '@/components/ui';
import { PageHeader } from '@/components/ui/PageHeader';
import { DemoDataNotice } from '@/components/shared/Notices';
import { PsychologistCard } from '@/features/psychologists/components/PsychologistCard';
import { usePsychologists } from '@/features/psychologists/hooks';
import { useDocumentTitle } from '@/features/appointments/utils';

const values = [
  {
    icon: HeartHandshake,
    title: 'Respect comes first',
    body: 'You decide what to talk about. Your psychologist will not push an agenda you have not agreed to.',
  },
  {
    icon: ShieldCheck,
    title: 'Privacy by design',
    body: 'We collect only what is needed to arrange a visit. Clinical history is discussed in person, not in a web form.',
  },
  {
    icon: Compass,
    title: 'Evidence-informed practice',
    body: 'Our psychologists draw on established approaches and review progress with you as the work continues.',
  },
  {
    icon: Users,
    title: 'An inclusive space',
    body: 'Profiles list languages and areas of focus so you can choose someone you feel able to talk to.',
  },
] as const;

const approach = [
  {
    title: 'A conversation, not an assessment',
    body: 'The first appointment is a chance to describe what is going on and ask how counselling works. Nothing is decided for you on the spot.',
  },
  {
    title: 'Agreed goals and review points',
    body: 'If you continue, you and your psychologist agree what you are working towards and when to check whether it is helping.',
  },
  {
    title: 'Clear boundaries',
    body: 'Confidentiality, session length, cancellation and contact between sessions are explained up front, in plain language.',
  },
] as const;

export function AboutPage() {
  useDocumentTitle('About the clinic');
  const psychologistsQuery = usePsychologists();
  const team = (psychologistsQuery.data ?? []).slice(0, 3);

  return (
    <>
      <section className="surface-wash border-b border-border/70">
        <Container className="py-12 sm:py-16">
          <PageHeader
            eyebrow="About MindCare"
            title="A small clinic built around unhurried conversations."
            description="MindCare is a single psychology and wellness clinic offering in-person counselling for adults, couples and young people. We keep the clinic small on purpose: fewer rooms, longer appointments and continuity with the same psychologist where possible."
          />
          <div className="mt-6">
            <DemoDataNotice>
              This page describes a fictional demo clinic. Mission and team details are placeholders
              for layout review.
            </DemoDataNotice>
          </div>
        </Container>
      </section>

      <Section tone="cream">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <SectionHeading
              eyebrow="Our approach"
              title="What counselling here actually looks like."
              description="No diagnostic labels on a website. No promises. Just a clear, professional process you can say yes or no to."
            />
            <div className="space-y-4">
              {approach.map((item, index) => (
                <Card key={item.title} padding="md" className="flex gap-4">
                  <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-sage-light font-display text-forest">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="text-lg leading-snug">{item.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{item.body}</p>
                  </div>
                </Card>
              ))}
              <div className="rounded-card border border-sage/30 bg-sage-light/60 p-5">
                <div className="flex items-center gap-2">
                  <Leaf aria-hidden="true" className="size-4 text-forest" />
                  <p className="text-sm font-semibold text-forest">What we are not</p>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-ink/75">
                  MindCare is not a crisis service, a diagnostic service or an online therapy
                  platform. If you need urgent help, please use local emergency services.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="paper">
        <Container>
          <SectionHeading
            eyebrow="What we value"
            title="Four commitments we try to keep visible."
            align="center"
          />
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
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
          <SectionHeading
            eyebrow="The team"
            title="Meet the people you would be speaking with."
            description="Each profile is fictional in this preview, but the structure is what a real directory would show: approach, languages, specialities and booking."
            action={
              <Link to="/psychologists" className={buttonClasses('secondary', 'md')}>
                Full directory
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            }
          />
          <div className="mt-10">
            {psychologistsQuery.isPending ? (
              <LoadingPanel label="Loading team" />
            ) : (
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {team.map((psychologist) => (
                  <PsychologistCard key={psychologist.id} psychologist={psychologist} />
                ))}
              </div>
            )}
          </div>
          <p className="mt-6">
            <Badge tone="sage">Demo team</Badge>{' '}
            <span className="text-sm text-muted">
              Names, qualifications and experience are illustrative placeholders.
            </span>
          </p>
        </Container>
      </Section>

      <Section tone="cream">
        <Container>
          <Card tone="forest" padding="lg" className="grid gap-6 sm:grid-cols-[1.4fr_0.6fr] sm:items-center">
            <div>
              <h2 className="text-2xl text-paper sm:text-3xl">Questions before you book?</h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-paper/75">
                Read the services, look at a psychologist’s profile, or contact the clinic. You can
                always change your mind.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:items-end">
              <Link to="/contact" className={buttonClasses('secondary', 'md', 'w-full sm:w-auto')}>
                Contact the clinic
              </Link>
              <Link
                to="/book"
                className={buttonClasses(
                  'ghost',
                  'md',
                  'w-full justify-center border border-paper/25 text-paper hover:bg-paper/10 sm:w-auto',
                )}
              >
                Book an appointment
              </Link>
            </div>
          </Card>
        </Container>
      </Section>
    </>
  );
}
