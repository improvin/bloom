import { DropdownMenu } from 'radix-ui';
import { MoreIcon } from '../icons/sprout';
import { cn } from '../lib/utils';
import { DROPDOWN_LIST, DROPDOWN_OPTION, DROPDOWN_SURFACE } from './dropdown';

export interface MoreMenuItem {
  label: string;
  onSelect: () => void;
  disabled?: boolean;
  /** Deletes something: in the error colour. */
  danger?: boolean;
}

/** The three-dots menu: the actions used now and then, out of the way
 * (one entry point instead of a row of buttons). */
export function MoreMenu({
  label,
  items,
  variant = 'ghost',
  className,
}: {
  /** The button's accessible name, e.g. "More for this call". */
  label: string;
  items: MoreMenuItem[];
  /** ghost: the dots alone. secondary: a secondary icon button (outlined
   * in the brand colour), beside other secondary buttons. */
  variant?: 'ghost' | 'secondary';
  className?: string;
}) {
  if (items.length === 0) {
    return null;
  }
  return (
    <DropdownMenu.Root modal={false}>
      <DropdownMenu.Trigger
        aria-label={label}
        className={cn(
          'inline-flex size-9 shrink-0 items-center justify-center rounded-full focus-visible:outline-none',
          variant === 'secondary'
            ? 'border border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-secondary hover:overlay-hover focus-visible:bg-brand-primary focus-visible:text-secondary data-[state=open]:bg-brand-primary data-[state=open]:text-secondary'
            : 'text-primary hover:bg-hover focus-visible:ring-1 focus-visible:ring-brand-primary data-[state=open]:bg-hover',
          className,
        )}
      >
        <MoreIcon className="size-4.5" aria-hidden />
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align="end"
          sideOffset={8}
          className={cn(DROPDOWN_SURFACE, DROPDOWN_LIST, 'z-50 min-w-56')}
        >
          {items.map(item => (
            <DropdownMenu.Item
              key={item.label}
              disabled={item.disabled}
              onSelect={item.onSelect}
              className={cn(
                DROPDOWN_OPTION,
                'justify-start data-[disabled]:opacity-50',
                item.danger && 'text-error',
              )}
            >
              {item.label}
            </DropdownMenu.Item>
          ))}
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
