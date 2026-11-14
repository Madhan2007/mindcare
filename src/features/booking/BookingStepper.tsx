import { Check } from 'lucide-react';
import { cn } from '@/lib/cn';

const steps = ['Service', 'Date & time', 'Your details', 'Review'] as const;

export function BookingStepper({ current }: { current: number }) {
  return (
    <nav aria-label="Booking progress" className="mb-8">
      <p className="mb-2 text-sm font-medium text-forest sm:hidden">
        Step {current} of {steps.length} — {steps[current - 1]}
      </p>
      <div className="mb-4 h-1.5 overflow-hidden rounded-full bg-sage-light sm:hidden">
        <div
          className="h-full rounded-full bg-forest transition-[width] duration-300"
          style={{ width: `${(current / steps.length) * 100}%` }}
        />
      </div>
      <ol className="hidden items-center gap-2 sm:flex">
        {steps.map((label, index) => {
          const stepNumber = index + 1;
          const isComplete = stepNumber < current;
          const isCurrent = stepNumber === current;
          return (
            <li key={label} className="flex flex-1 items-center gap-2">
              <span
                className={cn(
                  'flex size-7 shrink-0 items-center justify-center rounded-full border text-xs font-semibold',
                  isComplete && 'border-forest bg-forest text-paper',
                  isCurrent && 'border-forest bg-paper text-forest',
                  !isComplete && !isCurrent && 'border-border bg-paper text-muted',
                )}
                aria-hidden="true"
              >
                {isComplete ? <Check className="size-3.5" /> : stepNumber}
              </span>
              <span
                className={cn(
                  'text-sm',
                  isCurrent ? 'font-semibold text-forest' : 'text-muted',
                )}
                aria-current={isCurrent ? 'step' : undefined}
              >
                {label}
              </span>
              {stepNumber < steps.length ? (
                <span aria-hidden="true" className="mx-1 hidden h-px flex-1 bg-border lg:block" />
              ) : null}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
