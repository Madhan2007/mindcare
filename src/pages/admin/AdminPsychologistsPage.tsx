import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Pencil, Search, Stethoscope, UserCheck, UserX } from 'lucide-react';
import {
  Avatar,
  Badge,
  Button,
  Card,
  ConfirmDialog,
  DataTable,
  Dialog,
  EmptyState,
  ErrorState,
  LoadingPanel,
  StatusBadge,
  TextField,
  TextareaField,
  controlClasses,
  useToast,
  type Column,
} from '@/components/ui';
import { PageHeader } from '@/components/ui/PageHeader';
import { usePsychologists, useUpdatePsychologist } from '@/features/psychologists/hooks';
import { useDocumentTitle } from '@/features/appointments/utils';
import { toUserMessage } from '@/lib/errors';
import type { Psychologist } from '@/types/domain';
import { cn } from '@/lib/cn';

const commaList = z
  .string()
  .min(2, 'Add at least one value')
  .refine(
    (value) =>
      value
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean).length > 0,
    'Add at least one value',
  );

const editSchema = z.object({
  headline: z.string().min(12, 'Use at least 12 characters').max(120, 'Keep it under 120 characters'),
  biography: z.string().min(40, 'Use at least 40 characters').max(900, 'Keep it under 900 characters'),
  approach: z.string().min(40, 'Use at least 40 characters').max(700, 'Keep it under 700 characters'),
  specialtiesText: commaList,
  languagesText: commaList,
  yearsExperience: z
    .string()
    .regex(/^\d{1,2}$/, 'Enter a whole number')
    .refine((value) => Number(value) <= 60, 'That number looks too high'),
});

type EditValues = z.infer<typeof editSchema>;

const splitList = (value: string): string[] =>
  value
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean)
    .slice(0, 12);

function PsychologistEditDialog({
  psychologist,
  open,
  onClose,
}: {
  psychologist: Psychologist | null;
  open: boolean;
  onClose: () => void;
}) {
  const updateMutation = useUpdatePsychologist();
  const { toast } = useToast();
  const form = useForm<EditValues>({
    resolver: zodResolver(editSchema),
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
    if (!psychologist || !open) return;
    form.reset({
      headline: psychologist.headline,
      biography: psychologist.biography,
      approach: psychologist.approach,
      specialtiesText: psychologist.specialties.join(', '),
      languagesText: psychologist.languages.join(', '),
      yearsExperience: String(psychologist.yearsExperience),
    });
  }, [psychologist, open, form]);

  const onSubmit = (values: EditValues) => {
    if (!psychologist) return;
    updateMutation.mutate(
      {
        id: psychologist.id,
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
            title: 'Demo profile updated',
            description: 'Changes are stored in this browser only.',
            tone: 'success',
          });
          onClose();
        },
      },
    );
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={psychologist ? `Edit ${psychologist.name}` : 'Edit team member'}
      description="Name, professional title and verification are fixed in this demo. Content changes are stored locally."
      size="lg"
      footer={
        <>
          <Button variant="secondary" onClick={onClose} disabled={updateMutation.isPending}>
            Cancel
          </Button>
          <Button
            onClick={form.handleSubmit(onSubmit)}
            isLoading={updateMutation.isPending}
          >
            Save demo profile
          </Button>
        </>
      }
    >
      <form className="space-y-4" onSubmit={form.handleSubmit(onSubmit)} noValidate>
        <TextField
          id="admin-psy-headline"
          label="Headline"
          required
          error={form.formState.errors.headline?.message}
          {...form.register('headline')}
        />
        <TextareaField
          id="admin-psy-biography"
          label="Biography"
          required
          rows={4}
          error={form.formState.errors.biography?.message}
          {...form.register('biography')}
        />
        <TextareaField
          id="admin-psy-approach"
          label="Approach"
          required
          rows={3}
          error={form.formState.errors.approach?.message}
          {...form.register('approach')}
        />
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField
            id="admin-psy-specialties"
            label="Specialties"
            required
            hint="Comma separated"
            error={form.formState.errors.specialtiesText?.message}
            {...form.register('specialtiesText')}
          />
          <TextField
            id="admin-psy-languages"
            label="Languages"
            required
            hint="Comma separated"
            error={form.formState.errors.languagesText?.message}
            {...form.register('languagesText')}
          />
        </div>
        <TextField
          id="admin-psy-experience"
          label="Years of experience"
          required
          inputMode="numeric"
          error={form.formState.errors.yearsExperience?.message}
          {...form.register('yearsExperience')}
        />
        {updateMutation.isError ? (
          <p role="alert" className="text-sm text-danger">
            {toUserMessage(updateMutation.error)}
          </p>
        ) : null}
      </form>
    </Dialog>
  );
}

export function AdminPsychologistsPage() {
  useDocumentTitle('Support team');
  const psychologistsQuery = usePsychologists({ includeInactive: true });
  const updateMutation = useUpdatePsychologist();
  const { toast } = useToast();
  const [query, setQuery] = useState('');
  const [editing, setEditing] = useState<Psychologist | null>(null);
  const [pendingToggle, setPendingToggle] = useState<Psychologist | null>(null);

  const psychologists = psychologistsQuery.data ?? [];
  const filtered = psychologists.filter((item) => {
    if (!query.trim()) return true;
    const haystack = `${item.name} ${item.professionalTitle} ${item.specialties.join(' ')} ${item.languages.join(' ')}`.toLowerCase();
    return haystack.includes(query.trim().toLowerCase());
  });

  const handleToggle = () => {
    if (!pendingToggle) return;
    updateMutation.mutate(
      { id: pendingToggle.id, patch: { isActive: !pendingToggle.isActive } },
      {
        onSuccess: () => {
          toast({
            title: pendingToggle.isActive ? 'Profile deactivated' : 'Profile reactivated',
            description: 'Saved in the local demo. No real directory was changed.',
            tone: 'success',
          });
          setPendingToggle(null);
        },
      },
    );
  };

  const columns: ReadonlyArray<Column<Psychologist>> = [
    {
      key: 'name',
      header: 'Psychologist',
      render: (item) => (
        <div className="flex items-center gap-3">
          <Avatar name={item.name} tone={item.avatarTone} size="sm" />
          <div>
            <p className="font-medium text-forest">{item.name}</p>
            <p className="text-xs text-muted">{item.professionalTitle}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'specialties',
      header: 'Specialties',
      render: (item) => (
        <div className="flex max-w-64 flex-wrap gap-1">
          {item.specialties.map((specialty) => (
            <Badge key={specialty} tone="sage">
              {specialty}
            </Badge>
          ))}
        </div>
      ),
    },
    {
      key: 'languages',
      header: 'Languages',
      render: (item) => (
        <span className="text-xs text-muted">{item.languages.join(', ')}</span>
      ),
    },
    {
      key: 'experience',
      header: 'Experience',
      render: (item) => <span className="text-sm">{item.yearsExperience} yrs</span>,
    },
    {
      key: 'status',
      header: 'Status',
      render: (item) => <StatusBadge status={item.isActive ? 'active' : 'inactive'} />,
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (item) => (
        <div className="flex flex-wrap gap-2">
          <Button variant="secondary" size="sm" onClick={() => setEditing(item)}>
            <Pencil aria-hidden="true" className="size-3.5" />
            Edit
          </Button>
          <Button
            variant={item.isActive ? 'quiet' : 'primary'}
            size="sm"
            onClick={() => setPendingToggle(item)}
            disabled={updateMutation.isPending}
          >
            {item.isActive ? (
              <UserX aria-hidden="true" className="size-3.5" />
            ) : (
              <UserCheck aria-hidden="true" className="size-3.5" />
            )}
            {item.isActive ? 'Deactivate' : 'Activate'}
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="MindCare admin"
        title="Support team"
        description="Internal support-team profiles used for the demo workspace. Public provider credentials are not published until the client confirms them."
        className="border-0 pb-0"
      />

      <Card padding="md">
        <div className="max-w-md">
          <label htmlFor="psy-search" className="mb-1.5 block text-sm font-medium text-forest">
            Search profiles
          </label>
          <div className="relative">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted"
            />
            <input
              id="psy-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Name, title, specialty or language"
              className={cn(controlClasses, 'h-12 pl-9')}
            />
          </div>
        </div>
      </Card>

      {psychologistsQuery.isPending ? (
        <LoadingPanel label="Loading psychologists" />
      ) : psychologistsQuery.isError ? (
        <ErrorState
          title="Profiles could not be loaded"
          description="The demo support-team list failed to load. Please retry."
          onRetry={() => void psychologistsQuery.refetch()}
        />
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={<Stethoscope aria-hidden="true" className="size-6" />}
          title="No team members match"
          description="Try a different name, specialty or language."
          action={
            query ? (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="text-sm font-medium text-forest underline underline-offset-4"
              >
                Clear search
              </button>
            ) : undefined
          }
        />
      ) : (
        <DataTable
          rows={filtered}
          columns={columns}
          getRowKey={(item) => item.id}
          caption="Support team profiles"
        />
      )}

      <p className="rounded-control border border-border bg-paper px-4 py-3 text-xs leading-relaxed text-muted">
        Demo profiles use fictional qualifications and are visibly labelled. Do not add real
        credentials or registration numbers without verification by the clinic owner.
      </p>

      <PsychologistEditDialog
        psychologist={editing}
        open={editing !== null}
        onClose={() => setEditing(null)}
      />

      <ConfirmDialog
        open={pendingToggle !== null}
        onClose={() => setPendingToggle(null)}
        onConfirm={handleToggle}
        title={
          pendingToggle?.isActive
            ? `Deactivate ${pendingToggle.name}?`
            : `Reactivate ${pendingToggle?.name ?? 'this profile'}?`
        }
        description={
          pendingToggle?.isActive
            ? 'The profile disappears from the public directory and cannot receive new demo requests. Existing appointments remain.'
            : 'The profile becomes visible in the public directory and can receive new demo requests again.'
        }
        confirmLabel={pendingToggle?.isActive ? 'Deactivate profile' : 'Reactivate profile'}
        tone={pendingToggle?.isActive ? 'danger' : 'primary'}
        isLoading={updateMutation.isPending}
      />
    </div>
  );
}
