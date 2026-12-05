import { useMemo, useState } from 'react';
import { ClipboardList, Search } from 'lucide-react';
import {
  EmptyState,
  ErrorState,
  LoadingPanel,
  controlClasses,
} from '@/components/ui';
import { PageHeader } from '@/components/ui/PageHeader';
import { AppointmentCard } from '@/features/appointments/components/AppointmentCard';
import { AppointmentStatusActions } from '@/features/appointments/components/AppointmentStatusActions';
import { usePsychologistAppointments } from '@/features/appointments/hooks';
import { useAppointmentLookups } from '@/features/appointments/useAppointmentLookups';
import { useDocumentTitle } from '@/features/appointments/utils';
import { APPOINTMENT_STATUSES } from '@/features/appointments/transitions';
import { statusLabel } from '@/components/ui/Badge';
import { useAuth } from '@/features/auth/context';
import { useClinic } from '@/features/admin/hooks';
import type { AppointmentStatus } from '@/types/domain';
import { cn } from '@/lib/cn';

type StatusFilter = AppointmentStatus | 'all';

export function PsychologistAppointmentsPage() {
  useDocumentTitle('Assigned conversations');
  const { user } = useAuth();
  const appointmentsQuery = usePsychologistAppointments(user?.psychologistId);
  const clinicQuery = useClinic();
  const { psychologistById, serviceById } = useAppointmentLookups();
  const [status, setStatus] = useState<StatusFilter>('all');
  const [query, setQuery] = useState('');

  const timezone = clinicQuery.data?.timezone ?? 'Asia/Kolkata';
  const appointments = appointmentsQuery.data ?? [];

  const counts = useMemo(() => {
    const base = new Map<StatusFilter, number>([['all', appointments.length]]);
    for (const item of APPOINTMENT_STATUSES) base.set(item, 0);
    for (const appointment of appointments) {
      base.set(appointment.status, (base.get(appointment.status) ?? 0) + 1);
    }
    return base;
  }, [appointments]);

  const visible = appointments.filter((appointment) => {
    if (status !== 'all' && appointment.status !== status) return false;
    if (!query.trim()) return true;
    const haystack =
      `${appointment.patientSnapshot.fullName} ${appointment.reference} ${appointment.patientSnapshot.email}`.toLowerCase();
    return haystack.includes(query.trim().toLowerCase());
  });

  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="Support team portal"
        title="Assigned conversations"
        description="Requests and confirmed conversations assigned to you. Only the minimum client contact details are shown."
        className="border-0 pb-0"
      />

      <div className="flex flex-wrap items-end gap-3">
        <div className="min-w-56 flex-1">
          <label htmlFor="appointment-search" className="mb-1.5 block text-sm font-medium text-forest">
            Search appointments
          </label>
          <div className="relative">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted"
            />
            <input
              id="appointment-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Patient name, email or reference"
              className={cn(controlClasses, 'h-12 pl-9')}
            />
          </div>
        </div>
      </div>

      <div role="tablist" aria-label="Filter by status" className="flex flex-wrap gap-2">
        {(['all', ...APPOINTMENT_STATUSES] as ReadonlyArray<StatusFilter>).map((value) => {
          const active = status === value;
          return (
            <button
              key={value}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setStatus(value)}
              className={cn(
                'rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors',
                active
                  ? 'border-forest bg-forest text-paper'
                  : 'border-border bg-paper text-forest hover:border-sage',
              )}
            >
              {value === 'all' ? 'All' : statusLabel(value)}
              <span className={cn('ml-1.5 text-xs', active ? 'text-paper/70' : 'text-muted')}>
                {counts.get(value) ?? 0}
              </span>
            </button>
          );
        })}
      </div>

      {appointmentsQuery.isPending ? (
        <LoadingPanel label="Loading conversations" />
      ) : appointmentsQuery.isError ? (
        <ErrorState
          title="Conversations could not be loaded"
          description="The demo conversation store failed to load. Please retry."
          onRetry={() => void appointmentsQuery.refetch()}
        />
      ) : visible.length === 0 ? (
        <EmptyState
          icon={<ClipboardList aria-hidden="true" className="size-6" />}
          title={query.trim() ? 'No matching appointments' : 'No appointments in this view'}
          description={
            query.trim()
              ? 'Try a different name, email or reference.'
              : 'New demo requests assigned to you will appear here.'
          }
          action={
            query.trim() ? (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="text-sm font-medium text-forest underline underline-offset-4"
              >
                Clear search
              </button>
            ) : undefined
          }
        />
      ) : (
        <div className="space-y-3">
          {visible.map((appointment) => (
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
      )}

      <p className="rounded-control border border-border bg-paper px-4 py-3 text-xs leading-relaxed text-muted">
        Status changes are recorded in the browser demo only. Production must enforce allowed
        transitions, record the actor, and notify the patient through a reviewed messaging setup.
      </p>
    </div>
  );
}
