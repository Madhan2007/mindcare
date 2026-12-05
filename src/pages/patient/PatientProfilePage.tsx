import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Info, Mail, Phone, ShieldCheck } from 'lucide-react';
import {
  Button,
  Card,
  ErrorState,
  LoadingPanel,
  SelectField,
  TextField,
  useToast,
} from '@/components/ui';
import { PageHeader } from '@/components/ui/PageHeader';
import { useAuth } from '@/features/auth/context';
import { usePatient, useUpdatePatient } from '@/features/admin/hooks';
import { useDocumentTitle } from '@/features/appointments/utils';
import { toUserMessage } from '@/lib/errors';

const profileSchema = z.object({
  fullName: z.string().min(2, 'Please enter your full name'),
  email: z.string().min(1, 'Please enter your email').email('Enter a valid email address'),
  phone: z
    .string()
    .min(7, 'Please enter a phone number MindCare can reach')
    .max(20, 'That phone number looks too long'),
  communicationPreference: z.enum(['email', 'whatsapp', 'google-meet', 'phone'], {
    message: 'Choose how you prefer to be contacted',
  }),
});

type ProfileValues = z.infer<typeof profileSchema>;

const contactOptions = [
  { value: 'email', label: 'Email' },
  { value: 'whatsapp', label: 'WhatsApp message' },
  { value: 'google-meet', label: 'Google Meet conversation' },
  { value: 'phone', label: 'Phone call' },
] as const;

export function PatientProfilePage() {
  useDocumentTitle('Your profile');
  const { user } = useAuth();
  const patientQuery = usePatient(user?.id);
  const updateMutation = useUpdatePatient();
  const { toast } = useToast();

  const form = useForm<ProfileValues>({
    resolver: zodResolver(profileSchema),
    mode: 'onTouched',
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      communicationPreference: 'email',
    },
  });

  const patient = patientQuery.data ?? null;

  useEffect(() => {
    if (!patient) return;
    form.reset({
      fullName: patient.fullName,
      email: patient.email,
      phone: patient.phone,
      communicationPreference: patient.communicationPreference,
    });
  }, [patient, form]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = form;

  const onSubmit = (values: ProfileValues) => {
    if (!user) return;
    updateMutation.mutate(
      { id: user.id, patch: values },
      {
        onSuccess: () => {
          toast({
            title: 'Demo profile saved',
            description: 'Your contact details are stored in this browser only.',
            tone: 'success',
          });
        },
      },
    );
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Client portal"
        title="Your contact details"
        description="We keep only the details needed to arrange an online conversation. Nothing clinical is stored here."
        className="border-0 pb-0"
      />

      {patientQuery.isPending ? (
        <LoadingPanel label="Loading your profile" />
      ) : patientQuery.isError ? (
        <ErrorState
          title="Profile could not be loaded"
          description="The demo profile store failed to load. Please retry."
          onRetry={() => void patientQuery.refetch()}
        />
      ) : !patient ? (
        <ErrorState
          title="Profile not found"
          description="This demo client profile is missing. Reset the demo data from the admin settings page."
        />
      ) : (
        <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <Card padding="lg">
            <h2 className="text-xl">Contact information</h2>
            <p className="mt-1 text-sm text-muted">
              All fields marked * are required. Changes are saved to the in-browser demo store.
            </p>

            <form className="mt-6 space-y-4" onSubmit={handleSubmit(onSubmit)} noValidate>
              <TextField
                id="profile-name"
                label="Full name"
                autoComplete="name"
                required
                error={errors.fullName?.message}
                {...register('fullName')}
              />
              <div className="grid gap-4 sm:grid-cols-2">
                <TextField
                  id="profile-email"
                  label="Email"
                  type="email"
                  autoComplete="email"
                  required
                  hint="Used only to reply to your enquiries."
                  error={errors.email?.message}
                  {...register('email')}
                />
                <TextField
                  id="profile-phone"
                  label="Phone"
                  type="tel"
                  autoComplete="tel"
                  required
                  hint="Only used to arrange an online conversation."
                  error={errors.phone?.message}
                  {...register('phone')}
                />
              </div>
              <SelectField
                id="profile-preference"
                label="Preferred contact method"
                options={[...contactOptions]}
                error={errors.communicationPreference?.message}
                {...register('communicationPreference')}
              />

              {updateMutation.isError ? (
                <p
                  role="alert"
                  className="rounded-control border border-danger/30 bg-danger/5 px-3.5 py-2.5 text-sm text-danger"
                >
                  {toUserMessage(updateMutation.error)}
                </p>
              ) : null}

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Button type="submit" isLoading={updateMutation.isPending} disabled={!isDirty}>
                  Save demo profile
                </Button>
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => reset()}
                  disabled={!isDirty || updateMutation.isPending}
                >
                  Discard changes
                </Button>
              </div>
            </form>
          </Card>

          <div className="space-y-5">
            <Card tone="sage" padding="lg">
              <h2 className="text-lg">What you can manage</h2>
              <ul className="mt-3 space-y-3 text-sm leading-relaxed text-ink/80">
                <li className="flex gap-2.5">
                  <Mail aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-forest" />
                  Update the contact details attached to your conversation requests.
                </li>
                <li className="flex gap-2.5">
                  <Phone aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-forest" />
                  Choose how MindCare should contact you.
                </li>
                <li className="flex gap-2.5">
                  <ShieldCheck aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-forest" />
                  You cannot see or edit any clinical notes here — none are collected.
                </li>
              </ul>
            </Card>

            <Card tone="cream" padding="lg">
              <div className="flex items-start gap-2.5">
                <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-warning" />
                <div className="text-sm leading-relaxed text-muted">
                  <p className="font-semibold text-forest">Demo profile only</p>
                  <p className="mt-1">
                    This is not a secure account. In production, contact details would be held in
                    Supabase with row-level security, and only you could read or update them.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}
