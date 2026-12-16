import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  MessageCircle,
  ShieldCheck,
  Video,
} from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  CheckboxField,
  Container,
  Section,
  SelectField,
  TextField,
  TextareaField,
  buttonClasses,
} from '@/components/ui';
import { cn } from '@/lib/cn';
import { PageHeader } from '@/components/ui/PageHeader';
import { Reveal } from '@/components/shared/Reveal';
import { EmergencyNotice } from '@/components/shared/Notices';
import { useDocumentTitle } from '@/features/appointments/utils';
import { contactConfig, whatsappHref } from '@/config/contact';
import { useAuth } from '@/features/auth/context';

const enquirySchema = z.object({
  name: z.string().min(2, 'Please tell us what we should call you'),
  email: z.string().min(1, 'Please enter an email address').email('Enter a valid email address'),
  phone: z
    .string()
    .max(20, 'That phone number looks too long')
    .optional()
    .transform((value) => (value?.trim() ? value.trim() : undefined)),
  contactMethod: z.enum(['whatsapp', 'google-meet', 'email']),
  availability: z
    .string()
    .max(160, 'Please keep this under 160 characters')
    .optional()
    .transform((value) => (value?.trim() ? value.trim() : undefined)),
  message: z
    .string()
    .max(400, 'Please keep this under 400 characters')
    .optional()
    .transform((value) => (value?.trim() ? value.trim() : undefined)),
  acknowledgement: z.boolean().refine((value) => value, {
    message: 'Please confirm you understand this is a demo request',
  }),
});

type EnquiryValues = z.infer<typeof enquirySchema>;
type EnquiryInput = z.input<typeof enquirySchema>;

const DEMO_ENQUIRY_KEY = 'mindcare.demoEnquiries.v1';

const defaults: EnquiryInput = {
  name: '',
  email: '',
  phone: '',
  contactMethod: 'whatsapp',
  availability: '',
  message: '',
  acknowledgement: false,
};

interface StorageResult {
  success: boolean;
  reference?: string;
  savedAt?: string;
}

function saveDemoEnquiry(values: EnquiryValues): StorageResult {
  const reference = `DEMO-${Date.now().toString(36).toUpperCase().slice(-6)}`;
  const savedAt = new Date().toISOString();
  const record = { ...values, reference, savedAt };

  try {
    const raw = window.localStorage.getItem(DEMO_ENQUIRY_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    const existing = Array.isArray(parsed) ? parsed : [];
    window.localStorage.setItem(DEMO_ENQUIRY_KEY, JSON.stringify([record, ...existing].slice(0, 20)));
    return { success: true, reference, savedAt };
  } catch {
    return { success: false };
  }
}

const contactMethodLabels: Record<EnquiryValues['contactMethod'], string> = {
  whatsapp: 'WhatsApp',
  'google-meet': 'Google Meet',
  email: 'Email',
};

export function RequestConversationPage() {
  useDocumentTitle('Request an introductory conversation');
  const { user } = useAuth();
  const [saved, setSaved] = useState<StorageResult | null>(null);
  const whatsappLink = whatsappHref(
    'Hello MindCare, I would like to ask about an online conversation.',
  );

  const form = useForm<EnquiryInput, unknown, EnquiryValues>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      ...defaults,
      name: user?.role === 'patient' ? user.name : '',
      email: user?.role === 'patient' ? user.email : '',
    },
    mode: 'onTouched',
  });

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = form;

  const onSubmit = (values: EnquiryValues) => {
    setSaved(saveDemoEnquiry(values));
    reset(defaults);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (saved) {
    const requestedOn =
      saved.success && saved.savedAt
        ? new Date(saved.savedAt).toLocaleString('en-IN', {
            dateStyle: 'medium',
            timeStyle: 'short',
            timeZone: 'Asia/Kolkata',
          })
        : null;

    return (
      <div className="surface-wash min-h-[70vh]">
        <Container className="py-12 sm:py-16">
          <div className="mx-auto max-w-3xl" tabIndex={-1} autoFocus>
            {!saved.success ? (
              <div className="animate-rise rounded-panel border border-danger/35 bg-danger/10 p-5 sm:p-6">
                <div className="flex items-start gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-danger/15 text-danger">
                    <AlertTriangle aria-hidden="true" className="size-5" />
                  </span>
                  <div>
                    <h1 className="text-2xl font-display leading-snug text-forest sm:text-3xl">
                      Request could not be saved
                    </h1>
                    <p className="mt-2 text-sm leading-relaxed text-ink/80">
                      We validated your details, but they could not be stored in your browser (local
                      storage may be disabled or full). In a live service, this would be sent to our
                      secure server.
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="animate-rise rounded-panel border border-warning/35 bg-warning/10 p-5 sm:p-6">
                <div className="flex items-start gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-warning/15 text-warning">
                    <AlertTriangle aria-hidden="true" className="size-5" />
                  </span>
                  <div>
                    <h1 className="text-2xl font-display leading-snug text-forest sm:text-3xl">
                      Demo request saved in this browser only
                    </h1>
                    <p className="mt-2 text-sm leading-relaxed text-ink/80">
                      Nothing was sent to MindCare. No message, email, WhatsApp notification,
                      meeting link or appointment exists, and no member of the team can see this
                      request.
                    </p>
                  </div>
                </div>
              </div>
            )}

            <Card padding="lg" className="mt-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <CheckCircle2
                    aria-hidden="true"
                    className={cn('size-5', saved.success ? 'text-success' : 'text-muted')}
                  />
                  <p className="text-sm font-semibold text-forest">
                    {saved.success ? 'Stored locally for review' : 'Validation successful'}
                  </p>
                </div>
                {saved.reference ? (
                  <Badge tone="sage">Reference {saved.reference}</Badge>
                ) : (
                  <Badge tone="neutral">No reference generated</Badge>
                )}
              </div>

              <dl className="mt-5 grid gap-4 text-sm sm:grid-cols-2">
                <div>
                  <dt className="text-xs font-medium text-muted">Name</dt>
                  <dd className="mt-0.5 text-ink/85">{form.getValues('name') || 'Visitor'}</dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-muted">
                    Preferred contact
                  </dt>
                  <dd className="mt-0.5 text-ink/85">
                    {contactMethodLabels[form.getValues('contactMethod') as EnquiryValues['contactMethod']] || 'Not specified'}
                  </dd>
                </div>
                {requestedOn ? (
                  <div className="sm:col-span-2">
                    <dt className="text-xs font-medium text-muted">
                      Saved at (Asia/Kolkata)
                    </dt>
                    <dd className="mt-0.5 text-ink/85">{requestedOn}</dd>
                  </div>
                ) : null}
              </dl>

              <p className="mt-5 rounded-control border border-sand/60 bg-sand-light/40 px-4 py-3 text-xs leading-relaxed text-ink/75">
                Clearing your browser storage removes this record. In a live service, the next step
                would be for the MindCare team to reply using the contact method you chose.
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => setSaved(null)}
                  className={buttonClasses('primary', 'md', 'justify-center')}
                >
                  Make another demo request
                </button>
                <Link to="/" className={buttonClasses('secondary', 'md', 'justify-center')}>
                  Back to home
                </Link>
              </div>
            </Card>

            <div className="mt-6">
              <EmergencyNotice />
            </div>
          </div>
        </Container>
      </div>
    );
  }

  return (
    <>
      <section className="surface-wash border-b border-border/60">
        <Container className="py-12 sm:py-16">
          <Reveal variant="fade" once>
            <PageHeader
              eyebrow="Request a conversation"
              title="Start with a simple hello."
              description="Share a few basic details and we will show you a clearly labelled demo request. No message is sent, and you do not need to explain your whole story."
            />
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Badge tone="warning">Demo request: not sent</Badge>
              <Badge tone="sage">Online only</Badge>
            </div>
          </Reveal>
        </Container>
      </section>

      <Section tone="cream">
        <Container>
          <Reveal variant="rise" once>
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-12">
            <Card padding="lg" className="self-start">
              <h2 className="text-2xl">A little about you</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Only the minimum needed to arrange a conversation. Fields marked with{' '}
                <span className="text-danger">*</span> are required.
              </p>

              <form className="mt-6 space-y-5" onSubmit={handleSubmit(onSubmit)} noValidate>
                <TextField
                  id="enquiry-name"
                  label="What should we call you?"
                  autoComplete="name"
                  required
                  error={errors.name?.message}
                  {...register('name')}
                />

                <div className="grid gap-5 sm:grid-cols-2">
                  <TextField
                    id="enquiry-email"
                    label="Email"
                    type="email"
                    autoComplete="email"
                    hint="Used only to reply to this request."
                    required
                    error={errors.email?.message}
                    {...register('email')}
                  />
                  <TextField
                    id="enquiry-phone"
                    label="Phone"
                    type="tel"
                    autoComplete="tel"
                    hint="Only if you are happy to be contacted this way."
                    error={errors.phone?.message}
                    {...register('phone')}
                  />
                </div>

                <SelectField
                  id="enquiry-contact-method"
                  label="How would you prefer to talk?"
                  required
                  options={[
                    { value: 'whatsapp', label: 'WhatsApp message' },
                    { value: 'google-meet', label: 'Google Meet conversation' },
                    { value: 'email', label: 'Email' },
                  ]}
                  error={errors.contactMethod?.message}
                  {...register('contactMethod')}
                />

                <TextField
                  id="enquiry-availability"
                  label="Days or times that usually suit you"
                  hint="For example: weekday evenings. We will confirm any time with you first."
                  error={errors.availability?.message}
                  {...register('availability')}
                />

                <TextareaField
                  id="enquiry-message"
                  label="Is there anything you would like us to know?"
                  hint="A short sentence is plenty. Please do not include symptoms, diagnoses, medication details or other sensitive information."
                  error={errors.message?.message}
                  {...register('message')}
                />

                <div className="rounded-control border border-sand/60 bg-sand-light/35 p-4">
                  <CheckboxField
                    id="enquiry-acknowledgement"
                    label="I understand this is a demo request and MindCare is not an emergency service."
                    description="No message is sent by this prototype, and no meeting or appointment is created."
                    error={errors.acknowledgement?.message}
                    {...register('acknowledgement')}
                  />
                </div>

                <Button type="submit" size="lg" className="w-full sm:w-auto" isLoading={isSubmitting}>
                  Save demo request
                </Button>
              </form>
            </Card>

            <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
              <Card tone="sage" padding="lg">
                <h2 className="text-xl">What happens next</h2>
                <ol className="mt-4 space-y-4">
                  {[
                    {
                      title: 'We read your note',
                      body: 'In a live service, a member of the MindCare team would reply using the contact method you chose.',
                    },
                    {
                      title: 'We agree a way to talk',
                      body: 'WhatsApp or Google Meet is agreed together. Meeting details are shared only after a time is confirmed.',
                    },
                    {
                      title: 'You decide',
                      body: 'There is no obligation to continue. You can ask questions and take your time.',
                    },
                  ].map((step, index) => (
                    <li key={step.title} className="flex gap-3">
                      <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-paper text-xs font-semibold text-forest">
                        {index + 1}
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-forest">{step.title}</p>
                        <p className="mt-0.5 text-sm leading-relaxed text-ink/75">{step.body}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </Card>

              <Card padding="lg">
                <h2 className="text-lg">Ways to talk</h2>

                <div className="mt-4">
                  <div className="flex items-center gap-2">
                    <MessageCircle aria-hidden="true" className="size-4 text-sage-deep" />
                    <h3 className="text-sm font-medium text-forest">WhatsApp</h3>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    Keep a first message simple. Please do not share symptoms, diagnoses or other
                    sensitive details.
                  </p>
                  {whatsappLink ? (
                    <a
                      href={whatsappLink}
                      target="_blank"
                      rel="noreferrer"
                      className={buttonClasses('primary', 'sm', 'mt-3')}
                    >
                      Message on WhatsApp
                    </a>
                  ) : (
                    <p className="mt-3 rounded-control bg-cream/80 px-3 py-2 text-xs leading-relaxed text-muted">
                      No verified WhatsApp number has been configured yet. The number{' '}
                      <span className="font-medium text-ink">{contactConfig.whatsappPlaceholder}</span>{' '}
                      is a placeholder, so no link is created.
                    </p>
                  )}
                </div>

                <div className="mt-5 border-t border-border/80 pt-4">
                  <div className="flex items-center gap-2">
                    <Video aria-hidden="true" className="size-4 text-sage-deep" />
                    <h3 className="text-sm font-medium text-forest">Google Meet</h3>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    {contactConfig.meetPolicy}
                  </p>
                </div>
              </Card>

              <Card padding="lg" className="space-y-4">
                <div className="flex gap-3">
                  <Clock aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-sage-deep" />
                  <p className="text-sm leading-relaxed text-muted">
                    Reply times are not guaranteed in this prototype. MindCare is not a live chat or
                    crisis line.
                  </p>
                </div>
                <div className="flex gap-3 border-t border-border/80 pt-4">
                  <ShieldCheck aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-sage-deep" />
                  <p className="text-sm leading-relaxed text-muted">
                    We ask only for contact details and a short optional note.{' '}
                    <Link
                      to="/policies/privacy"
                      className="font-medium text-forest underline underline-offset-4"
                    >
                      Privacy notice
                    </Link>
                  </p>
                </div>
              </Card>
            </aside>
          </div>
          </Reveal>

          <div className="mt-8">
            <EmergencyNotice />
          </div>
        </Container>
      </Section>
    </>
  );
}
