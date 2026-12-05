import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Eye, Info, ShieldCheck } from 'lucide-react';
import {
  Avatar,
  Badge,
  Button,
  Card,
  ErrorState,
  LoadingPanel,
  TextField,
  TextareaField,
  useToast,
} from '@/components/ui';
import { PageHeader } from '@/components/ui/PageHeader';
import { useAuth } from '@/features/auth/context';
import { usePsychologistById, useUpdatePsychologist } from '@/features/psychologists/hooks';
import { useDocumentTitle } from '@/features/appointments/utils';
import { toUserMessage } from '@/lib/errors';
import { listToSentence } from '@/lib/format';

const commaList = (label: string) =>
  z
    .string()
    .min(2, `Add at least one ${label}`)
    .refine(
      (value) =>
        value
          .split(',')
          .map((item) => item.trim())
          .filter(Boolean).length > 0,
      `Add at least one ${label}`,
    );

const profileSchema = z.object({
  headline: z
    .string()
    .min(12, 'Write a short headline of at least 12 characters')
    .max(120, 'Please keep the headline under 120 characters'),
  biography: z
    .string()
    .min(60, 'Please write at least 60 characters so visitors understand your work')
    .max(900, 'Please keep the biography under 900 characters'),
  approach: z
    .string()
    .min(60, 'Please describe your approach in at least 60 characters')
    .max(700, 'Please keep this under 700 characters'),
  specialtiesText: commaList('specialty'),
  languagesText: commaList('language'),
  yearsExperience: z
    .string()
    .regex(/^\d{1,2}$/, 'Enter a whole number of years')
    .refine((value) => Number(value) <= 60, 'That number looks too high'),
});

type ProfileValues = z.infer<typeof profileSchema>;

const splitList = (value: string): string[] =>
  value
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean)
    .slice(0, 12);

export function PsychologistProfilePage() {
  useDocumentTitle('Team profile');
  const { user } = useAuth();
  const profileQuery = usePsychologistById(user?.psychologistId);
  const updateMutation = useUpdatePsychologist();
  const { toast } = useToast();
  const profile = profileQuery.data ?? null;

  const form = useForm<ProfileValues>({
    resolver: zodResolver(profileSchema),
    mode: 'onTouched',
    defaultValues: {
      headline: '',
      biography: '',
      approach: '',
      specialtiesText: '',
      languagesText: '',
      yearsExperience: '',
    },
  });

  useEffect(() => {
    if (!profile) return;
    form.reset({
      headline: profile.headline,
      biography: profile.biography,
      approach: profile.approach,
      specialtiesText: profile.specialties.join(', '),
      languagesText: profile.languages.join(', '),
      yearsExperience: String(profile.yearsExperience),
    });
  }, [profile, form]);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isDirty },
  } = form;

  const watchedHeadline = watch('headline');
  const watchedSpecialties = splitList(watch('specialtiesText') ?? '');
  const watchedLanguages = splitList(watch('languagesText') ?? '');

  const onSubmit = (values: ProfileValues) => {
    if (!profile) return;
    updateMutation.mutate(
      {
        id: profile.id,
        patch: {
          headline: values.headline.trim(),
          biography: values.biography.trim(),
          approach: values.approach.trim(),
          specialties: splitList(values.specialtiesText),
          languages: splitList(values.languagesText),
          yearsExperience: Number(values.yearsExperience),
        },
      },
      {
        onSuccess: () => {
          toast({
            title: 'Demo profile saved',
            description: 'The public profile preview is updated in this browser only.',
            tone: 'success',
          });
        },
      },
    );
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Support team portal"
        title="Public profile"
        description="The internal support-team profile used by the demo workspace. Name, title and verification are controlled by MindCare."
        className="border-0 pb-0"
      />

      {profileQuery.isPending ? (
        <LoadingPanel label="Loading your profile" />
      ) : profileQuery.isError || !profile ? (
        <ErrorState
          title="Profile could not be loaded"
          description="The demo psychologist profile is unavailable. Please retry."
          onRetry={() => void profileQuery.refetch()}
        />
      ) : (
        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <Card padding="lg">
            <h2 className="text-xl">Profile content</h2>
            <p className="mt-1 text-sm text-muted">
              Keep this factual and non-promising. Do not claim outcomes, ratings or credentials that
              the clinic has not verified.
            </p>

            <form className="mt-6 space-y-4" onSubmit={handleSubmit(onSubmit)} noValidate>
              <div className="rounded-control border border-border bg-cream/50 px-3.5 py-3">
                <p className="text-xs font-semibold tracking-wide text-muted uppercase">
                  Fixed by the clinic
                </p>
                <p className="mt-1 text-sm font-medium text-forest">
                  {profile.name} · {profile.professionalTitle}
                </p>
                <p className="mt-0.5 text-xs text-muted">
                  Verification status: {profile.verificationStatus} · demo profile
                </p>
              </div>

              <TextField
                id="profile-headline"
                label="Headline"
                required
                maxLength={120}
                hint="One calm sentence that summarises your focus."
                error={errors.headline?.message}
                {...register('headline')}
              />
              <TextareaField
                id="profile-biography"
                label="Biography"
                required
                rows={5}
                maxLength={900}
                hint="Who you work with and what a first conversation feels like."
                error={errors.biography?.message}
                {...register('biography')}
              />
              <TextareaField
                id="profile-approach"
                label="Approach"
                required
                rows={4}
                maxLength={700}
                hint="How you work, without promising outcomes."
                error={errors.approach?.message}
                {...register('approach')}
              />
              <div className="grid gap-4 sm:grid-cols-2">
                <TextField
                  id="profile-specialties"
                  label="Specialties"
                  required
                  hint="Comma separated, e.g. Anxiety & stress, Life transitions"
                  error={errors.specialtiesText?.message}
                  {...register('specialtiesText')}
                />
                <TextField
                  id="profile-languages"
                  label="Languages"
                  required
                  hint="Comma separated, e.g. English, Hindi"
                  error={errors.languagesText?.message}
                  {...register('languagesText')}
                />
              </div>
              <TextField
                id="profile-experience"
                label="Years of experience"
                inputMode="numeric"
                required
                hint="Only show experience the clinic has verified."
                error={errors.yearsExperience?.message}
                {...register('yearsExperience')}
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
            <Card padding="lg" aria-live="polite">
              <div className="flex items-center gap-2">
                <Eye aria-hidden="true" className="size-4 text-sage" />
                <h2 className="text-lg">Live preview</h2>
              </div>
              <div className="mt-4 rounded-card border border-border bg-cream/40 p-4">
                <Avatar name={profile.name} tone={profile.avatarTone} size="lg" />
                <h3 className="mt-3 text-xl text-forest">{profile.name}</h3>
                <p className="text-sm text-muted">{profile.professionalTitle}</p>
                <p className="mt-3 text-sm leading-relaxed text-ink/80">
                  {watchedHeadline || profile.headline}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {watchedSpecialties.map((specialty) => (
                    <Badge key={specialty} tone="sage">
                      {specialty}
                    </Badge>
                  ))}
                </div>
                <p className="mt-3 text-xs text-muted">
                  {watchedLanguages.length > 0
                    ? `Speaks ${listToSentence(watchedLanguages)}`
                    : 'Languages not set'}
                </p>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-muted">
                This preview updates as you type. The public directory updates after saving the demo
                form.
              </p>
            </Card>

            <Card tone="sage" padding="lg">
              <div className="flex items-start gap-2.5">
                <ShieldCheck aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-forest" />
                <p className="text-xs leading-relaxed text-ink/80">
                  Qualifications are read-only here. The clinic verifies credentials before they are
                  shown, and demo qualifications remain labelled as fictional.
                </p>
              </div>
            </Card>

            <Card tone="cream" padding="lg">
              <div className="flex items-start gap-2.5">
                <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-warning" />
                <p className="text-xs leading-relaxed text-muted">
                  Avoid first-person promises (“I will fix…”), diagnosis claims or emergency
                  services. The clinic website is not an emergency service.
                </p>
              </div>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}
