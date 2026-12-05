import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CalendarClock, Search } from 'lucide-react';
import {
  Card,
  DataTable,
  EmptyState,
  ErrorState,
  LoadingPanel,
  SelectField,
  controlClasses,
  type Column,
} from '@/components/ui';
import { PageHeader } from '@/components/ui/PageHeader';
import { StatusBadge, statusLabel } from '@/components/ui/Badge';
import { AppointmentStatusActions } from '@/features/appointments/components/AppointmentStatusActions';
import { useAllAppointments } from '@/features/appointments/hooks';
import { useAppointmentLookups } from '@/features/appointments/useAppointmentLookups';
import { useDocumentTitle } from '@/features/appointments/utils';
import { APPOINTMENT_STATUSES } from '@/features/appointments/transitions';
import { useClinic } from '@/features/admin/hooks';
import { usePsychologists } from '@/features/psychologists/hooks';
import type { Appointment, AppointmentStatus } from '@/types/domain';
import { formatDateLong, formatTime, toDateKey } from '@/lib/datetime';
import { cn } from '@/lib/cn';

type StatusFilter = AppointmentStatus | 'all';

function isStatusFilter(value: string | null): value is StatusFilter {
  return value === 'all' || (value !== null && (APPOINTMENT_STATUSES as ReadonlyArray<string>).includes(value));
}

export function AdminAppointmentsPage() {
  useDocumentTitle('Conversations');
  const appointmentsQuery = useAllAppointments();
  const clinicQuery = useClinic();
  const psychologists = usePsychologists({ includeInactive: true });
  const { psychologistById, serviceById } = useAppointmentLookups();
  const [searchParams, setSearchParams] = useSearchParams();

  const statusParam = searchParams.get('status');
  const status: StatusFilter = isStatusFilter(statusParam) ? statusParam : 'all';
  const [query, setQuery] = useState('');
  const [psychologistFilter, setPsychologistFilter] = useState('all');
  const [dateFilter, setDateFilter] = useState('');

  const timezone = clinicQuery.data?.timezone ?? 'Asia/Kolkata';
  const appointments = appointmentsQuery.data ?? [];

  const statusCounts = useMemo(() => {
    const counts = new Map<StatusFilter, number>([['all', appointments.length]]);
    for (const value of APPOINTMENT_STATUSES) counts.set(value, 0);
    for (const appointment of appointments) {
      counts.set(appointment.status, (counts.get(appointment.status) ?? 0) + 1);
    }
    return counts;
  }, [appointments]);

  const filtered = appointments.filter((appointment) => {
    if (status !== 'all' && appointment.status !== status) return false;
    if (psychologistFilter !== 'all' && appointment.psychologistId !== psychologistFilter) return false;
    if (dateFilter && toDateKey(new Date(appointment.startsAt), timezone) !== dateFilter) return false;
    if (query.trim()) {
      const haystack =
        `${appointment.patientSnapshot.fullName} ${appointment.patientSnapshot.email} ${appointment.patientSnapshot.phone} ${appointment.reference}`.toLowerCase();
      if (!haystack.includes(query.trim().toLowerCase())) return false;
    }
    return true;
  });

  const setStatus = (value: StatusFilter) => {
    const next = new URLSearchParams(searchParams);
    if (value === 'all') next.delete('status');
    else next.set('status', value);
    setSearchParams(next, { replace: true });
  };

  const resetFilters = () => {
    setQuery('');
    setPsychologistFilter('all');
    setDateFilter('');
    setStatus('all');
  };

  const columns: ReadonlyArray<Column<Appointment>> = [
    {
      key: 'when',
      header: 'When',
      render: (appointment) => (
        <div>
          <p className="font-medium text-forest">
            {formatTime(new Date(appointment.startsAt), timezone)}
          </p>
          <p className="text-xs text-muted">
            {formatDateLong(new Date(appointment.startsAt), timezone)}
          </p>
        </div>
      ),
    },
    {
      key: 'patient',
      header: 'Patient',
      render: (appointment) => (
        <div>
          <p className="font-medium text-forest">{appointment.patientSnapshot.fullName}</p>
          <p className="text-xs text-muted">{appointment.reference}</p>
        </div>
      ),
    },
    {
      key: 'psychologist',
      header: 'Psychologist',
      render: (appointment) => (
        <span className="text-sm">
          {psychologistById.get(appointment.psychologistId)?.name ?? 'Unassigned'}
        </span>
      ),
    },
    {
      key: 'service',
      header: 'Service',
      render: (appointment) => (
        <span className="text-sm">{serviceById.get(appointment.serviceId)?.name ?? 'Service'}</span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (appointment) => <StatusBadge status={appointment.status} />,
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (appointment) => (
        <AppointmentStatusActions appointment={appointment} layout="stacked" />
      ),
    },
  ];

  const filtersActive =
    status !== 'all' || psychologistFilter !== 'all' || dateFilter !== '' || query.trim() !== '';

  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="MindCare admin"
        title="Conversations"
        description="Search and filter demo conversation requests. Only operational details are shown — no clinical content exists in this dataset."
        className="border-0 pb-0"
      />

      <Card padding="md">
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          <div>
            <label htmlFor="admin-search" className="mb-1.5 block text-sm font-medium text-forest">
              Search
            </label>
            <div className="relative">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted"
              />
              <input
                id="admin-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Name, email, phone or reference"
                className={cn(controlClasses, 'h-12 pl-9')}
              />
            </div>
          </div>
          <SelectField
            id="admin-status-filter"
            label="Status"
            value={status}
            onChange={(event) =>
              setStatus(isStatusFilter(event.target.value) ? event.target.value : 'all')
            }
            options={[
              { value: 'all', label: `All statuses (${statusCounts.get('all') ?? 0})` },
              ...APPOINTMENT_STATUSES.map((value) => ({
                value,
                label: `${statusLabel(value)} (${statusCounts.get(value) ?? 0})`,
              })),
            ]}
          />
          <SelectField
            id="admin-psychologist-filter"
            label="Psychologist"
            value={psychologistFilter}
            onChange={(event) => setPsychologistFilter(event.target.value)}
            options={[
              { value: 'all', label: 'All psychologists' },
              ...(psychologists.data ?? []).map((item) => ({
                value: item.id,
                label: item.isActive ? item.name : `${item.name} (inactive)`,
              })),
            ]}
          />
          <div>
            <label htmlFor="admin-date-filter" className="mb-1.5 block text-sm font-medium text-forest">
              Date
            </label>
            <input
              id="admin-date-filter"
              type="date"
              value={dateFilter}
              onChange={(event) => setDateFilter(event.target.value)}
              className={cn(controlClasses, 'h-12')}
            />
          </div>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-muted">
          <span>
            Showing {filtered.length} of {appointments.length} demo appointments
          </span>
          {filtersActive ? (
            <button
              type="button"
              onClick={resetFilters}
              className="font-medium text-forest underline underline-offset-4"
            >
              Clear all filters
            </button>
          ) : null}
        </div>
      </Card>

      {appointmentsQuery.isPending ? (
        <LoadingPanel label="Loading conversations" />
      ) : appointmentsQuery.isError ? (
        <ErrorState
          title="Conversations could not be loaded"
          description="The demo conversation store failed to load. Please retry."
          onRetry={() => void appointmentsQuery.refetch()}
        />
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={<CalendarClock aria-hidden="true" className="size-6" />}
          title="No conversations match these filters"
          description="Adjust the search or filters. New demo requests will appear here immediately."
          action={
            filtersActive ? (
              <button
                type="button"
                onClick={resetFilters}
                className="text-sm font-medium text-forest underline underline-offset-4"
              >
                Clear filters
              </button>
            ) : undefined
          }
        />
      ) : (
        <DataTable
          rows={filtered}
          columns={columns}
          getRowKey={(appointment) => appointment.id}
          caption="Conversation requests and confirmed arrangements"
        />
      )}

      <p className="rounded-control border border-border bg-paper px-4 py-3 text-xs leading-relaxed text-muted">
        Status transitions respect the demo rules. Approving or cancelling here does not send any
        real message. Production needs an audit trail, notifications and concurrency-safe updates.
      </p>
    </div>
  );
}
