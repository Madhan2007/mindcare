import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Badge, Card } from '@/components/ui';
import { ResourceCover } from '@/components/shared/ResourceCover';
import { resourceCategories, type Resource } from '@/data/content/resources';

export function ResourceCard({ resource }: { resource: Resource }) {
  const category = resourceCategories.find((item) => item.id === resource.category);
  return (
    <Card
      as="article"
      padding="none"
      interactive
      className="group flex h-full flex-col overflow-hidden"
    >
      <ResourceCover resource={resource} className="h-40 rounded-none sm:h-44" />
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="sage">{category?.label ?? 'Resource'}</Badge>
        </div>
        <h3 className="mt-3 text-xl leading-snug">
          <Link to={`/resources/${resource.slug}`} className="transition-colors hover:text-forest-deep">
            {resource.title}
          </Link>
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{resource.summary}</p>
        <Link
          to={`/resources/${resource.slug}`}
          className="mt-auto inline-flex min-h-[44px] w-fit items-center gap-1.5 pt-4 text-sm font-medium text-forest underline-offset-4 hover:underline"
        >
          <span>Read resource</span>
          <ArrowRight
            aria-hidden="true"
            className="size-3.5 transition-transform duration-fast group-hover:translate-x-0.5"
          />
        </Link>
      </div>
    </Card>
  );
}
