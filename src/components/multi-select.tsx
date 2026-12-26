import { DropdownMenu } from 'radix-ui';
import { CheckIcon, ChevronDownIcon } from '../icons/sprout';
import { useT } from '../lib/text';
import { cn } from '../lib/utils';
import type { SelectOption } from './select';
import {
  DROPDOWN_LIST,
  DROPDOWN_OFFSET,
  DROPDOWN_OPTION,
  DROPDOWN_SURFACE,
  DROPDOWN_WIDTH,
  SELECTOR_BUTTON,
} from './dropdown';

// A dropdown where several options can be ticked, after the filled Select
// (a brand-primary pill). It keeps one width whatever is chosen, so the buttons
// beside it never move: nothing chosen shows the "All …" label, one choice
// its name and several "Multiple". The menu stays open while ticking; its
// first item clears the choice. Built on Radix DropdownMenu checkbox items.
// The dark variant (the default) is the floating glass pill with white text
// and a brand-primary chevron, as FloatingCard.

export function MultiSelect({
  values,
  onValuesChange,
  options,
  allLabel,
  variant = 'dark',
  size = 'default',
  className,
  'aria-label': ariaLabel,
}: {
  values: readonly string[];
  onValuesChange: (values: string[]) => void;
  options: SelectOption[];
  /** Shown when nothing is chosen, and as the menu item that clears it. */
  allLabel: string;
  variant?: 'filled' | 'dark';
  /** `sm`: the small selector (36px). */
  size?: 'default' | 'sm';
  className?: string;
  'aria-label': string;
}) {
  const t = useT();
  const chosen = options.filter(option => values.includes(option.value));
  const label =
    chosen.length === 0
      ? allLabel
      : chosen.length === 1
        ? chosen[0]!.label
        : t('farmers.multiple');

  function toggle(value: string, on: boolean) {
    onValuesChange(
      on ? [...values, value] : values.filter(other => other !== value),
    );
  }

  return (
    <DropdownMenu.Root modal={false}>
      <DropdownMenu.Trigger
        aria-label={ariaLabel}
        title={chosen.length > 1 ? chosen.map(o => o.label).join(', ') : ''}
        className={cn(
          SELECTOR_BUTTON.base,
          SELECTOR_BUTTON[variant],
          size === 'sm' && SELECTOR_BUTTON.sm,
          className,
        )}
      >
        <span className="min-w-0 truncate">{label}</span>
        <ChevronDownIcon
          className={cn(
            size === 'sm' ? 'size-5' : 'size-6',
            variant === 'filled' ? 'text-secondary' : 'text-brand-primary',
          )}
        />
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align="start"
          sideOffset={DROPDOWN_OFFSET}
          // The app's dropdown (see dropdown.tsx), as wide as the pill.
          className={cn(
            DROPDOWN_SURFACE,
            DROPDOWN_WIDTH.menu,
            DROPDOWN_LIST,
            'max-h-(--radix-dropdown-menu-content-available-height)',
          )}
        >
          <DropdownMenu.CheckboxItem
            checked={values.length === 0}
            onCheckedChange={() => onValuesChange([])}
            onSelect={event => event.preventDefault()}
            className={DROPDOWN_OPTION}
          >
            <span className="min-w-0 truncate">{allLabel}</span>
            <DropdownMenu.ItemIndicator>
              <CheckIcon className="size-5 text-brand-primary" />
            </DropdownMenu.ItemIndicator>
          </DropdownMenu.CheckboxItem>
          {options.map(option => (
            <DropdownMenu.CheckboxItem
              key={option.value}
              checked={values.includes(option.value)}
              onCheckedChange={on => toggle(option.value, on)}
              onSelect={event => event.preventDefault()}
              className={DROPDOWN_OPTION}
            >
              <span className="min-w-0 truncate">{option.label}</span>
              <DropdownMenu.ItemIndicator>
                <CheckIcon className="size-5 text-brand-primary" />
              </DropdownMenu.ItemIndicator>
            </DropdownMenu.CheckboxItem>
          ))}
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
