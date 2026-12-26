import type { ComponentProps, ReactNode } from 'react';
import { cn } from '../lib/utils';

// A Sprout text field: a grey outline, brand-primary when focused. A field
// you type into has 12px corners; a search bar or a selector (a field that
// opens a dropdown) is fully rounded, a pill. An icon, such as the search
// magnifier, sits inside at the left in the brand colour. A search bar is
// never wider than 600px (SEARCH_MAX_WIDTH, decided by Louise, 26 Dec
// 2026), however wide its row: a hand-built search bar takes the class too.

/** A search bar's widest: 600px. */
export const SEARCH_MAX_WIDTH = 'max-w-[600px]';

export function Input({
  shape = 'field',
  icon,
  className,
  ...props
}: ComponentProps<'input'> & {
  /** `field` (12px corners, the default) | `pill` (fully rounded: search
   * bars and selectors). */
  shape?: 'field' | 'pill';
  /** An icon inside the field at the left, 20px, brand-primary (e.g.
   * SearchIcon on a search bar). */
  icon?: ReactNode;
}) {
  const input = (
    <input
      data-slot="input"
      className={cn(
        'flex h-11 w-full border border-grey-300 bg-transparent px-4 py-1 text-base text-primary placeholder:text-tertiary focus:text-brand-primary focus-visible:border-brand-primary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand-primary disabled:opacity-50',
        shape === 'pill' ? cn('rounded-full', SEARCH_MAX_WIDTH) : 'rounded-lg',
        icon && 'pl-11',
        className,
      )}
      {...props}
    />
  );
  if (!icon) return input;
  return (
    <div
      className={cn('relative w-full', shape === 'pill' && SEARCH_MAX_WIDTH)}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-4 flex -translate-y-1/2 text-brand-primary [&_svg]:size-5"
      >
        {icon}
      </span>
      {input}
    </div>
  );
}
