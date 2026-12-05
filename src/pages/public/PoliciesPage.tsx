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
      'This notice explains what the MindCare website collects and why. It is a review-prototype template pending confirmation by the service owner and a qualified privacy adviser.',
    sections: [
      {
        heading: 'What we collect',
        body: [
          'Your name, email address, an optional phone number, your preferred way to be contacted, and an optional short note.',
          'Please do not include symptoms, diagnoses, trauma history, medication details or other sensitive information in that note. We only need enough information to reply and arrange a conversation.',
          'No payment details are collected on this website, and no clinical records are created.',
        ],
      },
      {
        heading: 'Why we collect it',
        body: [
          'To reply to your enquiry and, if you choose, to arrange an online conversation over WhatsApp or Google Meet.',
          'Essential conversation-related communication is separate from any optional updates. Optional consent is never pre-checked.',
        ],
      },
      {
        heading: 'How this prototype stores data',
        body: [
          'Demo requests are stored only in your browser’s local storage on this device. They are not sent to MindCare, a server or a third party.',
          'No WhatsApp message, email, Google Meet link, appointment or payment is created. Clearing your browser storage removes the demo data permanently.',
        ],
      },
      {
        heading: 'Messaging and meeting tools',
        body: [
          'When a live service is connected, WhatsApp and Google Meet are third-party platforms with their own privacy terms. MindCare would share meeting details only after a time is agreed and would keep messages discreet.',
          'Please do not use WhatsApp for urgent or crisis contact. MindCare does not monitor messages for emergencies.',
        ],
      },
      {
        heading: 'Production commitments',
        body: [
          'Before any real personal data is collected, access controls, retention periods, a breach response process and the applicable Indian privacy obligations (including the Digital Personal Data Protection Act and rules in force at launch) must be reviewed by the service owner and qualified advisers.',
          'In production, clients would be able to read only their own records, and support-team members only the conversations assigned to them.',
        ],
      },
      {
        heading: 'Your choices',
        body: [
          'You may ask what information is held about you, request corrections, or ask for deletion where there is no legal requirement to retain it.',
          'Do not use this prototype for real personal or clinical information.',
        ],
      },
    ],
  },
  terms: {
    title: 'Terms of use',
    eyebrow: 'Policy',
    intro:
      'These terms describe the intended use of the MindCare website. They are a review-prototype template and require confirmation before launch.',
    sections: [
      {
        heading: 'What this website is',
        body: [
          'An information and enquiry service for MindCare, a non-clinical emotional and mental wellness support service delivered online through WhatsApp and Google Meet.',
          'It is not a diagnostic tool, clinical treatment service, psychiatric service, crisis line or substitute for professional mental healthcare.',
        ],
      },
      {
        heading: 'Enquiries and conversations',
        body: [
          'A submitted enquiry is not a confirmed conversation. Any time, format or arrangement would be agreed directly with you first.',
          'Google Meet details are shared only after a time is agreed. This website does not create meeting links or schedule meetings on its own.',
        ],
      },
      {
        heading: 'Your responsibilities',
        body: [
          'Do not submit false information, another person’s details without their permission, or clinical information about a third party.',
          'Do not attempt to access another person’s portal, probe the service for vulnerabilities, or interfere with its operation.',
        ],
      },
      {
        heading: 'Scope and limitations',
        body: [
          'MindCare does not provide diagnosis, psychological assessment, psychiatric care, medication advice or clinical psychotherapy unless a separately verified and authorised service is agreed and described in writing.',
          'Provider qualifications, consultation length and any future fees are not confirmed in this prototype and must not be inferred from sample content.',
        ],
      },
      {
        heading: 'Demo status',
        body: [
          'This build is a frontend demonstration with fictional data. No real message, meeting link, appointment or payment is created.',
          'Sample resources, demo metrics and profiles are labelled and must not be treated as real service claims.',
        ],
      },
    ],
  },
  cancellation: {
    title: 'Cancellation & rescheduling',
    eyebrow: 'Policy',
    intro:
      'MindCare has not yet confirmed a live cancellation policy. This page describes the demo behaviour only and must be replaced before launch.',
    sections: [
      {
        heading: 'Demo behaviour in this preview',
        body: [
          'Conversation records in the demo portal can be cancelled or rescheduled while more than 24 hours remain before the start time.',
          'Inside 24 hours, the portal will not offer self-service changes. In a live service, you would contact MindCare directly.',
        ],
      },
      {
        heading: 'What happens when you cancel',
        body: [
          'The demo record status becomes “cancelled” and the time no longer blocks demo availability.',
          'Any real notice period, late-cancellation or no-show policy must be confirmed by the service owner. No fee is charged in this prototype.',
        ],
      },
      {
        heading: 'Changes to an arranged time',
        body: [
          'If a time needs to move, the team would contact you using the details you provided and offer an alternative.',
          'If you have not received a reply, please do not assume a conversation is confirmed.',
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
          'This website does not display crisis phone numbers because MindCare has not yet verified which local services to list. Number guidance varies by country; use the official emergency number for where you are.',
        ],
      },
      {
        heading: 'If you are worried about someone else',
        body: [
          'Stay with the person if it is safe to do so, and help them contact emergency services or a trusted professional.',
          'Do not wait for a website, WhatsApp or email reply. MindCare does not monitor messages for crisis support.',
        ],
      },
      {
        heading: 'What MindCare can help with',
        body: [
          'Non-clinical emotional wellness conversations for concerns that are not immediately life-threatening.',
          'MindCare can discuss whether its support is appropriate, but it cannot provide crisis or emergency care.',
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
