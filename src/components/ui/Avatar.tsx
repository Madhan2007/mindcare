import { cn } from '@/lib/cn';

const toneClasses = {
  sage: 'bg-sage-light text-forest ring-sage/30',
  sand: 'bg-sand/30 text-forest ring-sand/50',
  forest: 'bg-forest text-paper ring-forest/20',
  clay: 'bg-[#EADFD6] text-[#6B4A3A] ring-[#D9BFA6]/60',
} as const;

const sizeClasses = {
  sm: 'size-10 text-sm',
  md: 'size-14 text-base',
  lg: 'size-20 text-xl',
  xl: 'size-28 text-3xl',
} as const;

export function initialsFromName(name: string): string {
  return name
    .replace(/^Dr\.?\s+/i, '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('');
}

interface AvatarProps {
  name: string;
  tone?: keyof typeof toneClasses;
  size?: keyof typeof sizeClasses;
  className?: string;
}

/**
 * Deliberately abstract initials avatar: demo profiles must not use invented portraits of
 * real people. The accessible name comes from the surrounding content.
 */
export function Avatar({ name, tone = 'sage', size = 'md', className }: AvatarProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'inline-flex shrink-0 items-center justify-center rounded-full font-display ring-1 ring-inset',
        toneClasses[tone],
        sizeClasses[size],
        className,
      )}
    >
      {initialsFromName(name)}
    </span>
  );
}
