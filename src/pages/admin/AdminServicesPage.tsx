import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ClipboardList, Pencil, Plus } from 'lucide-react';
import {
  Badge,
  Button,
  CheckboxField,
  ConfirmDialog,
  DataTable,
  Dialog,
  EmptyState,
  ErrorState,
  LoadingPanel,
  StatusBadge,
  TextField,
  TextareaField,
  useToast,
  type Column,
} from '@/components/ui';
import { PageHeader } from '@/components/ui/PageHeader';
import {
  useCreateService,
  useServices,
  useSetServiceActive,
  useUpdateService,
} from '@/features/services/hooks';
import { useDocumentTitle } from '@/features/appointments/utils';
import { formatDuration } from '@/lib/datetime';
import { formatInr } from '@/lib/format';
import { toUserMessage } from '@/lib/errors';
import type { Service } from '@/types/domain';

const serviceSchema = z.object({
  name: z.string().min(3, 'Use at least 3 characters').max(80, 'Keep it under 80 characters'),
  shortDescription: z
    .string()
    .min(10, 'Use at least 10 characters')
    .max(160, 'Keep it under 160 characters'),
  description: z
    .string()
    .min(20, 'Use at least 20 characters')
    .max(800, 'Keep it under 800 characters'),
  suitableFor: z
    .string()
    .min(10, 'Use at least 10 characters')
    .max(300, 'Keep it under 300 characters'),
  durationMinutes: z
    .string()
    .regex(/^\d{1,3}$/, 'Enter a whole number of minutes')
    .refine(
      (value) => Number(value) >= 15 && Number(value) <= 240,
      'Duration must be between 15 and 240 minutes',
    ),
  feeInr: z
    .string()
    .regex(/^\d*$/, 'Enter a whole number')
    .refine((value) => value === '' || Number(value) <= 100_000, 'That fee looks too high'),
  isActive: z.boolean(),
});

type ServiceValues = z.infer<typeof serviceSchema>;

const emptyValues: ServiceValues = {
  name: '',
  shortDescription: '',
  description: '',
  suitableFor: '',
  durationMinutes: '50',
  feeInr: '',
  isActive: true,
};

function ServiceDialog({
  service,
  open,
  onClose,
}: {
  service: Service | null;
  open: boolean;
  onClose: () => void;
}) {
  const createMutation = useCreateService();
  const updateMutation = useUpdateService();
  const { toast } = useToast();
  const isEdit = service !== null;

  const form = useForm<ServiceValues>({
    resolver: zodResolver(serviceSchema),
    mode: 'onTouched',
    defaultValues: emptyValues,
  });

  useEffect(() => {
    if (!open) return;
    form.reset(
      service
        ? {
            name: service.name,
            shortDescription: service.shortDescription,
            description: service.description,
            suitableFor: service.suitableFor,
            durationMinutes: String(service.durationMinutes),
            feeInr: service.feeInr === null ? '' : String(service.feeInr),
            isActive: service.isActive,
          }
        : emptyValues,
    );
  }, [open, service, form]);

  const mutation = isEdit ? updateMutation : createMutation;
  const { register, formState: { errors } } = form;

  const onSubmit = (values: ServiceValues) => {
    const input = {
      name: values.name.trim(),
      shortDescription: values.shortDescription.trim(),
      description: values.description.trim(),
      suitableFor: values.suitableFor.trim(),
      durationMinutes: Number(values.durationMinutes),
      feeInr: values.feeInr === '' ? null : Number(values.feeInr),
      isActive: values.isActive,
    };

    const onSuccess = () => {
      toast({
        title: isEdit ? 'Demo service updated' : 'Demo service added',
        description: 'Saved to the browser demo only. No real catalogue was changed.',
        tone: 'success',
      });
      onClose();
    };

    if (service) {
      updateMutation.mutate({ id: service.id, input }, { onSuccess });
    } else {
      createMutation.mutate(input, { onSuccess });
    }
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={isEdit ? `Edit ${service?.name}` : 'Add a service'}
      description="Durations and fees are sample values. Confirm real pricing with the service owner before launch."
      size="lg"
      footer={
        <>
          <Button variant="secondary" onClick={onClose} disabled={mutation.isPending}>
            Cancel
          </Button>
          <Button onClick={form.handleSubmit(onSubmit)} isLoading={mutation.isPending}>
            {isEdit ? 'Save service' : 'Add service'}
          </Button>
        </>
      }
    >
      <form className="space-y-4" onSubmit={form.handleSubmit(onSubmit)} noValidate>
        <TextField
          id="service-name"
          label="Service name"
          required
          error={errors.name?.message}
          {...register('name')}
        />
        <TextField
          id="service-short"
          label="Short description"
          required
          hint="Shown on service cards. One clear sentence."
          error={errors.shortDescription?.message}
          {...register('shortDescription')}
        />
        <TextareaField
          id="service-description"
          label="Description"
          required
          rows={4}
          error={errors.description?.message}
          {...register('description')}
        />
        <TextareaField
          id="service-suitable"
          label="Suitable for"
          required
          rows={2}
          hint="Do not promise outcomes or make diagnostic claims."
          error={errors.suitableFor?.message}
          {...register('suitableFor')}
        />
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField
            id="service-duration"
            label="Duration (minutes)"
            required
            inputMode="numeric"
            hint="Between 15 and 240 minutes."
            error={errors.durationMinutes?.message}
            {...register('durationMinutes')}
          />
          <TextField
            id="service-fee"
            label="Fee (INR)"
            inputMode="numeric"
            hint="Leave blank to show “Fee shared on enquiry”."
            error={errors.feeInr?.message}
            {...register('feeInr')}
          />
        </div>
        <CheckboxField
          id="service-active"
          label="Show this service in the public catalogue"
          description="Inactive services stay in admin but cannot be booked."
          {...register('isActive')}
        />
        {mutation.isError ? (
          <p role="alert" className="text-sm text-danger">
            {toUserMessage(mutation.error)}
          </p>
        ) : null}
      </form>
    </Dialog>
  );
}

export function AdminServicesPage() {
  useDocumentTitle('Support formats');
  const servicesQuery = useServices({ includeInactive: true });
  const setActiveMutation = useSetServiceActive();
  const { toast } = useToast();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Service | null>(null);
  const [pendingToggle, setPendingToggle] = useState<Service | null>(null);

  const services = servicesQuery.data ?? [];

  const openCreate = () => {
    setEditing(null);
    setDialogOpen(true);
  };

  const openEdit = (service: Service) => {
    setEditing(service);
    setDialogOpen(true);
  };

  const handleToggle = () => {
    if (!pendingToggle) return;
    setActiveMutation.mutate(
      { id: pendingToggle.id, isActive: !pendingToggle.isActive },
      {
        onSuccess: () => {
          toast({
            title: pendingToggle.isActive ? 'Service deactivated' : 'Service activated',
            description: 'Saved in the local demo catalogue.',
            tone: 'success',
          });
          setPendingToggle(null);
        },
      },
    );
  };

  const columns: ReadonlyArray<Column<Service>> = [
    {
      key: 'name',
      header: 'Service',
      render: (service) => (
        <div>
          <p className="font-medium text-forest">{service.name}</p>
          <p className="text-xs text-muted">{service.shortDescription}</p>
        </div>
      ),
    },
    {
      key: 'duration',
      header: 'Duration',
      render: (service) => (
        <span className="text-sm">{formatDuration(service.durationMinutes)}</span>
      ),
    },
    {
      key: 'fee',
      header: 'Fee',
      render: (service) => <span className="text-sm">{formatInr(service.feeInr)}</span>,
    },
    {
      key: 'demo',
      header: 'Content',
      render: (service) =>
        service.isDemo ? <Badge tone="sand">Demo</Badge> : <Badge tone="neutral">Clinic</Badge>,
    },
    {
      key: 'status',
      header: 'Status',
      render: (service) => <StatusBadge status={service.isActive ? 'active' : 'inactive'} />,
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (service) => (
        <div className="flex flex-wrap gap-2">
          <Button variant="secondary" size="sm" onClick={() => openEdit(service)}>
            <Pencil aria-hidden="true" className="size-3.5" />
            Edit
          </Button>
          <Button
            variant={service.isActive ? 'quiet' : 'primary'}
            size="sm"
            onClick={() => setPendingToggle(service)}
            disabled={setActiveMutation.isPending}
          >
            {service.isActive ? 'Deactivate' : 'Activate'}
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="MindCare admin"
        title="Support formats"
        description="The support formats shown on the public site. Fees are display-only in this milestone; no payment is taken online."
        actions={
          <Button onClick={openCreate}>
            <Plus aria-hidden="true" className="size-4" />
            Add service
          </Button>
        }
        className="border-0 pb-0"
      />

      {servicesQuery.isPending ? (
        <LoadingPanel label="Loading services" />
      ) : servicesQuery.isError ? (
        <ErrorState
          title="Services could not be loaded"
          description="The demo service catalogue failed to load. Please retry."
          onRetry={() => void servicesQuery.refetch()}
        />
      ) : services.length === 0 ? (
        <EmptyState
          icon={<ClipboardList aria-hidden="true" className="size-6" />}
          title="No services yet"
          description="Add the first support format to make it available publicly."
          action={
            <Button onClick={openCreate}>
              <Plus aria-hidden="true" className="size-4" />
              Add service
            </Button>
          }
        />
      ) : (
        <DataTable
          rows={services}
          columns={columns}
          getRowKey={(service) => service.id}
          caption="Service catalogue"
        />
      )}

      <p className="rounded-control border border-border bg-paper px-4 py-3 text-xs leading-relaxed text-muted">
        Displayed fees are sample values. Production must load active pricing from trusted data
        rather than accepting a fee sent by the browser.
      </p>

      <ServiceDialog
        service={editing}
        open={dialogOpen}
        onClose={() => {
          setDialogOpen(false);
          setEditing(null);
        }}
      />

      <ConfirmDialog
        open={pendingToggle !== null}
        onClose={() => setPendingToggle(null)}
        onConfirm={handleToggle}
        title={
          pendingToggle?.isActive
            ? `Deactivate ${pendingToggle.name}?`
            : `Activate ${pendingToggle?.name ?? 'this service'}?`
        }
        description={
          pendingToggle?.isActive
            ? 'The service disappears from the public catalogue and cannot be booked in the demo. Existing appointments remain.'
            : 'The service becomes bookable in the public catalogue again.'
        }
        confirmLabel={pendingToggle?.isActive ? 'Deactivate service' : 'Activate service'}
        tone={pendingToggle?.isActive ? 'danger' : 'primary'}
        isLoading={setActiveMutation.isPending}
      />
    </div>
  );
}
