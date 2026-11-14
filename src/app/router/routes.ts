import {
  Bell,
  CalendarClock,
  CalendarDays,
  CalendarRange,
  ClipboardList,
  Clock,
  LayoutDashboard,
  Settings,
  Star,
  Stethoscope,
  UserRound,
  Users,
  type LucideIcon,
} from 'lucide-react';

export interface NavItem {
  label: string;
  to: string;
  icon: LucideIcon;
  end?: boolean;
  description?: string;
}

export interface PublicNavItem {
  label: string;
  to: string;
  end?: boolean;
}

/** Single source of truth for public navigation. */
export const publicNav: ReadonlyArray<PublicNavItem> = [
  { label: 'Home', to: '/', end: true },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Psychologists', to: '/psychologists' },
  { label: 'Contact', to: '/contact' },
];

export const patientNav: ReadonlyArray<NavItem> = [
  {
    label: 'Overview',
    to: '/patient/dashboard',
    icon: LayoutDashboard,
    description: 'Your next appointment and quick actions',
  },
  {
    label: 'Appointments',
    to: '/patient/appointments',
    icon: CalendarDays,
    description: 'Upcoming and past appointments',
  },
  {
    label: 'Profile',
    to: '/patient/profile',
    icon: UserRound,
    description: 'Contact details and communication preference',
  },
  {
    label: 'Notifications',
    to: '/patient/notifications',
    icon: Bell,
    description: 'Clinic and appointment updates',
  },
];

export const psychologistNav: ReadonlyArray<NavItem> = [
  {
    label: "Today",
    to: '/psychologist/dashboard',
    icon: LayoutDashboard,
    description: 'Today’s schedule and upcoming visits',
  },
  {
    label: 'Schedule',
    to: '/psychologist/schedule',
    icon: CalendarRange,
    description: 'Agenda view across the week',
  },
  {
    label: 'Appointments',
    to: '/psychologist/appointments',
    icon: ClipboardList,
    description: 'Assigned appointments and statuses',
  },
  {
    label: 'Availability',
    to: '/psychologist/availability',
    icon: Clock,
    description: 'Working hours, breaks and leave',
  },
  {
    label: 'Public profile',
    to: '/psychologist/profile',
    icon: Stethoscope,
    description: 'The professional profile visitors see',
  },
];

export const adminNav: ReadonlyArray<NavItem> = [
  {
    label: 'Overview',
    to: '/admin/dashboard',
    icon: LayoutDashboard,
    description: 'Operational summary',
  },
  {
    label: 'Appointments',
    to: '/admin/appointments',
    icon: CalendarClock,
    description: 'Search, filter and update appointments',
  },
  {
    label: 'Psychologists',
    to: '/admin/psychologists',
    icon: Stethoscope,
    description: 'Professional profiles and status',
  },
  {
    label: 'Patients',
    to: '/admin/patients',
    icon: Users,
    description: 'Minimum operational contact details',
  },
  {
    label: 'Services',
    to: '/admin/services',
    icon: ClipboardList,
    description: 'Service catalogue, duration and fees',
  },
  {
    label: 'Availability',
    to: '/admin/availability',
    icon: CalendarClock,
    description: 'Clinic hours, leave and closures',
  },
  {
    label: 'Reviews',
    to: '/admin/reviews',
    icon: Star,
    description: 'Moderate optional sample reviews',
  },
  {
    label: 'Settings',
    to: '/admin/settings',
    icon: Settings,
    description: 'Clinic details and booking policy',
  },
];

/** Aliased for readability on the psychologist schedule item. */
export const portalNavByRole = {
  patient: patientNav,
  psychologist: psychologistNav,
  admin: adminNav,
} as const;

export function findNavItem(nav: ReadonlyArray<NavItem>, pathname: string): NavItem | undefined {
  return nav.find((item) => pathname === item.to || pathname.startsWith(`${item.to}/`));
}
