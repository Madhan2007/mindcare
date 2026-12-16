import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Info } from 'lucide-react';
import {
  Badge,
  Container,
  EmptyState,
  Eyebrow,
  Section,
  buttonClasses,
} from '@/components/ui';
import { ResourceCover } from '@/components/shared/ResourceCover';
import { ResourceCard } from '@/components/shared/ResourceCard';
import { DemoDataNotice } from '@/components/shared/Notices';
import { useDocumentTitle } from '@/features/appointments/utils';
import { cn } from '@/lib/cn';
import {
  resourceBySlug,
  resourceCategories,
  resources,
} from '@/data/content/resources';

export function ResourceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const resource = slug ? resourceBySlug.get(slug) : undefined;
  useDocumentTitle(resource ? resource.title : 'Resource not found');

  const sectionIds = useMemo(
    () => (resource ? resource.sections.map((_, index) => `resource-section-${index + 1}`) : []),
    [resource],
  );
  const [activeId, setActiveId] = useState<string>('');
  const currentActiveId =
    activeId && sectionIds.includes(activeId) ? activeId : (sectionIds[0] ?? '');

  useEffect(() => {
    if (sectionIds.length === 0 || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target.id) {
          setActiveId(visible.target.id);
        }
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: 0.1 },
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [sectionIds]);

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
            className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-forest hover:underline hover:underline-offset-4"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
            All resources
          </Link>
          <div className="mt-5 grid gap-8 lg:grid-cols-[1.12fr_0.88fr] lg:items-center lg:gap-12">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone="sage">{category?.label ?? 'Resource'}</Badge>
              </div>
              <h1 className="mt-4 max-w-2xl text-[2.35rem] leading-[1.05] sm:text-5xl">
                {resource.title}
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-ink/80">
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
              {resource.sections.map((section, index) => {
                const sectionId = sectionIds[index];
                return (
                  <div key={section.heading ?? index} id={sectionId} className="scroll-mt-28">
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
                );
              })}

              <div className="mt-10 flex items-start gap-2.5 rounded-card border border-sand/60 bg-sand-light/35 p-4 text-sm leading-relaxed text-ink/80">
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
                </Link>
                <Link to="/resources" className={buttonClasses('secondary', 'md', 'justify-center')}>
                  Browse more resources
                </Link>
              </div>
            </article>

            <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
              <nav aria-label="In this resource" className="rounded-card border border-border bg-cream/65 p-5">
                <h2 className="text-lg">In this resource</h2>
                <ol className="mt-3 space-y-1.5 text-sm">
                  {resource.sections.map((section, index) => {
                    const id = sectionIds[index];
                    const isActive = currentActiveId === id;
                    return (
                      <li key={section.heading ?? index}>
                        <a
                          href={`#${id}`}
                          aria-current={isActive ? 'location' : undefined}
                          className={cn(
                            'flex items-start gap-2.5 rounded-control px-2.5 py-1.5 transition-colors',
                            isActive
                              ? 'bg-sage-light font-medium text-forest'
                              : 'text-muted hover:bg-paper hover:text-forest',
                          )}
                        >
                          <span className="text-sage-deep tabular-nums">{index + 1}.</span>
                          <span>{section.heading ?? 'Reflection'}</span>
                        </a>
                      </li>
                    );
                  })}
                </ol>
              </nav>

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
              <Eyebrow>Keep exploring</Eyebrow>
              <h2 className="mt-3 text-2xl sm:text-3xl">Other resources you may like</h2>
            </div>
            <Link
              to="/resources"
              className="inline-flex min-h-[44px] items-center text-sm font-medium text-forest underline underline-offset-4"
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
