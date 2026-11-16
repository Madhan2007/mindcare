import { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowLeft } from 'lucide-react';
import {
  Badge,
  Container,
  EmptyState,
  ErrorState,
  Skeleton,
  buttonClasses,
} from '@/components/ui';
import { BookingStepper } from '@/features/booking/BookingStepper';
import { BookingSummary } from '@/features/booking/BookingSummary';
import { ServiceStep } from '@/features/booking/ServiceStep';
import { DateTimeStep } from '@/features/booking/DateTimeStep';
import { DetailsStep, PrivacyReassurance, bookingDetailsSchema, type BookingDetails } from '@/features/booking/DetailsStep';
import { ReviewStep } from '@/features/booking/ReviewStep';
import { ConfirmationPanel } from '@/features/booking/ConfirmationPanel';
import { clinicNoon } from '@/features/booking/utils';
import { usePsychologistById } from '@/features/psychologists/hooks';
import { useServices } from '@/features/services/hooks';
import { useClinic, usePatient } from '@/features/admin/hooks';
import { useRequestAppointment } from '@/features/appointments/hooks';
import { useDocumentTitle } from '@/features/appointments/utils';
import { useAuth } from '@/features/auth/context';
import { clinicToday } from '@/data/repositories';
import { toUserMessage } from '@/lib/errors';
import { formatDateLong, formatTime } from '@/lib/datetime';
import type { AppointmentRequestResult } from '@/types/domain';

type Step = 1 | 2 | 3 | 4;

const emptyDetails: BookingDetails = {
  fullName: '',
  email: '',
  phone: '',
  logisticsNote: '',
  demoAcknowledgement: false,
};

export function BookingPage() {
  const { psychologistId } = useParams<{ psychologistId: string }>();
  const psychologistQuery = usePsychologistById(psychologistId);
  const servicesQuery = useServices();
  const clinicQuery = useClinic();
  const { user } = useAuth();
  const navigate = useNavigate();

  const isPatient = user?.role === 'patient';
  const patientQuery = usePatient(isPatient ? user?.id : undefined);

  const [step, setStep] = useState<Step>(1);
  const [serviceId, setServiceId] = useState('');
  const [dateKey, setDateKey] = useState<string>(() => clinicToday());
  const [selectedSlot, setSelectedSlot] = useState('');
  const [details, setDetails] = useState<BookingDetails | null>(null);
  const [confirmation, setConfirmation] = useState<AppointmentRequestResult | null>(null);

  const todayKey = clinicToday();
  const timezone = clinicQuery.data?.timezone ?? 'Asia/Kolkata';
  const psychologist = psychologistQuery.data ?? null;
  const service = (servicesQuery.data ?? []).find((item) => item.id === serviceId) ?? null;

  // Prefill contact details for a signed-in demo patient once their profile resolves.
  const patientDefaults = useMemo<BookingDetails | undefined>(() => {
    if (!isPatient || !patientQuery.data) return undefined;
    return {
      ...emptyDetails,
      fullName: patientQuery.data.fullName,
      email: patientQuery.data.email,
      phone: patientQuery.data.phone,
    };
  }, [isPatient, patientQuery.data]);

  const form = useForm<BookingDetails>({
    resolver: zodResolver(bookingDetailsSchema),
    defaultValues: emptyDetails,
    values: patientDefaults,
    mode: 'onTouched',
  });

  const requestMutation = useRequestAppointment();

  useDocumentTitle(psychologist ? `Book with ${psychologist.name}` : 'Book an appointment');

  if (psychologistQuery.isPending || servicesQuery.isPending) {
    return (
      <Container className="py-12">
        <Skeleton className="h-8 w-56" />
        <div className="mt-8 grid gap-8 lg:grid-cols-[1.5fr_0.5fr]">
          <div className="space-y-4">
            <Skeleton className="h-40 w-full" />
            <Skeleton className="h-40 w-full" />
          </div>
          <Skeleton className="h-72 w-full" />
        </div>
      </Container>
    );
  }

  if (psychologistQuery.isError) {
    return (
      <Container className="py-14">
        <ErrorState
          title="Booking could not be loaded"
          description="The demo booking data failed to load. Please try again."
          onRetry={() => void psychologistQuery.refetch()}
        />
      </Container>
    );
  }

  if (!psychologist) {
    return (
      <Container className="py-16">
        <EmptyState
          title="We could not find that psychologist"
          description="The profile may have moved. Please choose someone from the directory."
          action={
            <Link to="/book" className={buttonClasses('primary', 'md')}>
              Choose a psychologist
            </Link>
          }
        />
      </Container>
    );
  }

  if (!psychologist.isActive) {
    return (
      <Container className="py-16">
        <EmptyState
          title={`${psychologist.name} is not accepting requests`}
          description="This profile is currently inactive. Please choose another psychologist or contact the clinic."
          action={
            <Link to="/book" className={buttonClasses('primary', 'md')}>
              Back to psychologists
            </Link>
          }
        />
      </Container>
    );
  }

  const offeredServices = (servicesQuery.data ?? []).filter((item) =>
    psychologist.serviceIds.includes(item.id),
  );

  const selectedSlotData = null;
  void selectedSlotData;

  const resetFlow = () => {
    setConfirmation(null);
    setStep(1);
    setServiceId('');
    setSelectedSlot('');
    setDetails(null);
    requestMutation.reset();
  };

  const handleServiceSelect = (id: string) => {
    setServiceId(id);
    setSelectedSlot('');
  };

  const handleSubmit = () => {
    if (!service || !selectedSlot || !details) return;
    requestMutation.mutate(
      {
        psychologistId: psychologist.id,
        serviceId: service.id,
        startsAt: selectedSlot,
        patient: {
          fullName: details.fullName,
          email: details.email,
          phone: details.phone,
        },
        logisticsNote: details.logisticsNote,
        existingPatientId: isPatient ? user?.id : undefined,
      },
      {
        onSuccess: (result) => {
          setConfirmation(result);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        },
      },
    );
  };

  if (confirmation && service) {
    return (
      <Container className="py-10 sm:py-14">
        <ConfirmationPanel
          appointment={confirmation.appointment}
          psychologist={psychologist}
          service={service}
          timezone={timezone}
          isSignedInPatient={isPatient}
          onBookAnother={resetFlow}
        />
      </Container>
    );
  }

  return (
    <div className="surface-wash min-h-[70vh]">
      <Container className="py-8 sm:py-10">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => navigate('/book')}
            className="inline-flex items-center gap-2 text-sm font-medium text-forest hover:underline hover:underline-offset-4"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
            All psychologists
          </button>
          <Badge tone="warning">Demo booking — nothing is sent to the clinic</Badge>
        </div>

        <h1 className="mb-6 text-2xl text-forest sm:text-3xl">
          Book an appointment with {psychologist.name}
        </h1>

        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-10">
          <div className="min-w-0 rounded-panel border border-border bg-paper/80 p-5 shadow-soft sm:p-7">
            <BookingStepper current={step} />

            {step === 1 ? (
              <ServiceStep
                services={offeredServices}
                selectedServiceId={serviceId}
                onSelectService={handleServiceSelect}
                onContinue={() => setStep(2)}
                onBack={() => navigate('/book')}
              />
            ) : null}

            {step === 2 ? (
              <DateTimeStep
                psychologistId={psychologist.id}
                serviceId={serviceId}
                dateKey={dateKey}
                todayKey={todayKey}
                selectedSlot={selectedSlot}
                timezone={timezone}
                onDateChange={(key) => {
                  setDateKey(key);
                  setSelectedSlot('');
                }}
                onSlotChange={setSelectedSlot}
                onContinue={() => setStep(3)}
                onBack={() => setStep(1)}
              />
            ) : null}

            {step === 3 ? (
              <DetailsStep
                form={form}
                isSignedInPatient={Boolean(isPatient && patientQuery.data)}
                onContinue={(values) => {
                  setDetails(values);
                  setStep(4);
                }}
                onBack={() => setStep(2)}
              />
            ) : null}

            {step === 4 && service && details ? (
              <ReviewStep
                psychologist={psychologist}
                service={service}
                slotStart={selectedSlot}
                slotEnd={slotEndFor(selectedSlot, service.durationMinutes)}
                timezone={timezone}
                details={details}
                submitting={requestMutation.isPending}
                errorMessage={requestMutation.isError ? toUserMessage(requestMutation.error) : undefined}
                onBack={() => setStep(3)}
                onSubmit={handleSubmit}
              />
            ) : null}
          </div>

          <aside className="min-w-0 space-y-4">
            <BookingSummary
              psychologist={psychologist}
              service={service}
              dateLabel={
                selectedSlot
                  ? formatDateLong(new Date(selectedSlot), timezone)
                  : serviceId
                    ? formatDateLong(clinicNoon(dateKey), timezone)
                    : undefined
              }
              timeLabel={selectedSlot ? formatTime(new Date(selectedSlot), timezone) : undefined}
              patientName={details?.fullName}
              city={clinicQuery.data?.city}
            />
            {step === 3 ? <PrivacyReassurance /> : null}
          </aside>
        </div>
      </Container>
    </div>
  );
}

function slotEndFor(startIso: string, durationMinutes: number): string {
  return new Date(new Date(startIso).getTime() + durationMinutes * 60_000).toISOString();
}
