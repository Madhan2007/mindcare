import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Info } from 'lucide-react';
import {
  Badge,
  Container,
  EmptyState,
  Section,
  buttonClasses,
} from '@/components/ui';
import { ResourceCover } from '@/components/shared/ResourceCover';
import { ResourceCard } from '@/components/shared/ResourceCard';
import { DemoDataNotice } from '@/components/shared/Notices';
import { useDocumentTitle } from '@/features/appointments/utils';
import {
  resourceBySlug,
  resourceCategories,
  resources,
} from '@/data/content/resources';

export function ResourceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const resource = slug ? resourceBySlug.get(slug) : undefined;
  useDocumentTitle(resource ? resource.title : 'Resource not found');

  if (!resource) {
    return (
      <Container className="py-16">
        <EmptyState
          title="We could not find that resource"
          description="The link may be out of date. Browse the resource library to find something else."
          action={
            <Link to="/resources" className={buttonClasses('primary', 'md')}>
              Back to resources
            </Link>
          }
        />
      </Container>
    );
  }

  const category = resourceCategories.find((item) => item.id === resource.category);
  const related = resources
    .filter((item) => item.slug !== resource.slug)
    .slice(0, 3);

  return (
    <>
      <section className="surface-wash border-b border-border/60">
        <Container className="py-10 sm:py-14">
          <Link
            to="/resources"
            className="inline-flex items-center gap-2 text-sm font-medium text-forest hover:underline hover:underline-offset-4"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
            All resources
          </Link>
          <div className="mt-7 grid gap-8 lg:grid-cols-[1.12fr_0.88fr] lg:items-center lg:gap-12">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone="sage">{category?.label ?? 'Resource'}</Badge>
                <span className="text-xs text-muted">{resource.readingMinutes} min read</span>
              </div>
              <h1 className="mt-4 max-w-2xl text-[2.35rem] leading-[1.05] sm:text-5xl">
                {resource.title}
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-ink/75">
                {resource.intro}
              </p>
              <p className="mt-5 text-xs text-muted">Sample educational content</p>
            </div>
            <ResourceCover resource={resource} large className="h-56 w-full sm:h-72" />
          </div>
        </Container>
      </section>

      <Section tone="paper" className="py-12 sm:py-16">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-14">
            <article className="prose-article max-w-[42rem]">
              {resource.sections.map((section, index) => (
                <div key={section.heading ?? index}>
                  {section.heading ? <h2>{section.heading}</h2> : null}
                  {section.paragraphs?.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                  {section.bullets ? (
                    <ul>
                      {section.bullets.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              ))}

              <div className="mt-10 flex items-start gap-2.5 rounded-card border border-sand/60 bg-sand-light/35 p-4 text-sm leading-relaxed text-ink/75">
                <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-warning" />
                <p>
                  This is general educational content, not clinical advice. It is not a diagnosis, a
                  treatment plan or a substitute for professional mental health support. If something
                  feels persistent or difficult, please speak with a qualified professional.
                </p>
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link to="/contact" className={buttonClasses('primary', 'md', 'justify-center')}>
                  Talk to MindCare
                  <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
                <Link to="/resources" className={buttonClasses('secondary', 'md', 'justify-center')}>
                  Browse more resources
                </Link>
              </div>
            </article>

            <aside className="space-y-5">
              <div className="rounded-card border border-border bg-cream/60 p-5">
                <h2 className="text-lg">In this resource</h2>
                <ol className="mt-3 space-y-2 text-sm text-muted">
                  {resource.sections.map((section, index) => (
                    <li key={section.heading ?? index} className="flex gap-2.5">
                      <span className="text-sage-deep">{index + 1}.</span>
                      {section.heading ?? 'Reflection'}
                    </li>
                  ))}
                </ol>
              </div>

              <div className="rounded-card border border-border bg-paper p-5">
                <h2 className="text-lg">A gentle reminder</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  You can stop, skip a section or come back later. There is no right way to use this
                  resource.
                </p>
              </div>

              <DemoDataNotice />
            </aside>
          </div>
        </Container>
      </Section>

      <Section tone="cream">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] text-sage-deep uppercase">
                Keep exploring
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl">Other resources you may like</h2>
            </div>
            <Link
              to="/resources"
              className="text-sm font-medium text-forest underline underline-offset-4"
            >
              All resources
            </Link>
          </div>
          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <ResourceCard key={item.slug} resource={item} />
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
