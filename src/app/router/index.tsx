import { createBrowserRouter, Navigate } from 'react-router-dom';
import { lazy, type ComponentType } from 'react';
import { RequireRole } from '@/features/auth/RequireRole';
import {
  AdminLayout,
  PatientLayout,
  PsychologistLayout,
  PublicLayout,
} from '@/app/layouts';
import { RootLayout } from '@/app/router/RootLayout';
import {
  AccessDeniedPage,
  NotFoundPage,
  RouteErrorPage,
} from '@/pages/public/ErrorPages';

/**
 * Route-level code splitting: each page becomes its own chunk so the public entry bundle stays
 * small. Pages are named exports, so this helper maps the named export to a lazy default.
 */
function lazyPage(loader: () => Promise<Record<string, ComponentType>>, exportName: string) {
  return lazy(async () => {
    const module = await loader();
    const Page = module[exportName];
    if (!Page) throw new Error(`Missing page export "${exportName}"`);
    return { default: Page };
  });
}

const HomePage = lazyPage(() => import('@/pages/public/HomePage'), 'HomePage');
const AboutPage = lazyPage(() => import('@/pages/public/AboutPage'), 'AboutPage');
const ServicesPage = lazyPage(() => import('@/pages/public/ServicesPage'), 'ServicesPage');
const ResourcesPage = lazyPage(() => import('@/pages/public/ResourcesPage'), 'ResourcesPage');
const ResourceDetailPage = lazyPage(
  () => import('@/pages/public/ResourceDetailPage'),
  'ResourceDetailPage',
);
const FaqPage = lazyPage(() => import('@/pages/public/FaqPage'), 'FaqPage');
const RequestConversationPage = lazyPage(
  () => import('@/pages/public/RequestConversationPage'),
  'RequestConversationPage',
);
const ContactPage = lazyPage(() => import('@/pages/public/ContactPage'), 'ContactPage');
const LoginPage = lazyPage(() => import('@/pages/public/LoginPage'), 'LoginPage');
const RegisterPage = lazyPage(() => import('@/pages/public/RegisterPage'), 'RegisterPage');
const PoliciesPage = lazyPage(() => import('@/pages/public/PoliciesPage'), 'PoliciesPage');

const PatientDashboardPage = lazyPage(
  () => import('@/pages/patient/PatientDashboardPage'),
  'PatientDashboardPage',
);
const PatientAppointmentsPage = lazyPage(
  () => import('@/pages/patient/PatientAppointmentsPage'),
  'PatientAppointmentsPage',
);
const PatientAppointmentDetailPage = lazyPage(
  () => import('@/pages/patient/PatientAppointmentDetailPage'),
  'PatientAppointmentDetailPage',
);
const PatientProfilePage = lazyPage(
  () => import('@/pages/patient/PatientProfilePage'),
  'PatientProfilePage',
);
const PatientNotificationsPage = lazyPage(
  () => import('@/pages/patient/PatientNotificationsPage'),
  'PatientNotificationsPage',
);

const PsychologistDashboardPage = lazyPage(
  () => import('@/pages/psychologist/PsychologistDashboardPage'),
  'PsychologistDashboardPage',
);
const PsychologistSchedulePage = lazyPage(
  () => import('@/pages/psychologist/PsychologistSchedulePage'),
  'PsychologistSchedulePage',
);
const PsychologistAppointmentsPage = lazyPage(
  () => import('@/pages/psychologist/PsychologistAppointmentsPage'),
  'PsychologistAppointmentsPage',
);
const PsychologistAvailabilityPage = lazyPage(
  () => import('@/pages/psychologist/PsychologistAvailabilityPage'),
  'PsychologistAvailabilityPage',
);
const PsychologistPublicProfileEditorPage = lazyPage(
  () => import('@/pages/psychologist/PsychologistProfilePage'),
  'PsychologistProfilePage',
);

const AdminDashboardPage = lazyPage(
  () => import('@/pages/admin/AdminDashboardPage'),
  'AdminDashboardPage',
);
const AdminAppointmentsPage = lazyPage(
  () => import('@/pages/admin/AdminAppointmentsPage'),
  'AdminAppointmentsPage',
);
const AdminPsychologistsPage = lazyPage(
  () => import('@/pages/admin/AdminPsychologistsPage'),
  'AdminPsychologistsPage',
);
const AdminPatientsPage = lazyPage(
  () => import('@/pages/admin/AdminPatientsPage'),
  'AdminPatientsPage',
);
const AdminServicesPage = lazyPage(
  () => import('@/pages/admin/AdminServicesPage'),
  'AdminServicesPage',
);
const AdminAvailabilityPage = lazyPage(
  () => import('@/pages/admin/AdminAvailabilityPage'),
  'AdminAvailabilityPage',
);
const AdminReviewsPage = lazyPage(
  () => import('@/pages/admin/AdminReviewsPage'),
  'AdminReviewsPage',
);
const AdminSettingsPage = lazyPage(
  () => import('@/pages/admin/AdminSettingsPage'),
  'AdminSettingsPage',
);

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
          { path: 'resources', element: <ResourcesPage /> },
          { path: 'resources/:slug', element: <ResourceDetailPage /> },
          { path: 'faq', element: <FaqPage /> },
          { path: 'book', element: <RequestConversationPage /> },
          { path: 'book/:psychologistId', element: <Navigate to="/book" replace /> },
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
