import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, BookOpen, Sparkles } from 'lucide-react';
import {
  Container,
  EmptyState,
  Section,
  SectionHeading,
  buttonClasses,
} from '@/components/ui';
import { PageHeader } from '@/components/ui/PageHeader';
import { ResourceCard } from '@/components/shared/ResourceCard';
import { DemoDataNotice } from '@/components/shared/Notices';
import { useDocumentTitle } from '@/features/appointments/utils';
import {
  featuredResources,
  resourceCategories,
  resources,
  type ResourceCategoryId,
} from '@/data/content/resources';
import { cn } from '@/lib/cn';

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
            description="Gentle reads, everyday tips, activities and reflection guides. Explore at your own pace — no sign-up, no assessment and no clinical claims."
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
                  'rounded-full border px-4 py-2 text-sm font-medium transition-colors',
                  activeCategory === 'all'
                    ? 'border-forest bg-forest text-paper'
                    : 'border-border bg-paper text-forest hover:border-sage',
                )}
              >
                All
              </button>
              {resourceCategories.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setSearchParams({ category: category.id }, { replace: true })}
                  aria-pressed={activeCategory === category.id}
                  className={cn(
                    'rounded-full border px-4 py-2 text-sm font-medium transition-colors',
                    activeCategory === category.id
                      ? 'border-forest bg-forest text-paper'
                      : 'border-border bg-paper text-forest hover:border-sage',
                  )}
                >
                  {category.label}
                </button>
              ))}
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
        </Container>
      </Section>

      {activeCategory === 'all' ? (
        <Section tone="paper">
          <Container>
            <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
              <div>
                <SectionHeading
                  eyebrow="Featured"
                  title="Start with something small."
                  description="These three resources are a gentle place to begin. There is no right order and no requirement to finish."
                />
                <div className="mt-6 flex items-center gap-2 text-xs text-muted">
                  <BookOpen aria-hidden="true" className="size-4 text-sage-deep" />
                  Each resource takes 3–5 minutes.
                </div>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                {featuredResources.map((resource) => (
                  <ResourceCard key={resource.slug} resource={resource} />
                ))}
              </div>
            </div>
          </Container>
        </Section>
      ) : null}

      <Section tone="sage">
        <Container>
          <div className="flex flex-col items-start justify-between gap-6 rounded-panel border border-sage/30 bg-paper/60 p-6 sm:p-9 lg:flex-row lg:items-center">
            <div className="flex gap-4">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-forest text-paper">
                <Sparkles aria-hidden="true" className="size-5" />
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
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
              <Link to="/services" className={buttonClasses('secondary', 'md', 'justify-center')}>
                Explore support
              </Link>
            </div>
          </div>
          <p className="mt-4 text-center text-xs text-muted">
            Sample content only. These resources are educational and do not constitute clinical
            advice, diagnosis or treatment.
          </p>
        </Container>
      </Section>
    </>
  );
}
