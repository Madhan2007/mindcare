import type { ReactNode } from 'react';
import { m } from 'motion/react';
import { cn } from '@/lib/cn';

export type RevealVariant = 'fade' | 'rise' | 'none';

interface RevealProps {
  children: ReactNode;
  className?: string;
  variant?: RevealVariant;
  threshold?: number;
  once?: boolean;
  delay?: number;
  disabled?: boolean;
}

/**
 * Reveals its children as they enter the viewport using Motion's `m.div`
 * (`LazyMotion` + `domAnimation`). Content remains visible by default and renders
 * as a plain `<div>` when `prefers-reduced-motion: reduce` is active.
 *
 * Do not place directly inside a multi-column CSS Grid/Flex parent wrapping
 * multiple sibling items—either wrap the grid itself or wrap each grid item.
 */
export function Reveal({
  children,
  className,
  variant = 'rise',
  threshold = 0.08,
  once = true,
  delay = 0,
  disabled = false,
}: RevealProps) {
  const reduceMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduceMotion || disabled || variant === 'none') {
    return <div className={className}>{children}</div>;
  }

  const yOffset = variant === 'rise' ? 16 : 0;
  return (
    <m.div
      initial={{ opacity: 0.92, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ amount: threshold, once }}
      transition={{ duration: 0.52, delay, ease: [0.22, 0.61, 0.36, 1] }}
      className={cn(className)}
    >
      {children}
    </m.div>
  );
}

export default Reveal;
