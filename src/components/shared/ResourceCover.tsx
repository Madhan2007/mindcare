import { cn } from '@/lib/cn';
import type { Resource } from '@/data/content/resources';

const tones: Record<Resource['tone'], { base: string; shape: string; accent: string }> = {
  sage: { base: 'bg-sage-light', shape: 'bg-forest/10', accent: 'bg-sage/45' },
  sand: { base: 'bg-sand-light', shape: 'bg-sand/50', accent: 'bg-sage/35' },
  forest: { base: 'bg-forest', shape: 'bg-paper/10', accent: 'bg-sand/40' },
  cream: { base: 'bg-cream-deep', shape: 'bg-forest/8', accent: 'bg-sand/40' },
};

/** Abstract editorial cover art — no stock photography or clinical imagery. */
export function ResourceCover({
  resource,
  className,
  large = false,
}: {
  resource: Pick<Resource, 'tone' | 'category'>;
  className?: string;
  large?: boolean;
}) {
  const tone = tones[resource.tone];
  return (
    <div
      aria-hidden="true"
      className={cn('relative overflow-hidden rounded-card', tone.base, className)}
    >
      <div className={cn('absolute -top-8 -right-6 rounded-full', tone.shape, large ? 'size-44' : 'size-24')} />
      <div
        className={cn(
          'absolute -bottom-10 -left-8 rounded-full',
          tone.accent,
          large ? 'size-52' : 'size-28',
        )}
      />
      <svg
        viewBox="0 0 200 140"
        className="relative h-full w-full"
        fill="none"
        focusable="false"
      >
        <path
          d="M52 118c0-34 18-58 46-66 3 30-14 56-46 66Z"
          fill="currentColor"
          className="text-forest/25"
        />
        <path
          d="M52 118c-4-28-20-46-44-52-1 26 14 46 44 52Z"
          fill="currentColor"
          className="text-forest/15"
        />
        <path
          d="M52 118V74"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          className="text-forest/35"
        />
        <rect
          x="104"
          y="42"
          width="68"
          height="30"
          rx="15"
          fill="currentColor"
          className="text-paper/70"
        />
        <path
          d="M118 72v14l14-14"
          fill="currentColor"
          className="text-paper/70"
        />
        <rect x="116" y="52" width="38" height="4" rx="2" fill="currentColor" className="text-forest/25" />
        <rect x="116" y="61" width="24" height="4" rx="2" fill="currentColor" className="text-forest/20" />
        <circle cx="150" cy="98" r="18" fill="currentColor" className="text-sand/50" />
        <path
          d="M118 108h52"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          className="text-forest/22"
        />
      </svg>
    </div>
  );
}
