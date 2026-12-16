import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CalendarCheck2,
  CalendarClock,
  ClipboardList,
  Clock,
  Stethoscope,
  Users,
} from 'lucide-react';
import {
  Badge,
  Card,
  EmptyState,
  ErrorState,
  LoadingPanel,
  MetricCard,
  StatusBadge,
  buttonClasses,
} from '@/components/ui';
import { PageHeader } from '@/components/ui/PageHeader';
import { useAllAppointments } from '@/features/appointments/hooks';
import { useAppointmentLookups } from '@/features/appointments/useAppointmentLookups';
import { appointmentsOnDate, useDocumentTitle } from '@/features/appointments/utils';
import { usePatients, useClinic } from '@/features/admin/hooks';
import { usePsychologists } from '@/features/psychologists/hooks';
import { useServices } from '@/features/services/hooks';
import { clinicToday } from '@/data/repositories';
import {
  clinicWallTimeToUtc,
  formatDateLong,
  formatTime,
  formatTimezoneShort,
  relativeDayLabel,
} from '@/lib/datetime';

export function AdminDashboardPage() {
  useDocumentTitle('MindCare overview');
  const appointmentsQuery = useAllAppointments();
  const patientsQuery = usePatients();
  const psychologistsQuery = usePsychologists({ includeInactive: true });
  const servicesQuery = useServices({ includeInactive: true });
  const clinicQuery = useClinic();
  const { psychologistById, serviceById } = useAppointmentLookups();

  const timezone = clinicQuery.data?.timezone ?? 'Asia/Kolkata';
  const todayKey = clinicToday();
  const appointments = appointmentsQuery.data ?? [];
  const todays = appointmentsOnDate(appointments, todayKey, timezone).filter(
    (appointment) => appointment.status !== 'cancelled',
  );
  const pendingRequests = appointments
    .filter((appointment) => appointment.status === 'requested')
    .sort((a, b) => new Date(a.startsAt).getTime() - new Date(b.startsAt).getTime());
  const activePsychologists = (psychologistsQuery.data ?? []).filter((item) => item.isActive).length;
  const activeServices = (servicesQuery.data ?? []).filter((item) => item.isActive).length;

  return (
    <div className="space-y-7">
      <PageHeader
        eyebrow="MindCare admin"
        title="Operational overview"
        description="A compact summary of demo conversations, people and support formats. Metrics are seeded sample data, not live performance."
        actions={
          <Link to="/admin/appointments" className={buttonClasses('primary', 'md')}>
            <CalendarClock aria-hidden="true" className="size-4" />
            Manage conversations
          </Link>
        }
        className="border-0 pb-0"
      />

      {appointmentsQuery.isPending ? (
        <LoadingPanel label="Loading overview" />
      ) : appointmentsQuery.isError ? (
        <ErrorState
          title="Overview could not be loaded"
          description="The demo conversation store failed to load. Please retry."
          onRetry={() => void appointmentsQuery.refetch()}
        />
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <MetricCard
              label="Today"
              value={todays.length}
              hint={`${relativeDayLabel(new Date(), timezone)} · ${formatDateLong(clinicWallTimeToUtc(todayKey, '12:00', timezone), timezone)}`}
              icon={<CalendarCheck2 aria-hidden="true" className="size-4" />}
            />
            <MetricCard
              label="Pending requests"
              value={pendingRequests.length}
              hint="Awaiting a demo decision"
              tone={pendingRequests.length > 0 ? 'sage' : 'paper'}
              icon={<Clock aria-hidden="true" className="size-4" />}
            />
            <MetricCard
              label="Clients"
              value={patientsQuery.data?.length ?? 0}
              hint="Demo contact records only"
              icon={<Users aria-hidden="true" className="size-4" />}
            />
            <MetricCard
              label="Catalogue"
              value={`${activePsychologists} / ${activeServices}`}
              hint="Active team / formats"
              icon={<ClipboardList aria-hidden="true" className="size-4" />}
            />
          </div>

          <div className="grid gap-5 xl:grid-cols-[1.5fr_0.5fr]">
            <Card padding="lg">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-xl">Today at MindCare</h2>
                  <p className="mt-1 text-sm text-muted">
                    Online conversations scheduled for today. Times shown in {timezone}.
                  </p>
                </div>
                <Link
                  to="/admin/appointments"
                  className="text-sm font-medium text-forest underline underline-offset-4"
                >
                  All conversations
                </Link>
              </div>

              {todays.length === 0 ? (
                <p className="mt-4 rounded-control border border-dashed border-border px-4 py-8 text-center text-sm text-muted">
                  No conversations scheduled today.
                </p>
              ) : (
                <ul className="mt-4 divide-y divide-border/70">
                  {todays
                    .slice()
                    .sort((a, b) => new Date(a.startsAt).getTime() - new Date(b.startsAt).getTime())
                    .map((appointment) => (
                      <li
                        key={appointment.id}
                        className="flex flex-wrap items-center justify-between gap-3 py-3"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-forest">
                            {formatTime(new Date(appointment.startsAt), timezone)} ·{' '}
                            {appointment.patientSnapshot.fullName}
                          </p>
                          <p className="text-xs text-muted">
                            {serviceById.get(appointment.serviceId)?.name ?? 'Service'} with{' '}
                            {psychologistById.get(appointment.psychologistId)?.name ?? 'unassigned'}
                          </p>
                        </div>
                        <StatusBadge status={appointment.status} />
                      </li>
                    ))}
                </ul>
              )}
            </Card>

            <div className="space-y-5">
              <Card tone="sage" padding="lg">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-lg">Requests to review</h2>
                  <Badge tone="warning">{pendingRequests.length}</Badge>
                </div>
                {pendingRequests.length === 0 ? (
                  <p className="mt-3 text-sm leading-relaxed text-ink/75">
                    No requests waiting. New demo requests appear here immediately.
                  </p>
                ) : (
                  <ul className="mt-3 space-y-3">
                    {pendingRequests.slice(0, 4).map((appointment) => (
                      <li key={appointment.id} className="text-sm">
                        <p className="font-semibold text-forest">
                          {appointment.patientSnapshot.fullName}
                        </p>
                        <p className="text-xs text-ink/75">
                          {formatDateLong(new Date(appointment.startsAt), timezone)} ·{' '}
                          {formatTime(new Date(appointment.startsAt), timezone)}{' '}
                          {formatTimezoneShort(new Date(appointment.startsAt), timezone)}
                        </p>
                        <p className="text-xs text-muted">
                          {psychologistById.get(appointment.psychologistId)?.name ?? 'Unassigned'}
                        </p>
                      </li>
                    ))}
                  </ul>
                )}
                <Link
                  to="/admin/appointments?status=requested"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-forest underline underline-offset-4"
                >
                  Review requests
                  <ArrowRight aria-hidden="true" className="size-3.5" />
                </Link>
              </Card>

              <Card padding="lg">
                <h2 className="text-lg">Quick actions</h2>
                <ul className="mt-3 space-y-1.5">
                  {[
                    { to: '/admin/psychologists', label: 'Support team', icon: Stethoscope },
                    { to: '/admin/services', label: 'Support formats', icon: ClipboardList },
                    { to: '/admin/availability', label: 'Working hours and closures', icon: Clock },
                    { to: '/admin/patients', label: 'Client contact records', icon: Users },
                  ].map((item) => (
                    <li key={item.to}>
                      <Link
                        to={item.to}
                        className="flex items-center gap-2.5 rounded-control px-2 py-2 text-sm text-forest hover:bg-sage-light/60"
                      >
                        <item.icon aria-hidden="true" className="size-4 text-sage" />
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </Card>

              <Card tone="cream" padding="lg">
                <h2 className="text-lg">Access boundary</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Admin tools cover operations only. This demo holds no clinical notes, diagnoses or
                  treatment records, and admin screens must never expose them.
                </p>
              </Card>
            </div>
          </div>

          {todays.length > 0 ? (
            <Card tone="forest" padding="lg">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold tracking-[0.16em] text-sage-light uppercase">
                    MindCare date
                  </p>
                  <p className="mt-1 text-lg text-paper">
                    {formatDateLong(clinicWallTimeToUtc(todayKey, '12:00', timezone), timezone)} ·{' '}
                    {todayKey}
                  </p>
                </div>
                <Link
                  to="/admin/settings"
                  className={buttonClasses(
                    'ghost',
                    'sm',
                    'border border-paper/25 text-paper hover:bg-paper/10',
                  )}
                >
                  <CalendarCheck2 aria-hidden="true" className="size-4" />
                  MindCare settings
                </Link>
              </div>
            </Card>
          ) : (
            <EmptyState
              title="A quiet day"
              description="No online conversations are scheduled for today. You can still review requests and update the support catalogue."
              icon={<CalendarCheck2 aria-hidden="true" className="size-6" />}
            />
          )}
        </>
      )}
    </div>
  );
}
