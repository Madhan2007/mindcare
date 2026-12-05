import { useMemo, useState } from 'react';
import { Search, Users } from 'lucide-react';
import {
  Card,
  DataTable,
  EmptyState,
  ErrorState,
  LoadingPanel,
  controlClasses,
  type Column,
} from '@/components/ui';
import { PageHeader } from '@/components/ui/PageHeader';
import { usePatients, useClinic } from '@/features/admin/hooks';
import { useAllAppointments } from '@/features/appointments/hooks';
import { useDocumentTitle } from '@/features/appointments/utils';
import type { PatientProfile } from '@/types/domain';
import { formatDateLong } from '@/lib/datetime';
import { cn } from '@/lib/cn';

const preferenceLabels: Record<PatientProfile['communicationPreference'], string> = {
  email: 'Email',
  whatsapp: 'WhatsApp',
  'google-meet': 'Google Meet',
  phone: 'Phone call',
};

export function AdminPatientsPage() {
  useDocumentTitle('Clients');
  const patientsQuery = usePatients();
  const appointmentsQuery = useAllAppointments();
  const clinicQuery = useClinic();
  const [query, setQuery] = useState('');

  const timezone = clinicQuery.data?.timezone ?? 'Asia/Kolkata';
  const patients = patientsQuery.data ?? [];

  const appointmentCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const appointment of appointmentsQuery.data ?? []) {
      counts.set(appointment.patientId, (counts.get(appointment.patientId) ?? 0) + 1);
    }
    return counts;
  }, [appointmentsQuery.data]);

  const filtered = patients.filter((patient) => {
    if (!query.trim()) return true;
    const haystack = `${patient.fullName} ${patient.email} ${patient.phone}`.toLowerCase();
    return haystack.includes(query.trim().toLowerCase());
  });

  const columns: ReadonlyArray<Column<PatientProfile>> = [
    {
      key: 'name',
      header: 'Patient',
      render: (patient) => (
        <div>
          <p className="font-medium text-forest">{patient.fullName}</p>
          <p className="text-xs text-muted">Since {formatDateLong(new Date(patient.createdAt), timezone)}</p>
        </div>
      ),
    },
    {
      key: 'contact',
      header: 'Contact',
      render: (patient) => (
        <div>
          <p className="text-sm">{patient.email}</p>
          <p className="text-xs text-muted">{patient.phone}</p>
        </div>
      ),
    },
    {
      key: 'preference',
      header: 'Prefers',
      render: (patient) => (
        <span className="text-sm">{preferenceLabels[patient.communicationPreference]}</span>
      ),
    },
    {
      key: 'appointments',
      header: 'Appointments',
      render: (patient) => (
        <span className="text-sm">{appointmentCounts.get(patient.id) ?? 0}</span>
      ),
    },
  ];

  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="MindCare admin"
        title="Clients"
        description="The minimum contact information needed for MindCare operations. No symptoms, history or clinical notes are stored in this demo."
        className="border-0 pb-0"
      />

      <Card padding="md">
        <div className="max-w-md">
          <label htmlFor="patient-search" className="mb-1.5 block text-sm font-medium text-forest">
            Search patients
          </label>
          <div className="relative">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted"
            />
            <input
              id="patient-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Name, email or phone"
              className={cn(controlClasses, 'h-12 pl-9')}
            />
          </div>
        </div>
        <p className="mt-2 text-xs text-muted">
          Showing {filtered.length} of {patients.length} demo patient records. Appointments are
          counted from the seeded demo data.
        </p>
      </Card>

      {patientsQuery.isPending ? (
        <LoadingPanel label="Loading clients" />
      ) : patientsQuery.isError ? (
        <ErrorState
          title="Clients could not be loaded"
          description="The demo client store failed to load. Please retry."
          onRetry={() => void patientsQuery.refetch()}
        />
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={<Users aria-hidden="true" className="size-6" />}
          title="No clients match"
          description="Demo clients are created when someone submits a request in this browser."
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
          getRowKey={(patient) => patient.id}
          caption="Patient contact records"
        />
      )}

      <p className="rounded-control border border-border bg-paper px-4 py-3 text-xs leading-relaxed text-muted">
        A patient can only read their own record in the patient portal. Admin access must be limited
        to authorised clinic staff and enforced with database row-level security in production.
      </p>
    </div>
  );
}
