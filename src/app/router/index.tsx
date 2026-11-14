import { createBrowserRouter, Navigate, Outlet } from 'react-router-dom';
import { ScrollToTop } from '@/components/shared/ScrollToTop';
import { RequireRole } from '@/features/auth/RequireRole';
import {
  AdminLayout,
  PatientLayout,
  PsychologistLayout,
  PublicLayout,
} from '@/app/layouts';
import { HomePage } from '@/pages/public/HomePage';
import { AboutPage } from '@/pages/public/AboutPage';
import { ServicesPage } from '@/pages/public/ServicesPage';
import { PsychologistsPage } from '@/pages/public/PsychologistsPage';
import { PsychologistProfilePage } from '@/pages/public/PsychologistProfilePage';
import { BookingStartPage } from '@/pages/public/BookingStartPage';
import { BookingPage } from '@/pages/public/BookingPage';
import { ContactPage } from '@/pages/public/ContactPage';
import { LoginPage } from '@/pages/public/LoginPage';
import { RegisterPage } from '@/pages/public/RegisterPage';
import { PoliciesPage } from '@/pages/public/PoliciesPage';
import {
  AccessDeniedPage,
  NotFoundPage,
  RouteErrorPage,
} from '@/pages/public/ErrorPages';
import { PatientDashboardPage } from '@/pages/patient/PatientDashboardPage';
import { PatientAppointmentsPage } from '@/pages/patient/PatientAppointmentsPage';
import { PatientAppointmentDetailPage } from '@/pages/patient/PatientAppointmentDetailPage';
import { PatientProfilePage } from '@/pages/patient/PatientProfilePage';
import { PatientNotificationsPage } from '@/pages/patient/PatientNotificationsPage';
import { PsychologistDashboardPage } from '@/pages/psychologist/PsychologistDashboardPage';
import { PsychologistSchedulePage } from '@/pages/psychologist/PsychologistSchedulePage';
import { PsychologistAppointmentsPage } from '@/pages/psychologist/PsychologistAppointmentsPage';
import { PsychologistAvailabilityPage } from '@/pages/psychologist/PsychologistAvailabilityPage';
import { PsychologistProfilePage as PsychologistPublicProfileEditorPage } from '@/pages/psychologist/PsychologistProfilePage';
import { AdminDashboardPage } from '@/pages/admin/AdminDashboardPage';
import { AdminAppointmentsPage } from '@/pages/admin/AdminAppointmentsPage';
import { AdminPsychologistsPage } from '@/pages/admin/AdminPsychologistsPage';
import { AdminPatientsPage } from '@/pages/admin/AdminPatientsPage';
import { AdminServicesPage } from '@/pages/admin/AdminServicesPage';
import { AdminAvailabilityPage } from '@/pages/admin/AdminAvailabilityPage';
import { AdminReviewsPage } from '@/pages/admin/AdminReviewsPage';
import { AdminSettingsPage } from '@/pages/admin/AdminSettingsPage';

function RootLayout() {
  return (
    <>
      <ScrollToTop />
      <Outlet />
    </>
  );
}

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    errorElement: <RouteErrorPage />,
    children: [
      {
        element: <PublicLayout />,
        children: [
          { index: true, element: <HomePage /> },
          { path: 'about', element: <AboutPage /> },
          { path: 'services', element: <ServicesPage /> },
          { path: 'psychologists', element: <PsychologistsPage /> },
          { path: 'psychologists/:slug', element: <PsychologistProfilePage /> },
          { path: 'book', element: <BookingStartPage /> },
          { path: 'book/:psychologistId', element: <BookingPage /> },
          { path: 'contact', element: <ContactPage /> },
          { path: 'login', element: <LoginPage /> },
          { path: 'register', element: <RegisterPage /> },
          { path: 'policies/:policy', element: <PoliciesPage /> },
          { path: 'access-denied', element: <AccessDeniedPage /> },
          { path: '*', element: <NotFoundPage /> },
        ],
      },
      {
        element: <RequireRole allow={['patient']} />,
        children: [
          {
            element: <PatientLayout />,
            children: [
              { path: 'patient', element: <Navigate to="/patient/dashboard" replace /> },
              { path: 'patient/dashboard', element: <PatientDashboardPage /> },
              { path: 'patient/appointments', element: <PatientAppointmentsPage /> },
              {
                path: 'patient/appointments/:appointmentId',
                element: <PatientAppointmentDetailPage />,
              },
              { path: 'patient/profile', element: <PatientProfilePage /> },
              { path: 'patient/notifications', element: <PatientNotificationsPage /> },
            ],
          },
        ],
      },
      {
        element: <RequireRole allow={['psychologist']} />,
        children: [
          {
            element: <PsychologistLayout />,
            children: [
              {
                path: 'psychologist',
                element: <Navigate to="/psychologist/dashboard" replace />,
              },
              { path: 'psychologist/dashboard', element: <PsychologistDashboardPage /> },
              { path: 'psychologist/schedule', element: <PsychologistSchedulePage /> },
              {
                path: 'psychologist/appointments',
                element: <PsychologistAppointmentsPage />,
              },
              {
                path: 'psychologist/availability',
                element: <PsychologistAvailabilityPage />,
              },
              {
                path: 'psychologist/profile',
                element: <PsychologistPublicProfileEditorPage />,
              },
            ],
          },
        ],
      },
      {
        element: <RequireRole allow={['admin']} />,
        children: [
          {
            element: <AdminLayout />,
            children: [
              { path: 'admin', element: <Navigate to="/admin/dashboard" replace /> },
              { path: 'admin/dashboard', element: <AdminDashboardPage /> },
              { path: 'admin/appointments', element: <AdminAppointmentsPage /> },
              { path: 'admin/psychologists', element: <AdminPsychologistsPage /> },
              { path: 'admin/patients', element: <AdminPatientsPage /> },
              { path: 'admin/services', element: <AdminServicesPage /> },
              { path: 'admin/availability', element: <AdminAvailabilityPage /> },
              { path: 'admin/reviews', element: <AdminReviewsPage /> },
              { path: 'admin/settings', element: <AdminSettingsPage /> },
            ],
          },
        ],
      },
    ],
  },
]);
