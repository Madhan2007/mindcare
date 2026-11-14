import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { cn } from '@/lib/cn';

export function PageHeader({
  eyebrow,
  title,
  description,
  actions,
  backTo,
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  actions?: ReactNode;
  backTo?: { to: string; label: string };
  className?: string;
}) {
  return (
    <div className={cn('border-b border-border/80 pb-8', className)}>
      {backTo ? (
        <Link
          to={backTo.to}
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-forest hover:underline hover:underline-offset-4"
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
          {backTo.label}
        </Link>
      ) : null}
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          {eyebrow ? (
            <p className="mb-2.5 text-xs font-semibold tracking-[0.18em] text-sage uppercase">
              {eyebrow}
            </p>
          ) : null}
          <h1 className="text-3xl leading-[1.08] sm:text-4xl lg:text-[2.75rem]">{title}</h1>
          {description ? (
            <p className="mt-3 max-w-xl text-base leading-relaxed text-muted">{description}</p>
          ) : null}
        </div>
        {actions ? <div className="flex flex-wrap items-center gap-3">{actions}</div> : null}
      </div>
    </div>
  );
}
