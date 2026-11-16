import { ArrowLeft, ArrowRight, CalendarDays, Info } from 'lucide-react';
import { cn } from '@/lib/cn';
import { Button, Card, EmptyState, ErrorState, Skeleton } from '@/components/ui';
import { useDayAvailability, useNextAvailableDate } from '@/features/appointments/hooks';
import {
  addDaysToDateKey,
  formatDateShort,
  formatDateLong,
  formatWeekday,
} from '@/lib/datetime';
import { clinicNoon } from './utils';

interface DateTimeStepProps {
  psychologistId: string;
  serviceId: string;
  dateKey: string;
  todayKey: string;
  selectedSlot: string;
  timezone: string;
  onDateChange: (dateKey: string) => void;
  onSlotChange: (startIso: string) => void;
  onContinue: () => void;
  onBack: () => void;
}

const DAYS_TO_SHOW = 14;

export function DateTimeStep({
  psychologistId,
  serviceId,
  dateKey,
  todayKey,
  selectedSlot,
  timezone,
  onDateChange,
  onSlotChange,
  onContinue,
  onBack,
}: DateTimeStepProps) {
  const slotsQuery = useDayAvailability(psychologistId, serviceId, dateKey);
  const nextAvailableQuery = useNextAvailableDate(psychologistId, serviceId, todayKey);

  const dates = Array.from({ length: DAYS_TO_SHOW }, (_, index) =>
    addDaysToDateKey(todayKey, index),
  );
  const slots = slotsQuery.data?.slots ?? [];
  const availableCount = slots.filter((slot) => slot.isAvailable).length;
  const selectedSlotData = slots.find((slot) => slot.start === selectedSlot);

  const nextAvailable = nextAvailableQuery.data;
  const nextAvailableLabel =
    nextAvailable && nextAvailable !== dateKey
      ? formatDateLong(clinicNoon(nextAvailable), timezone)
      : null;

  return (
    <div>
      <h2 className="text-2xl">Choose a date and time</h2>
      <p className="mt-2 flex items-start gap-2 text-sm leading-relaxed text-muted">
        <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-sage" />
        All times are shown in clinic time (IST, Asia/Kolkata). Appointments are in person.
      </p>

      <div className="mt-5">
        <h3 className="text-sm font-semibold text-forest">Date</h3>
        <div
          role="group"
          aria-label="Choose a date"
          className="mt-2 -mx-1 flex gap-2 overflow-x-auto px-1 pb-2"
        >
          {dates.map((key) => {
            const selected = key === dateKey;
            const date = clinicNoon(key);
            return (
              <button
                key={key}
                type="button"
                aria-pressed={selected}
                onClick={() => onDateChange(key)}
                className={cn(
                  'flex min-w-[4.25rem] flex-col items-center rounded-control border px-3 py-2.5 text-center transition-colors',
                  selected
                    ? 'border-forest bg-forest text-paper'
                    : 'border-border bg-paper text-forest hover:border-sage hover:bg-sage-light/40',
                )}
              >
                <span className={cn('text-[0.68rem] uppercase', selected ? 'text-paper/70' : 'text-muted')}>
                  {formatWeekday(date, timezone)}
                </span>
                <span className="mt-0.5 text-sm font-semibold">{formatDateShort(date, timezone)}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="text-sm font-semibold text-forest">
            Available times — {formatDateLong(clinicNoon(dateKey), timezone)}
          </h3>
          {slotsQuery.isSuccess ? (
            <span className="text-xs text-muted" aria-live="polite">
              {availableCount} {availableCount === 1 ? 'time' : 'times'} available
            </span>
          ) : null}
        </div>

        <div className="mt-3">
          {slotsQuery.isPending ? (
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-4" aria-hidden="true">
              {Array.from({ length: 8 }, (_, index) => (
                <Skeleton key={index} className="h-11" />
              ))}
            </div>
          ) : slotsQuery.isError ? (
            <ErrorState
              title="Times could not be loaded"
              description="The demo availability failed to load. Please retry."
              onRetry={() => void slotsQuery.refetch()}
            />
          ) : slots.length === 0 ? (
            <EmptyState
              title="No times on this day"
              description={slotsQuery.data?.note ?? 'The clinic is not open for this psychologist on this date.'}
              icon={<CalendarDays aria-hidden="true" className="size-6" />}
              action={
                nextAvailableLabel ? (
                  <Button variant="secondary" onClick={() => nextAvailable && onDateChange(nextAvailable)}>
                    Jump to next available date
                  </Button>
                ) : undefined
              }
            />
          ) : (
            <>
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                {slots.map((slot) => {
                  const selected = slot.start === selectedSlot;
                  return (
                    <button
                      key={slot.start}
                      type="button"
                      disabled={!slot.isAvailable}
                      aria-pressed={selected}
                      aria-label={
                        slot.isAvailable
                          ? `${slot.label}, available`
                          : `${slot.label}, unavailable${slot.unavailableReason ? `: ${slot.unavailableReason}` : ''}`
                      }
                      title={slot.unavailableReason}
                      onClick={() => onSlotChange(slot.start)}
                      className={cn(
                        'h-11 rounded-control border text-sm font-medium transition-colors',
                        selected && 'border-forest bg-forest text-paper',
                        !selected &&
                          slot.isAvailable &&
                          'border-border bg-paper text-forest hover:border-forest hover:bg-sage-light/50',
                        !slot.isAvailable &&
                          'cursor-not-allowed border-dashed border-border bg-cream/70 text-muted/50',
                      )}
                    >
                      {slot.label}
                    </button>
                  );
                })}
              </div>
              <p className="mt-3 text-xs text-muted">
                Greyed-out times are unavailable — already booked, outside clinic hours, or too soon
                to request. Hover or focus a time to read the reason.
              </p>
            </>
          )}
        </div>

        {nextAvailableLabel ? (
          <button
            type="button"
            onClick={() => nextAvailable && onDateChange(nextAvailable)}
            className="mt-4 rounded text-sm font-medium text-forest underline underline-offset-4 hover:text-forest-deep"
          >
            Next available: {nextAvailableLabel}
          </button>
        ) : null}
      </div>

      {selectedSlotData ? (
        <Card tone="sage" padding="sm" className="mt-5">
          <p className="text-sm text-ink/80">
            Selected: <strong className="text-forest">{selectedSlotData.label}</strong> on{' '}
            {formatDateLong(new Date(selectedSlotData.start), timezone)} —{' '}
            {Math.round(
              (new Date(selectedSlotData.end).getTime() -
                new Date(selectedSlotData.start).getTime()) /
                60000,
            )}{' '}
            minutes.
          </p>
        </Card>
      ) : null}

      <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
        <Button variant="quiet" onClick={onBack}>
          <ArrowLeft aria-hidden="true" className="size-4" />
          Back to service
        </Button>
        <Button onClick={onContinue} disabled={!selectedSlot}>
          Continue to your details
          <ArrowRight aria-hidden="true" className="size-4" />
        </Button>
      </div>
    </div>
  );
}

/** Noon on a clinic date — used only for stable date labels, never for slot times. */
