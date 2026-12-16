import { useMemo, useState } from 'react';
import { CalendarOff, Clock, Info, Plus, Trash2 } from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  ConfirmDialog,
  ErrorState,
  LoadingPanel,
  SelectField,
  TextareaField,
  TextField,
  controlClasses,
  useToast,
} from '@/components/ui';
import { PageHeader } from '@/components/ui/PageHeader';
import { useAuth } from '@/features/auth/context';
import { usePsychologistById, useUpdatePsychologist } from '@/features/psychologists/hooks';
import {
  useAddAvailabilityException,
  useAvailabilityExceptions,
  useClinic,
  useRemoveAvailabilityException,
} from '@/features/admin/hooks';
import { useDocumentTitle } from '@/features/appointments/utils';
import { clinicToday } from '@/data/repositories';
import { toUserMessage } from '@/lib/errors';
import {
  clinicWallTimeToUtc,
  formatDateLong,
  isValidDateKey,
  minutesSinceMidnight,
} from '@/lib/datetime';
import {
  WEEKDAY_LABELS,
  type AvailabilityException,
  type AvailabilityRule,
  type Weekday,
} from '@/types/domain';
import { cn } from '@/lib/cn';

const weekdayOrder: ReadonlyArray<Weekday> = [1, 2, 3, 4, 5, 6, 0];

let ruleCounter = 0;
function createRule(weekday: Weekday = 1): AvailabilityRule {
  ruleCounter += 1;
  return {
    id: `av-draft-${Date.now().toString(36)}-${ruleCounter}`,
    weekday,
    startTime: '10:00',
    endTime: '13:00',
  };
}

function validateRules(rules: ReadonlyArray<AvailabilityRule>): string | null {
  if (rules.length === 0) {
    return 'Add at least one working window so patients can request appointments.';
  }
  for (const rule of rules) {
    if (minutesSinceMidnight(rule.endTime) <= minutesSinceMidnight(rule.startTime)) {
      return `${WEEKDAY_LABELS[rule.weekday]}: the end time must be after the start time.`;
    }
  }
  for (const weekday of weekdayOrder) {
    const windows = rules
      .filter((rule) => rule.weekday === weekday)
      .slice()
      .sort((a, b) => a.startTime.localeCompare(b.startTime));
    for (let index = 1; index < windows.length; index += 1) {
      const previous = windows[index - 1];
      const current = windows[index];
      if (
        previous &&
        current &&
        minutesSinceMidnight(current.startTime) < minutesSinceMidnight(previous.endTime)
      ) {
        return `${WEEKDAY_LABELS[weekday]}: working windows overlap. Leave a gap between them.`;
      }
    }
  }
  return null;
}

function exceptionLabel(exception: AvailabilityException): string {
  if (exception.type === 'clinic_closed') return 'MindCare closed';
  if (exception.type === 'leave') return 'Leave';
  return 'Break';
}

function exceptionTone(exception: AvailabilityException): 'warning' | 'sand' | 'neutral' {
  if (exception.type === 'clinic_closed') return 'warning';
  if (exception.type === 'leave') return 'sand';
  return 'neutral';
}

export function PsychologistAvailabilityPage() {
  useDocumentTitle('Availability');
  const { user } = useAuth();
  const profileQuery = usePsychologistById(user?.psychologistId);
  const exceptionsQuery = useAvailabilityExceptions();
  const clinicQuery = useClinic();
  const updateProfile = useUpdatePsychologist();
  const addException = useAddAvailabilityException();
  const removeException = useRemoveAvailabilityException();
  const { toast } = useToast();

  const timezone = clinicQuery.data?.timezone ?? 'Asia/Kolkata';
  const todayKey = clinicToday();

  const [rulesDraft, setRulesDraft] = useState<ReadonlyArray<AvailabilityRule> | null>(null);
  const [rulesError, setRulesError] = useState<string | null>(null);

  const [exceptionDate, setExceptionDate] = useState('');
  const [exceptionType, setExceptionType] = useState<'leave' | 'break'>('leave');
  const [exceptionReason, setExceptionReason] = useState('');
  const [exceptionStart, setExceptionStart] = useState('13:00');
  const [exceptionEnd, setExceptionEnd] = useState('14:00');
  const [exceptionError, setExceptionError] = useState<string | null>(null);
  const [pendingRemoval, setPendingRemoval] = useState<AvailabilityException | null>(null);

  const profile = profileQuery.data ?? null;
  const rules = rulesDraft ?? profile?.availability ?? [];

  const dirty = useMemo(() => {
    if (rulesDraft === null) return false;
    return JSON.stringify(profile?.availability ?? []) !== JSON.stringify(rulesDraft);
  }, [profile, rulesDraft]);

  const myExceptions = useMemo(
    () =>
      (exceptionsQuery.data ?? [])
        .filter(
          (exception) =>
            exception.psychologistId === user?.psychologistId || exception.psychologistId === null,
        )
        .slice()
        .sort((a, b) => a.dateKey.localeCompare(b.dateKey)),
    [exceptionsQuery.data, user?.psychologistId],
  );

  const updateRule = (id: string, patch: Partial<AvailabilityRule>) => {
    setRulesDraft((current) =>
      (current ?? profile?.availability ?? []).map((rule) =>
        rule.id === id ? { ...rule, ...patch } : rule,
      ),
    );
    setRulesError(null);
  };

  const handleSaveRules = () => {
    if (!profile) return;
    const error = validateRules(rules);
    if (error) {
      setRulesError(error);
      return;
    }
    updateProfile.mutate(
      { id: profile.id, patch: { availability: [...rules] } },
      {
        onSuccess: () => {
          setRulesDraft(null);
          setRulesError(null);
          toast({
            title: 'Demo availability saved',
            description: 'Working windows are stored in this browser only.',
            tone: 'success',
          });
        },
      },
    );
  };

  const handleAddException = () => {
    if (!user?.psychologistId) return;
    if (!exceptionDate || !isValidDateKey(exceptionDate)) {
      setExceptionError('Choose a date for this leave or break.');
      return;
    }
    if (exceptionDate < todayKey) {
      setExceptionError('Choose today or a future date.');
      return;
    }
    if (exceptionReason.trim().length < 3) {
      setExceptionError('Add a short reason so the clinic understands the request.');
      return;
    }
    if (
      exceptionType === 'break' &&
      minutesSinceMidnight(exceptionEnd) <= minutesSinceMidnight(exceptionStart)
    ) {
      setExceptionError('The break end time must be after the start time.');
      return;
    }
    setExceptionError(null);
    addException.mutate(
      {
        psychologistId: user.psychologistId,
        dateKey: exceptionDate,
        type: exceptionType,
        reason: exceptionReason.trim(),
        ...(exceptionType === 'break'
          ? { startTime: exceptionStart, endTime: exceptionEnd }
          : {}),
      },
      {
        onSuccess: () => {
          toast({
            title: exceptionType === 'break' ? 'Demo break added' : 'Demo leave requested',
            description: 'Saved locally. No real clinic calendar was updated.',
            tone: 'success',
          });
          setExceptionDate('');
          setExceptionReason('');
        },
      },
    );
  };

  const handleRemoveException = () => {
    if (!pendingRemoval) return;
    removeException.mutate(pendingRemoval.id, {
      onSuccess: () => {
        toast({
          title: 'Demo exception removed',
          description: 'The day is available again in this browser demo.',
          tone: 'success',
        });
        setPendingRemoval(null);
      },
    });
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Support team portal"
        title="Availability"
        description="Working windows, breaks and leave requests. Service-wide closures are managed by the MindCare admin."
        className="border-0 pb-0"
      />

      {profileQuery.isPending ? (
        <LoadingPanel label="Loading availability" />
      ) : profileQuery.isError || !profile ? (
        <ErrorState
          title="Availability could not be loaded"
          description="The demo psychologist profile is unavailable. Please retry."
          onRetry={() => void profileQuery.refetch()}
        />
      ) : (
        <div className="grid gap-6 xl:grid-cols-[1.35fr_0.65fr]">
          <div className="space-y-6">
            <Card padding="lg">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="text-xl">Weekly working windows</h2>
                  <p className="mt-1 text-sm text-muted">
                    Slots are generated in {timezone}. Keep at least one window per working day.
                  </p>
                </div>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() =>
                    setRulesDraft((current) => [
                      ...(current ?? profile?.availability ?? []),
                      createRule(),
                    ])
                  }
                >
                  <Plus aria-hidden="true" className="size-4" />
                  Add window
                </Button>
              </div>

              <div className="mt-5 space-y-4">
                {weekdayOrder.map((weekday) => {
                  const dayRules = rules
                    .filter((rule) => rule.weekday === weekday)
                    .slice()
                    .sort((a, b) => a.startTime.localeCompare(b.startTime));
                  return (
                    <div
                      key={weekday}
                      className="rounded-card border border-border bg-cream/40 p-3.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-sm font-semibold text-forest">
                          {WEEKDAY_LABELS[weekday]}
                        </h3>
                        {dayRules.length === 0 ? (
                          <Badge tone="neutral">Not working</Badge>
                        ) : (
                          <Badge tone="sage">
                            {dayRules.length} {dayRules.length === 1 ? 'window' : 'windows'}
                          </Badge>
                        )}
                      </div>

                      <div className="mt-3 space-y-2">
                        {dayRules.length === 0 ? (
                          <p className="text-xs text-muted">No availability on this day.</p>
                        ) : null}
                        {dayRules.map((rule) => (
                          <div key={rule.id} className="flex flex-wrap items-end gap-2">
                            <div className="min-w-24 flex-1">
                              <label
                                htmlFor={`start-${rule.id}`}
                                className="mb-1 block text-xs font-medium text-muted"
                              >
                                Start
                              </label>
                              <input
                                id={`start-${rule.id}`}
                                type="time"
                                value={rule.startTime}
                                step={900}
                                onChange={(event) =>
                                  updateRule(rule.id, { startTime: event.target.value })
                                }
                                className={cn(controlClasses, 'h-11')}
                              />
                            </div>
                            <div className="min-w-24 flex-1">
                              <label
                                htmlFor={`end-${rule.id}`}
                                className="mb-1 block text-xs font-medium text-muted"
                              >
                                End
                              </label>
                              <input
                                id={`end-${rule.id}`}
                                type="time"
                                value={rule.endTime}
                                step={900}
                                onChange={(event) =>
                                  updateRule(rule.id, { endTime: event.target.value })
                                }
                                className={cn(controlClasses, 'h-11')}
                              />
                            </div>
                            <Button
                              variant="quiet"
                              size="sm"
                              aria-label={`Remove ${WEEKDAY_LABELS[weekday]} window`}
                              onClick={() =>
                                setRulesDraft((current) =>
                                  (current ?? profile?.availability ?? []).filter(
                                    (item) => item.id !== rule.id,
                                  ),
                                )
                              }
                            >
                              <Trash2 aria-hidden="true" className="size-4" />
                            </Button>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>

              {rulesError ? (
                <p
                  role="alert"
                  className="mt-4 rounded-control border border-danger/30 bg-danger/5 px-3.5 py-2.5 text-sm text-danger"
                >
                  {rulesError}
                </p>
              ) : null}
              {updateProfile.isError ? (
                <p role="alert" className="mt-4 text-sm text-danger">
                  {toUserMessage(updateProfile.error)}
                </p>
              ) : null}

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <Button onClick={handleSaveRules} isLoading={updateProfile.isPending} disabled={!dirty}>
                  Save weekly hours
                </Button>
                <Button
                  variant="secondary"
                  onClick={() => {
                    setRulesDraft(null);
                    setRulesError(null);
                  }}
                  disabled={!dirty || updateProfile.isPending}
                >
                  Reset changes
                </Button>
                {dirty ? <span className="text-xs text-muted">Unsaved changes</span> : null}
              </div>
            </Card>

            <Card padding="lg">
              <h2 className="text-xl">Scheduled exceptions</h2>
              <p className="mt-1 text-sm text-muted">
                Leave and breaks remove slots for the affected day. Clinic-wide closures are shown
                for context but only an admin can remove them.
              </p>

              {exceptionsQuery.isPending ? (
                <LoadingPanel label="Loading exceptions" />
              ) : myExceptions.length === 0 ? (
                <p className="mt-4 rounded-control border border-dashed border-border px-4 py-6 text-center text-sm text-muted">
                  No leave or breaks scheduled.
                </p>
              ) : (
                <ul className="mt-4 space-y-2.5">
                  {myExceptions.map((exception) => {
                    const removable = exception.psychologistId === user?.psychologistId;
                    const date = clinicWallTimeToUtc(exception.dateKey, '12:00', timezone);
                    return (
                      <li
                        key={exception.id}
                        className="flex flex-wrap items-start justify-between gap-3 rounded-control border border-border bg-cream/30 px-3.5 py-3"
                      >
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <Badge tone={exceptionTone(exception)}>
                              {exceptionLabel(exception)}
                            </Badge>
                            <p className="text-sm font-medium text-forest">
                              {formatDateLong(date, timezone)}
                            </p>
                            {exception.startTime && exception.endTime ? (
                              <span className="text-xs text-muted">
                                {exception.startTime}–{exception.endTime}
                              </span>
                            ) : (
                              <span className="text-xs text-muted">All day</span>
                            )}
                          </div>
                          <p className="mt-1 text-xs text-muted">{exception.reason}</p>
                        </div>
                        {removable ? (
                          <Button
                            variant="quiet"
                            size="sm"
                            onClick={() => setPendingRemoval(exception)}
                          >
                            <Trash2 aria-hidden="true" className="size-3.5" />
                            Remove
                          </Button>
                        ) : (
                          <span className="text-xs text-muted">Managed by admin</span>
                        )}
                      </li>
                    );
                  })}
                </ul>
              )}
            </Card>
          </div>

          <div className="space-y-5">
            <Card padding="lg">
              <h2 className="text-lg">Request leave or a break</h2>
              <p className="mt-1 text-sm leading-relaxed text-muted">
                Demo requests save immediately. A real clinic would route leave through an approval
                workflow.
              </p>

              <div className="mt-4 space-y-3.5">
                <TextField
                  id="exception-date"
                  label="Date"
                  type="date"
                  required
                  min={todayKey}
                  value={exceptionDate}
                  onChange={(event) => {
                    setExceptionDate(event.target.value);
                    setExceptionError(null);
                  }}
                />
                <SelectField
                  id="exception-type"
                  label="Type"
                  options={[
                    { value: 'leave', label: 'Full-day leave' },
                    { value: 'break', label: 'Break within the day' },
                  ]}
                  value={exceptionType}
                  onChange={(event) => {
                    setExceptionType(event.target.value === 'break' ? 'break' : 'leave');
                    setExceptionError(null);
                  }}
                />
                {exceptionType === 'break' ? (
                  <div className="grid grid-cols-2 gap-3">
                    <TextField
                      id="exception-start"
                      label="From"
                      type="time"
                      required
                      value={exceptionStart}
                      onChange={(event) => setExceptionStart(event.target.value)}
                    />
                    <TextField
                      id="exception-end"
                      label="To"
                      type="time"
                      required
                      value={exceptionEnd}
                      onChange={(event) => setExceptionEnd(event.target.value)}
                    />
                  </div>
                ) : null}
                <TextareaField
                  id="exception-reason"
                  label="Reason"
                  required
                  rows={2}
                  maxLength={120}
                  hint="Visible to clinic staff only. Avoid personal or clinical detail."
                  value={exceptionReason}
                  onChange={(event) => {
                    setExceptionReason(event.target.value);
                    setExceptionError(null);
                  }}
                />

                {exceptionError ? (
                  <p role="alert" className="text-sm text-danger">
                    {exceptionError}
                  </p>
                ) : null}
                {addException.isError ? (
                  <p role="alert" className="text-sm text-danger">
                    {toUserMessage(addException.error)}
                  </p>
                ) : null}

                <Button
                  className="w-full"
                  onClick={handleAddException}
                  isLoading={addException.isPending}
                >
                  <CalendarOff aria-hidden="true" className="size-4" />
                  {exceptionType === 'break' ? 'Add demo break' : 'Request demo leave'}
                </Button>
              </div>
            </Card>

            <Card tone="sage" padding="lg">
              <p className="flex items-start gap-2 text-xs leading-relaxed text-ink/80">
                <Info aria-hidden="true" className="mt-0.5 size-3.5 shrink-0" />
                Changing weekly hours never moves existing appointments. In production, a schedule
                conflict check would flag them before saving.
              </p>
            </Card>

            <Card tone="cream" padding="lg">
              <p className="flex items-start gap-2 text-xs leading-relaxed text-muted">
                <Clock aria-hidden="true" className="mt-0.5 size-3.5 shrink-0" />
                Slot length follows each service duration and the clinic’s 30-minute grid. Minimum
                notice in this demo is 2 hours.
              </p>
            </Card>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={pendingRemoval !== null}
        onClose={() => setPendingRemoval(null)}
        onConfirm={handleRemoveException}
        title="Remove this demo exception?"
        description={
          pendingRemoval
            ? `This makes ${formatDateLong(
                clinicWallTimeToUtc(pendingRemoval.dateKey, '12:00', timezone),
                timezone,
              )} bookable again in the local demo. No real calendar is affected.`
            : ''
        }
        confirmLabel="Remove exception"
        tone="danger"
        isLoading={removeException.isPending}
      />
    </div>
  );
}
