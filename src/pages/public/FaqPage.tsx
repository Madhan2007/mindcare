import { Link } from 'react-router-dom';
import { MessageCircleQuestion } from 'lucide-react';
import {
  Badge,
  Container,
  Section,
  SectionHeading,
  buttonClasses,
} from '@/components/ui';
import { PageHeader } from '@/components/ui/PageHeader';
import { Reveal } from '@/components/shared/Reveal';
import { FaqList } from '@/components/shared/FaqList';
import { EmergencyNotice } from '@/components/shared/Notices';
import { useDocumentTitle } from '@/features/appointments/utils';
import { faqGroups } from '@/data/content/siteContent';

export function FaqPage() {
  useDocumentTitle('Frequently asked questions');

  return (
    <>
      <section className="surface-wash border-b border-border/60">
        <Container className="py-12 sm:py-16">
          <PageHeader
            eyebrow="FAQ"
            title="Honest answers, before you reach out."
            description="Questions about emotional wellness support, online conversations and our service boundaries. If something is still unclear, you are welcome to ask."
            actions={
              <Link to="/contact" className={buttonClasses('primary', 'md')}>
                Ask a question
              </Link>
            }
          />
        </Container>
      </section>

      <Section tone="cream">
        <Container>
          <Reveal variant="rise" once>
            <div className="grid gap-10 lg:grid-cols-[0.36fr_0.64fr] lg:gap-16">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <p className="eyebrow">Common questions</p>
              <h2 className="mt-3 text-3xl leading-[1.1] sm:text-4xl">
                If it is not here, just ask.
              </h2>
              <p className="mt-3 max-w-sm text-base leading-relaxed text-muted">
                Short, honest answers about what MindCare is, how conversations work and where our
                boundaries sit.
              </p>
              <Link to="/contact" className={buttonClasses('secondary', 'md', 'mt-6')}>
                Contact MindCare
              </Link>
            </div>

            <div className="space-y-10">
              {faqGroups.map((group) => (
                <div key={group.title}>
                  <div className="mb-4 flex items-center gap-3">
                    <h2 className="text-2xl">{group.title}</h2>
                    <Badge tone="sand">{group.items.length}</Badge>
                  </div>
                  <FaqList items={group.items} />
                </div>
              ))}

              <EmergencyNotice />
            </div>
          </div>
          </Reveal>
        </Container>
      </Section>

      <Section tone="paper">
        <Container>
          <Reveal variant="rise" once>
            <div className="grid items-center gap-8 rounded-panel border border-sage/30 bg-sage-light/50 p-6 sm:p-9 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="flex gap-4">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-paper text-forest">
                <MessageCircleQuestion aria-hidden="true" className="size-5" />
              </span>
              <div>
                <SectionHeading
                  title="Still wondering about something?"
                  description="You do not need a polished question. A short message is enough to start."
                />
              </div>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
              <Link to="/contact" className={buttonClasses('primary', 'md', 'justify-center')}>
                Contact MindCare
              </Link>
              <Link to="/book" className={buttonClasses('secondary', 'md', 'justify-center')}>
                Request a conversation
              </Link>
            </div>
          </div>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
