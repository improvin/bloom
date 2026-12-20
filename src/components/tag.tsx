import type { ReactNode } from 'react';
import { cn } from '../lib/utils';

// Sprout Tag, used in headers and menu items: Sprout xsmall prominent (11px,
// medium) caps with 8px × 4px padding and a 4px radius. "passive" (WIP) is a
// tertiary grey outline, for pages that aren't available yet; "new" is filled
// with the brand colour.

export function Tag({
  variant = 'passive',
  className,
  children,
}: {
  variant?: 'passive' | 'new';
  className?: string;
  children: ReactNode;
}) {
  return (
    <span
      className={cn(
        // Caps have no descenders, so a plain 16px line leaves more room under
        // the text than above it. Trimming the line to the cap height and
        // centring it in the tag's 24px (a 16px line + 4px padding)
        // keeps the space even.
        'inline-flex h-6 shrink-0 items-center justify-center rounded-sm border px-2 text-center text-xsmall leading-4 font-medium whitespace-nowrap uppercase [text-box:trim-both_cap_alphabetic]',
        variant === 'new'
          ? 'border-brand-primary bg-brand-primary text-secondary'
          : 'border-tertiary text-tertiary',
        className,
      )}
    >
      {children}
    </span>
  );
}
