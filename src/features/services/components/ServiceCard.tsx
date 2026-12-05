import { Link } from 'react-router-dom';
import { ArrowRight, Video } from 'lucide-react';
import type { Service } from '@/types/domain';
import { Badge, Card, buttonClasses } from '@/components/ui';

export function ServiceCard({ service }: { service: Service }) {
  return (
    <Card as="article" padding="lg" className="flex h-full flex-col">
      <div className="flex items-center justify-between gap-3">
        <Badge tone="sage">
          <Video aria-hidden="true" className="size-3.5" />
          Online
        </Badge>
        {service.isDemo ? (
          <span className="text-[0.68rem] font-medium tracking-wide text-muted uppercase">
            Demo format
          </span>
        ) : null}
      </div>

      <h3 className="mt-4 text-2xl leading-snug">{service.name}</h3>
      <p className="mt-2 text-sm leading-relaxed text-ink/80">{service.shortDescription}</p>

      <div className="mt-4 rounded-control bg-cream/70 px-3.5 py-3">
        <p className="text-[0.68rem] font-semibold tracking-[0.12em] text-muted uppercase">
          Who it may suit
        </p>
        <p className="mt-1 text-sm leading-snug text-ink/80">{service.suitableFor}</p>
      </div>

      <div className="mt-auto border-t border-border/80 pt-4">
        <p className="text-xs leading-relaxed text-muted">
          Timing and any fees are confirmed privately. <span className="text-forest">Contact us to enquire.</span>
        </p>
        <Link to="/book" className={buttonClasses('quiet', 'sm', 'mt-2 gap-1.5 px-0')}>
          Request a conversation
          <ArrowRight aria-hidden="true" className="size-3.5" />
        </Link>
      </div>
    </Card>
  );
}
