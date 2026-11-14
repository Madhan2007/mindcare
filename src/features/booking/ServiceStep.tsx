import { ArrowLeft, ArrowRight, Clock } from 'lucide-react';
import type { Service } from '@/types/domain';
import { Button, Card, EmptyState } from '@/components/ui';
import { formatDuration } from '@/lib/datetime';
import { formatInr } from '@/lib/format';

interface ServiceStepProps {
  services: ReadonlyArray<Service>;
  selectedServiceId: string;
  onSelectService: (serviceId: string) => void;
  onContinue: () => void;
  onBack: () => void;
}

export function ServiceStep({
  services,
  selectedServiceId,
  onSelectService,
  onContinue,
  onBack,
}: ServiceStepProps) {
  return (
    <div>
      <h2 className="text-2xl">Which service are you looking for?</h2>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        The service determines the appointment length. If you are unsure, an initial consultation is
        usually the right starting point.
      </p>

      {services.length === 0 ? (
        <EmptyState
          className="mt-6"
          title="No services are listed for this psychologist"
          description="Please choose another psychologist or contact the clinic to ask about availability."
        />
      ) : (
        <fieldset className="mt-6">
          <legend className="sr-only">Choose a service</legend>
          <div className="space-y-3">
            {services.map((service) => {
              const checked = selectedServiceId === service.id;
              return (
                <label
                  key={service.id}
                  className="flex cursor-pointer gap-3 rounded-card border border-border bg-paper p-4 transition-colors focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-forest hover:border-sage has-[:checked]:border-forest has-[:checked]:bg-sage-light/40"
                >
                  <input
                    type="radio"
                    name="booking-service"
                    value={service.id}
                    checked={checked}
                    onChange={() => onSelectService(service.id)}
                    className="mt-1 size-4 shrink-0 accent-forest"
                  />
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                      <span className="text-base font-semibold text-forest">{service.name}</span>
                      <span className="text-sm font-medium text-ink/80">
                        {formatInr(service.feeInr)}
                      </span>
                    </span>
                    <span className="mt-1 block text-sm leading-relaxed text-muted">
                      {service.shortDescription}
                    </span>
                    <span className="mt-2 inline-flex items-center gap-1.5 text-xs text-muted">
                      <Clock aria-hidden="true" className="size-3.5" />
                      {formatDuration(service.durationMinutes)} · in person
                    </span>
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>
      )}

      <Card tone="cream" padding="sm" className="mt-5">
        <p className="text-xs leading-relaxed text-muted">
          Fees are sample values for this preview, and no payment is collected online. The clinic
          will confirm the fee policy when it reviews your request.
        </p>
      </Card>

      <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
        <Button variant="quiet" onClick={onBack}>
          <ArrowLeft aria-hidden="true" className="size-4" />
          Back to psychologists
        </Button>
        <Button onClick={onContinue} disabled={!selectedServiceId}>
          Continue to date &amp; time
          <ArrowRight aria-hidden="true" className="size-4" />
        </Button>
      </div>
    </div>
  );
}
