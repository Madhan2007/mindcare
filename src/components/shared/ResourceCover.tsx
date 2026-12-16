import { cn } from '@/lib/cn';
import type { Resource, ResourceCategoryId } from '@/data/content/resources';

const tones: Record<Resource['tone'], { base: string; shape: string; accent: string; fg: string }> = {
  sage: { base: 'bg-sage-light', shape: 'bg-forest/10', accent: 'bg-sage/45', fg: 'text-forest' },
  sand: { base: 'bg-sand-light', shape: 'bg-sand/55', accent: 'bg-sage/35', fg: 'text-forest' },
  forest: { base: 'bg-forest', shape: 'bg-paper/10', accent: 'bg-sand/35', fg: 'text-paper' },
  cream: { base: 'bg-cream-deep', shape: 'bg-forest/8', accent: 'bg-sand/40', fg: 'text-forest' },
};

function CategoryComposition({
  category,
  isDark,
}: {
  category: ResourceCategoryId;
  isDark: boolean;
}) {
  const strokeSoft = isDark ? 'rgb(255 252 246 / 0.28)' : 'rgb(48 72 59 / 0.24)';
  const fillSoft = isDark ? 'rgb(255 252 246 / 0.16)' : 'rgb(48 72 59 / 0.14)';
  const accentFill = isDark ? 'rgb(216 191 167 / 0.45)' : 'rgb(216 191 167 / 0.65)';
  const paperFill = isDark ? 'rgb(255 252 246 / 0.22)' : 'rgb(255 252 246 / 0.8)';

  if (category === 'articles') {
    return (
      <>
        <rect x="34" y="28" width="84" height="88" rx="14" fill={paperFill} stroke={strokeSoft} strokeWidth="1.5" />
        <path d="M50 50h50M50 64h40M50 78h46M50 92h28" stroke={strokeSoft} strokeWidth="3" strokeLinecap="round" />
        <circle cx="150" cy="54" r="24" fill={accentFill} />
        <path d="M126 106c12-18 32-24 52-14" stroke={strokeSoft} strokeWidth="2.5" strokeLinecap="round" />
      </>
    );
  }

  if (category === 'self-care-tips') {
    return (
      <>
        <circle cx="144" cy="48" r="24" fill={accentFill} />
        <circle cx="144" cy="48" r="12" fill={paperFill} />
        <path d="M58 118c0-36 18-60 48-68 4 32-14 58-48 68Z" fill={fillSoft} />
        <path d="M58 118c-5-28-20-46-44-52-1 26 14 46 44 52Z" fill={fillSoft} />
        <path d="M58 118V72" stroke={strokeSoft} strokeWidth="2.5" strokeLinecap="round" />
        <path d="M110 104h62" stroke={strokeSoft} strokeWidth="2" strokeLinecap="round" />
      </>
    );
  }

  if (category === 'activities') {
    return (
      <>
        <path d="M22 68c24-22 48-22 72 0s48 22 84-2" stroke={strokeSoft} strokeWidth="3" strokeLinecap="round" />
        <path d="M22 92c24-22 48-22 72 0s48 22 84-2" stroke={strokeSoft} strokeWidth="2" strokeLinecap="round" />
        <ellipse cx="64" cy="42" rx="22" ry="12" fill={accentFill} />
        <ellipse cx="136" cy="110" rx="26" ry="13" fill={paperFill} stroke={strokeSoft} strokeWidth="1.5" />
      </>
    );
  }

  // guides
  return (
    <>
      <path d="M48 116V58a34 34 0 0 1 68 0v58Z" fill={paperFill} stroke={strokeSoft} strokeWidth="1.5" />
      <circle cx="82" cy="58" r="11" fill={accentFill} />
      <path d="M68 82h28M68 94h20" stroke={strokeSoft} strokeWidth="2.5" strokeLinecap="round" />
      <rect x="132" y="34" width="38" height="72" rx="10" fill={fillSoft} />
      <path d="M142 50h18M142 62h14M142 74h18" stroke={strokeSoft} strokeWidth="2" strokeLinecap="round" />
    </>
  );
}

/** Category-aware abstract editorial cover art: no stock photography or clinical imagery. */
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
  const isDark = resource.tone === 'forest';

  return (
    <div
      aria-hidden="true"
      className={cn('relative overflow-hidden rounded-card', tone.base, className)}
    >
      <div
        className={cn(
          'absolute -top-8 -right-6 rounded-full',
          tone.shape,
          large ? 'size-44' : 'size-24',
        )}
      />
      <div
        className={cn(
          'absolute -bottom-10 -left-8 rounded-full',
          tone.accent,
          large ? 'size-52' : 'size-28',
        )}
      />
      <svg
        viewBox="0 0 200 140"
        className="relative h-full w-full transition-transform duration-base group-hover:scale-[1.03]"
        fill="none"
        focusable="false"
      >
        <CategoryComposition category={resource.category} isDark={isDark} />
      </svg>
    </div>
  );
}
