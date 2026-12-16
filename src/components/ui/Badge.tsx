import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/cn';

export type BadgeTone = 'neutral' | 'sage' | 'forest' | 'warning' | 'danger' | 'success' | 'sand';

const tones: Record<BadgeTone, string> = {
  neutral: 'border-border bg-cream text-muted',
  sage: 'border-sage/30 bg-sage-light text-forest',
  forest: 'border-forest/15 bg-forest text-paper',
  warning: 'border-warning/25 bg-warning/10 text-warning',
  danger: 'border-danger/25 bg-danger/10 text-danger',
  success: 'border-success/25 bg-success/10 text-success',
  sand: 'border-sand/50 bg-sand/20 text-ink',
};

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone;
  children: ReactNode;
}

export function Badge({ tone = 'neutral', className, children, ...rest }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-control border px-2.5 py-1 text-[0.75rem] font-medium leading-none',
        tones[tone],
        className,
      )}
      {...rest}
    >
      {children}
    </span>
  );
}

const statusTones: Record<string, BadgeTone> = {
  requested: 'warning',
  confirmed: 'success',
  completed: 'neutral',
  cancelled: 'danger',
  no_show: 'warning',
  pending: 'warning',
  approved: 'success',
  rejected: 'danger',
  active: 'success',
  inactive: 'neutral',
};

const statusLabels: Record<string, string> = {
  requested: 'Requested',
  confirmed: 'Confirmed',
  completed: 'Completed',
  cancelled: 'Cancelled',
  no_show: 'No-show',
  pending: 'Pending review',
  approved: 'Approved',
  rejected: 'Rejected',
  active: 'Active',
  inactive: 'Inactive',
};

export function statusLabel(status: string): string {
  return statusLabels[status] ?? status.replace(/_/g, ' ');
}

export function StatusBadge({ status, className }: { status: string; className?: string }) {
  return (
    <Badge tone={statusTones[status] ?? 'neutral'} className={cn('rounded-full', className)}>
      <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
      {statusLabel(status)}
    </Badge>
  );
}
