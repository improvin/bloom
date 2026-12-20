import { Tooltip as TooltipPrimitive } from 'radix-ui';
import type { ReactNode } from 'react';

// Sprout's plain Tooltip: a short line of white 13px text in a dark pill
// (surface/background) outlined in tertiary grey, 8px from what it explains
// (above by default), shown on hover only (never on focus). Every icon-only
// button has one, saying what it does (see Button's `tooltip`).

/** The plain tooltip's box, for other tooltips that should match it. */
export const TOOLTIP_CONTENT =
  'z-50 rounded-full border border-tertiary bg-background px-3 py-2 text-small leading-5 text-primary shadow-lg';

export function Tooltip({
  label,
  side = 'top',
  children,
}: {
  label: string;
  side?: 'top' | 'right' | 'bottom' | 'left';
  /** The element it explains (one, which takes a ref). */
  children: ReactNode;
}) {
  return (
    <TooltipPrimitive.Provider delayDuration={300}>
      <TooltipPrimitive.Root>
        {/* Hover only: never on focus, so a dialog that focuses its close
            button on opening does not show "Close" by itself. */}
        <TooltipPrimitive.Trigger
          asChild
          onFocus={event => event.preventDefault()}
        >
          {children}
        </TooltipPrimitive.Trigger>
        <TooltipPrimitive.Portal>
          <TooltipPrimitive.Content
            side={side}
            sideOffset={8}
            className={TOOLTIP_CONTENT}
          >
            {label}
          </TooltipPrimitive.Content>
        </TooltipPrimitive.Portal>
      </TooltipPrimitive.Root>
    </TooltipPrimitive.Provider>
  );
}
