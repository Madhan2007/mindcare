import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import {
  Container,
  EmptyState,
  Section,
  SectionHeading,
  buttonClasses,
} from '@/components/ui';
import { DemoDataNotice } from '@/components/shared/Notices';
import { useDocumentTitle } from '@/features/appointments/utils';
import {
  featuredResources,
  resourceCategories,
  resources,
  type ResourceCategoryId,
} from '@/data/content/resources';
import { cn } from '@/lib/cn';
import { PageHeader } from '@/components/ui/PageHeader';
import { Reveal } from '@/components/shared/Reveal';
import { ResourceCard } from '@/components/shared/ResourceCard';

function isCategory(value: string): value is ResourceCategoryId {
  return resourceCategories.some((category) => category.id === value);
}

export function ResourcesPage() {
  useDocumentTitle('Self-care resources');
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get('category') ?? 'all';
  const activeCategory = isCategory(categoryParam) ? categoryParam : 'all';

  const filtered = useMemo(
    () =>
      activeCategory === 'all'
        ? resources
        : resources.filter((resource) => resource.category === activeCategory),
    [activeCategory],
  );

  const activeLabel = resourceCategories.find((category) => category.id === activeCategory);

  return (
    <>
      <section className="surface-wash border-b border-border/60">
        <Container className="py-12 sm:py-16">
          <PageHeader
            eyebrow="Self-care resources"
            title="A little space for self-care."
            description="Gentle reads, everyday tips, activities and reflection guides. Explore at your own pace: no sign-up, no assessment and no clinical claims."
          />
          <div className="mt-6">
            <DemoDataNotice>
              Sample educational content for this review prototype. Not professionally reviewed and
              not a substitute for clinical advice.
            </DemoDataNotice>
          </div>
        </Container>
      </section>

      <Section tone="cream">
        <Container>
          <Reveal variant="rise" once>
            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Browse"
              title={activeLabel ? activeLabel.label : 'All resources'}
              description={
                activeLabel
                  ? activeLabel.description
                  : 'Four categories to explore, with new sample resources added over time.'
              }
            />
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter resources">
              <button
                type="button"
                onClick={() => setSearchParams({}, { replace: true })}
                aria-pressed={activeCategory === 'all'}
                className={cn(
                  'inline-flex min-h-[44px] items-center gap-1.5 rounded-control border px-4 py-2 text-sm font-medium transition-colors',
                  activeCategory === 'all'
                    ? 'border-forest bg-forest text-paper'
                    : 'border-border bg-paper text-forest hover:border-sage',
                )}
              >
                <span>All</span>
                <span className={cn('text-xs', activeCategory === 'all' ? 'text-paper/75' : 'text-muted')}>
                  ({resources.length})
                </span>
              </button>
              {resourceCategories.map((category) => {
                const count = resources.filter((item) => item.category === category.id).length;
                const isSelected = activeCategory === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => setSearchParams({ category: category.id }, { replace: true })}
                    aria-pressed={isSelected}
                    className={cn(
                      'inline-flex min-h-[44px] items-center gap-1.5 rounded-control border px-4 py-2 text-sm font-medium transition-colors',
                      isSelected
                        ? 'border-forest bg-forest text-paper'
                        : 'border-border bg-paper text-forest hover:border-sage',
                    )}
                  >
                    <span>{category.label}</span>
                    <span className={cn('text-xs', isSelected ? 'text-paper/75' : 'text-muted')}>
                      ({count})
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-9">
            {filtered.length === 0 ? (
              <EmptyState
                title="No resources in this category yet"
                description="We are still adding sample resources. Try another category or browse everything."
                action={
                  <button
                    type="button"
                    onClick={() => setSearchParams({}, { replace: true })}
                    className={buttonClasses('secondary', 'md')}
                  >
                    Show all resources
                  </button>
                }
              />
            ) : (
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {filtered.map((resource) => (
                  <ResourceCard key={resource.slug} resource={resource} />
                ))}
              </div>
            )}
          </div>
          </Reveal>
        </Container>
      </Section>

      {activeCategory === 'all' ? (
        <Section tone="paper">
          <Container>
            <Reveal variant="rise" once>
              <SectionHeading
                eyebrow="Featured"
                title="Start with something small."
              description="These three resources are a gentle place to begin. There is no right order and no requirement to finish."
            />
            <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {featuredResources.map((resource) => (
                <ResourceCard key={resource.slug} resource={resource} />
              ))}
            </div>
            </Reveal>
          </Container>
        </Section>
      ) : null}

      <Section tone="sage">
        <Container>
          <Reveal variant="rise" once>
            <div className="flex flex-col items-start justify-between gap-6 rounded-panel border border-sage/30 bg-paper/60 p-6 sm:p-9 lg:flex-row lg:items-center">
            <div className="flex gap-4">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-forest text-paper">
                <MessageCircle aria-hidden="true" className="size-5" />
              </span>
              <div>
                <h2 className="text-2xl">Prefer to talk it through?</h2>
                <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-muted">
                  Resources can be a helpful starting point, but they are not a conversation. If you
                  would like support, you are welcome to reach out.
                </p>
              </div>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link to="/contact" className={buttonClasses('primary', 'md', 'justify-center')}>
                Talk to us
              </Link>
              <Link to="/services" className={buttonClasses('secondary', 'md', 'justify-center')}>
                View support formats
              </Link>
            </div>
          </div>
          <p className="mt-4 text-center text-xs text-muted">
            Sample content only. These resources are educational and do not constitute clinical
            advice, diagnosis or treatment.
          </p>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
