import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  Container,
  CardSkeletonGrid,
  EmptyState,
  ErrorState,
  Section,
  SelectField,
  buttonClasses,
  controlClasses,
} from '@/components/ui';
import { PageHeader } from '@/components/ui/PageHeader';
import { DemoDataNotice } from '@/components/shared/Notices';
import { PsychologistCard } from '@/features/psychologists/components/PsychologistCard';
import { usePsychologists } from '@/features/psychologists/hooks';
import { useDocumentTitle } from '@/features/appointments/utils';

export function PsychologistsPage() {
  useDocumentTitle('Psychologists');
  const [searchParams, setSearchParams] = useSearchParams();
  const psychologistsQuery = usePsychologists();

  const query = searchParams.get('q') ?? '';
  const specialty = searchParams.get('specialty') ?? 'all';
  const language = searchParams.get('language') ?? 'all';

  const psychologists = psychologistsQuery.data ?? [];

  const specialties = useMemo(
    () => Array.from(new Set(psychologists.flatMap((item) => item.specialties))).sort(),
    [psychologists],
  );
  const languages = useMemo(
    () => Array.from(new Set(psychologists.flatMap((item) => item.languages))).sort(),
    [psychologists],
  );

  const updateFilter = (key: string, value: string) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === 'all') next.delete(key);
    else next.set(key, value);
    setSearchParams(next, { replace: true });
  };

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return psychologists.filter((psychologist) => {
      if (specialty !== 'all' && !psychologist.specialties.includes(specialty)) return false;
      if (language !== 'all' && !psychologist.languages.includes(language)) return false;
      if (!needle) return true;
      return [
        psychologist.name,
        psychologist.professionalTitle,
        psychologist.headline,
        psychologist.biography,
        ...psychologist.specialties,
        ...psychologist.languages,
      ]
        .join(' ')
        .toLowerCase()
        .includes(needle);
    });
  }, [psychologists, query, specialty, language]);

  const hasFilters = query !== '' || specialty !== 'all' || language !== 'all';
  const resetFilters = () => setSearchParams(new URLSearchParams(), { replace: true });

  return (
    <>
      <section className="surface-wash border-b border-border/70">
        <Container className="py-12 sm:py-16">
          <PageHeader
            eyebrow="Our psychologists"
            title="Find someone you feel able to talk to."
            description="Filter by what you would like support with and the language you are most comfortable speaking. Every profile here is a fictional demo placeholder."
            actions={
              <Link to="/book" className={buttonClasses('primary', 'md')}>
                Book an appointment
              </Link>
            }
          />
          <div className="mt-6">
            <DemoDataNotice />
          </div>
        </Container>
      </section>

      <Section tone="cream" className="pt-8 sm:pt-10">
        <Container>
          <Card padding="md" className="sticky top-20 z-20">
            <div className="grid gap-4 lg:grid-cols-[1.6fr_1fr_1fr_auto] lg:items-end">
              <div>
                <label htmlFor="directory-search" className="mb-1.5 block text-sm font-medium text-forest">
                  Search by name or focus
                </label>
                <div className="relative">
                  <Search
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted"
                  />
                  <input
                    id="directory-search"
                    type="search"
                    value={query}
                    onChange={(event) => updateFilter('q', event.target.value)}
                    placeholder="e.g. anxiety, Kannada, grief"
                    className={`${controlClasses} h-12 pl-10`}
                  />
                </div>
              </div>

              <SelectField
                id="filter-specialty"
                label="Speciality"
                value={specialty}
                onChange={(event) => updateFilter('specialty', event.target.value)}
                options={[
                  { value: 'all', label: 'All specialities' },
                  ...specialties.map((item) => ({ value: item, label: item })),
                ]}
              />

              <SelectField
                id="filter-language"
                label="Language"
                value={language}
                onChange={(event) => updateFilter('language', event.target.value)}
                options={[
                  { value: 'all', label: 'All languages' },
                  ...languages.map((item) => ({ value: item, label: item })),
                ]}
              />

              <Button
                variant="quiet"
                onClick={resetFilters}
                disabled={!hasFilters}
                className="h-12 self-end"
              >
                <X aria-hidden="true" className="size-4" />
                Reset
              </Button>
            </div>

            <div className="mt-4 flex items-center gap-2 border-t border-border/70 pt-3">
              <SlidersHorizontal aria-hidden="true" className="size-3.5 text-sage" />
              <p aria-live="polite" className="text-sm text-muted">
                {psychologistsQuery.isPending
                  ? 'Loading profiles…'
                  : `${filtered.length} ${filtered.length === 1 ? 'psychologist' : 'psychologists'} match your filters`}
              </p>
              {hasFilters ? <Badge tone="sage">Filtered</Badge> : null}
            </div>
          </Card>

          <div className="mt-8">
            {psychologistsQuery.isPending ? (
              <CardSkeletonGrid count={6} />
            ) : psychologistsQuery.isError ? (
              <ErrorState
                title="Profiles could not be loaded"
                description="The demo directory failed to load. Please try again."
                onRetry={() => void psychologistsQuery.refetch()}
              />
            ) : filtered.length === 0 ? (
              <EmptyState
                title="No psychologists match these filters"
                description="Try removing a filter or searching for a different word. If you are unsure, contact the clinic and they can suggest someone."
                action={
                  <Button variant="secondary" onClick={resetFilters}>
                    Clear all filters
                  </Button>
                }
              />
            ) : (
              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {filtered.map((psychologist) => (
                  <PsychologistCard key={psychologist.id} psychologist={psychologist} />
                ))}
              </div>
            )}
          </div>
        </Container>
      </Section>
    </>
  );
}
