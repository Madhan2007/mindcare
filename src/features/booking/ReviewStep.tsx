import { AlertTriangle, ArrowLeft, CalendarDays, CheckCircle2, MapPin, Send } from 'lucide-react';
import type { Psychologist, Service } from '@/types/domain';
import { Button, Card } from '@/components/ui';
import { formatDateLong, formatTime } from '@/lib/datetime';
import { formatInr } from '@/lib/format';
import { clinicProfile } from '@/data/mock/clinic';

interface ReviewStepProps {
  psychologist: Psychologist;
  service: Service;
  slotStart: string;
  slotEnd: string;
  timezone: string;
  details: {
    fullName: string;
    email: string;
    phone: string;
    logisticsNote?: string;
  };
  submitting: boolean;
  errorMessage?: string;
  onBack: () => void;
  onSubmit: () => void;
}

function ReviewRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-0.5 border-b border-border/60 py-2.5 last:border-0 sm:flex-row sm:justify-between sm:gap-6">
      <dt className="text-xs font-semibold tracking-wide text-muted uppercase">{label}</dt>
      <dd className="text-sm text-ink/85 sm:text-right">{value}</dd>
    </div>
  );
}

export function ReviewStep({
  psychologist,
  service,
  slotStart,
  slotEnd,
  timezone,
  details,
  submitting,
  errorMessage,
  onBack,
  onSubmit,
}: ReviewStepProps) {
  const startsAt = new Date(slotStart);
  const endsAt = new Date(slotEnd);

  return (
    <div>
      <h2 className="text-2xl">Review your request</h2>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        Check the details below. You can go back to change anything before submitting.
      </p>

      <Card padding="lg" className="mt-5">
        <dl>
          <ReviewRow label="Psychologist" value={`${psychologist.name} · ${psychologist.professionalTitle}`} />
          <ReviewRow label="Service" value={`${service.name} (${service.durationMinutes} minutes)`} />
          <ReviewRow
            label="Date"
            value={`${formatDateLong(startsAt, timezone)}, ${formatTime(startsAt, timezone)}–${formatTime(endsAt, timezone)}`}
          />
          <ReviewRow label="Time zone" value="IST (Asia/Kolkata)" />
          <ReviewRow label="Format" value="In person at the clinic" />
          <ReviewRow
            label="Location"
            value={`${clinicProfile.addressLines[0]}, ${clinicProfile.city} ${clinicProfile.postalCode} (placeholder)`}
          />
          <ReviewRow label="Patient" value={details.fullName} />
          <ReviewRow label="Email" value={details.email} />
          <ReviewRow label="Phone" value={details.phone} />
          {details.logisticsNote ? (
            <ReviewRow label="Visit note" value={details.logisticsNote} />
          ) : null}
          <ReviewRow label="Sample fee" value={`${formatInr(service.feeInr)} — not charged in this demo`} />
        </dl>
      </Card>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <Card tone="cream" padding="md">
          <p className="flex items-center gap-2 text-sm font-semibold text-forest">
            <CalendarDays aria-hidden="true" className="size-4" />
            Cancellation policy
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-muted">
            The demo allows self-service changes with more than {clinicProfile.cancellationNoticeHours}{' '}
            hours’ notice. The final clinic policy must be confirmed before launch.
          </p>
        </Card>
        <Card tone="cream" padding="md">
          <p className="flex items-center gap-2 text-sm font-semibold text-forest">
            <MapPin aria-hidden="true" className="size-4" />
            Payment
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-muted">
            {clinicProfile.paymentPolicy} No payment is taken in this preview.
          </p>
        </Card>
      </div>

      <div
        role="note"
        className="mt-5 flex items-start gap-2.5 rounded-card border border-warning/30 bg-warning/10 p-4"
      >
        <AlertTriangle aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-warning" />
        <div>
          <p className="text-sm font-semibold text-forest">Demo only</p>
          <p className="mt-1 text-xs leading-relaxed text-ink/80">
            Submitting saves this request in your browser. It does not create a real appointment and
            does not notify the clinic. The clinic’s confirmation policy is manual in this demo, so a
            real request would remain “requested” until staff confirm it.
          </p>
        </div>
      </div>

      {errorMessage ? (
        <div role="alert" className="mt-5 rounded-card border border-danger/30 bg-danger/5 p-4">
          <p className="flex items-center gap-2 text-sm font-semibold text-danger">
            <AlertTriangle aria-hidden="true" className="size-4" />
            Request not submitted
          </p>
          <p className="mt-1 text-sm leading-relaxed text-ink/80">{errorMessage}</p>
          <p className="mt-1 text-xs text-muted">
            Demo availability can change when another request is saved in this browser.
          </p>
        </div>
      ) : null}

      <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
        <Button variant="quiet" onClick={onBack} disabled={submitting}>
          <ArrowLeft aria-hidden="true" className="size-4" />
          Back to details
        </Button>
        <Button onClick={onSubmit} isLoading={submitting}>
          <Send aria-hidden="true" className="size-4" />
          Submit demo request
        </Button>
      </div>

      <p className="mt-4 flex items-start gap-2 text-xs text-muted">
        <CheckCircle2 aria-hidden="true" className="mt-0.5 size-3.5 shrink-0 text-sage" />
        Nothing is sent until you press submit. After submitting, you will see a clearly labelled
        demo confirmation.
      </p>
    </div>
  );
}
