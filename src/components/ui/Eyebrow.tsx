import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

export interface EyebrowProps {
  children: ReactNode;
  tone?: 'default' | 'forest';
  className?: string;
}

/**
 * Shared editorial section eyebrow with a hairline rule motif.
 * Uses `sage-deep` on light surfaces and `sand` on dark forest surfaces for WCAG AA contrast.
 */
export function Eyebrow({ children, tone = 'default', className }: EyebrowProps) {
  return (
    <p
      className={cn(
        'eyebrow',
        tone === 'forest' ? 'text-sand' : 'text-sage-deep',
        className,
      )}
    >
      {children}
    </p>
  );
}
