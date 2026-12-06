import { Outlet } from 'react-router-dom';
import { PublicFooter } from '@/components/shared/PublicFooter';
import { PublicHeader } from '@/components/shared/PublicHeader';
import { DashboardShell } from '@/components/shared/DashboardShell';
import { adminNav, patientNav, psychologistNav } from '@/app/router/routes';

export function PublicLayout() {
  return (
    <div className="flex min-h-dvh flex-col bg-cream">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:rounded-control focus:bg-forest focus:px-4 focus:py-2 focus:text-paper"
      >
        Skip to content
      </a>
      <PublicHeader />
      <main id="main" className="flex-1" tabIndex={-1}>
        <Outlet />
      </main>
      <PublicFooter />
    </div>
  );
}

export function PatientLayout() {
  return (
    <DashboardShell nav={patientNav} areaLabel="Client portal" tone="patient">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:rounded-control focus:bg-forest focus:px-4 focus:py-2 focus:text-paper"
      >
        Skip to content
      </a>
      <Outlet />
    </DashboardShell>
  );
}

export function PsychologistLayout() {
  return (
    <DashboardShell nav={psychologistNav} areaLabel="Support team portal" tone="psychologist">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:rounded-control focus:bg-forest focus:px-4 focus:py-2 focus:text-paper"
      >
        Skip to content
      </a>
      <Outlet />
    </DashboardShell>
  );
}

export function AdminLayout() {
  return (
    <DashboardShell nav={adminNav} areaLabel="MindCare admin" tone="admin">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:rounded-control focus:bg-forest focus:px-4 focus:py-2 focus:text-paper"
      >
        Skip to content
      </a>
      <Outlet />
    </DashboardShell>
  );
}
