import { Link } from 'react-router-dom';
import { cn } from '@/lib/cn';

export function Wordmark({
  tone = 'light',
  compact = false,
  className,
}: {
  tone?: 'light' | 'dark';
  compact?: boolean;
  className?: string;
}) {
  return (
    <Link
      to="/"
      className={cn('group inline-flex items-center gap-2.5', className)}
      aria-label="MindCare home"
    >
      <span
        className={cn(
          'flex size-10 shrink-0 items-center justify-center rounded-[14px] transition-colors',
          tone === 'light'
            ? 'bg-forest text-sage-light group-hover:bg-forest-deep'
            : 'bg-paper/12 text-paper ring-1 ring-inset ring-paper/20 group-hover:bg-paper/18',
        )}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="size-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 20c0-4.2 2.6-7.4 7-8.2-.4 4.9-3.1 7.6-7 8.2Z" />
          <path d="M12 20c0-4.2-2.6-7.4-7-8.2.4 4.9 3.1 7.6 7 8.2Z" />
          <path d="M12 20V9.5C12 6 9.9 4 7.5 4 6.4 4 5.5 4.4 4.8 5" />
        </svg>
      </span>
      <span className="flex flex-col">
        <span
          className={cn(
            'font-display text-xl leading-none',
            tone === 'light' ? 'text-forest' : 'text-paper',
          )}
        >
          MindCare
        </span>
        {compact ? null : (
          <span
            className={cn(
              'mt-1.5 text-[0.58rem] font-semibold tracking-[0.2em] uppercase',
              tone === 'light' ? 'text-muted' : 'text-paper/60',
            )}
          >
            Psychology &amp; Wellness
          </span>
        )}
      </span>
    </Link>
  );
}
