import { Link } from 'react-router-dom';
import { Mail, MessageCircle, ShieldAlert, Video } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { contactConfig } from '@/config/contact';
import { DemoDataNotice } from './Notices';
import { Wordmark } from './Wordmark';

const exploreLinks = [
  { label: 'About MindCare', to: '/about' },
  { label: 'Emotional wellness support', to: '/services' },
  { label: 'Self-care resources', to: '/resources' },
  { label: 'Frequently asked questions', to: '/faq' },
  { label: 'Contact us', to: '/contact' },
];

const policyLinks = [
  { label: 'Privacy notice', to: '/policies/privacy' },
  { label: 'Terms of use', to: '/policies/terms' },
  { label: 'Cancellation & rescheduling', to: '/policies/cancellation' },
  { label: 'Emergency guidance', to: '/policies/emergency' },
];

export function PublicFooter() {
  return (
    <footer className="surface-forest border-t border-paper/10 bg-forest-deep text-paper/85">
      <Container className="py-14 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_0.9fr_0.9fr_1.15fr]">
          <div>
            <Wordmark tone="dark" compact />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-paper/75">
              Warm, non-clinical emotional wellness support through online conversations. A quiet
              space to pause, express yourself and feel understood.
            </p>
            <div className="mt-6">
              <DemoDataNotice>
                Review prototype: sample content, placeholder contact details and demo data only.
              </DemoDataNotice>
            </div>
          </div>

          <nav aria-label="Explore MindCare">
            <h2 className="text-sm font-semibold text-paper">Explore</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {exploreLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="focus-on-dark inline-flex min-h-[32px] items-center rounded transition-colors hover:text-paper hover:underline hover:underline-offset-4"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Policies and safety">
            <h2 className="text-sm font-semibold text-paper">Policies &amp; safety</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {policyLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="focus-on-dark inline-flex min-h-[32px] items-center rounded transition-colors hover:text-paper hover:underline hover:underline-offset-4"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-sm font-semibold text-paper">Ways to connect</h2>
            <ul className="mt-4 space-y-3.5 text-sm">
              <li className="flex gap-2.5">
                <MessageCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-sage" />
                <span>
                  WhatsApp
                  <span className="mt-0.5 block text-xs text-paper/70">
                    {contactConfig.whatsappNumber
                      ? contactConfig.whatsappNumber
                      : `${contactConfig.whatsappPlaceholder}: number to be confirmed`}
                  </span>
                </span>
              </li>
              <li className="flex gap-2.5">
                <Video aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-sage" />
                <span>
                  Google Meet
                  <span className="mt-0.5 block text-xs text-paper/70">
                    Link shared after a time is agreed
                  </span>
                </span>
              </li>
              <li className="flex gap-2.5">
                <Mail aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-sage" />
                <span className="break-all">
                  {contactConfig.email}
                  <span className="mt-0.5 block text-xs text-paper/70">Example address only</span>
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 rounded-card border border-paper/15 bg-paper/5 p-4 text-sm leading-relaxed">
          <div className="flex items-start gap-2.5">
            <ShieldAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-sand" />
            <p>
              <strong className="font-semibold text-paper">Not an emergency service.</strong>{' '}
              MindCare provides non-clinical emotional wellness support. It does not provide
              diagnosis, clinical treatment, psychiatric care or crisis support. If you or someone
              else is in immediate danger, contact your local emergency number or go to the nearest
              emergency department.
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-paper/12 pt-6 text-xs text-paper/65 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} MindCare. Sample review prototype.</p>
          <p>
            No real messages, meeting links, appointments or payments are created by this prototype.
          </p>
        </div>
      </Container>
    </footer>
  );
}
