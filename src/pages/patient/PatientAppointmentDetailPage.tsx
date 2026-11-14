import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CalendarClock, Info, MapPin, ShieldAlert, XCircle } from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  ConfirmDialog,
  EmptyState,
  ErrorState,
  LoadingPanel,
  StatusBadge,
  buttonClasses,
  useToast,
} from '@/components/ui';
import { PageHeader } from '@/components/ui/PageHeader';
import { useAppointment, useUpdateAppointmentStatus } from '@/features/appointments/hooks';
import { useAppointmentLookups } from '@/features/appointments/useAppointmentLookups';
import { canCancel, canReschedule, useDocumentTitle } from '@/features/appointments/utils';
import { RescheduleDialog } from '@/features/appointments/components/RescheduleDialog';
import { useAuth } from '@/features/auth/context';
import { useClinic } from '@/features/admin/hooks';
import { formatDateLong, formatTime } from '@/lib/datetime';
import { formatInr } from '@/lib/format';
import { toUserMessage } from '@/lib/errors';

export function PatientAppointmentDetailPage() {
  const { appointmentId } = useParams<{ appointmentId: string }>();
  const appointmentQuery = useAppointment(appointmentId);
  const appointment = appointmentQuery.data ?? null;
  const { user } = useAuth();
  const clinicQuery = useClinic();
  const { psychologistById, serviceById } = useAppointmentLookups();
  const cancelMutation = useUpdateAppointmentStatus();
  const { toast } = useToast();
  const [cancelOpen, setCancelOpen] = useState(false);
  const [rescheduleOpen, setRescheduleOpen] = useState(false);

  useDocumentTitle(appointment ? `Appointment ${appointment.reference}` : 'Appointment details');
  const timezone = clinicQuery.data?.timezone ?? 'Asia/Kolkata';
  const noticeHours = clinicQuery.data?.cancellationNoticeHours ?? 24;

  if (appointmentQuery.isPending) {
    return <LoadingPanel label="Loading appointment" />;
  }

  if (appointmentQuery.isError) {
    return (
      <ErrorState
        title="Appointment could not be loaded"
        description="The demo appointment store failed to load. Please retry."
        onRetry={() => void appointmentQuery.refetch()}
      />
    );
  }

  if (!appointment) {
    return (
      <EmptyState
        title="Appointment not found"
        description="This appointment may have been removed from the demo store."
        action={
          <Link to="/patient/appointments" className={buttonClasses('primary', 'md')}>
            Back to appointments
          </Link>
        }
      />
    );
  }

  // Demo privacy boundary: a patient may only open their own appointment record.
  if (appointment.patientId !== user?.id) {
    return (
      <Card padding="lg" className="mx-auto max-w-lg text-center">
        <ShieldAlert aria-hidden="true" className="mx-auto size-8 text-warning" />
        <h1 className="mt-4 text-2xl">This appointment is not yours</h1>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          For privacy, a patient can only open their own appointment. This check exists in the
          frontend demo; production must enforce it in the database with row-level security.
        </p>
        <Link to="/patient/appointments" className={buttonClasses('primary', 'md', 'mt-5')}>
          Back to my appointments
        </Link>
      </Card>
    );
  }

  const psychologist = psychologistById.get(appointment.psychologistId);
  const service = serviceById.get(appointment.serviceId);
  const startsAt = new Date(appointment.startsAt);
  const endsAt = new Date(appointment.endsAt);
  const cancellationAllowed = canCancel(appointment, noticeHours);
  const rescheduleAllowed = canReschedule(appointment, noticeHours);

  const handleCancel = () => {
    cancelMutation.mutate(
      { id: appointment.id, status: 'cancelled' },
      {
        onSuccess: () => {
          setCancelOpen(false);
          toast({
            title: 'Demo appointment cancelled',
            description: 'No real cancellation was sent to the clinic.',
            tone: 'success',
          });
        },
      },
    );
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={`Reference ${appointment.reference}`}
        title="Appointment details"
        description="Logistics for your in-person visit. No clinical notes are shown or stored here."
        backTo={{ to: '/patient/appointments', label: 'All appointments' }}
        actions={<StatusBadge status={appointment.status} />}
        className="border-0 pb-0"
      />

      <div className="grid gap-5 lg:grid-cols-[1.5fr_0.5fr]">
        <div className="space-y-5">
          <Card padding="lg">
            <h2 className="text-xl">Visit summary</h2>
            <dl className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <dt className="text-xs font-semibold tracking-wide text-muted uppercase">
                  Psychologist
                </dt>
                <dd className="mt-1 text-sm text-ink/85">
                  {psychologist?.name ?? 'Not available'}
                  <span className="block text-xs text-muted">{psychologist?.professionalTitle}</span>
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold tracking-wide text-muted uppercase">Service</dt>
                <dd className="mt-1 text-sm text-ink/85">
                  {service?.name ?? 'Not available'}
                  <span className="block text-xs text-muted">
                    {service ? `${service.durationMinutes} minutes` : ''}
                  </span>
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold tracking-wide text-muted uppercase">
                  Date &amp; time
                </dt>
                <dd className="mt-1 text-sm text-ink/85">
                  {formatDateLong(startsAt, timezone)}
                  <span className="block text-xs text-muted">
                    {formatTime(startsAt, timezone)}–{formatTime(endsAt, timezone)} IST
                  </span>
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold tracking-wide text-muted uppercase">Format</dt>
                <dd className="mt-1 flex items-center gap-1.5 text-sm text-ink/85">
                  <MapPin aria-hidden="true" className="size-3.5 text-sage" />
                  In person at the clinic
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold tracking-wide text-muted uppercase">Fee</dt>
                <dd className="mt-1 text-sm text-ink/85">
                  {service ? formatInr(service.feeInr) : 'Confirmed by clinic'}
                  <span className="block text-xs text-muted">Sample fee · paid at clinic</span>
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold tracking-wide text-muted uppercase">
                  Booked on
                </dt>
                <dd className="mt-1 text-sm text-ink/85">
                  {formatDateLong(new Date(appointment.createdAt), timezone)}
                </dd>
              </div>
            </dl>

            {appointment.logisticsNote ? (
              <div className="mt-5 rounded-control bg-cream/80 p-3.5">
                <p className="text-xs font-semibold tracking-wide text-muted uppercase">
                  Your visit note
                </p>
                <p className="mt-1 text-sm leading-relaxed text-ink/80">{appointment.logisticsNote}</p>
              </div>
            ) : null}

            <div className="mt-5 flex items-start gap-2 rounded-control border border-border px-3.5 py-3 text-xs leading-relaxed text-muted">
              <MapPin aria-hidden="true" className="mt-0.5 size-3.5 shrink-0" />
              Clinic address to be confirmed · {clinicQuery.data?.city} {clinicQuery.data?.postalCode}
              . Directions will be shared with your confirmation once the clinic confirms the visit.
            </div>
          </Card>

          <Card padding="lg">
            <h2 className="text-xl">Change or cancel</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">
              This demo allows changes while more than {noticeHours} hours remain. Inside that
              window, please contact the clinic.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Button
                variant="secondary"
                onClick={() => setRescheduleOpen(true)}
                disabled={!rescheduleAllowed}
              >
                <CalendarClock aria-hidden="true" className="size-4" />
                Reschedule
              </Button>
              <Button
                variant="danger"
                onClick={() => setCancelOpen(true)}
                disabled={!cancellationAllowed}
              >
                <XCircle aria-hidden="true" className="size-4" />
                Cancel appointment
              </Button>
            </div>
            {!cancellationAllowed ? (
              <p className="mt-3 flex items-start gap-1.5 text-xs text-muted">
                <Info aria-hidden="true" className="mt-0.5 size-3.5 shrink-0" />
                {appointment.status !== 'requested' && appointment.status !== 'confirmed'
                  ? 'This appointment is no longer active, so it cannot be changed here.'
                  : `Self-service changes have closed for this appointment (less than ${noticeHours} hours’ notice).`}
              </p>
            ) : null}
          </Card>
        </div>

        <div className="space-y-5">
          <Card tone="sage" padding="lg">
            <h2 className="text-lg">Before you come in</h2>
            <ul className="mt-2 space-y-2 text-sm leading-relaxed text-ink/80">
              <li>Arrive a few minutes early and check in at reception.</li>
              <li>You can bring a support person if that helps.</li>
              <li>You do not need to prepare notes or a diagnosis.</li>
            </ul>
          </Card>

          <Card padding="lg">
            <h2 className="text-lg">Payment</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              No payment is collected online or in this demo. Fee policy is confirmed by the clinic at
              the visit.
            </p>
          </Card>

          <Card padding="lg">
            <h2 className="text-lg">Privacy</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Appointment logistics only. MindCare does not store clinical notes in this demo.
            </p>
            <Link
              to="/policies/privacy"
              className="mt-3 inline-block text-sm font-medium text-forest underline underline-offset-4"
            >
              Read the privacy notice
            </Link>
          </Card>

          <Link
            to="/patient/appointments"
            className="inline-flex items-center gap-2 text-sm font-medium text-forest hover:underline"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
            Back to all appointments
          </Link>
        </div>
      </div>

      <ConfirmDialog
        open={cancelOpen}
        onClose={() => setCancelOpen(false)}
        onConfirm={handleCancel}
        title="Cancel this demo appointment?"
        description={`This releases your ${formatDateLong(startsAt, timezone)} slot in the local demo store. No real cancellation is sent to the clinic.`}
        confirmLabel="Yes, cancel appointment"
        cancelLabel="Keep appointment"
        tone="danger"
        isLoading={cancelMutation.isPending}
      />

      {psychologist && service ? (
        <RescheduleDialog
          open={rescheduleOpen}
          onClose={() => setRescheduleOpen(false)}
          appointment={appointment}
          psychologist={psychologist}
          service={service}
          timezone={timezone}
        />
      ) : null}

      {cancelMutation.isError ? (
        <p role="alert" className="text-sm text-danger">
          {toUserMessage(cancelMutation.error)}
        </p>
      ) : null}

      <p className="text-xs text-muted">
        Demo statuses: requested, confirmed, completed, cancelled, no-show. This appointment is{' '}
        <Badge tone="neutral">{appointment.status.replace('_', ' ')}</Badge> in the local demo store.
      </p>
    </div>
  );
}
