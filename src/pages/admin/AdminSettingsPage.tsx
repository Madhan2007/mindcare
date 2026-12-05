import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useQueryClient } from '@tanstack/react-query';
import { Info, RotateCcw, Save } from 'lucide-react';
import {
  Button,
  Card,
  ConfirmDialog,
  ErrorState,
  LoadingPanel,
  SelectField,
  TextField,
  TextareaField,
  useToast,
} from '@/components/ui';
import { PageHeader } from '@/components/ui/PageHeader';
import { useClinic, useUpdateClinic } from '@/features/admin/hooks';
import { useDocumentTitle } from '@/features/appointments/utils';
import { resetDemoState } from '@/data/repositories';
import { toUserMessage } from '@/lib/errors';
import { CLINIC_TIMEZONE_LABEL } from '@/lib/datetime';

const settingsSchema = z.object({
  name: z.string().min(2, 'Enter the MindCare name').max(80, 'Keep it under 80 characters'),
  descriptor: z.string().min(2, 'Enter a short descriptor').max(80, 'Keep it under 80 characters'),
  tagline: z.string().min(5, 'Enter a tagline').max(120, 'Keep it under 120 characters'),
  addressLine1: z.string().min(3, 'Enter the first address line').max(120, 'Keep it under 120 characters'),
  addressLine2: z.string().max(120, 'Keep it under 120 characters'),
  city: z.string().min(2, 'Enter the city').max(60, 'Keep it under 60 characters'),
  postalCode: z.string().regex(/^\d{5,6}$/, 'Enter a 5 or 6 digit postal code'),
  phone: z
    .string()
    .min(7, 'Enter a phone number')
    .max(20, 'That phone number looks too long'),
  email: z.string().min(1, 'Enter an email address').email('Enter a valid email address'),
  timezone: z.string().min(3, 'Enter an IANA timezone, e.g. Asia/Kolkata'),
  confirmationPolicy: z.enum(['manual', 'automatic']),
  cancellationNoticeHours: z
    .string()
    .regex(/^\d{1,3}$/, 'Enter a whole number of hours')
    .refine((value) => Number(value) <= 168, 'Use 168 hours (7 days) or fewer'),
  paymentPolicy: z
    .string()
    .min(10, 'Describe how payment works')
    .max(300, 'Keep it under 300 characters'),
});

type SettingsValues = z.infer<typeof settingsSchema>;

export function AdminSettingsPage() {
  useDocumentTitle('MindCare settings');
  const clinicQuery = useClinic();
  const updateClinic = useUpdateClinic();
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const [resetOpen, setResetOpen] = useState(false);

  const form = useForm<SettingsValues>({
    resolver: zodResolver(settingsSchema),
    mode: 'onTouched',
    defaultValues: {
      name: '',
      descriptor: '',
      tagline: '',
      addressLine1: '',
      addressLine2: '',
      city: '',
      postalCode: '',
      phone: '',
      email: '',
      timezone: 'Asia/Kolkata',
      confirmationPolicy: 'manual',
      cancellationNoticeHours: '24',
      paymentPolicy: '',
    },
  });

  const clinic = clinicQuery.data;

  useEffect(() => {
    if (!clinic) return;
    form.reset({
      name: clinic.name,
      descriptor: clinic.descriptor,
      tagline: clinic.tagline,
      addressLine1: clinic.addressLines[0] ?? '',
      addressLine2: clinic.addressLines[1] ?? '',
      city: clinic.city,
      postalCode: clinic.postalCode,
      phone: clinic.phone,
      email: clinic.email,
      timezone: clinic.timezone,
      confirmationPolicy: clinic.confirmationPolicy,
      cancellationNoticeHours: String(clinic.cancellationNoticeHours),
      paymentPolicy: clinic.paymentPolicy,
    });
  }, [clinic, form]);

  const onSubmit = (values: SettingsValues) => {
    updateClinic.mutate(
      {
        name: values.name.trim(),
        descriptor: values.descriptor.trim(),
        tagline: values.tagline.trim(),
        addressLines: [values.addressLine1.trim(), values.addressLine2.trim()].filter(Boolean),
        city: values.city.trim(),
        postalCode: values.postalCode.trim(),
        phone: values.phone.trim(),
        email: values.email.trim(),
        timezone: values.timezone.trim(),
        confirmationPolicy: values.confirmationPolicy,
        cancellationNoticeHours: Number(values.cancellationNoticeHours),
        paymentPolicy: values.paymentPolicy.trim(),
      },
      {
        onSuccess: () => {
          toast({
            title: 'Demo clinic settings saved',
            description: 'These values are stored in this browser only. No production config changed.',
            tone: 'success',
          });
        },
      },
    );
  };

  const handleReset = () => {
    resetDemoState();
    void queryClient.invalidateQueries();
    setResetOpen(false);
    toast({
      title: 'Demo data reset',
      description: 'Fictional appointments, patients and catalogue entries were restored.',
      tone: 'success',
    });
  };

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = form;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="MindCare admin"
        title="MindCare settings"
        description="MindCare identity, contact details and enquiry policy. Placeholder values stay visibly flagged until the service owner supplies real details."
        className="border-0 pb-0"
      />

      {clinicQuery.isPending ? (
        <LoadingPanel label="Loading settings" />
      ) : clinicQuery.isError || !clinic ? (
        <ErrorState
          title="Settings could not be loaded"
          description="The demo service profile failed to load. Please retry."
          onRetry={() => void clinicQuery.refetch()}
        />
      ) : (
        <div className="grid gap-6 xl:grid-cols-[1.25fr_0.75fr]">
          <Card padding="lg">
            <h2 className="text-xl">Clinic profile</h2>
            <p className="mt-1 text-sm text-muted">
              All fields marked * are required. These values appear on public pages in the demo.
            </p>

            <form className="mt-6 space-y-4" onSubmit={handleSubmit(onSubmit)} noValidate>
              <div className="grid gap-4 sm:grid-cols-2">
                <TextField
                  id="clinic-name"
                  label="MindCare name"
                  required
                  error={errors.name?.message}
                  {...register('name')}
                />
                <TextField
                  id="clinic-descriptor"
                  label="Descriptor"
                  required
                  hint="e.g. Emotional & Mental Wellness Support"
                  error={errors.descriptor?.message}
                  {...register('descriptor')}
                />
              </div>
              <TextField
                id="clinic-tagline"
                label="Tagline"
                required
                error={errors.tagline?.message}
                {...register('tagline')}
              />
              <TextField
                id="clinic-address-1"
                label="Address line 1"
                required
                error={errors.addressLine1?.message}
                {...register('addressLine1')}
              />
              <TextField
                id="clinic-address-2"
                label="Address line 2"
                error={errors.addressLine2?.message}
                {...register('addressLine2')}
              />
              <div className="grid gap-4 sm:grid-cols-2">
                <TextField
                  id="clinic-city"
                  label="City"
                  required
                  error={errors.city?.message}
                  {...register('city')}
                />
                <TextField
                  id="clinic-postal"
                  label="Postal code"
                  required
                  inputMode="numeric"
                  error={errors.postalCode?.message}
                  {...register('postalCode')}
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <TextField
                  id="clinic-phone"
                  label="Phone"
                  type="tel"
                  required
                  error={errors.phone?.message}
                  {...register('phone')}
                />
                <TextField
                  id="clinic-email"
                  label="Email"
                  type="email"
                  required
                  error={errors.email?.message}
                  {...register('email')}
                />
              </div>
              <TextField
                id="clinic-timezone"
                label="Timezone (IANA)"
                required
                hint={`Default ${CLINIC_TIMEZONE_LABEL}. Changing this affects all slot times.`}
                error={errors.timezone?.message}
                {...register('timezone')}
              />
              <div className="grid gap-4 sm:grid-cols-2">
                <SelectField
                  id="clinic-confirmation"
                  label="Booking confirmation policy"
                  options={[
                    { value: 'manual', label: 'Clinic reviews each request' },
                    { value: 'automatic', label: 'Auto-confirm eligible requests' },
                  ]}
                  hint="The demo always saves new requests as “requested”."
                  error={errors.confirmationPolicy?.message}
                  {...register('confirmationPolicy')}
                />
                <TextField
                  id="clinic-notice"
                  label="Cancellation notice (hours)"
                  required
                  inputMode="numeric"
                  hint="Used by the patient reschedule/cancel rules."
                  error={errors.cancellationNoticeHours?.message}
                  {...register('cancellationNoticeHours')}
                />
              </div>
              <TextareaField
                id="clinic-payment"
                label="Payment policy"
                required
                rows={3}
                maxLength={300}
                hint="No online payment exists in this milestone. Describe what happens at the clinic."
                error={errors.paymentPolicy?.message}
                {...register('paymentPolicy')}
              />

              {updateClinic.isError ? (
                <p role="alert" className="text-sm text-danger">
                  {toUserMessage(updateClinic.error)}
                </p>
              ) : null}

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Button type="submit" isLoading={updateClinic.isPending} disabled={!isDirty}>
                  <Save aria-hidden="true" className="size-4" />
                  Save demo settings
                </Button>
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => reset()}
                  disabled={!isDirty || updateClinic.isPending}
                >
                  Discard changes
                </Button>
                {isDirty ? <span className="text-xs text-muted">Unsaved changes</span> : null}
              </div>
            </form>
          </Card>

          <div className="space-y-5">
            <Card tone="sage" padding="lg">
              <div className="flex items-start gap-2.5">
                <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-forest" />
                <div className="text-sm leading-relaxed text-ink/80">
                  <p className="font-semibold text-forest">Placeholder clinic details</p>
                  <p className="mt-1">
                    {clinic.isPlaceholder
                      ? 'The address, phone and email are still placeholders. Replace them only with details confirmed by the clinic owner.'
                      : 'Clinic details have been edited in this demo. They are still not production data.'}
                  </p>
                </div>
              </div>
            </Card>

            <Card padding="lg">
              <h2 className="text-lg">Demo data</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Reset restores the seeded fictional appointments, patients, notifications and
                catalogue. It does not sign you out.
              </p>
              <Button variant="danger" className="mt-4" onClick={() => setResetOpen(true)}>
                <RotateCcw aria-hidden="true" className="size-4" />
                Reset demo data
              </Button>
            </Card>

            <Card tone="cream" padding="lg">
              <h2 className="text-lg">Before production</h2>
              <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-muted">
                <li>Replace demo auth with Supabase Auth and RLS.</li>
                <li>Move booking validation into a transaction-safe server path.</li>
                <li>Review privacy notice, consent and retention with the clinic owner.</li>
                <li>Do not add online payments until the payment phase is approved.</li>
              </ul>
            </Card>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={resetOpen}
        onClose={() => setResetOpen(false)}
        onConfirm={handleReset}
        title="Reset all demo data?"
        description="This discards demo bookings, profile edits and settings saved in this browser, and restores the fictional seed data. No real records exist."
        confirmLabel="Reset demo data"
        tone="danger"
      />
    </div>
  );
}
