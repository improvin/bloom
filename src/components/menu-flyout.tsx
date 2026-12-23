import { Tooltip as TooltipPrimitive } from 'radix-ui';
import { type ReactNode, useRef, useState } from 'react';
import { Tag } from './tag';
import { cn } from '../lib/utils';
import { DROPDOWN_SURFACE } from './dropdown';

// The collapsed side menu's labels: hovering an item opens the app's
// dropdown glass (see dropdown.tsx) joined to the item. Its background wraps
// the item's icon, which stays exactly where it was (default, hover and
// clicked), and runs on to the item's name, as wide as the name. The page
// shown has a darker row, its icon and name in the brand colour; a disabled
// item is grey, with why under its name. One click opens the page: on the
// item's icon, or anywhere on the flyout (it clicks the item). Not a tooltip pill: these are the
// menu's own items, so they look like a menu.

/** A menu item's hover area, 44px square; the flyout is as tall. */
export const MENU_FLYOUT_ITEM =
  'flex size-11 items-center justify-center rounded-md';

/** A menu item's classes by its state: the page shown has a brand-primary
 * icon; a disabled item has a disabled-grey icon. */
export function menuItemClass({
  current = false,
  disabled = false,
}: {
  current?: boolean;
  disabled?: boolean;
}) {
  return cn(
    MENU_FLYOUT_ITEM,
    disabled
      ? 'cursor-not-allowed text-disabled'
      : current
        ? 'text-brand-primary'
        : 'text-primary',
  );
}

/** The item's width: the flyout starts at the item's left edge, over it. */
const ITEM_SIZE = 44;

export function MenuFlyout({
  label,
  icon,
  current = false,
  disabled = false,
  reason,
  tag,
  children,
}: {
  label: string;
  /** The item's icon, drawn again in the flyout over the item's own, in
   * the same place. */
  icon: ReactNode;
  /** The page shown: its row darker, in the brand colour. */
  current?: boolean;
  /** Not available: its icon and name in the disabled grey (the item's
   * icon too, with menuItemClass). */
  disabled?: boolean;
  /** Why a disabled item is not available, under its name, e.g. "Coming
   * soon". */
  reason?: string;
  /** A tag right of the name, such as "WIP" (passive) for a page that is
   * not ready, or "New". */
  tag?: { label: string; variant?: 'passive' | 'new' };
  /** The menu item (one element, which takes a ref). */
  children: ReactNode;
}) {
  const tone = disabled
    ? 'text-disabled'
    : current
      ? 'text-brand-primary'
      : 'text-primary';
  // The item, typed as Radix types the trigger; it may be a link.
  const trigger = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  return (
    <TooltipPrimitive.Provider delayDuration={150}>
      <TooltipPrimitive.Root open={open} onOpenChange={setOpen}>
        {/* Hover only, never on focus (as the plain Tooltip). */}
        <TooltipPrimitive.Trigger
          ref={trigger}
          asChild
          onFocus={event => event.preventDefault()}
        >
          {children}
        </TooltipPrimitive.Trigger>
        <TooltipPrimitive.Portal>
          {/* Over the item, from its left edge, top-aligned so the icon
              does not move. A click on it is a click on the item (one
              click opens the page); a disabled item's does nothing. */}
          <TooltipPrimitive.Content
            side="right"
            align="start"
            sideOffset={-ITEM_SIZE}
            avoidCollisions={false}
            onClick={() => {
              if (disabled) {
                return;
              }
              setOpen(false);
              trigger.current?.click();
            }}
            className={cn(
              DROPDOWN_SURFACE,
              'w-max overflow-hidden p-0',
              disabled ? 'cursor-not-allowed' : 'cursor-pointer',
            )}
          >
            <span
              className={cn(
                'flex items-start gap-1 rounded-lg pr-4 text-base whitespace-nowrap',
                current && !disabled && 'bg-black/30',
                tone,
              )}
            >
              {/* 42px: the item's 44px less the flyout's 1px border. */}
              <span
                aria-hidden
                className="flex size-[42px] shrink-0 items-center justify-center"
              >
                {icon}
              </span>
              <span className="flex min-h-[42px] flex-col justify-center py-2.5">
                <span className="flex items-center gap-2 leading-5">
                  {label}
                  {tag && <Tag variant={tag.variant}>{tag.label}</Tag>}
                </span>
                {disabled && reason && (
                  <span className="text-small text-tertiary">{reason}</span>
                )}
              </span>
            </span>
          </TooltipPrimitive.Content>
        </TooltipPrimitive.Portal>
      </TooltipPrimitive.Root>
    </TooltipPrimitive.Provider>
  );
}
