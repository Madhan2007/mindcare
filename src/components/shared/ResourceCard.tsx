import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Badge, Card } from '@/components/ui';
import { ResourceCover } from '@/components/shared/ResourceCover';
import { resourceCategories, type Resource } from '@/data/content/resources';

export function ResourceCard({ resource }: { resource: Resource }) {
  const category = resourceCategories.find((item) => item.id === resource.category);
  return (
    <Card as="article" padding="none" className="group flex h-full flex-col overflow-hidden">
      <ResourceCover resource={resource} className="h-40 rounded-none sm:h-44" />
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="sage">{category?.label ?? 'Resource'}</Badge>
          <span className="text-xs text-muted">{resource.readingMinutes} min read</span>
        </div>
        <h3 className="mt-3 text-xl leading-snug">
          <Link to={`/resources/${resource.slug}`} className="transition-colors hover:text-forest-deep">
            {resource.title}
          </Link>
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{resource.summary}</p>
        <Link
          to={`/resources/${resource.slug}`}
          className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-forest"
        >
          Read resource
          <ArrowUpRight
            aria-hidden="true"
            className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </Link>
      </div>
    </Card>
  );
}
