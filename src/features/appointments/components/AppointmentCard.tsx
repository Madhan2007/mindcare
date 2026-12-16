import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Clock, StickyNote, Video } from 'lucide-react';
import type { Appointment, Psychologist, Service } from '@/types/domain';
import { Avatar, Card, StatusBadge } from '@/components/ui';
import {
  formatDateLong,
  formatDayOfMonth,
  formatMonthShort,
  formatTime,
  formatTimezoneShort,
  formatWeekday,
} from '@/lib/datetime';

interface AppointmentCardProps {
  appointment: Appointment;
  psychologist?: Psychologist | null;
  service?: Service | null;
  timezone: string;
  perspective: 'patient' | 'psychologist' | 'admin';
  actions?: ReactNode;
  detailsHref?: string;
}

export function AppointmentCard({
  appointment,
  psychologist,
  service,
  timezone,
  perspective,
  actions,
  detailsHref,
}: AppointmentCardProps) {
  const startsAt = new Date(appointment.startsAt);
  const endsAt = new Date(appointment.endsAt);
  const isPast = ['completed', 'cancelled', 'no_show'].includes(appointment.status);

  const title =
    perspective === 'psychologist' || perspective === 'admin'
      ? appointment.patientSnapshot.fullName
      : (psychologist?.name ?? 'Support team');

  const subtitle =
    perspective === 'psychologist' || perspective === 'admin'
      ? (service?.name ?? 'Support format')
      : (service?.name ?? 'Support format');

  return (
    <Card
      as="article"
      padding="md"
      interactive={Boolean(detailsHref)}
      className={isPast ? 'opacity-85' : undefined}
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
        <div
          className="flex w-full shrink-0 flex-row items-center gap-3 rounded-control border border-sage/20 bg-sage-light/70 px-3 py-2 sm:w-[5.5rem] sm:flex-col sm:gap-0.5 sm:py-3"
          aria-hidden="true"
        >
          <span className="text-xs font-semibold tracking-wide text-muted uppercase">
            {formatWeekday(startsAt, timezone)}
          </span>
          <span className="font-display text-2xl leading-none text-forest">
            {formatDayOfMonth(startsAt, timezone)}
          </span>
          <span className="text-xs font-semibold tracking-wide text-muted uppercase">
            {formatMonthShort(startsAt, timezone)}
          </span>
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2.5">
              {perspective === 'patient' && psychologist ? (
                <Avatar name={psychologist.name} tone={psychologist.avatarTone} size="sm" />
              ) : null}
              <div className="min-w-0">
                {detailsHref ? (
                  <h3 className="truncate text-base leading-snug">
                    <Link to={detailsHref} className="hover:text-forest-deep hover:underline">
                      {title}
                    </Link>
                  </h3>
                ) : (
                  <h3 className="truncate text-base leading-snug">{title}</h3>
                )}
                <p className="truncate text-sm text-muted">{subtitle}</p>
              </div>
            </div>
            <StatusBadge status={appointment.status} />
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-ink/80">
            <span className="inline-flex items-center gap-1.5">
              <Clock aria-hidden="true" className="size-3.5 text-sage" />
              {formatTime(startsAt, timezone)}–{formatTime(endsAt, timezone)}
              <span className="text-xs text-muted">{formatTimezoneShort(startsAt, timezone)}</span>
            </span>
            <span className="text-xs text-muted">
              {formatDateLong(startsAt, timezone)}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-muted">
              <Video aria-hidden="true" className="size-3.5 text-sage" />
              Online
            </span>
          </div>

          {perspective === 'psychologist' || perspective === 'admin' ? (
            <p className="mt-1.5 text-xs text-muted">
              Ref {appointment.reference} · {appointment.patientSnapshot.phone}
            </p>
          ) : null}

          {appointment.logisticsNote ? (
            <p className="mt-2 flex items-start gap-1.5 rounded-control bg-cream/80 px-2.5 py-1.5 text-xs leading-relaxed text-muted">
              <StickyNote aria-hidden="true" className="mt-0.5 size-3.5 shrink-0" />
              {appointment.logisticsNote}
            </p>
          ) : null}

          {actions ? (
            <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-border/70 pt-3">
              {actions}
            </div>
          ) : null}
        </div>
      </div>
    </Card>
  );
}
