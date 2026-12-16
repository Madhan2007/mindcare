import { Link } from 'react-router-dom';
import { CalendarCheck2, CalendarClock, ClipboardList, Clock, Info } from 'lucide-react';
import {
  Card,
  EmptyState,
  ErrorState,
  LoadingPanel,
  MetricCard,
  buttonClasses,
} from '@/components/ui';
import { PageHeader } from '@/components/ui/PageHeader';
import { AppointmentCard } from '@/features/appointments/components/AppointmentCard';
import { AppointmentStatusActions } from '@/features/appointments/components/AppointmentStatusActions';
import { usePsychologistAppointments } from '@/features/appointments/hooks';
import { useAppointmentLookups } from '@/features/appointments/useAppointmentLookups';
import {
  appointmentsOnDate,
  isUpcoming,
  useDocumentTitle,
} from '@/features/appointments/utils';
import { useAuth } from '@/features/auth/context';
import { useClinic, useAvailabilityExceptions } from '@/features/admin/hooks';
import { usePsychologistById } from '@/features/psychologists/hooks';
import { clinicToday } from '@/data/repositories';
import {
  clinicWallTimeToUtc,
  formatDateLong,
  formatTime,
  formatTimezoneShort,
  relativeDayLabel,
} from '@/lib/datetime';

export function PsychologistDashboardPage() {
  useDocumentTitle('Today’s schedule');
  const { user } = useAuth();
  const appointmentsQuery = usePsychologistAppointments(user?.psychologistId);
  const profileQuery = usePsychologistById(user?.psychologistId);
  const clinicQuery = useClinic();
  const exceptionsQuery = useAvailabilityExceptions();
  const { psychologistById, serviceById } = useAppointmentLookups();

  const timezone = clinicQuery.data?.timezone ?? 'Asia/Kolkata';
  const todayKey = clinicToday();
  const appointments = appointmentsQuery.data ?? [];
  const todaysAppointments = appointmentsOnDate(appointments, todayKey, timezone).filter(
    (appointment) => appointment.status !== 'cancelled',
  );
  const upcoming = appointments
    .filter((appointment) => isUpcoming(appointment))
    .sort((a, b) => new Date(a.startsAt).getTime() - new Date(b.startsAt).getTime());
  const pendingCount = appointments.filter((appointment) => appointment.status === 'requested').length;
  const todayLabel = relativeDayLabel(new Date(), timezone);

  const todayExceptions = (exceptionsQuery.data ?? []).filter(
    (exception) =>
      exception.dateKey === todayKey &&
      (exception.psychologistId === null || exception.psychologistId === user?.psychologistId),
  );

  return (
    <div className="space-y-7">
      <PageHeader
        eyebrow="Support team portal"
        title={`${todayLabel}, ${user?.name.split(' ')[0] ?? 'there'}.`}
        description="Your online conversation schedule for today, plus requests waiting for a decision. Demo data lives in this browser only."
        actions={
          <Link to="/psychologist/availability" className={buttonClasses('secondary', 'md')}>
            <Clock aria-hidden="true" className="size-4" />
            Manage availability
          </Link>
        }
        className="border-0 pb-0"
      />

      {appointmentsQuery.isPending ? (
        <LoadingPanel label="Loading your schedule" />
      ) : appointmentsQuery.isError ? (
        <ErrorState
          title="Schedule could not be loaded"
          description="The demo conversation store failed to load. Please retry."
          onRetry={() => void appointmentsQuery.refetch()}
        />
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-3">
            <MetricCard
              label="Today"
              value={todaysAppointments.length}
              hint={
                todayLabel === 'Today'
                  ? 'Conversations scheduled today'
                  : `Service date ${todayKey}`
              }
              icon={<CalendarCheck2 aria-hidden="true" className="size-4" />}
            />
            <MetricCard
              label="Upcoming"
              value={upcoming.length}
              hint="Requested or confirmed, still ahead"
              icon={<CalendarClock aria-hidden="true" className="size-4" />}
            />
            <MetricCard
              label="Awaiting confirmation"
              value={pendingCount}
              hint="Demo requests you can confirm"
              tone={pendingCount > 0 ? 'sage' : 'paper'}
              icon={<ClipboardList aria-hidden="true" className="size-4" />}
            />
          </div>

          <div className="grid gap-5 lg:grid-cols-[1.45fr_0.55fr]">
            <Card padding="lg">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-xl">Today’s agenda</h2>
                  <p className="mt-1 text-sm text-muted">
                    {formatDateLong(clinicWallTimeToUtc(todayKey, '12:00', timezone), timezone)}
                  </p>
                </div>
                <Link
                  to="/psychologist/schedule"
                  className="text-sm font-medium text-forest underline underline-offset-4"
                >
                  Full schedule
                </Link>
              </div>

              {todayExceptions.length > 0 ? (
                <ul className="mt-4 space-y-2">
                  {todayExceptions.map((exception) => (
                    <li
                      key={exception.id}
                      className="flex items-start gap-2 rounded-control border border-sand/50 bg-sand/10 px-3 py-2 text-xs text-ink/80"
                    >
                      <Info aria-hidden="true" className="mt-0.5 size-3.5 shrink-0 text-warning" />
                      <span>
                        <span className="font-semibold text-forest">
                          {exception.type === 'clinic_closed'
                            ? 'MindCare closed'
                            : exception.type === 'leave'
                              ? 'Leave'
                              : 'Break'}
                          :
                        </span>{' '}
                        {exception.reason}
                        {exception.startTime && exception.endTime
                          ? ` (${exception.startTime}–${exception.endTime})`
                          : ''}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : null}

              <div className="mt-4 space-y-3">
                {todaysAppointments.length === 0 ? (
                  <p className="rounded-control border border-dashed border-border px-4 py-8 text-center text-sm text-muted">
                    No conversations scheduled today. Use the schedule page to look ahead.
                  </p>
                ) : (
                  todaysAppointments.map((appointment) => (
                    <AppointmentCard
                      key={appointment.id}
                      appointment={appointment}
                      psychologist={psychologistById.get(appointment.psychologistId)}
                      service={serviceById.get(appointment.serviceId)}
                      timezone={timezone}
                      perspective="psychologist"
                      actions={<AppointmentStatusActions appointment={appointment} />}
                    />
                  ))
                )}
              </div>
            </Card>

            <div className="space-y-5">
              <Card tone="sage" padding="lg">
                <h2 className="text-lg">Up next</h2>
                {upcoming.length === 0 ? (
                  <p className="mt-2 text-sm leading-relaxed text-ink/75">
                    No upcoming conversations yet. New demo requests appear here immediately.
                  </p>
                ) : (
                  <ul className="mt-3 space-y-3">
                    {upcoming.slice(0, 4).map((appointment) => {
                      const service = serviceById.get(appointment.serviceId);
                      return (
                        <li key={appointment.id} className="text-sm">
                          <p className="font-semibold text-forest">
                            {appointment.patientSnapshot.fullName}
                          </p>
                          <p className="text-xs text-ink/75">
                            {formatDateLong(new Date(appointment.startsAt), timezone)} ·{' '}
                            {formatTime(new Date(appointment.startsAt), timezone)}{' '}
                            {formatTimezoneShort(new Date(appointment.startsAt), timezone)}
                          </p>
                          <p className="text-xs text-muted">{service?.name ?? 'Service'}</p>
                        </li>
                      );
                    })}
                  </ul>
                )}
                <Link
                  to="/psychologist/appointments"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-forest underline underline-offset-4"
                >
                  All conversations
                </Link>
              </Card>

              <Card padding="lg">
                <h2 className="text-lg">Quick links</h2>
                <ul className="mt-3 space-y-2">
                  <li>
                    <Link
                      to="/psychologist/appointments"
                      className="flex items-center gap-2.5 rounded-control px-2 py-2 text-sm text-forest hover:bg-sage-light/60"
                    >
                      <ClipboardList aria-hidden="true" className="size-4 text-sage" />
                      Review requests
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/psychologist/schedule"
                      className="flex items-center gap-2.5 rounded-control px-2 py-2 text-sm text-forest hover:bg-sage-light/60"
                    >
                      <CalendarClock aria-hidden="true" className="size-4 text-sage" />
                      Week agenda
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/psychologist/availability"
                      className="flex items-center gap-2.5 rounded-control px-2 py-2 text-sm text-forest hover:bg-sage-light/60"
                    >
                      <Clock aria-hidden="true" className="size-4 text-sage" />
                      Working hours and leave
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/psychologist/profile"
                      className="flex items-center gap-2.5 rounded-control px-2 py-2 text-sm text-forest hover:bg-sage-light/60"
                    >
                      <CalendarCheck2 aria-hidden="true" className="size-4 text-sage" />
                      Team profile
                    </Link>
                  </li>
                </ul>
              </Card>

              <Card tone="cream" padding="lg">
                <h2 className="text-lg">Client details</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  You see only the minimum contact details needed for conversation logistics. This
                  demo does not store clinical notes, and neither should production without a
                  reviewed clinical records design.
                </p>
              </Card>
            </div>
          </div>

          {profileQuery.data?.isActive === false ? (
            <EmptyState
              title="Your support-team profile is inactive"
              description="New enquiries cannot be assigned to you while the profile is inactive. Ask a MindCare admin to reactivate it."
              icon={<Info aria-hidden="true" className="size-6" />}
            />
          ) : null}
        </>
      )}
    </div>
  );
}
