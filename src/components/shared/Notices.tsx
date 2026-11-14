import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

export function EmergencyNotice({ className }: { className?: string }) {
  return (
    <div
      className={
        className ??
        'rounded-control border border-sand/60 bg-sand/10 px-4 py-3 text-sm leading-relaxed text-ink'
      }
    >
      <p>
        <strong className="font-semibold text-forest">This website is not an emergency service.</strong>{' '}
        If you or someone else is in immediate danger, contact your local emergency number or go to
        the nearest emergency department.{' '}
        <Link to="/policies/emergency" className="underline underline-offset-4 hover:text-forest">
          Emergency guidance
        </Link>
      </p>
    </div>
  );
}

export function DemoDataNotice({ children }: { children?: ReactNode }) {
  return (
    <p className="inline-flex items-start gap-2 rounded-full border border-sage/40 bg-sage-light/70 px-3 py-1.5 text-xs font-medium text-forest">
      <span aria-hidden="true" className="mt-1 size-1.5 shrink-0 rounded-full bg-sage" />
      {children ?? 'Demo data — fictional sample content for this frontend preview.'}
    </p>
  );
}
