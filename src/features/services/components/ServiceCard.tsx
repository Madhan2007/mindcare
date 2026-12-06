import { Link } from 'react-router-dom';
import type { Service } from '@/types/domain';
import { Card } from '@/components/ui';

export function ServiceCard({ service }: { service: Service }) {
  return (
    <Card as="article" padding="lg" className="flex h-full flex-col">
      <h3 className="text-2xl leading-snug">{service.name}</h3>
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
        className="mt-auto pt-5 text-sm font-medium text-forest underline-offset-4 hover:underline"
      >
        Request a conversation
      </Link>
    </Card>
  );
}
