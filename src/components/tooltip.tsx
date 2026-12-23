import { Tooltip as TooltipPrimitive } from 'radix-ui';
import { useState, type ReactNode } from 'react';

// Sprout's plain Tooltip: a short line of white 13px text in a dark box (12px corners)
// (surface/background) outlined in tertiary grey, 8px from what it explains
// (above by default), shown on hover only (never on focus). Every icon-only
// button has one, saying what it does (see Button's `tooltip`).

/** The plain tooltip's box, for other tooltips that should match it. */
export const TOOLTIP_CONTENT =
  'z-50 rounded-lg border border-tertiary bg-background px-3 py-2 text-small leading-5 text-primary shadow-lg';

export function Tooltip({
  label,
  side = 'top',
  when,
  children,
}: {
  /** Its text; a function is asked each time it opens (a collapsing
   * button's label while it is an icon, else what it does). */
  label: string | (() => string);
  side?: 'top' | 'right' | 'bottom' | 'left';
  /** Asked on each hover: show the tooltip only when it returns true (a
   * collapsing button shows its label only while it is an icon). */
  when?: () => boolean;
  /** The element it explains (one, which takes a ref). */
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  return (
    <TooltipPrimitive.Provider delayDuration={300}>
      <TooltipPrimitive.Root
        open={open}
        onOpenChange={next => setOpen(next && (when ? when() : true))}
      >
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
            {typeof label === 'function' ? label() : label}
          </TooltipPrimitive.Content>
        </TooltipPrimitive.Portal>
      </TooltipPrimitive.Root>
    </TooltipPrimitive.Provider>
  );
}
