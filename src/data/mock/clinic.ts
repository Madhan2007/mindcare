import type { ClinicProfile } from '@/types/domain';

/**
 * Placeholder clinic profile.
 * Real clinic contact details have not been supplied by the owner, so every value here is
 * deliberately generic and flagged with `isPlaceholder`. Do not replace with guessed data.
 */
export const clinicProfile: ClinicProfile = {
  name: 'MindCare',
  descriptor: 'Psychology & Wellness Clinic',
  tagline: 'A safe space to understand yourself.',
  addressLines: ['Clinic address to be confirmed', '2nd floor, sample commercial building'],
  city: 'Bengaluru',
  postalCode: '560001',
  phone: '+91 00000 00000',
  email: 'hello@example-clinic.invalid',
  timezone: 'Asia/Kolkata',
  openingHours: [
    { days: 'Monday – Friday', hours: '9:00 am – 7:00 pm' },
    { days: 'Saturday', hours: '9:00 am – 2:00 pm' },
    { days: 'Sunday', hours: 'Closed' },
  ],
  confirmationPolicy: 'manual',
  cancellationNoticeHours: 24,
  paymentPolicy: 'Payment is arranged directly with the clinic. Online payment is not available yet.',
  isPlaceholder: true,
};

export const CLINIC_PHONE_DISPLAY = clinicProfile.phone;
