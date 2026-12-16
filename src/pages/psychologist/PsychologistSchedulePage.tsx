import { useMemo, useState } from 'react';
import { CalendarDays, CalendarRange, Info } from 'lucide-react';
import {
  Badge,
  Card,
  EmptyState,
  ErrorState,
  LoadingPanel,
} from '@/components/ui';
import { PageHeader } from '@/components/ui/PageHeader';
import { AppointmentCard } from '@/features/appointments/components/AppointmentCard';
import { AppointmentStatusActions } from '@/features/appointments/components/AppointmentStatusActions';
import { usePsychologistAppointments } from '@/features/appointments/hooks';
import { useAppointmentLookups } from '@/features/appointments/useAppointmentLookups';
import {
  groupAppointmentsByDate,
  useDocumentTitle,
} from '@/features/appointments/utils';
import { useAuth } from '@/features/auth/context';
import { useAvailabilityExceptions, useClinic } from '@/features/admin/hooks';
import { clinicToday } from '@/data/repositories';
import {
  addDaysToDateKey,
  clinicWallTimeToUtc,
  formatDateLong,
  relativeDayLabel,
  toDateKey,
} from '@/lib/datetime';
import { cn } from '@/lib/cn';

type Range = 7 | 14;

export function PsychologistSchedulePage() {
  useDocumentTitle('Schedule');
  const { user } = useAuth();
  const appointmentsQuery = usePsychologistAppointments(user?.psychologistId);
  const exceptionsQuery = useAvailabilityExceptions();
  const clinicQuery = useClinic();
  const { psychologistById, serviceById } = useAppointmentLookups();
  const [range, setRange] = useState<Range>(7);

  const timezone = clinicQuery.data?.timezone ?? 'Asia/Kolkata';
  const todayKey = clinicToday();
  const lastKey = addDaysToDateKey(todayKey, range - 1);

  const groups = useMemo(() => {
    const withinWindow = (appointmentsQuery.data ?? []).filter((appointment) => {
      const dateKey = toDateKey(new Date(appointment.startsAt), timezone);
      return dateKey >= todayKey && dateKey <= lastKey;
    });
    return groupAppointmentsByDate(withinWindow, timezone);
  }, [appointmentsQuery.data, timezone, todayKey, lastKey]);

  const exceptionsFor = (dateKey: string) =>
    (exceptionsQuery.data ?? []).filter(
      (exception) =>
        exception.dateKey === dateKey &&
        (exception.psychologistId === null || exception.psychologistId === user?.psychologistId),
    );

  const totalInWindow = groups.reduce((sum, group) => sum + group.appointments.length, 0);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Support team portal"
        title="Schedule"
        description="An agenda across the coming days. Cancelled conversations are hidden; closures and leave are shown as notes."
        actions={
          <div
            role="group"
            aria-label="Schedule range"
            className="inline-flex rounded-full border border-border bg-paper p-1"
          >
            {([7, 14] as const).map((value) => (
              <button
                key={value}
                type="button"
                aria-pressed={range === value}
                onClick={() => setRange(value)}
                className={cn(
                  'rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors',
                  range === value ? 'bg-forest text-paper' : 'text-forest hover:bg-sage-light/60',
                )}
              >
                {value} days
              </button>
            ))}
          </div>
        }
        className="border-0 pb-0"
      />

      <p className="flex items-center gap-2 text-xs text-muted">
        <CalendarRange aria-hidden="true" className="size-3.5" />
        {formatDateLong(clinicWallTimeToUtc(todayKey, '12:00', timezone), timezone)} –{' '}
        {formatDateLong(clinicWallTimeToUtc(lastKey, '12:00', timezone), timezone)} ·{' '}
        {totalInWindow} {totalInWindow === 1 ? 'visit' : 'visits'}
      </p>

      {appointmentsQuery.isPending ? (
        <LoadingPanel label="Loading schedule" />
      ) : appointmentsQuery.isError ? (
        <ErrorState
          title="Schedule could not be loaded"
          description="The demo conversation store failed to load. Please retry."
          onRetry={() => void appointmentsQuery.refetch()}
        />
      ) : groups.length === 0 ? (
        <EmptyState
          icon={<CalendarDays aria-hidden="true" className="size-6" />}
          title="Nothing scheduled in this window"
          description="Confirmed and requested demo conversations appear here. You can extend the range or check your availability."
        />
      ) : (
        <div className="space-y-6">
          {groups.map((group) => {
            const notes = exceptionsFor(group.dateKey);
            const date = clinicWallTimeToUtc(group.dateKey, '12:00', timezone);
            return (
              <section key={group.dateKey} aria-labelledby={`day-${group.dateKey}`}>
                <div className="mb-3 flex flex-wrap items-center gap-2.5">
                  <h2 id={`day-${group.dateKey}`} className="text-lg text-forest">
                    {relativeDayLabel(date, timezone)}
                    <span className="ml-2 text-sm font-normal text-muted">
                      {formatDateLong(date, timezone)}
                    </span>
                  </h2>
                  <Badge tone="neutral">
                    {group.appointments.length}{' '}
                    {group.appointments.length === 1 ? 'conversation' : 'conversations'}
                  </Badge>
                  {notes.map((note) => (
                    <Badge
                      key={note.id}
                      tone={note.type === 'clinic_closed' ? 'warning' : 'sand'}
                    >
                      {note.type === 'clinic_closed'
                        ? 'MindCare closed'
                        : note.type === 'leave'
                          ? 'Leave'
                          : 'Break'}
                      : {note.reason}
                    </Badge>
                  ))}
                </div>
                <div className="space-y-3">
                  {group.appointments.map((appointment) => (
                    <AppointmentCard
                      key={appointment.id}
                      appointment={appointment}
                      psychologist={psychologistById.get(appointment.psychologistId)}
                      service={serviceById.get(appointment.serviceId)}
                      timezone={timezone}
                      perspective="psychologist"
                      actions={<AppointmentStatusActions appointment={appointment} />}
                    />
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      )}

      <Card tone="cream" padding="md">
        <p className="flex items-start gap-2 text-xs leading-relaxed text-muted">
          <Info aria-hidden="true" className="mt-0.5 size-3.5 shrink-0" />
          Availability shown here is the demo configuration. In production, the clinic would
          generate slots from reviewed working hours and enforce conflicts in the database.
        </p>
      </Card>
    </div>
  );
}
