import { Link } from 'react-router-dom';
import { AlertTriangle, ArrowRight, CalendarDays, CheckCircle2, MapPin, UserRound } from 'lucide-react';
import type { Appointment, Psychologist, Service } from '@/types/domain';
import { Badge, Card, buttonClasses } from '@/components/ui';
import { formatDateLong, formatTime } from '@/lib/datetime';

interface ConfirmationPanelProps {
  appointment: Appointment;
  psychologist: Psychologist;
  service: Service;
  timezone: string;
  isSignedInPatient: boolean;
  onBookAnother: () => void;
}

export function ConfirmationPanel({
  appointment,
  psychologist,
  service,
  timezone,
  isSignedInPatient,
  onBookAnother,
}: ConfirmationPanelProps) {
  const startsAt = new Date(appointment.startsAt);
  const endsAt = new Date(appointment.endsAt);

  return (
    <div className="mx-auto max-w-3xl">
      <div className="animate-rise rounded-panel border border-warning/35 bg-warning/10 p-5 sm:p-6">
        <div className="flex items-start gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-warning/15 text-warning">
            <AlertTriangle aria-hidden="true" className="size-5" />
          </span>
          <div>
            <h1 className="text-2xl leading-snug text-forest sm:text-3xl">
              Demo only — this request was not sent to the clinic
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-ink/80">
              Your details were validated and a demo appointment was saved in this browser. No real
              appointment exists, no email or SMS was sent, and clinic staff cannot see this request.
            </p>
          </div>
        </div>
      </div>

      <Card padding="lg" className="mt-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <CheckCircle2 aria-hidden="true" className="size-5 text-success" />
            <p className="text-sm font-semibold text-forest">Demo appointment saved locally</p>
          </div>
          <Badge tone="sage">Reference {appointment.reference}</Badge>
        </div>

        <dl className="mt-5 grid gap-4 sm:grid-cols-2">
          <div className="flex gap-2.5">
            <UserRound aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-sage" />
            <div>
              <dt className="text-xs font-semibold tracking-wide text-muted uppercase">Psychologist</dt>
              <dd className="mt-0.5 text-sm text-ink/85">
                {psychologist.name} · {psychologist.professionalTitle}
              </dd>
            </div>
          </div>
          <div className="flex gap-2.5">
            <CalendarDays aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-sage" />
            <div>
              <dt className="text-xs font-semibold tracking-wide text-muted uppercase">Date &amp; time</dt>
              <dd className="mt-0.5 text-sm text-ink/85">
                {formatDateLong(startsAt, timezone)}
                <br />
                {formatTime(startsAt, timezone)}–{formatTime(endsAt, timezone)} IST
              </dd>
            </div>
          </div>
          <div className="flex gap-2.5">
            <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-sage" />
            <div>
              <dt className="text-xs font-semibold tracking-wide text-muted uppercase">Where</dt>
              <dd className="mt-0.5 text-sm text-ink/85">
                {service.name} · in person
                <br />
                Clinic address to be confirmed
              </dd>
            </div>
          </div>
          <div className="flex gap-2.5">
            <CalendarDays aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-sage" />
            <div>
              <dt className="text-xs font-semibold tracking-wide text-muted uppercase">Status</dt>
              <dd className="mt-0.5 text-sm text-ink/85">
                Requested — a real clinic would review and confirm this.
              </dd>
            </div>
          </div>
        </dl>

        <div className="mt-6 rounded-control border border-border bg-cream/70 p-4 text-sm leading-relaxed text-muted">
          <p className="font-semibold text-forest">What happens next in a real booking</p>
          <ol className="mt-2 list-inside list-decimal space-y-1 text-xs">
            <li>The clinic checks availability and reviews the request.</li>
            <li>You receive a confirmation by email or phone, or an alternative time.</li>
            <li>Payment is arranged directly with the clinic — never online in this preview.</li>
          </ol>
        </div>
      </Card>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        {isSignedInPatient ? (
          <Link
            to="/patient/appointments"
            className={buttonClasses('primary', 'md', 'justify-center')}
          >
            View in patient portal
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        ) : (
          <Link to="/login" className={buttonClasses('primary', 'md', 'justify-center')}>
            Open the demo patient portal
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        )}
        <button
          type="button"
          onClick={onBookAnother}
          className={buttonClasses('secondary', 'md', 'justify-center')}
        >
          Book another appointment
        </button>
        <Link to="/" className={buttonClasses('quiet', 'md', 'justify-center')}>
          Back to home
        </Link>
      </div>

      <p className="mt-6 text-center text-xs leading-relaxed text-muted">
        This demo data lives in your browser’s local storage. Clear browser data or reset the demo in
        the admin settings to remove it.
      </p>
    </div>
  );
}
