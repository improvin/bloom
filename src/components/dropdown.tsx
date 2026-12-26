import type { ReactNode, Ref } from 'react';
import { cn } from '../lib/utils';

// The app's one dropdown, after the reference: the Find a farmer results on
// Market & Price. A floating panel (the foreground grey, see-through and
// blurred, a faint white outline, a deep shadow, 12px corners) with 8px
// padding and 4px between its options; each option a 48px row of 16px text,
// 8px corners, darkened and brand-coloured while hovered or picked with the
// arrows. The panel is at least as wide as its selector and follows it when
// it resizes; where its options are wider (e.g. farmer names under a narrow
// selector) it grows to fit them, up to 24rem and the room on screen, so
// they can be read (decided by Louise, 23 Dec 2026). It opens 8px below. Every dropdown uses these: the Radix
// Select, menu and popover contents take the classes, the field dropdowns
// (comboboxes) take DropdownList and DropdownOption. Build new dropdowns
// from them, never with their own styling or width.

/** The selector button (My farmers' All municipalities and All crops), a
 * filter: a 44px pill that hugs its label, at least 20px between the label
 * and the brand-primary chevron at its right; a label too long for the
 * room is cut with "…". `filled`, brand-primary with dark text; `dark`, the
 * card grey with white text and a brand-primary outline while hovered or
 * open. */
export const SELECTOR_BUTTON = {
  base: 'inline-flex h-11 max-w-full shrink-0 items-center justify-between gap-5 rounded-full border pr-4 pl-5 text-base whitespace-nowrap focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand-primary',
  filled:
    'border-brand-primary bg-brand-primary text-secondary hover:overlay-hover data-[state=open]:overlay-pressed',
  dark: 'border-transparent bg-foreground/85 backdrop-blur-xl text-primary hover:border-brand-primary data-[state=open]:border-brand-primary',
  /** Outlined in the brand colour, its text and icons too; on hover and
   * while open filled as the outline Button (brand under the hover
   * overlay, dark text), e.g. the crop type on the farmer list's Price
   * card. */
  quiet:
    'border-brand-primary bg-transparent text-brand-primary hover:bg-brand-primary hover:text-secondary hover:overlay-hover focus-visible:bg-brand-primary focus-visible:text-secondary focus-visible:overlay-hover data-[state=open]:bg-brand-primary data-[state=open]:text-secondary data-[state=open]:overlay-pressed',
  /** Filled as the tertiary Button, on a card: the page's grey, brand
   * text and chevron, darker while hovered or open (e.g. the delivery
   * point on Today's price, decided by Louise, 26 Dec 2026). */
  tertiary:
    'border-transparent bg-background text-brand-primary hover:overlay-hover focus-visible:overlay-hover data-[state=open]:overlay-pressed',
  /** The small selector, after the small button: 36px, 13px text, 12px
   * before its 20px chevron. The filters on My farmers and on My tasks &
   * Reach-outs (decided by Louise, 26 Dec 2026). */
  sm: 'h-9 gap-3 pr-3 pl-4 text-small',
} as const;

/** The gap between a selector and its dropdown, in px (Radix popups). */
export const DROPDOWN_OFFSET = 8;

/** The same gap for a dropdown placed under its field (top-full). */
export const DROPDOWN_GAP = 'mt-2';

/** The floating panel. */
// Liquid glass, as the farmer search bar: the card grey at 85% over a strong
// (24px) blur, so the page shows through softly. Every dropdown panel and the
// dark selector share it.
export const DROPDOWN_SURFACE =
  'z-50 overflow-y-auto rounded-lg border border-white/10 bg-foreground/85 shadow-lg shadow-black/40 backdrop-blur-xl';

/** The options inside it: a column, 8px in, 4px apart. */
export const DROPDOWN_LIST = 'flex flex-col gap-1 p-2';

/** An option. Hovered or picked with the arrows (Radix `data-highlighted`,
 * a listbox's `aria-selected`, a menu's own hover and focus): darker, in
 * the brand colour. */
export const DROPDOWN_OPTION =
  'flex min-w-0 cursor-pointer items-center justify-between gap-4 rounded-md px-4 py-3 text-left text-base text-primary outline-none select-none data-highlighted:bg-black/30 data-highlighted:text-brand-primary aria-selected:bg-black/30 aria-selected:text-brand-primary';

/** For options that are plain buttons (no Radix, no listbox). */
export const DROPDOWN_OPTION_HOVER =
  'hover:bg-black/30 hover:text-brand-primary focus-visible:bg-black/30 focus-visible:text-brand-primary';

/** The panel's width: at least its selector's, by how it is placed, and
 * wider where its options need it, up to 24rem and the room on screen. */
export const DROPDOWN_WIDTH = {
  select:
    'w-max min-w-(--radix-select-trigger-width) max-w-[min(24rem,var(--radix-select-content-available-width))]',
  menu: 'w-max min-w-(--radix-dropdown-menu-trigger-width) max-w-[min(24rem,var(--radix-dropdown-menu-content-available-width))]',
  popover:
    'w-max min-w-(--radix-popover-trigger-width) max-w-[min(24rem,var(--radix-popover-content-available-width))]',
  /** Under its field, in the field's `relative` box. */
  field:
    'absolute top-full left-0 w-max min-w-full max-w-[min(24rem,calc(100vw-2rem))]',
} as const;

/** A field's dropdown list (a combobox's listbox), under the field. */
export function DropdownList({
  id,
  label,
  hidden,
  className,
  ref,
  children,
}: {
  id: string;
  label: string;
  hidden: boolean;
  /** E.g. its height. */
  className?: string;
  ref?: Ref<HTMLUListElement>;
  children: ReactNode;
}) {
  return (
    <ul
      ref={ref}
      id={id}
      role="listbox"
      aria-label={label}
      hidden={hidden}
      className={cn(
        DROPDOWN_GAP,
        DROPDOWN_WIDTH.field,
        DROPDOWN_SURFACE,
        DROPDOWN_LIST,
        // `hidden` must win over the list's flex.
        '[&[hidden]]:hidden',
        className,
      )}
    >
      {children}
    </ul>
  );
}

/** One option of a DropdownList: `active` while hovered or picked with
 * the arrows. A press never takes the focus from the field. */
export function DropdownOption({
  id,
  active,
  onActivate,
  onChoose,
  children,
}: {
  id: string;
  active: boolean;
  onActivate: () => void;
  onChoose: () => void;
  children: ReactNode;
}) {
  return (
    <li
      id={id}
      role="option"
      aria-selected={active}
      onMouseDown={event => event.preventDefault()}
      onMouseEnter={onActivate}
      onClick={onChoose}
      className={DROPDOWN_OPTION}
    >
      {children}
    </li>
  );
}
