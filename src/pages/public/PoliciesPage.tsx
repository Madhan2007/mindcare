import { Link, useParams } from 'react-router-dom';
import { AlertTriangle, ArrowLeft, ShieldCheck } from 'lucide-react';
import { Badge, Card, Container, buttonClasses } from '@/components/ui';
import { PageHeader } from '@/components/ui/PageHeader';
import { EmergencyNotice } from '@/components/shared/Notices';
import { useDocumentTitle } from '@/features/appointments/utils';

interface PolicyDoc {
  title: string;
  eyebrow: string;
  intro: string;
  sections: ReadonlyArray<{ heading: string; body: ReadonlyArray<string> }>;
}

const policies: Record<string, PolicyDoc> = {
  privacy: {
    title: 'Privacy notice',
    eyebrow: 'Policy',
    intro:
      'This notice explains what the MindCare booking website collects and why. It is a demo template pending review by the clinic owner and a qualified privacy adviser.',
    sections: [
      {
        heading: 'What we collect',
        body: [
          'Your name, email address and phone number, the psychologist and service you choose, and the appointment time you request.',
          'An optional logistics note (for example accessibility needs or who is attending). Please do not include symptoms, diagnoses, trauma history or other clinical information in that field.',
          'No payment details are collected on this website.',
        ],
      },
      {
        heading: 'Why we collect it',
        body: [
          'To coordinate and confirm your in-person appointment, and to contact you if the clinic needs to change or cancel it.',
          'Essential appointment communication is separate from any optional clinic updates. Optional marketing consent is never pre-checked.',
        ],
      },
      {
        heading: 'How this demo stores data',
        body: [
          'In this frontend preview, demo requests are stored only in your browser’s local storage on this device. They are not sent to a clinic, server or third party.',
          'Clearing your browser storage removes the demo data permanently. The admin portal includes a reset action for demo records.',
        ],
      },
      {
        heading: 'Production commitments',
        body: [
          'When the backend launches, patient data will be held in Supabase PostgreSQL with row-level security so patients can read only their own records and psychologists only appointments assigned to them.',
          'Access will be logged, retention periods defined, and a breach response process documented before any real personal data is collected. Indian privacy obligations, including the Digital Personal Data Protection Act and rules in force at launch, must be reviewed by the clinic.',
        ],
      },
      {
        heading: 'Your choices',
        body: [
          'You may ask the clinic what information it holds about you, request corrections, or ask for deletion where the clinic is not legally required to retain it.',
          'Do not use this demo website for real personal or clinical information.',
        ],
      },
    ],
  },
  terms: {
    title: 'Terms of use',
    eyebrow: 'Policy',
    intro:
      'These terms describe the intended use of the MindCare website. They are a demo template and require review before launch.',
    sections: [
      {
        heading: 'What this website is',
        body: [
          'A clinic information and appointment-request service for one in-person psychology clinic.',
          'It is not a diagnostic tool, a treatment service, a crisis line or a substitute for professional assessment.',
        ],
      },
      {
        heading: 'Appointment requests',
        body: [
          'A submitted request is not a confirmed appointment. The clinic reviews requests according to its confirmation policy and confirms by email or phone.',
          'Availability shown on this website is advisory. The clinic may need to offer an alternative time.',
        ],
      },
      {
        heading: 'Acceptable use',
        body: [
          'Do not submit false information, another person’s details without their permission, or clinical information about a third party.',
          'Do not attempt to access another person’s portal, probe the service for vulnerabilities, or interfere with its operation.',
        ],
      },
      {
        heading: 'Demo status',
        body: [
          'This build is a frontend demonstration with fictional data. No real appointment, payment, email or SMS is created.',
          'Demo metrics, reviews and profiles are labelled and must not be treated as real clinic claims.',
        ],
      },
    ],
  },
  cancellation: {
    title: 'Cancellation & rescheduling',
    eyebrow: 'Policy',
    intro:
      'The clinic needs enough notice to offer a cancelled slot to someone else. The exact policy must be confirmed by the clinic before launch.',
    sections: [
      {
        heading: 'Demo policy used in this preview',
        body: [
          'Requests and confirmed appointments can be cancelled or rescheduled from the patient portal while more than 24 hours remain before the start time.',
          'Inside 24 hours, the portal will not offer self-service changes; you would need to contact the clinic directly.',
        ],
      },
      {
        heading: 'What happens when you cancel',
        body: [
          'The slot is released and the appointment status becomes “cancelled”. Cancelled appointments no longer block availability.',
          'The clinic’s final policy may include a late-cancellation or no-show fee. No fee is charged in this demo.',
        ],
      },
      {
        heading: 'Clinic-initiated changes',
        body: [
          'If the clinic needs to move an appointment, staff will contact you using the details on your booking and offer an alternative time.',
          'Changes made by clinic staff are recorded in the appointment history in the production system.',
        ],
      },
    ],
  },
  emergency: {
    title: 'Emergency guidance',
    eyebrow: 'Safety',
    intro:
      'MindCare is not an emergency service. This page is general guidance only and does not replace local emergency advice.',
    sections: [
      {
        heading: 'If there is immediate danger',
        body: [
          'Contact your local emergency number immediately, or go to the nearest emergency department.',
          'This website does not display crisis phone numbers because the clinic has not yet verified which local services to list. Number guidance varies by country; use the official emergency number for where you are.',
        ],
      },
      {
        heading: 'If you are worried about someone else',
        body: [
          'Stay with the person if it is safe to do so, and help them contact emergency services or a trusted professional.',
          'Do not wait for a website reply. MindCare does not monitor messages for crisis support.',
        ],
      },
      {
        heading: 'What MindCare can help with',
        body: [
          'Ongoing in-person counselling for concerns that are not immediately life-threatening.',
          'The clinic can discuss whether its services are appropriate, but it cannot provide crisis or emergency care through this website.',
        ],
      },
    ],
  },
};

export function PoliciesPage() {
  const { policy } = useParams<{ policy: string }>();
  const doc = policy ? policies[policy] : undefined;
  useDocumentTitle(doc ? doc.title : 'Policy');

  if (!doc) {
    return (
      <Container className="py-16">
        <Card padding="lg" className="mx-auto max-w-lg text-center">
          <AlertTriangle aria-hidden="true" className="mx-auto size-8 text-warning" />
          <h1 className="mt-4 text-2xl">Policy not found</h1>
          <p className="mt-2 text-sm text-muted">
            We could not find that policy. The privacy notice, terms and cancellation policy are
            linked in the footer.
          </p>
          <Link to="/" className={buttonClasses('primary', 'md', 'mt-6')}>
            Back to home
          </Link>
        </Card>
      </Container>
    );
  }

  return (
    <>
      <section className="surface-wash border-b border-border/70">
        <Container className="py-12 sm:py-16">
          <Link
            to="/"
            className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-forest hover:underline"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
            Back to MindCare
          </Link>
          <PageHeader eyebrow={doc.eyebrow} title={doc.title} description={doc.intro} />
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Badge tone="warning">Demo template — requires clinic and legal review</Badge>
            <span className="text-xs text-muted">Last updated: not yet published</span>
          </div>
        </Container>
      </section>

      <section className="py-12 sm:py-16">
        <Container size="prose">
          <div className="space-y-8">
            {doc.sections.map((section) => (
              <div key={section.heading}>
                <h2 className="text-2xl">{section.heading}</h2>
                <div className="mt-3 space-y-3 text-sm leading-relaxed text-ink/80">
                  {section.body.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {policy === 'emergency' ? (
            <div className="mt-10">
              <EmergencyNotice />
            </div>
          ) : null}

          <div className="mt-10 rounded-card border border-border bg-paper p-5">
            <div className="flex items-start gap-2.5">
              <ShieldCheck aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-sage" />
              <p className="text-sm leading-relaxed text-muted">
                This document is engineering placeholder copy for the MindCare demo. It must be
                reviewed and replaced by the clinic owner and qualified advisers before launch. It is
                not legal advice.
              </p>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
