import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  action,
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: 'left' | 'center';
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'flex flex-col gap-4',
        align === 'center' ? 'items-center text-center' : 'sm:flex-row sm:items-end sm:justify-between',
        className,
      )}
    >
      <div className={cn('max-w-2xl', align === 'center' && 'mx-auto')}>
        {eyebrow ? (
          <p className="mb-3 text-xs font-semibold tracking-[0.18em] text-sage uppercase">
            {eyebrow}
          </p>
        ) : null}
        <h2 className="text-3xl leading-[1.1] sm:text-4xl">{title}</h2>
        {description ? (
          <p className="mt-3 text-base leading-relaxed text-muted sm:text-lg">{description}</p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}

export function Section({
  children,
  className,
  id,
  tone = 'cream',
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  tone?: 'cream' | 'paper' | 'sage' | 'forest';
}) {
  const tones = {
    cream: 'bg-cream',
    paper: 'bg-paper',
    sage: 'bg-sage-light',
    forest: 'bg-forest text-paper [&_h1]:text-paper [&_h2]:text-paper [&_h3]:text-paper',
  } as const;
  return (
    <section id={id} className={cn('py-16 sm:py-20 lg:py-24', tones[tone], className)}>
      {children}
    </section>
  );
}
