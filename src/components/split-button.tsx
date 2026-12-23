import { DropdownMenu } from 'radix-ui';
import type { ReactNode } from 'react';
import { CheckIcon, ChevronDownIcon } from '../icons/sprout';
import { Button } from './button';
import { DROPDOWN_LIST, DROPDOWN_OPTION, DROPDOWN_SURFACE } from './dropdown';
import { cn } from '../lib/utils';

// A selector button: one primary pill split in two. The main half does the
// chosen option (the first by default); the chevron at the right opens the
// options. Choosing one only changes the main half (its icon and text):
// nothing starts until it is pressed. Icon and text at the left of the main
// half, a whole pill with a dark outline laid over the chevron's own
// outlined pill, darkened by black 25% (40% on hover); 16px before the
// chevron, 20px after.

export type SplitOption<V extends string> = {
  value: V;
  /** In the menu. */
  label: string;
  /** On the main half while chosen, if not the label (e.g. "Call Aino"). */
  mainLabel?: string;
  icon: ReactNode;
  /** Greyed out in the menu (still listed): it can't be chosen now. */
  disabled?: boolean;
  /** A line under it in the menu, e.g. why it is greyed out. */
  note?: string;
};

export function SplitButton<V extends string>({
  label,
  options,
  value,
  onChange,
  onMain,
  mainLabel,
  mainDisabled = false,
  describedBy,
  menuLabel,
  menuDisabled = false,
}: {
  /** The group's name, e.g. "Call Helmi Malli". */
  label: string;
  options: readonly SplitOption<V>[];
  /** The chosen way. */
  value: V;
  onChange: (value: V) => void;
  /** Does the chosen way. */
  onMain: (value: V) => void;
  /** Instead of the chosen way's text, e.g. Ringing…. */
  mainLabel?: string;
  mainDisabled?: boolean;
  /** The id of a line under it saying more. */
  describedBy?: string;
  /** The chevron's name, e.g. "More ways to call". */
  menuLabel: string;
  menuDisabled?: boolean;
}) {
  // A chosen way that can't be used now falls back to the first.
  const chosen =
    options.find(option => option.value === value && !option.disabled) ??
    options[0]!;
  return (
    <div role="group" aria-label={label} className="flex w-full min-w-0">
      <Button
        // A whole pill with a dark outline, laid over the chevron's.
        className="relative z-10 h-11 min-w-0 flex-1 justify-start gap-2 border-(--text-color-secondary)"
        disabled={mainDisabled || chosen.disabled}
        aria-describedby={describedBy}
        onClick={() => onMain(chosen.value)}
      >
        {chosen.icon}
        <span className="truncate">
          {mainLabel ?? chosen.mainLabel ?? chosen.label}
        </span>
      </Button>
      <DropdownMenu.Root modal={false}>
        <DropdownMenu.Trigger asChild>
          <Button
            // A pill of its own, outlined too, its left end tucked 40px
            // under the main half; 16px before the chevron, 20px after. Its
            // green carries the hover overlay (black 25%) at rest and the
            // pressed one (40%) on hover or while open; a ring shows focus.
            className="-ml-10 h-11 min-w-0 shrink-0 justify-end border-(--text-color-secondary) pr-5 pl-14 overlay-hover has-[>svg:first-child]:pl-14 hover:overlay-pressed focus-visible:ring-2 focus-visible:ring-primary/70 data-[state=open]:overlay-pressed"
            disabled={menuDisabled}
            aria-label={menuLabel}
          >
            <ChevronDownIcon aria-hidden />
          </Button>
        </DropdownMenu.Trigger>
        <DropdownMenu.Portal>
          <DropdownMenu.Content
            align="end"
            sideOffset={8}
            className={cn(DROPDOWN_SURFACE, DROPDOWN_LIST, 'z-50 min-w-56')}
          >
            {options.map(option => (
              <DropdownMenu.Item
                key={option.value}
                disabled={option.disabled}
                aria-current={option.value === chosen.value || undefined}
                onSelect={() => onChange(option.value)}
                className={cn(
                  DROPDOWN_OPTION,
                  'items-start justify-start gap-2 data-[disabled]:pointer-events-none',
                  option.value === chosen.value && 'text-brand-primary',
                )}
              >
                <span
                  aria-hidden
                  className={cn(
                    'mt-0.5 flex shrink-0 [&_svg]:size-4',
                    option.disabled && 'opacity-50',
                  )}
                >
                  {option.icon}
                </span>
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className={cn(option.disabled && 'opacity-50')}>
                    {option.label}
                  </span>
                  {option.note && (
                    <span className="text-small text-tertiary">
                      {option.note}
                    </span>
                  )}
                </span>
                {/* The chosen way: a check at the right. */}
                {option.value === chosen.value && (
                  <CheckIcon aria-hidden className="mt-0.5 size-4 shrink-0" />
                )}
              </DropdownMenu.Item>
            ))}
          </DropdownMenu.Content>
        </DropdownMenu.Portal>
      </DropdownMenu.Root>
    </div>
  );
}
