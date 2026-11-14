import { CalendarDays, Clock, IndianRupee, MapPin, UserRound } from 'lucide-react';
import type { Psychologist, Service } from '@/types/domain';
import { Avatar, Badge, Card } from '@/components/ui';
import { formatInr } from '@/lib/format';

interface BookingSummaryProps {
  psychologist: Psychologist;
  service: Service | null;
  dateLabel?: string;
  timeLabel?: string;
  patientName?: string;
  city?: string;
  timezoneLabel?: string;
}

function SummaryRow({
  icon: Icon,
  label,
  value,
  hint,
  muted = false,
}: {
  icon: typeof UserRound;
  label: string;
  value: string;
  hint?: string;
  muted?: boolean;
}) {
  return (
    <div className="flex gap-2.5">
      <Icon aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-sage" />
      <div className="min-w-0">
        <dt className="text-[0.68rem] font-semibold tracking-[0.12em] text-muted uppercase">
          {label}
        </dt>
        <dd className={muted ? 'mt-0.5 text-sm text-muted' : 'mt-0.5 text-sm text-ink/85'}>
          {value}
          {hint ? <span className="mt-0.5 block text-xs text-muted">{hint}</span> : null}
        </dd>
      </div>
    </div>
  );
}

export function BookingSummary({
  psychologist,
  service,
  dateLabel,
  timeLabel,
  patientName,
  city,
  timezoneLabel = 'IST (Asia/Kolkata)',
}: BookingSummaryProps) {
  const when =
    dateLabel && timeLabel
      ? `${dateLabel}, ${timeLabel}`
      : dateLabel
        ? `${dateLabel} — time not selected`
        : 'Not selected yet';

  return (
    <Card padding="lg" className="lg:sticky lg:top-24">
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs font-semibold tracking-[0.16em] text-sage uppercase">Your request</p>
        <Badge tone="sage">In person</Badge>
      </div>

      <div className="mt-4 flex items-center gap-3 border-b border-border/80 pb-4">
        <Avatar name={psychologist.name} tone={psychologist.avatarTone} size="sm" />
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-forest">{psychologist.name}</p>
          <p className="truncate text-xs text-muted">{psychologist.professionalTitle}</p>
        </div>
      </div>

      <dl className="mt-4 space-y-3.5">
        <SummaryRow
          icon={UserRound}
          label="Service"
          value={service ? service.name : 'Not selected yet'}
          hint={service ? `${service.durationMinutes} minutes` : undefined}
          muted={!service}
        />
        <SummaryRow
          icon={CalendarDays}
          label="When"
          value={when}
          hint={`Clinic time: ${timezoneLabel}`}
          muted={!timeLabel}
        />
        <SummaryRow
          icon={MapPin}
          label="Where"
          value={`${city ?? 'Bengaluru'} clinic`}
          hint="Exact address confirmed by the clinic"
        />
        {service ? (
          <SummaryRow
            icon={IndianRupee}
            label="Sample fee"
            value={formatInr(service.feeInr)}
            hint="Not charged in this demo"
          />
        ) : null}
        {patientName ? (
          <SummaryRow icon={UserRound} label="Patient" value={patientName} />
        ) : null}
      </dl>

      <p className="mt-5 flex items-start gap-2 border-t border-border/80 pt-3 text-xs leading-relaxed text-muted">
        <Clock aria-hidden="true" className="mt-0.5 size-3.5 shrink-0" />
        This is a demo request. It is stored in your browser and never sent to the clinic.
      </p>
    </Card>
  );
}
