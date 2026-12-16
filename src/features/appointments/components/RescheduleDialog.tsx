import { useState } from 'react';
import { CalendarClock, Check, Loader2 } from 'lucide-react';
import type { Appointment, Psychologist, Service } from '@/types/domain';
import { Button, Dialog, Skeleton } from '@/components/ui';
import { useDayAvailability, useRescheduleAppointment } from '@/features/appointments/hooks';
import { useToast } from '@/components/ui/Toast';
import {
  addDaysToDateKey,
  formatDateShort,
  formatDateLong,
  formatTime,
  formatTimezoneShort,
  formatWeekday,
  toDateKey,
} from '@/lib/datetime';
import { toUserMessage } from '@/lib/errors';
import { cn } from '@/lib/cn';
import { clinicNoon } from '@/features/booking/utils';
import { clinicToday } from '@/data/repositories';

interface RescheduleDialogProps {
  open: boolean;
  onClose: () => void;
  appointment: Appointment;
  psychologist: Psychologist;
  service: Service;
  timezone: string;
}

export function RescheduleDialog({
  open,
  onClose,
  appointment,
  psychologist,
  service,
  timezone,
}: RescheduleDialogProps) {
  const todayKey = clinicToday();
  const appointmentDateKey = toDateKey(new Date(appointment.startsAt), timezone);
  const [dateKey, setDateKey] = useState(
    appointmentDateKey >= todayKey ? appointmentDateKey : todayKey,
  );
  const [selectedSlot, setSelectedSlot] = useState('');
  const slotsQuery = useDayAvailability(
    psychologist.id,
    service.id,
    dateKey,
    open,
  );
  const rescheduleMutation = useRescheduleAppointment();
  const { toast } = useToast();

  const dates = Array.from({ length: 7 }, (_, index) => addDaysToDateKey(todayKey, index));
  const slots = slotsQuery.data?.slots ?? [];

  const handleConfirm = () => {
    if (!selectedSlot) return;
    rescheduleMutation.mutate(
      { id: appointment.id, startsAt: selectedSlot },
      {
        onSuccess: () => {
          toast({
            title: 'Demo appointment moved',
            description: 'The new time is saved in this browser only.',
            tone: 'success',
          });
          setSelectedSlot('');
          onClose();
        },
      },
    );
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title="Reschedule demo appointment"
      description={`Choose a new time with ${psychologist.name}. The 24-hour demo notice period applies.`}
      size="lg"
      footer={
        <>
          <Button variant="secondary" onClick={onClose} disabled={rescheduleMutation.isPending}>
            Cancel
          </Button>
          <Button
            onClick={handleConfirm}
            disabled={!selectedSlot}
            isLoading={rescheduleMutation.isPending}
          >
            <CalendarClock aria-hidden="true" className="size-4" />
            Move appointment
          </Button>
        </>
      }
    >
      <div>
        <p className="text-sm text-muted">
          Current time: {formatDateLong(new Date(appointment.startsAt), timezone)} at{' '}
          {formatTime(new Date(appointment.startsAt), timezone)}{' '}
          {formatTimezoneShort(new Date(appointment.startsAt), timezone)}
        </p>

        <div className="mt-4 -mx-1 flex gap-2 overflow-x-auto px-1 pb-2 hide-scrollbar">
          {dates.map((key) => {
            const selected = key === dateKey;
            const date = clinicNoon(key);
            return (
              <button
                key={key}
                type="button"
                aria-pressed={selected}
                onClick={() => {
                  setDateKey(key);
                  setSelectedSlot('');
                }}
                className={cn(
                  'flex min-w-[3.75rem] flex-col items-center rounded-control border px-2.5 py-2 text-center transition-colors',
                  selected
                    ? 'border-forest bg-forest text-paper'
                    : 'border-border bg-paper text-forest hover:border-sage',
                )}
              >
                <span className={cn('text-[0.62rem] uppercase', selected ? 'text-paper/70' : 'text-muted')}>
                  {formatWeekday(date, timezone)}
                </span>
                <span className="text-sm font-semibold">{formatDateShort(date, timezone)}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-3 min-h-[6rem]">
          {slotsQuery.isPending ? (
            <div className="grid grid-cols-3 gap-2" aria-hidden="true">
              {Array.from({ length: 6 }, (_, index) => (
                <Skeleton key={index} className="h-10" />
              ))}
            </div>
          ) : slots.length === 0 ? (
            <p className="rounded-control border border-dashed border-border p-4 text-sm text-muted">
              No times on this day. Try another date.
            </p>
          ) : (
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
              {slots.map((slot) => (
                <button
                  key={slot.start}
                  type="button"
                  disabled={!slot.isAvailable}
                  aria-pressed={slot.start === selectedSlot}
                  aria-label={
                    slot.isAvailable
                      ? `${slot.label}, available`
                      : `${slot.label}, unavailable: ${slot.unavailableReason ?? 'not available'}`
                  }
                  title={slot.unavailableReason}
                  onClick={() => setSelectedSlot(slot.start)}
                  className={cn(
                    'h-10 rounded-control border text-sm font-medium transition-colors',
                    slot.start === selectedSlot && 'border-forest bg-forest text-paper',
                    slot.start !== selectedSlot &&
                      slot.isAvailable &&
                      'border-border bg-paper text-forest hover:border-forest',
                    !slot.isAvailable &&
                      'cursor-not-allowed border-dashed border-border bg-cream/70 text-muted/50',
                  )}
                >
                  {slot.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {rescheduleMutation.isError ? (
          <p role="alert" className="mt-3 rounded-control border border-danger/30 bg-danger/5 p-3 text-sm text-danger">
            {toUserMessage(rescheduleMutation.error)}
          </p>
        ) : null}

        {rescheduleMutation.isPending ? (
          <p className="mt-3 flex items-center gap-2 text-xs text-muted">
            <Loader2 aria-hidden="true" className="size-3.5 animate-spin" />
            Re-checking demo availability…
          </p>
        ) : null}

        {selectedSlot ? (
          <p className="mt-3 flex items-center gap-1.5 text-xs text-success">
            <Check aria-hidden="true" className="size-3.5" />
            New time selected: {formatDateLong(new Date(selectedSlot), timezone)} at{' '}
            {formatTime(new Date(selectedSlot), timezone)}{' '}
            {formatTimezoneShort(new Date(selectedSlot), timezone)}
          </p>
        ) : null}
      </div>
    </Dialog>
  );
}
