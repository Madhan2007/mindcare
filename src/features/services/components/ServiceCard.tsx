import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { Service } from '@/types/domain';
import { Badge, Card } from '@/components/ui';

export function ServiceCard({
  service,
  index = 0,
}: {
  service: Service;
  index?: number;
}) {
  return (
    <Card
      as="article"
      padding="lg"
      interactive
      className="group flex h-full flex-col"
    >
      <div className="flex items-center justify-between gap-3">
        <Badge tone="sage">Online format</Badge>
        <span aria-hidden="true" className="font-display text-lg text-sage-deep">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>
      <h3 className="mt-4 text-2xl leading-snug">{service.name}</h3>
      <p className="mt-2 text-sm leading-relaxed text-ink/80">{service.shortDescription}</p>

      <dl className="mt-5 space-y-3 border-t border-border/80 pt-4 text-sm">
        <div>
          <dt className="text-xs font-medium text-muted">Who it may suit</dt>
          <dd className="mt-0.5 leading-relaxed text-ink/80">{service.suitableFor}</dd>
        </div>
        <div>
          <dt className="text-xs font-medium text-muted">Timing and fees</dt>
          <dd className="mt-0.5 leading-relaxed text-ink/80">
            Confirmed privately before anything is arranged.
          </dd>
        </div>
      </dl>

      <Link
        to="/book"
        className="mt-auto inline-flex min-h-[44px] w-fit items-center gap-1.5 pt-5 text-sm font-medium text-forest underline-offset-4 hover:underline"
      >
        <span>Request a conversation</span>
        <ArrowRight
          aria-hidden="true"
          className="size-3.5 transition-transform duration-fast group-hover:translate-x-0.5"
        />
      </Link>
    </Card>
  );
}
