import type { ElementType, HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/cn';

interface CardProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode;
  as?: 'div' | 'article' | 'section' | 'li';
  tone?: 'paper' | 'cream' | 'sage' | 'forest';
  padding?: 'none' | 'sm' | 'md' | 'lg';
  interactive?: boolean;
}

const tones = {
  paper: 'bg-paper border-border',
  cream: 'bg-cream border-border',
  sage: 'bg-sage-light border-sage/25',
  forest: 'bg-forest border-forest text-paper',
} as const;

const paddings = {
  none: '',
  sm: 'p-4',
  md: 'p-5 sm:p-6',
  lg: 'p-6 sm:p-8',
} as const;

export function Card({
  children,
  className,
  as = 'div',
  tone = 'paper',
  padding = 'md',
  interactive = false,
  ...rest
}: CardProps) {
  const Tag: ElementType = as;
  return (
    <Tag
      className={cn(
        'rounded-card border',
        tones[tone],
        paddings[padding],
        tone === 'forest' && '[&_h2]:text-paper [&_h3]:text-paper',
        interactive &&
          'hover:border-sage/60 hover:shadow-soft transition-[border-color,box-shadow] duration-base focus-within:border-forest focus-within:shadow-lift outline-none',
        className,
      )}
      {...rest}
    >
      {children}
    </Tag>
  );
}

export function CardHeader({
  title,
  description,
  action,
  className,
}: {
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn('flex flex-wrap items-start justify-between gap-3', className)}>
      <div className="min-w-0">
        <h2 className="text-xl leading-snug sm:text-2xl">{title}</h2>
        {description ? <p className="mt-1 text-sm text-muted">{description}</p> : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
