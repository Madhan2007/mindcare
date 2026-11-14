import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Mail, MapPin, Navigation, Phone } from 'lucide-react';
import {
  Badge,
  Card,
  Container,
  Section,
  SectionHeading,
  buttonClasses,
} from '@/components/ui';
import { PageHeader } from '@/components/ui/PageHeader';
import { EmergencyNotice, DemoDataNotice } from '@/components/shared/Notices';
import { useClinic } from '@/features/admin/hooks';
import { useDocumentTitle } from '@/features/appointments/utils';
import { LoadingPanel } from '@/components/ui/states';

export function ContactPage() {
  useDocumentTitle('Contact & directions');
  const clinicQuery = useClinic();

  return (
    <>
      <section className="surface-wash border-b border-border/70">
        <Container className="py-12 sm:py-16">
          <PageHeader
            eyebrow="Contact"
            title="Talk to the clinic before you book."
            description="If you have a question about services, psychologists or what a first visit involves, the clinic is the right place to ask. Contact details below are placeholders in this preview."
          />
          <div className="mt-6">
            <DemoDataNotice>
              Demo contact details — the clinic owner must supply the real address, phone and email
              before launch.
            </DemoDataNotice>
          </div>
        </Container>
      </section>

      <Section tone="cream" className="py-12 sm:py-16">
        <Container>
          {clinicQuery.isPending ? (
            <LoadingPanel label="Loading clinic details" />
          ) : (
            <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:gap-12">
              <div className="space-y-5">
                <Card padding="lg">
                  <h2 className="text-2xl">Clinic details</h2>
                  <ul className="mt-5 space-y-5 text-sm">
                    <li className="flex gap-3">
                      <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full bg-sage-light text-forest">
                        <MapPin aria-hidden="true" className="size-4" />
                      </span>
                      <div>
                        <p className="font-semibold text-forest">Address</p>
                        <p className="mt-1 text-muted">
                          Clinic address to be confirmed
                          <br />
                          2nd floor, sample commercial building
                          <br />
                          {clinicQuery.data?.city} {clinicQuery.data?.postalCode}
                        </p>
                        <Badge tone="warning" className="mt-2">
                          Placeholder address
                        </Badge>
                      </div>
                    </li>
                    <li className="flex gap-3">
                      <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full bg-sage-light text-forest">
                        <Phone aria-hidden="true" className="size-4" />
                      </span>
                      <div>
                        <p className="font-semibold text-forest">Phone</p>
                        <p className="mt-1 text-muted">{clinicQuery.data?.phone}</p>
                        <p className="mt-1 text-xs text-muted">
                          Placeholder number. Calling is not possible in this demo.
                        </p>
                      </div>
                    </li>
                    <li className="flex gap-3">
                      <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full bg-sage-light text-forest">
                        <Mail aria-hidden="true" className="size-4" />
                      </span>
                      <div>
                        <p className="font-semibold text-forest">Email</p>
                        <p className="mt-1 break-all text-muted">{clinicQuery.data?.email}</p>
                        <p className="mt-1 text-xs text-muted">
                          Example address only — messages are not received.
                        </p>
                      </div>
                    </li>
                    <li className="flex gap-3">
                      <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full bg-sage-light text-forest">
                        <Clock aria-hidden="true" className="size-4" />
                      </span>
                      <div>
                        <p className="font-semibold text-forest">Opening hours</p>
                        <ul className="mt-1 space-y-0.5 text-muted">
                          {(clinicQuery.data?.openingHours ?? []).map((entry) => (
                            <li key={entry.days}>
                              {entry.days}: {entry.hours}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </li>
                  </ul>
                </Card>

                <EmergencyNotice />
              </div>

              <div className="space-y-5">
                <Card padding="none" className="overflow-hidden">
                  <div
                    aria-hidden="true"
                    className="relative h-64 bg-sage-light sm:h-72"
                    style={{
                      backgroundImage:
                        'linear-gradient(0deg, rgba(36,72,63,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(36,72,63,0.06) 1px, transparent 1px)',
                      backgroundSize: '36px 36px',
                    }}
                  >
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-center">
                      <span className="flex size-12 items-center justify-center rounded-full bg-paper text-forest shadow-soft">
                        <MapPin aria-hidden="true" className="size-6" />
                      </span>
                      <p className="max-w-xs text-sm leading-snug text-forest/80">
                        Map placeholder — an embedded map will be added once the clinic address is
                        confirmed.
                      </p>
                    </div>
                  </div>
                  <div className="p-5">
                    <div className="flex items-start gap-3">
                      <Navigation aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-sage" />
                      <div>
                        <h2 className="text-lg">Getting here</h2>
                        <p className="mt-1 text-sm leading-relaxed text-muted">
                          Directions, parking and accessibility notes will be published once
                          supplied by the clinic. Please ask about step-free access when you contact
                          the clinic — we do not want you to guess.
                        </p>
                      </div>
                    </div>
                  </div>
                </Card>

                <Card tone="sage" padding="lg">
                  <h2 className="text-xl">Prefer to book directly?</h2>
                  <p className="mt-2 text-sm leading-relaxed text-ink/80">
                    You can choose a psychologist and request a time online. You will review every
                    detail before anything is submitted.
                  </p>
                  <Link to="/book" className={buttonClasses('primary', 'md', 'mt-4')}>
                    Start a booking request
                    <ArrowRight aria-hidden="true" className="size-4" />
                  </Link>
                  <p className="mt-3 text-xs text-muted">
                    This demo saves requests in your browser only. To reach a real clinic, use the
                    phone number above once confirmed.
                  </p>
                </Card>
              </div>
            </div>
          )}
        </Container>
      </Section>

      <Section tone="paper">
        <Container>
          <SectionHeading
            eyebrow="Questions worth asking"
            title="“I’m not sure this is for me.”"
            description="That is a reasonable place to start. A first consultation exists precisely so you can ask that question in person, with no obligation to continue."
            action={
              <Link to="/book" className={buttonClasses('secondary', 'md')}>
                Book a first conversation
              </Link>
            }
          />
        </Container>
      </Section>
    </>
  );
}
