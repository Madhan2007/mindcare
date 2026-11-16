import type { UseFormReturn } from 'react-hook-form';
import { ArrowLeft, ArrowRight, Lock } from 'lucide-react';
import { z } from 'zod';
import {
  Button,
  Card,
  CheckboxField,
  TextField,
  TextareaField,
} from '@/components/ui';

export const bookingDetailsSchema = z.object({
  fullName: z.string().min(2, 'Please enter the patient’s full name'),
  email: z.string().min(1, 'Please enter an email address').email('Enter a valid email address'),
  phone: z
    .string()
    .min(7, 'Please enter a phone number the clinic can reach')
    .max(20, 'That phone number looks too long'),
  logisticsNote: z
    .string()
    .max(280, 'Please keep this note under 280 characters')
    .optional(),
  demoAcknowledgement: z.boolean().refine((value) => value, {
    message: 'Please confirm you understand this is a demo request',
  }),
});

export type BookingDetails = z.infer<typeof bookingDetailsSchema>;

interface DetailsStepProps {
  form: UseFormReturn<BookingDetails>;
  isSignedInPatient: boolean;
  onContinue: (values: BookingDetails) => void;
  onBack: () => void;
}

export function DetailsStep({ form, isSignedInPatient, onContinue, onBack }: DetailsStepProps) {
  const {
    register,
    formState: { errors },
  } = form;

  return (
    <div>
      <h2 className="text-2xl">Your details</h2>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        We ask only what is needed to coordinate the visit. Please use the contact details of the
        person attending.
      </p>

      {isSignedInPatient ? (
        <p className="mt-4 rounded-control border border-sage/40 bg-sage-light/60 px-3.5 py-2.5 text-sm text-ink/80">
          Prefilled from your demo patient profile. You can edit any field for this request.
        </p>
      ) : null}

      <form className="mt-6 space-y-4" onSubmit={form.handleSubmit(onContinue)} noValidate>
        <TextField
          id="booking-name"
          label="Full name"
          autoComplete="name"
          required
          error={errors.fullName?.message}
          {...register('fullName')}
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <TextField
            id="booking-email"
            label="Email"
            type="email"
            autoComplete="email"
            required
            error={errors.email?.message}
            {...register('email')}
          />
          <TextField
            id="booking-phone"
            label="Phone"
            type="tel"
            autoComplete="tel"
            required
            error={errors.phone?.message}
            {...register('phone')}
          />
        </div>

        <TextareaField
          id="booking-logistics"
          label="Anything the clinic should know about your visit?"
          hint="Optional. For example: step-free access, arriving with a support person, or running late. Please do not include symptoms, diagnoses or medical history."
          error={errors.logisticsNote?.message}
          maxLength={280}
          rows={3}
          {...register('logisticsNote')}
        />

        <div className="rounded-card border border-border bg-cream/70 p-4">
          <div className="flex items-start gap-2.5">
            <Lock aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-sage" />
            <div className="text-xs leading-relaxed text-muted">
              <p className="font-semibold text-forest">Why we ask for this</p>
              <p className="mt-1">
                Your name and contact details are used to arrange and confirm this appointment. They
                are stored in this browser only for the demo and are never sent to the clinic.
              </p>
            </div>
          </div>
        </div>

        <CheckboxField
          id="booking-demo-acknowledgement"
          label="I understand this is a demo request. It is saved only in this browser and will not reach the clinic."
          error={errors.demoAcknowledgement?.message}
          {...register('demoAcknowledgement')}
        />

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <Button type="button" variant="quiet" onClick={onBack}>
            <ArrowLeft aria-hidden="true" className="size-4" />
            Back to date &amp; time
          </Button>
          <Button type="submit">
            Review request
            <ArrowRight aria-hidden="true" className="size-4" />
          </Button>
        </div>
      </form>
    </div>
  );
}

/** Side panel explaining what we deliberately do not collect. */
export function PrivacyReassurance() {
  return (
    <Card tone="sage" padding="md">
      <p className="text-sm font-semibold text-forest">What we never ask in this form</p>
      <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-ink/80">
        <li>Symptoms, diagnoses or medication details.</li>
        <li>Trauma history or counselling notes.</li>
        <li>Payment card details.</li>
      </ul>
      <p className="mt-3 text-xs leading-relaxed text-ink/70">
        Your psychologist will discuss what you need in person, not through a web form.
      </p>
    </Card>
  );
}
