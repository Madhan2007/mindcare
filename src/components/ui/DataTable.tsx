import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

export interface Column<T> {
  key: string;
  header: string;
  render: (row: T) => ReactNode;
  /** Applied to the whole cell (desktop table). */
  className?: string;
  /** Hide this column on the mobile card layout. */
  hideOnMobile?: boolean;
}

interface DataTableProps<T> {
  rows: ReadonlyArray<T>;
  columns: ReadonlyArray<Column<T>>;
  getRowKey: (row: T) => string;
  emptyState?: ReactNode;
  caption?: string;
}

/**
 * Responsive data table: a real <table> from `sm` upward and a stacked card list on narrow
 * screens, which avoids horizontal scrolling on phones.
 */
export function DataTable<T>({ rows, columns, getRowKey, emptyState, caption }: DataTableProps<T>) {
  if (rows.length === 0 && emptyState) return <>{emptyState}</>;

  return (
    <>
      <div className="hidden overflow-x-auto rounded-card border border-border bg-paper sm:block">
        <table className="w-full border-collapse text-left text-sm">
          {caption ? <caption className="sr-only">{caption}</caption> : null}
          <thead>
            <tr className="border-b border-border bg-cream/85">
              {columns.map((column) => (
                <th
                  key={column.key}
                  scope="col"
                  className={cn(
                    'px-4 py-3.5 text-xs font-semibold tracking-wide text-muted uppercase',
                    column.className,
                  )}
                >
                  {column.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr
                key={getRowKey(row)}
                className="border-b border-border/70 transition-colors duration-fast last:border-0 hover:bg-sage-light/25"
              >
                {columns.map((column) => (
                  <td key={column.key} className={cn('px-4 py-3.5 align-top', column.className)}>
                    {column.render(row)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ul className="space-y-3 sm:hidden">
        {rows.map((row) => (
          <li key={getRowKey(row)} className="rounded-card border border-border bg-paper p-4">
            <dl className="space-y-2.5">
              {columns
                .filter((column) => !column.hideOnMobile)
                .map((column) => (
                  <div key={column.key} className="flex items-start justify-between gap-3">
                    <dt className="shrink-0 text-xs font-semibold tracking-wide text-muted uppercase">
                      {column.header}
                    </dt>
                    <dd className="min-w-0 text-right text-sm text-ink/85">{column.render(row)}</dd>
                  </div>
                ))}
            </dl>
          </li>
        ))}
      </ul>
    </>
  );
}

export function MetricCard({
  label,
  value,
  hint,
  icon,
  tone = 'paper',
}: {
  label: string;
  value: string | number;
  hint?: string;
  icon?: ReactNode;
  tone?: 'paper' | 'sage' | 'forest';
}) {
  return (
    <div
      className={cn(
        'rounded-card border p-4 sm:p-5',
        tone === 'paper' && 'border-border bg-paper',
        tone === 'sage' && 'border-sage/30 bg-sage-light',
        tone === 'forest' && 'border-forest bg-forest text-paper',
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <p
          className={cn(
            'text-xs font-semibold tracking-[0.12em] uppercase',
            tone === 'forest' ? 'text-paper/80' : 'text-muted',
          )}
        >
          {label}
        </p>
        {icon ? (
          <span
            aria-hidden="true"
            className={cn(
              'flex size-7 items-center justify-center rounded-full',
              tone === 'forest' ? 'bg-paper/12 text-sand' : 'bg-sage-light text-forest',
            )}
          >
            {icon}
          </span>
        ) : null}
      </div>
      <p
        className={cn(
          'mt-2.5 font-display text-3xl leading-none tabular-nums',
          tone === 'forest' ? 'text-paper' : 'text-forest',
        )}
      >
        {value}
      </p>
      {hint ? (
        <p className={cn('mt-2 text-xs', tone === 'forest' ? 'text-paper/80' : 'text-muted')}>
          {hint}
        </p>
      ) : null}
    </div>
  );
}
