import { Link } from 'react-router-dom';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { DemoDataNotice } from './Notices';
import { Wordmark } from './Wordmark';

const exploreLinks = [
  { label: 'About the clinic', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Our psychologists', to: '/psychologists' },
  { label: 'Contact & directions', to: '/contact' },
  { label: 'Book an appointment', to: '/book' },
];

const policyLinks = [
  { label: 'Privacy notice', to: '/policies/privacy' },
  { label: 'Terms of use', to: '/policies/terms' },
  { label: 'Cancellation policy', to: '/policies/cancellation' },
  { label: 'Emergency guidance', to: '/policies/emergency' },
];

export function PublicFooter() {
  return (
    <footer className="bg-forest-deep text-paper/80">
      <Container className="py-14 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Wordmark tone="dark" compact />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-paper/70">
              In-person psychology and counselling for adults, couples and young people. A calm,
              private clinic space to think things through with a qualified professional.
            </p>
            <div className="mt-6">
              <DemoDataNotice>
                Demo website — clinic details and people are fictional placeholders.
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
                    className="rounded transition-colors hover:text-paper hover:underline hover:underline-offset-4"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Clinic policies">
            <h2 className="text-sm font-semibold text-paper">Policies</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {policyLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="rounded transition-colors hover:text-paper hover:underline hover:underline-offset-4"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-sm font-semibold text-paper">Visit &amp; contact</h2>
            <ul className="mt-4 space-y-3.5 text-sm">
              <li className="flex gap-2.5">
                <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-sage" />
                <span>
                  Clinic address to be confirmed
                  <br />
                  Bengaluru 560001
                  <span className="mt-1 block text-xs text-paper/50">Placeholder address</span>
                </span>
              </li>
              <li className="flex gap-2.5">
                <Clock aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-sage" />
                <span>
                  Mon–Fri, 9:00 am – 7:00 pm
                  <br />
                  Sat, 9:00 am – 2:00 pm
                </span>
              </li>
              <li className="flex gap-2.5">
                <Phone aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-sage" />
                <span>
                  +91 00000 00000
                  <span className="mt-1 block text-xs text-paper/50">Placeholder number</span>
                </span>
              </li>
              <li className="flex gap-2.5">
                <Mail aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-sage" />
                <span className="break-all">hello@example-clinic.invalid</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 rounded-card border border-paper/15 bg-paper/5 p-4 text-sm leading-relaxed">
          <strong className="font-semibold text-paper">Not an emergency service.</strong> MindCare
          does not provide crisis support through this website. If you or someone else is in
          immediate danger, contact your local emergency number or go to the nearest emergency
          department.
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-paper/12 pt-6 text-xs text-paper/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} MindCare. Fictional demo content.</p>
          <p>
            No online payments. No medical advice. Built as a frontend demonstration with local
            demo data only.
          </p>
        </div>
      </Container>
    </footer>
  );
}
