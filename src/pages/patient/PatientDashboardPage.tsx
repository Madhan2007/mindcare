import { Link } from 'react-router-dom';
import { ArrowRight, Bell, CalendarDays, CalendarPlus, Clock, UserRound } from 'lucide-react';
import {
  Badge,
  Card,
  EmptyState,
  ErrorState,
  LoadingPanel,
  MetricCard,
  buttonClasses,
} from '@/components/ui';
import { PageHeader } from '@/components/ui/PageHeader';
import { AppointmentCard } from '@/features/appointments/components/AppointmentCard';
import { usePatientAppointments, useNotifications } from '@/features/appointments/hooks';
import { useAppointmentLookups } from '@/features/appointments/useAppointmentLookups';
import { splitAppointments, useDocumentTitle } from '@/features/appointments/utils';
import { useAuth } from '@/features/auth/context';
import { useClinic } from '@/features/admin/hooks';
import { formatDateLong, formatTime, formatTimezoneShort } from '@/lib/datetime';

export function PatientDashboardPage() {
  useDocumentTitle('Client overview');
  const { user } = useAuth();
  const appointmentsQuery = usePatientAppointments(user?.id);
  const notificationsQuery = useNotifications(user?.id);
  const clinicQuery = useClinic();
  const { psychologistById, serviceById } = useAppointmentLookups();
  const timezone = clinicQuery.data?.timezone ?? 'Asia/Kolkata';

  const { upcoming, past } = splitAppointments(appointmentsQuery.data ?? []);
  const nextAppointment = upcoming[0];
  const unread = (notificationsQuery.data ?? []).filter((item) => !item.read).length;
  const firstName = user?.name.split(' ')[0] ?? 'there';

  return (
    <div className="space-y-7">
      <PageHeader
        eyebrow="Client portal"
        title={`Hello, ${firstName}.`}
        description="Your online conversations, contact details and MindCare updates. Everything here is demo data stored in this browser."
        actions={
          <Link to="/book" className={buttonClasses('primary', 'md')}>
            <CalendarPlus aria-hidden="true" className="size-4" />
            Request a conversation
          </Link>
        }
        className="border-0 pb-0"
      />

      {appointmentsQuery.isPending ? (
        <LoadingPanel label="Loading your conversations" />
      ) : appointmentsQuery.isError ? (
        <ErrorState
          title="Conversations could not be loaded"
          description="The demo conversation store failed to load. Please retry."
          onRetry={() => void appointmentsQuery.refetch()}
        />
      ) : (
        <>
          {nextAppointment ? (
            <Card tone="forest" padding="lg">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold tracking-[0.16em] text-sage-light uppercase">
                    Next conversation
                  </p>
                  <h2 className="mt-2 text-2xl text-paper sm:text-3xl">
                    {psychologistById.get(nextAppointment.psychologistId)?.name ?? 'Your support team member'}
                  </h2>
                  <p className="mt-1 text-sm text-paper/80">
                    {serviceById.get(nextAppointment.serviceId)?.name ?? 'Conversation'} ·{' '}
                    {formatDateLong(new Date(nextAppointment.startsAt), timezone)} at{' '}
                    {formatTime(new Date(nextAppointment.startsAt), timezone)}{' '}
                    {formatTimezoneShort(new Date(nextAppointment.startsAt), timezone)}
                  </p>
                </div>
                <Badge tone="sage">{nextAppointment.status === 'confirmed' ? 'Confirmed' : 'Requested'}</Badge>
              </div>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-paper/80">
                Online, through WhatsApp or Google Meet. The channel and time are agreed together,
                and meeting details are shared only after a time is confirmed.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  to={`/patient/appointments/${nextAppointment.id}`}
                  className={buttonClasses('secondary', 'sm')}
                >
                  View details
                  <ArrowRight aria-hidden="true" className="size-3.5" />
                </Link>
                <Link
                  to="/patient/appointments"
                  className={buttonClasses(
                    'ghost',
                    'sm',
                    'focus-on-dark border border-paper/25 text-paper hover:bg-paper/10',
                  )}
                >
                  All conversations
                </Link>
              </div>
            </Card>
          ) : (
            <EmptyState
              title="No upcoming conversations"
              description="When you request a conversation it will appear here. You can reach out at any time."
              icon={<CalendarDays aria-hidden="true" className="size-6" />}
              action={
                <Link to="/book" className={buttonClasses('primary', 'md')}>
                  Request a conversation
                </Link>
              }
            />
          )}

          <div className="grid gap-4 sm:grid-cols-3">
            <MetricCard
              label="Upcoming"
              value={upcoming.length}
              hint="Requested or confirmed"
              icon={<CalendarDays aria-hidden="true" className="size-4" />}
            />
            <MetricCard
              label="Past"
              value={past.length}
              hint="Completed, cancelled or no-show"
              icon={<Clock aria-hidden="true" className="size-4" />}
            />
            <MetricCard
              label="Unread updates"
              value={unread}
              hint={unread === 0 ? 'You are all caught up' : 'Demo notifications only'}
              icon={<Bell aria-hidden="true" className="size-4" />}
            />
          </div>

          <div className="grid gap-5 lg:grid-cols-[1.4fr_0.6fr]">
            <Card padding="lg">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-xl">Coming up</h2>
                <Link
                  to="/patient/appointments"
                  className="text-sm font-medium text-forest underline underline-offset-4"
                >
                  View all
                </Link>
              </div>
              <div className="mt-4 space-y-3">
                {upcoming.slice(0, 3).map((appointment) => (
                  <AppointmentCard
                    key={appointment.id}
                    appointment={appointment}
                    psychologist={psychologistById.get(appointment.psychologistId)}
                    service={serviceById.get(appointment.serviceId)}
                    timezone={timezone}
                    perspective="patient"
                    detailsHref={`/patient/appointments/${appointment.id}`}
                  />
                ))}
                {upcoming.length === 0 ? (
                  <p className="rounded-control border border-dashed border-border px-4 py-6 text-center text-sm text-muted">
                    Nothing arranged yet.
                  </p>
                ) : null}
              </div>
            </Card>

            <div className="space-y-5">
              <Card padding="lg">
                <h2 className="text-xl">Quick actions</h2>
                <ul className="mt-3 space-y-2">
                  <li>
                    <Link
                      to="/book"
                      className="flex items-center gap-2.5 rounded-control px-2 py-2 text-sm text-forest hover:bg-sage-light/60"
                    >
                      <CalendarPlus aria-hidden="true" className="size-4 text-sage" />
                      Request another conversation
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/patient/profile"
                      className="flex items-center gap-2.5 rounded-control px-2 py-2 text-sm text-forest hover:bg-sage-light/60"
                    >
                      <UserRound aria-hidden="true" className="size-4 text-sage" />
                      Check your contact details
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/patient/notifications"
                      className="flex items-center gap-2.5 rounded-control px-2 py-2 text-sm text-forest hover:bg-sage-light/60"
                    >
                      <Bell aria-hidden="true" className="size-4 text-sage" />
                      Read MindCare updates
                    </Link>
                  </li>
                </ul>
              </Card>

              <Card tone="cream" padding="lg">
                <h2 className="text-lg">Need urgent help?</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  This portal is not monitored for emergencies. Contact local emergency services if
                  you or someone else is in immediate danger.
                </p>
                <Link
                  to="/policies/emergency"
                  className="mt-3 inline-block text-sm font-medium text-forest underline underline-offset-4"
                >
                  Emergency guidance
                </Link>
              </Card>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
