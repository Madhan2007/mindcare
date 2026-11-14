import { Link } from 'react-router-dom';
import { ArrowRight, Clock } from 'lucide-react';
import type { Service } from '@/types/domain';
import { Badge, Card, buttonClasses } from '@/components/ui';
import { formatDuration } from '@/lib/datetime';
import { formatInr } from '@/lib/format';

export function ServiceCard({ service, showFee = true }: { service: Service; showFee?: boolean }) {
  return (
    <Card as="article" padding="lg" className="flex h-full flex-col">
      <div className="flex items-center justify-between gap-3">
        <Badge tone="sage">
          <Clock aria-hidden="true" className="size-3.5" />
          {formatDuration(service.durationMinutes)}
        </Badge>
        {service.isDemo ? (
          <span className="text-[0.7rem] font-medium tracking-wide text-muted uppercase">
            Demo service
          </span>
        ) : null}
      </div>

      <h3 className="mt-4 text-2xl leading-snug">{service.name}</h3>
      <p className="mt-2 text-sm leading-relaxed text-ink/80">{service.shortDescription}</p>

      <div className="mt-4 rounded-control bg-cream/80 px-3.5 py-3">
        <p className="text-[0.68rem] font-semibold tracking-[0.12em] text-muted uppercase">
          Who it may suit
        </p>
        <p className="mt-1 text-sm leading-snug text-ink/80">{service.suitableFor}</p>
      </div>

      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-border/80 pt-4">
        {showFee ? (
          <div>
            <p className="text-sm font-semibold text-forest">{formatInr(service.feeInr)}</p>
            <p className="text-xs text-muted">
              {service.feeInr === null ? 'Confirmed by the clinic' : 'Sample fee · pay at clinic'}
            </p>
          </div>
        ) : null}
        <Link to="/psychologists" className={buttonClasses('quiet', 'sm', 'gap-1.5 px-2')}>
          Find a psychologist
          <ArrowRight aria-hidden="true" className="size-3.5" />
        </Link>
      </div>
    </Card>
  );
}
