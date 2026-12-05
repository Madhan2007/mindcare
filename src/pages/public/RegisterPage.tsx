import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Info } from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  CheckboxField,
  Container,
  SelectField,
  TextField,
  buttonClasses,
} from '@/components/ui';
import { Wordmark } from '@/components/shared/Wordmark';
import { useDocumentTitle } from '@/features/appointments/utils';
import { useToast } from '@/components/ui/Toast';

const schema = z.object({
  fullName: z.string().min(2, 'Please enter your full name'),
  email: z.string().min(1, 'Please enter your email').email('Please enter a valid email address'),
  phone: z
    .string()
    .min(7, 'Please enter a valid phone number')
    .max(20, 'That phone number looks too long'),
  communicationPreference: z.enum(['email', 'whatsapp', 'google-meet', 'phone']),
  consent: z.boolean().refine((value) => value, {
    message: 'Please confirm you understand this is a demo preview',
  }),
});

type RegistrationValues = z.infer<typeof schema>;

export function RegisterPage() {
  useDocumentTitle('Register');
  const [submitted, setSubmitted] = useState<RegistrationValues | null>(null);
  const { toast } = useToast();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<RegistrationValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      communicationPreference: 'email',
      consent: false,
    },
  });

  const onSubmit = async (values: RegistrationValues) => {
    // Deliberately no account is created: authentication is not part of this milestone.
    setSubmitted(values);
    toast({
      title: 'Demo preview only',
      description: 'No account was created and nothing was sent to MindCare.',
      tone: 'info',
    });
    reset();
  };

  return (
    <div className="surface-wash py-12 sm:py-16">
      <Container>
        <div className="mx-auto w-full max-w-4xl">
          <div className="mb-8 flex justify-center">
            <Wordmark />
          </div>

          <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
            <div>
              <Badge tone="sage">Client accounts</Badge>
              <h1 className="mt-4 text-3xl leading-tight sm:text-4xl">
                A short form, and nothing clinical.
              </h1>
              <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                Registration will only ever ask for the details needed to arrange an online
                conversation: your name, how to reach you and how you prefer to be contacted.
                Symptoms, diagnoses and history are never collected here.
              </p>

              <ul className="mt-6 space-y-3 text-sm">
                {[
                  'Name and contact details only.',
                  'No symptoms, diagnoses or counselling notes.',
                  'Marketing consent is always separate and never pre-checked.',
                  'You can request a conversation without creating an account.',
                ].map((item) => (
                  <li key={item} className="flex gap-2.5 text-ink/80">
                    <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-sage" />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-8 rounded-card border border-sand/50 bg-sand/10 p-4">
                <div className="flex items-start gap-2.5">
                  <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-warning" />
                  <p className="text-sm leading-relaxed text-ink/80">
                    <strong className="font-semibold text-forest">This form is a preview.</strong>{' '}
                    Submitting it validates the fields but does not create an account. Use the{' '}
                    <Link to="/login" className="underline underline-offset-4">
                      demo sign-in
                    </Link>{' '}
                    to explore the patient portal with sample data.
                  </p>
                </div>
              </div>
            </div>

            <Card padding="lg">
              <h2 className="text-2xl">Create a client account</h2>
              <p className="mt-1 text-sm text-muted">All fields marked * are required.</p>

              <form className="mt-6 space-y-4" onSubmit={handleSubmit(onSubmit)} noValidate>
                <TextField
                  id="register-name"
                  label="Full name"
                  autoComplete="name"
                  required
                  error={errors.fullName?.message}
                  {...register('fullName')}
                />
                <TextField
                  id="register-email"
                  label="Email"
                  type="email"
                  autoComplete="email"
                  required
                  hint="Used only to reply to your enquiry."
                  error={errors.email?.message}
                  {...register('email')}
                />
                <TextField
                  id="register-phone"
                  label="Phone"
                  type="tel"
                  autoComplete="tel"
                  required
                  hint="Only used to arrange an online conversation."
                  error={errors.phone?.message}
                  {...register('phone')}
                />
                <SelectField
                  id="register-preference"
                  label="Preferred contact method"
                  options={[
                    { value: 'email', label: 'Email' },
                    { value: 'whatsapp', label: 'WhatsApp message' },
                    { value: 'google-meet', label: 'Google Meet conversation' },
                    { value: 'phone', label: 'Phone call' },
                  ]}
                  error={errors.communicationPreference?.message}
                  {...register('communicationPreference')}
                />
                <CheckboxField
                  id="register-consent"
                  label="I understand this is a demo preview and no account will be created."
                  error={errors.consent?.message}
                  {...register('consent')}
                />

                <Button type="submit" className="w-full" isLoading={isSubmitting}>
                  Continue
                </Button>
              </form>

              {submitted ? (
                <div role="status" className="mt-5 rounded-control border border-sage/40 bg-sage-light/70 p-4">
                  <p className="text-sm font-semibold text-forest">Demo only — no account created</p>
                  <p className="mt-1 text-sm leading-relaxed text-ink/80">
                    We validated the form for {submitted.fullName}, but nothing was saved and no
                    email was sent. Continue in the patient portal with the demo profile.
                  </p>
                  <Link to="/login" className={buttonClasses('primary', 'sm', 'mt-3')}>
                    Open demo sign-in
                  </Link>
                </div>
              ) : null}

              <p className="mt-6 border-t border-border/80 pt-4 text-center text-sm text-muted">
                Already have an account?{' '}
                <Link to="/login" className="font-medium text-forest underline underline-offset-4">
                  Sign in
                </Link>
              </p>
            </Card>
          </div>
        </div>
      </Container>
    </div>
  );
}
