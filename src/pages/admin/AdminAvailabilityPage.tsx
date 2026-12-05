import { useMemo, useState } from 'react';
import { CalendarOff, Clock, Info, Plus, Trash2 } from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  ConfirmDialog,
  ErrorState,
  LoadingPanel,
  TextField,
  TextareaField,
  controlClasses,
  useToast,
} from '@/components/ui';
import { PageHeader } from '@/components/ui/PageHeader';
import {
  useAddAvailabilityException,
  useAvailabilityExceptions,
  useClinic,
  useRemoveAvailabilityException,
  useUpdateClinic,
} from '@/features/admin/hooks';
import { usePsychologists } from '@/features/psychologists/hooks';
import { useDocumentTitle } from '@/features/appointments/utils';
import { clinicToday } from '@/data/repositories';
import { toUserMessage } from '@/lib/errors';
import {
  clinicWallTimeToUtc,
  formatDateLong,
  isValidDateKey,
} from '@/lib/datetime';
import {
  WEEKDAY_LABELS,
  type AvailabilityException,
  type Weekday,
} from '@/types/domain';
import { cn } from '@/lib/cn';

const weekdayOrder: ReadonlyArray<Weekday> = [1, 2, 3, 4, 5, 6, 0];

export function AdminAvailabilityPage() {
  useDocumentTitle('Service availability');
  const clinicQuery = useClinic();
  const exceptionsQuery = useAvailabilityExceptions();
  const psychologistsQuery = usePsychologists({ includeInactive: true });
  const updateClinic = useUpdateClinic();
  const addException = useAddAvailabilityException();
  const removeException = useRemoveAvailabilityException();
  const { toast } = useToast();

  const timezone = clinicQuery.data?.timezone ?? 'Asia/Kolkata';
  const todayKey = clinicToday();

  const [hoursDraft, setHoursDraft] = useState<
    ReadonlyArray<{ days: string; hours: string }> | null
  >(null);
  const [hoursError, setHoursError] = useState<string | null>(null);

  const [closureDate, setClosureDate] = useState('');
  const [closureReason, setClosureReason] = useState('');
  const [closureError, setClosureError] = useState<string | null>(null);
  const [pendingRemoval, setPendingRemoval] = useState<AvailabilityException | null>(null);

  const hours = hoursDraft ?? clinicQuery.data?.openingHours ?? [];

  const hoursDirty = useMemo(() => {
    if (hoursDraft === null) return false;
    return (
      JSON.stringify(hoursDraft) !== JSON.stringify(clinicQuery.data?.openingHours ?? [])
    );
  }, [clinicQuery.data, hoursDraft]);

  const psychologists = psychologistsQuery.data ?? [];
  const psychologistName = (id: string | null) =>
    id === null ? 'Service-wide' : (psychologists.find((item) => item.id === id)?.name ?? 'Unknown');

  const exceptions = (exceptionsQuery.data ?? [])
    .slice()
    .sort((a, b) => a.dateKey.localeCompare(b.dateKey));

  const handleSaveHours = () => {
    if (hours.some((row) => row.days.trim() === '' || row.hours.trim() === '')) {
      setHoursError('Every opening-hours row needs a day range and hours.');
      return;
    }
    setHoursError(null);
    updateClinic.mutate(
      { openingHours: [...hours] },
      {
        onSuccess: () => {
          setHoursDraft(null);
          toast({
            title: 'Demo working hours saved',
            description: 'Opening hours are stored in this browser only.',
            tone: 'success',
          });
        },
      },
    );
  };

  const handleAddClosure = () => {
    if (!closureDate || !isValidDateKey(closureDate)) {
      setClosureError('Choose a date for the closure.');
      return;
    }
    if (closureDate < todayKey) {
      setClosureError('Choose today or a future date.');
      return;
    }
    if (closureReason.trim().length < 3) {
      setClosureError('Add a short reason for the closure.');
      return;
    }
    setClosureError(null);
    addException.mutate(
      {
        psychologistId: null,
        dateKey: closureDate,
        type: 'clinic_closed',
        reason: closureReason.trim(),
      },
      {
        onSuccess: () => {
          toast({
            title: 'Demo closure added',
            description: 'No slots will be offered on that date in this browser demo.',
            tone: 'success',
          });
          setClosureDate('');
          setClosureReason('');
        },
      },
    );
  };

  const handleRemove = () => {
    if (!pendingRemoval) return;
    removeException.mutate(pendingRemoval.id, {
      onSuccess: () => {
        toast({
          title: 'Demo exception removed',
          description: 'Availability is recalculated in this browser demo.',
          tone: 'success',
        });
        setPendingRemoval(null);
      },
    });
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="MindCare admin"
        title="Service availability"
        description="Working hours, service closures and team exceptions. All times follow the MindCare timezone."
        className="border-0 pb-0"
      />

      <p className="flex flex-wrap items-center gap-2 text-xs text-muted">
        <Clock aria-hidden="true" className="size-3.5" />
        MindCare timezone: <span className="font-medium text-forest">{timezone}</span>
      </p>

      {clinicQuery.isPending ? (
        <LoadingPanel label="Loading availability settings" />
      ) : clinicQuery.isError || !clinicQuery.data ? (
        <ErrorState
          title="Availability settings could not be loaded"
          description="The demo service profile failed to load. Please retry."
          onRetry={() => void clinicQuery.refetch()}
        />
      ) : (
        <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-6">
            <Card padding="lg">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="text-xl">Opening hours</h2>
                  <p className="mt-1 text-sm text-muted">
                    Displayed on the public contact page. Slot generation uses team working
                    windows below.
                  </p>
                </div>
                <Badge tone="warning">Placeholder</Badge>
              </div>

              <div className="mt-4 space-y-3">
                {hours.map((row, index) => (
                  <div key={index} className="flex flex-wrap items-end gap-2">
                    <div className="min-w-36 flex-1">
                      <label
                        htmlFor={`hours-days-${index}`}
                        className="mb-1 block text-xs font-medium text-muted"
                      >
                        Days
                      </label>
                      <input
                        id={`hours-days-${index}`}
                        value={row.days}
                        onChange={(event) =>
                          setHoursDraft((current) =>
                            (current ?? clinicQuery.data?.openingHours ?? []).map((item, itemIndex) =>
                              itemIndex === index ? { ...item, days: event.target.value } : item,
                            ),
                          )
                        }
                        className={cn(controlClasses, 'h-11')}
                      />
                    </div>
                    <div className="min-w-36 flex-1">
                      <label
                        htmlFor={`hours-value-${index}`}
                        className="mb-1 block text-xs font-medium text-muted"
                      >
                        Hours
                      </label>
                      <input
                        id={`hours-value-${index}`}
                        value={row.hours}
                        onChange={(event) =>
                          setHoursDraft((current) =>
                            (current ?? clinicQuery.data?.openingHours ?? []).map((item, itemIndex) =>
                              itemIndex === index ? { ...item, hours: event.target.value } : item,
                            ),
                          )
                        }
                        className={cn(controlClasses, 'h-11')}
                      />
                    </div>
                    <Button
                      variant="quiet"
                      size="sm"
                      aria-label={`Remove opening hours row ${index + 1}`}
                      onClick={() =>
                        setHoursDraft((current) =>
                          (current ?? clinicQuery.data?.openingHours ?? []).filter(
                            (_, itemIndex) => itemIndex !== index,
                          ),
                        )
                      }
                    >
                      <Trash2 aria-hidden="true" className="size-4" />
                    </Button>
                  </div>
                ))}
              </div>

              <Button
                variant="secondary"
                size="sm"
                className="mt-3"
                onClick={() => {
                  setHoursDraft((current) => [
                    ...(current ?? clinicQuery.data?.openingHours ?? []),
                    { days: '', hours: '' },
                  ]);
                  setHoursError(null);
                }}
              >
                <Plus aria-hidden="true" className="size-4" />
                Add row
              </Button>

              {hoursError ? (
                <p role="alert" className="mt-3 text-sm text-danger">
                  {hoursError}
                </p>
              ) : null}
              {updateClinic.isError ? (
                <p role="alert" className="mt-3 text-sm text-danger">
                  {toUserMessage(updateClinic.error)}
                </p>
              ) : null}

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <Button onClick={handleSaveHours} isLoading={updateClinic.isPending} disabled={!hoursDirty}>
                  Save opening hours
                </Button>
                <Button
                  variant="secondary"
                  onClick={() => {
                    setHoursDraft(null);
                    setHoursError(null);
                  }}
                  disabled={!hoursDirty || updateClinic.isPending}
                >
                  Reset
                </Button>
              </div>
            </Card>

            <Card padding="lg">
              <h2 className="text-xl">Exceptions and closures</h2>
              <p className="mt-1 text-sm text-muted">
                Service closures block every support-team member. Team leave and breaks are added by
                the support-team member.
              </p>

              {exceptionsQuery.isPending ? (
                <LoadingPanel label="Loading exceptions" />
              ) : exceptions.length === 0 ? (
                <p className="mt-4 rounded-control border border-dashed border-border px-4 py-6 text-center text-sm text-muted">
                  No closures or leave scheduled.
                </p>
              ) : (
                <ul className="mt-4 space-y-2.5">
                  {exceptions.map((exception) => (
                    <li
                      key={exception.id}
                      className="flex flex-wrap items-start justify-between gap-3 rounded-control border border-border bg-cream/30 px-3.5 py-3"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge
                            tone={
                              exception.type === 'clinic_closed'
                                ? 'warning'
                                : exception.type === 'leave'
                                  ? 'sand'
                                  : 'neutral'
                            }
                          >
                            {exception.type === 'clinic_closed'
                              ? 'Service closed'
                              : exception.type === 'leave'
                                ? 'Leave'
                                : 'Break'}
                          </Badge>
                          <p className="text-sm font-medium text-forest">
                            {formatDateLong(
                              clinicWallTimeToUtc(exception.dateKey, '12:00', timezone),
                              timezone,
                            )}
                          </p>
                          <span className="text-xs text-muted">
                            {psychologistName(exception.psychologistId)}
                          </span>
                          {exception.startTime && exception.endTime ? (
                            <span className="text-xs text-muted">
                              {exception.startTime}–{exception.endTime}
                            </span>
                          ) : null}
                        </div>
                        <p className="mt-1 text-xs text-muted">{exception.reason}</p>
                      </div>
                      <Button
                        variant="quiet"
                        size="sm"
                        onClick={() => setPendingRemoval(exception)}
                      >
                        <Trash2 aria-hidden="true" className="size-3.5" />
                        Remove
                      </Button>
                    </li>
                  ))}
                </ul>
              )}
            </Card>

            <Card padding="lg">
              <h2 className="text-xl">Team working windows</h2>
              <p className="mt-1 text-sm text-muted">
                Read-only overview. Psychologists manage their own windows from their portal.
              </p>
              {psychologistsQuery.isPending ? (
                <LoadingPanel label="Loading team members" />
              ) : (
                <div className="mt-4 space-y-4">
                  {psychologists.map((psychologist) => (
                    <div key={psychologist.id}>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-sm font-semibold text-forest">{psychologist.name}</h3>
                        {!psychologist.isActive ? <Badge tone="neutral">Inactive</Badge> : null}
                      </div>
                      <ul className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted">
                        {weekdayOrder.map((weekday) => {
                          const windows = psychologist.availability
                            .filter((rule) => rule.weekday === weekday)
                            .sort((a, b) => a.startTime.localeCompare(b.startTime));
                          if (windows.length === 0) return null;
                          return (
                            <li key={weekday}>
                              <span className="font-medium text-ink/70">
                                {WEEKDAY_LABELS[weekday]}
                              </span>{' '}
                              {windows.map((window) => `${window.startTime}–${window.endTime}`).join(', ')}
                            </li>
                          );
                        })}
                        {psychologist.availability.length === 0 ? <li>No windows set.</li> : null}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </Card>
          </div>

          <div className="space-y-5">
            <Card padding="lg">
              <h2 className="text-lg">Add a service closure</h2>
              <p className="mt-1 text-sm leading-relaxed text-muted">
                A closure removes every conversation slot for that date in the demo. It does not move
                existing conversations.
              </p>

              <div className="mt-4 space-y-3.5">
                <TextField
                  id="closure-date"
                  label="Date"
                  type="date"
                  required
                  min={todayKey}
                  value={closureDate}
                  onChange={(event) => {
                    setClosureDate(event.target.value);
                    setClosureError(null);
                  }}
                />
                <TextareaField
                  id="closure-reason"
                  label="Reason"
                  required
                  rows={2}
                  maxLength={120}
                  hint="Shown to MindCare staff only."
                  value={closureReason}
                  onChange={(event) => {
                    setClosureReason(event.target.value);
                    setClosureError(null);
                  }}
                />
                {closureError ? (
                  <p role="alert" className="text-sm text-danger">
                    {closureError}
                  </p>
                ) : null}
                {addException.isError ? (
                  <p role="alert" className="text-sm text-danger">
                    {toUserMessage(addException.error)}
                  </p>
                ) : null}
                <Button className="w-full" onClick={handleAddClosure} isLoading={addException.isPending}>
                  <CalendarOff aria-hidden="true" className="size-4" />
                  Add demo closure
                </Button>
              </div>
            </Card>

            <Card tone="sage" padding="lg">
              <div className="flex items-start gap-2.5">
                <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-forest" />
                <p className="text-xs leading-relaxed text-ink/80">
                  The MindCare timezone is {timezone}. In production, timestamps would be stored as
                  timestamptz and slot generation would run against reviewed service configuration.
                </p>
              </div>
            </Card>

            <Card tone="cream" padding="lg">
              <p className="text-xs leading-relaxed text-muted">
                Public opening hours currently read:{' '}
                {clinicQuery.data.openingHours
                  .map((row) => `${row.days}: ${row.hours}`)
                  .join(' · ')}
              </p>
            </Card>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={pendingRemoval !== null}
        onClose={() => setPendingRemoval(null)}
        onConfirm={handleRemove}
        title="Remove this demo exception?"
        description={
          pendingRemoval
            ? `${pendingRemoval.reason} on ${formatDateLong(
                clinicWallTimeToUtc(pendingRemoval.dateKey, '12:00', timezone),
                timezone,
              )}. Slots may become bookable again in this demo.`
            : ''
        }
        confirmLabel="Remove exception"
        tone="danger"
        isLoading={removeException.isPending}
      />
    </div>
  );
}
