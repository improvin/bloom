import type { ReactNode } from 'react';
import { Select as SelectPrimitive } from 'radix-ui';
import { CheckIcon, ChevronDownIcon } from '../icons/sprout';
import { cn } from '../lib/utils';
import {
  DROPDOWN_LIST,
  DROPDOWN_OFFSET,
  DROPDOWN_OPTION,
  DROPDOWN_SURFACE,
  DROPDOWN_WIDTH,
  SELECTOR_BUTTON,
} from './dropdown';

// A dropdown after the Sprout Select and Context Menu, built on Radix Select
// (like MUI's Select: a button that opens a list, with keyboard support).
// The trigger is a pill with a brand-primary outline on the raised surface; the list
// is the app's dropdown (see dropdown.tsx), as wide as the trigger, the
// chosen option ticked. The
// `filled` variant is a brand-primary pill with dark text (the farmer list's main
// filters).

export interface SelectOption {
  value: string;
  label: string;
  /** Before the label, in the list and on the button once chosen, in the
   * brand colour: e.g. a crop's CropIcon. */
  icon?: ReactNode;
}

// Radix keeps '' for "nothing chosen", so an "All …" option with value ''
// goes through this stand-in.
const EMPTY = '__empty__';

export function Select({
  value,
  onValueChange,
  options,
  size = 'default',
  variant = 'default',
  disabled,
  title,
  icon,
  className,
  'aria-label': ariaLabel,
}: {
  value: string;
  onValueChange: (value: string) => void;
  options: SelectOption[];
  size?: 'default' | 'sm';
  /** `selector`: the selector button (as My farmers' All crops), one
   * choice; `quiet`: the same with no fill, in the brand colour. */
  variant?: 'default' | 'filled' | 'selector' | 'quiet' | 'tertiary';
  disabled?: boolean;
  title?: string;
  /** Before the value, e.g. what kind of thing is chosen. */
  icon?: ReactNode;
  className?: string;
  'aria-label': string;
}) {
  return (
    <SelectPrimitive.Root
      value={value === '' ? EMPTY : value}
      onValueChange={next => onValueChange(next === EMPTY ? '' : next)}
      disabled={disabled}
    >
      <SelectPrimitive.Trigger
        aria-label={ariaLabel}
        title={title}
        className={
          variant === 'selector' ||
          variant === 'quiet' ||
          variant === 'tertiary'
            ? cn(
                SELECTOR_BUTTON.base,
                variant === 'quiet'
                  ? SELECTOR_BUTTON.quiet
                  : variant === 'tertiary'
                    ? SELECTOR_BUTTON.tertiary
                    : SELECTOR_BUTTON.dark,
                // The selector hugs its value (SELECTOR_BUTTON); the quiet one
                // fills its container, as every other Select.
                variant === 'quiet' && 'w-full',
                size === 'sm' && SELECTOR_BUTTON.sm,
                className,
              )
            : cn(
                // Fill width: icon and value at the left, the chevron at the
                // right; its container sets the width.
                'inline-flex w-full items-center justify-between gap-3 rounded-full border border-brand-primary whitespace-nowrap focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand-primary disabled:pointer-events-none disabled:border-grey-300 disabled:text-disabled',
                variant === 'filled'
                  ? 'bg-brand-primary text-secondary hover:overlay-hover data-[state=open]:overlay-pressed [&_[data-option-icon]]:text-secondary'
                  : // Default: filled with the floating glass (as FloatingCard
                    // and the dropdown panel), a brand outline while hovered or open.
                    'border-transparent bg-foreground/85 text-primary backdrop-blur-xl hover:border-brand-primary data-[state=open]:border-brand-primary',
                size === 'default'
                  ? 'h-11 pr-4 pl-5 text-base'
                  : 'h-9 pr-3 pl-4 text-small',
                className,
              )
        }
      >
        <span className="flex min-w-0 items-center gap-2 text-left">
          {/* The icon in the brand colour, as the chevron; dark on the
              brand-filled Select. */}
          {icon && (
            <span
              className={cn(
                'flex shrink-0',
                variant === 'filled'
                  ? 'text-secondary'
                  : variant === 'quiet'
                    ? 'text-current'
                    : 'text-brand-primary',
              )}
            >
              {icon}
            </span>
          )}
          {/* The chosen option, over hidden copies of every option (in the
              dropdown's text size, with room for its padding and tick):
              the trigger is as wide as the longest, and so is the
              dropdown, which is always the trigger's width. */}
          {/* With the Select's own icon (e.g. the filter), that is the
              only icon on the button: the chosen option's icon shows in
              the list only. */}
          <span className="grid min-w-0">
            <span
              className={cn(
                'col-start-1 row-start-1 min-w-0 truncate',
                icon && '[&_[data-option-icon]]:hidden',
              )}
            >
              <SelectPrimitive.Value />
            </span>
            {variant !== 'selector' &&
              variant !== 'quiet' &&
              variant !== 'tertiary' &&
              options.map(option => (
                <span
                  key={option.value}
                  aria-hidden
                  className={cn(
                    'invisible col-start-1 row-start-1 h-0 overflow-hidden text-base whitespace-nowrap',
                    size === 'default' ? 'pr-3' : 'pr-7',
                  )}
                >
                  {option.label}
                </span>
              ))}
          </span>
        </span>
        <SelectPrimitive.Icon asChild>
          <ChevronDownIcon
            className={cn(
              variant === 'filled'
                ? 'text-secondary'
                : variant === 'quiet'
                  ? 'text-current'
                  : 'text-brand-primary',
              size === 'default'
                ? 'size-6'
                : variant === 'selector' ||
                    variant === 'quiet' ||
                    variant === 'tertiary'
                  ? 'size-5'
                  : 'size-4',
            )}
          />
        </SelectPrimitive.Icon>
      </SelectPrimitive.Trigger>
      <SelectPrimitive.Portal>
        <SelectPrimitive.Content
          position="popper"
          sideOffset={DROPDOWN_OFFSET}
          className={cn(
            DROPDOWN_SURFACE,
            DROPDOWN_WIDTH.select,
            'max-h-(--radix-select-content-available-height)',
          )}
        >
          <SelectPrimitive.Viewport className={DROPDOWN_LIST}>
            {options.map(option => (
              <SelectPrimitive.Item
                key={option.value}
                value={option.value === '' ? EMPTY : option.value}
                className={DROPDOWN_OPTION}
              >
                <span className="min-w-0 truncate">
                  <SelectPrimitive.ItemText>
                    {option.icon ? (
                      <span className="inline-flex items-center gap-2">
                        <span
                          data-option-icon
                          className="flex shrink-0 text-brand-primary"
                        >
                          {option.icon}
                        </span>
                        {option.label}
                      </span>
                    ) : (
                      option.label
                    )}
                  </SelectPrimitive.ItemText>
                </span>
                <SelectPrimitive.ItemIndicator>
                  <CheckIcon className="size-5 text-brand-primary" />
                </SelectPrimitive.ItemIndicator>
              </SelectPrimitive.Item>
            ))}
          </SelectPrimitive.Viewport>
        </SelectPrimitive.Content>
      </SelectPrimitive.Portal>
    </SelectPrimitive.Root>
  );
}
