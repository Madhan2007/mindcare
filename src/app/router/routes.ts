import {
  Bell,
  CalendarClock,
  CalendarDays,
  CalendarRange,
  ClipboardList,
  Clock,
  LayoutDashboard,
  MessageCircle,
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
  /** Optional section group heading this item belongs to (e.g. "Work", "Settings"). */
  group?: string;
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
  { label: 'Support', to: '/services' },
  { label: 'Resources', to: '/resources' },
  { label: 'FAQ', to: '/faq' },
  { label: 'Contact', to: '/contact' },
];

export const patientNav: ReadonlyArray<NavItem> = [
  {
    label: 'Overview',
    to: '/patient/dashboard',
    icon: LayoutDashboard,
    description: 'Your next conversation and quick actions',
  },
  {
    label: 'Conversations',
    to: '/patient/appointments',
    icon: CalendarDays,
    description: 'Upcoming and past demo conversations',
  },
  {
    label: 'Profile',
    to: '/patient/profile',
    icon: UserRound,
    description: 'Contact details and communication preference',
  },
  {
    label: 'Updates',
    to: '/patient/notifications',
    icon: Bell,
    description: 'Demo MindCare updates',
  },
];

export const psychologistNav: ReadonlyArray<NavItem> = [
  {
    label: 'Today',
    to: '/psychologist/dashboard',
    icon: LayoutDashboard,
    description: 'Today’s demo schedule and upcoming conversations',
  },
  {
    label: 'Schedule',
    to: '/psychologist/schedule',
    icon: CalendarRange,
    description: 'Agenda view across the week',
  },
  {
    label: 'Conversations',
    to: '/psychologist/appointments',
    icon: MessageCircle,
    description: 'Assigned demo conversations and statuses',
  },
  {
    label: 'Availability',
    to: '/psychologist/availability',
    icon: Clock,
    description: 'Working hours, breaks and leave',
  },
  {
    label: 'Team profile',
    to: '/psychologist/profile',
    icon: Stethoscope,
    description: 'The internal demo profile for this team member',
  },
];

export const adminNav: ReadonlyArray<NavItem> = [
  {
    label: 'Overview',
    to: '/admin/dashboard',
    icon: LayoutDashboard,
    description: 'Operational summary',
    group: 'Operations',
  },
  {
    label: 'Conversations',
    to: '/admin/appointments',
    icon: CalendarClock,
    description: 'Search, filter and update demo requests',
    group: 'Operations',
  },
  {
    label: 'Support team',
    to: '/admin/psychologists',
    icon: Stethoscope,
    description: 'Dashboard profiles and status',
    group: 'Team',
  },
  {
    label: 'Clients',
    to: '/admin/patients',
    icon: Users,
    description: 'Minimum operational contact details',
    group: 'Team',
  },
  {
    label: 'Support formats',
    to: '/admin/services',
    icon: ClipboardList,
    description: 'Conversation formats and enquiry display',
    group: 'Catalogue',
  },
  {
    label: 'Availability',
    to: '/admin/availability',
    icon: CalendarClock,
    description: 'Working hours, leave and closures',
    group: 'Catalogue',
  },
  {
    label: 'Reviews',
    to: '/admin/reviews',
    icon: Star,
    description: 'Moderate optional sample reviews',
    group: 'Catalogue',
  },
  {
    label: 'Settings',
    to: '/admin/settings',
    icon: Settings,
    description: 'MindCare details and booking policy',
    group: 'Settings',
  },
];

export const portalNavByRole = {
  patient: patientNav,
  psychologist: psychologistNav,
  admin: adminNav,
} as const;

export function findNavItem(nav: ReadonlyArray<NavItem>, pathname: string): NavItem | undefined {
  return nav.find((item) => pathname === item.to || pathname.startsWith(`${item.to}/`));
}
