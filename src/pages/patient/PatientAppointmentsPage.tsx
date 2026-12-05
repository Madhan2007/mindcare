import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CalendarDays, CalendarPlus } from 'lucide-react';
import {
  EmptyState,
  ErrorState,
  LoadingPanel,
  buttonClasses,
} from '@/components/ui';
import { PageHeader } from '@/components/ui/PageHeader';
import { AppointmentCard } from '@/features/appointments/components/AppointmentCard';
import { usePatientAppointments } from '@/features/appointments/hooks';
import { useAppointmentLookups } from '@/features/appointments/useAppointmentLookups';
import { splitAppointments, useDocumentTitle } from '@/features/appointments/utils';
import { useAuth } from '@/features/auth/context';
import { useClinic } from '@/features/admin/hooks';
import { cn } from '@/lib/cn';

type Filter = 'upcoming' | 'past' | 'all';

const filters: ReadonlyArray<{ id: Filter; label: string }> = [
  { id: 'upcoming', label: 'Upcoming' },
  { id: 'past', label: 'Past' },
  { id: 'all', label: 'All' },
];

export function PatientAppointmentsPage() {
  useDocumentTitle('Your conversations');
  const { user } = useAuth();
  const appointmentsQuery = usePatientAppointments(user?.id);
  const { psychologistById, serviceById } = useAppointmentLookups();
  const clinicQuery = useClinic();
  const timezone = clinicQuery.data?.timezone ?? 'Asia/Kolkata';
  const [filter, setFilter] = useState<Filter>('upcoming');

  const { upcoming, past } = splitAppointments(appointmentsQuery.data ?? []);
  const visible = filter === 'upcoming' ? upcoming : filter === 'past' ? past : [...upcoming, ...past];

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Client portal"
        title="Your conversations"
        description="Upcoming and past online conversations. Demo statuses are shown as text, not colour alone."
        actions={
          <Link to="/book" className={buttonClasses('primary', 'md')}>
            <CalendarPlus aria-hidden="true" className="size-4" />
            New request
          </Link>
        }
        className="border-0 pb-0"
      />

      <div role="tablist" aria-label="Filter conversations" className="flex flex-wrap gap-2">
        {filters.map((item) => {
          const count =
            item.id === 'upcoming' ? upcoming.length : item.id === 'past' ? past.length : upcoming.length + past.length;
          const active = filter === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(item.id)}
              className={cn(
                'rounded-full border px-4 py-2 text-sm font-medium transition-colors',
                active
                  ? 'border-forest bg-forest text-paper'
                  : 'border-border bg-paper text-forest hover:border-sage',
              )}
            >
              {item.label}
              <span className={cn('ml-2 text-xs', active ? 'text-paper/70' : 'text-muted')}>
                {count}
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
          icon={<CalendarDays aria-hidden="true" className="size-6" />}
          title={
            filter === 'upcoming'
              ? 'No upcoming conversations'
              : filter === 'past'
                ? 'No past conversations yet'
                : 'No conversations yet'
          }
          description={
            filter === 'upcoming'
              ? 'Request a conversation and it will appear here once the demo record is saved.'
              : 'Completed, cancelled and missed demo conversations will be listed here.'
          }
          action={
            <Link to="/book" className={buttonClasses('primary', 'md')}>
              Request a conversation
            </Link>
          }
        />
      ) : (
        <div className="space-y-4">
          {visible.map((appointment) => (
            <AppointmentCard
              key={appointment.id}
              appointment={appointment}
              psychologist={psychologistById.get(appointment.psychologistId)}
              service={serviceById.get(appointment.serviceId)}
              timezone={timezone}
              perspective="patient"
              detailsHref={`/patient/appointments/${appointment.id}`}
              actions={
                <>
                  <Link
                    to={`/patient/appointments/${appointment.id}`}
                    className={buttonClasses('secondary', 'sm')}
                  >
                    View details
                  </Link>
                  <Link
                    to={`/book/${appointment.psychologistId}`}
                    className={buttonClasses('quiet', 'sm')}
                  >
                    Book again
                  </Link>
                </>
              }
            />
          ))}
        </div>
      )}

      <p className="rounded-control border border-border bg-paper px-4 py-3 text-xs leading-relaxed text-muted">
        Cancelling or rescheduling is handled on the conversation details page and follows the demo
        24-hour notice rule. In production, MindCare’s confirmed policy replaces this placeholder.
      </p>
    </div>
  );
}
