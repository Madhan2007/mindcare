import { Link } from 'react-router-dom';
import { ArrowRight, BadgeCheck, Languages } from 'lucide-react';
import type { Psychologist } from '@/types/domain';
import { Avatar, Badge, Card, buttonClasses } from '@/components/ui';

export function PsychologistCard({ psychologist }: { psychologist: Psychologist }) {
  return (
    <Card as="article" padding="lg" className="flex h-full flex-col gap-5">
      <div className="flex items-start gap-4">
        <Avatar name={psychologist.name} tone={psychologist.avatarTone} size="lg" />
        <div className="min-w-0">
          <h3 className="text-xl leading-snug">
            <Link
              to={`/psychologists/${psychologist.slug}`}
              className="transition-colors hover:text-forest-deep"
            >
              {psychologist.name}
            </Link>
          </h3>
          <p className="mt-0.5 text-sm text-muted">{psychologist.professionalTitle}</p>
          <Badge tone="sage" className="mt-2">
            <BadgeCheck aria-hidden="true" className="size-3" />
            Demo profile
          </Badge>
        </div>
      </div>

      <p className="text-sm leading-relaxed text-ink/80">{psychologist.headline}</p>

      <ul className="flex flex-wrap gap-1.5" aria-label="Specialities">
        {psychologist.specialties.map((specialty) => (
          <li key={specialty}>
            <Badge tone="neutral">{specialty}</Badge>
          </li>
        ))}
      </ul>

      <dl className="grid grid-cols-1 gap-3 border-t border-border/80 pt-4 text-xs sm:grid-cols-2">
        <div>
          <dt className="font-semibold tracking-wide text-muted uppercase">Languages</dt>
          <dd className="mt-1 flex items-start gap-1.5 text-ink/80">
            <Languages aria-hidden="true" className="mt-0.5 size-3.5 shrink-0 text-sage" />
            {psychologist.languages.join(', ')}
          </dd>
        </div>
        <div>
          <dt className="font-semibold tracking-wide text-muted uppercase">Experience</dt>
          <dd className="mt-1 text-ink/80">{psychologist.yearsExperience} years (demo)</dd>
        </div>
      </dl>

      <div className="mt-auto flex flex-wrap gap-2 pt-1">
        <Link
          to={`/psychologists/${psychologist.slug}`}
          className={buttonClasses('secondary', 'sm', 'flex-1')}
        >
          View profile
        </Link>
        <Link to={`/book/${psychologist.id}`} className={buttonClasses('primary', 'sm', 'flex-1')}>
          Book visit
          <ArrowRight aria-hidden="true" className="size-3.5" />
        </Link>
      </div>
    </Card>
  );
}
