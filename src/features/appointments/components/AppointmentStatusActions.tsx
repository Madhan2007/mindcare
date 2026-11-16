import { useState } from 'react';
import { Ban, Check, CheckCheck, UserX } from 'lucide-react';
import type { Appointment, AppointmentStatus } from '@/types/domain';
import { Button, ConfirmDialog, useToast } from '@/components/ui';
import { useUpdateAppointmentStatus } from '@/features/appointments/hooks';
import {
  allowedNextStatuses,
  availableStatusActions,
} from '@/features/appointments/transitions';
import { statusLabel } from '@/components/ui/Badge';
import { toUserMessage } from '@/lib/errors';
import { cn } from '@/lib/cn';

interface ActionMeta {
  label: string;
  verb: string;
  variant: 'primary' | 'secondary' | 'danger';
  icon: typeof Check;
}

const ACTION_META: Record<AppointmentStatus, ActionMeta> = {
  requested: { label: 'Requested', verb: 'reopen', variant: 'secondary', icon: Check },
  confirmed: { label: 'Confirm', verb: 'confirm', variant: 'primary', icon: Check },
  completed: { label: 'Mark completed', verb: 'complete', variant: 'secondary', icon: CheckCheck },
  cancelled: { label: 'Cancel', verb: 'cancel', variant: 'danger', icon: Ban },
  no_show: { label: 'Mark no-show', verb: 'mark as a no-show', variant: 'secondary', icon: UserX },
};

const CONFIRMATION_TONE: Record<AppointmentStatus, string> = {
  requested: '',
  confirmed: 'This marks the demo appointment as confirmed. No email or message is sent.',
  completed: 'This closes the demo appointment as completed.',
  cancelled:
    'This cancels the demo appointment and frees the slot. No real cancellation is sent to the clinic.',
  no_show: 'This records the demo appointment as a no-show.',
};

/**
 * Only offers transitions the repository will actually accept, then asks for confirmation
 * before writing. Keeps psychologist and admin actions consistent.
 */
export function AppointmentStatusActions({
  appointment,
  layout = 'inline',
}: {
  appointment: Appointment;
  layout?: 'inline' | 'stacked';
}) {
  const structurallyAllowed = allowedNextStatuses(appointment.status);
  const now = new Date();
  const nextStatuses = availableStatusActions(appointment, now);
  const startsInFuture = new Date(appointment.startsAt).getTime() > now.getTime();
  const waitingOnStart =
    startsInFuture && structurallyAllowed.some((s) => s === 'completed' || s === 'no_show');
  const mutation = useUpdateAppointmentStatus();
  const { toast } = useToast();
  const [pendingStatus, setPendingStatus] = useState<AppointmentStatus | null>(null);

  if (nextStatuses.length === 0) {
    return (
      <div className="space-y-1">
        <p className="text-xs text-muted">
          {waitingOnStart
            ? 'Completion and no-show can be recorded once the appointment has started.'
            : `${statusLabel(appointment.status)} — no further demo actions.`}
        </p>
      </div>
    );
  }

  const handleConfirm = () => {
    if (!pendingStatus) return;
    mutation.mutate(
      { id: appointment.id, status: pendingStatus },
      {
        onSuccess: () => {
          toast({
            title: `Demo appointment ${statusLabel(pendingStatus).toLowerCase()}`,
            description: 'The change is saved in this browser only. Nothing was sent to a patient.',
            tone: 'success',
          });
          setPendingStatus(null);
        },
      },
    );
  };

  const pendingMeta = pendingStatus ? ACTION_META[pendingStatus] : null;

  return (
    <>
      <div
        className={cn(
          layout === 'stacked'
            ? 'flex flex-col items-stretch gap-2'
            : 'flex flex-wrap items-center gap-2',
        )}
      >
        {nextStatuses.map((status) => {
          const meta = ACTION_META[status];
          const Icon = meta.icon;
          return (
            <Button
              key={status}
              variant={meta.variant}
              size="sm"
              onClick={() => setPendingStatus(status)}
              disabled={mutation.isPending}
            >
              <Icon aria-hidden="true" className="size-3.5" />
              {meta.label}
            </Button>
          );
        })}
      </div>

      {waitingOnStart ? (
        <p className="text-xs text-muted">
          Completion and no-show can be recorded once the appointment has started.
        </p>
      ) : null}

      {mutation.isError ? (
        <p role="alert" className="mt-2 text-xs text-danger">
          {toUserMessage(mutation.error)}
        </p>
      ) : null}

      <ConfirmDialog
        open={pendingStatus !== null}
        onClose={() => setPendingStatus(null)}
        onConfirm={handleConfirm}
        title={pendingMeta ? `${pendingMeta.label} this demo appointment?` : 'Update appointment?'}
        description={
          pendingStatus
            ? `${appointment.patientSnapshot.fullName} · ref ${appointment.reference}. ${CONFIRMATION_TONE[pendingStatus]}`
            : ''
        }
        confirmLabel={pendingMeta?.label ?? 'Confirm'}
        tone={pendingStatus === 'cancelled' ? 'danger' : 'primary'}
        isLoading={mutation.isPending}
      />
    </>
  );
}
