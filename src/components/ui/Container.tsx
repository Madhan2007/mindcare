import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

interface ContainerProps {
  children: ReactNode;
  className?: string;
  /** `wide` is used by operational dashboards, `prose` for long-form reading. */
  size?: 'default' | 'wide' | 'prose';
  as?: 'div' | 'section' | 'article' | 'header' | 'footer' | 'main';
}

const sizes = {
  default: 'max-w-[78rem]',
  wide: 'max-w-[92rem]',
  prose: 'max-w-[46rem]',
} as const;

export function Container({ children, className, size = 'default', as = 'div' }: ContainerProps) {
  const Tag = as;
  return (
    <Tag className={cn('mx-auto w-full px-5 sm:px-7 lg:px-10', sizes[size], className)}>
      {children}
    </Tag>
  );
}
