import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { cn } from '@/lib/cn';
import { Eyebrow } from './Eyebrow';

export function PageHeader({
  eyebrow,
  title,
  description,
  actions,
  backTo,
  meta,
  className,
  tone = 'default',
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  actions?: ReactNode;
  backTo?: { to: string; label: string };
  meta?: ReactNode;
  className?: string;
  tone?: 'default' | 'forest';
}) {
  return (
    <div
      className={cn(
        'border-b border-border/80 pb-8',
        tone === 'forest' && 'border-paper/15',
        className,
      )}
    >
      {backTo ? (
        <Link
          to={backTo.to}
          className={cn(
            'mb-6 inline-flex items-center gap-2 text-sm font-medium',
            tone === 'forest' ? 'text-sand focus-on-dark' : 'text-forest',
            'hover:underline hover:underline-offset-4',
          )}
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
          {backTo.label}
        </Link>
      ) : null}
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          {eyebrow ? (
            <Eyebrow tone={tone === 'forest' ? 'forest' : 'default'} className="mb-3">
              {eyebrow}
            </Eyebrow>
          ) : null}
          <h1
            className={cn(
              'text-3xl leading-[1.08] sm:text-4xl lg:text-[2.75rem]',
              tone === 'forest' && 'text-paper',
            )}
          >
            {title}
          </h1>
          {meta ? (
            <p className={cn('mt-2 text-xs leading-relaxed', tone === 'forest' ? 'text-paper/75' : 'text-muted')}>
              {meta}
            </p>
          ) : null}
          {description ? (
            <p
              className={cn(
                'mt-3 max-w-xl text-base leading-relaxed',
                tone === 'forest' ? 'text-paper/80' : 'text-muted',
              )}
            >
              {description}
            </p>
          ) : null}
        </div>
        {actions ? <div className="flex shrink-0 flex-wrap items-center gap-3">{actions}</div> : null}
      </div>
    </div>
  );
}
