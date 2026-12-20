import { cn } from '../lib/utils';

// An on/off toggle with its label: a pill outlined in the brand colour with
// a round knob, filled in the brand colour when on. `size="sm"` is a smaller
// pill (20px high) with 13px text, for a setting inside a card.

export function Switch({
  checked,
  onCheckedChange,
  label,
  size = 'default',
  className,
  'aria-label': ariaLabel,
}: {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  /** Shown beside the knob; empty for a switch in a table cell, named by
   * aria-label instead. */
  label: string;
  size?: 'default' | 'sm';
  className?: string;
  'aria-label'?: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={ariaLabel}
      onClick={() => onCheckedChange(!checked)}
      className={cn(
        'group inline-flex items-center gap-2 rounded-full text-primary focus-visible:outline-none',
        size === 'sm' ? 'text-small leading-5' : 'text-sm',
        className,
      )}
    >
      <span
        aria-hidden
        className={cn(
          // A ring, not a border, so the knob sits 4px in on every side.
          'relative inline-flex shrink-0 items-center rounded-full ring-1 ring-brand-primary ring-inset transition-colors group-focus-visible:ring-2 group-focus-visible:ring-brand-primary',
          size === 'sm' ? 'h-5 w-9' : 'h-6 w-11',
          checked ? 'bg-brand-primary' : 'bg-transparent',
        )}
      >
        <span
          className={cn(
            'absolute rounded-full transition-transform',
            size === 'sm' ? 'size-3' : 'size-4',
            checked
              ? cn(
                  'bg-grey-500',
                  size === 'sm' ? 'translate-x-5' : 'translate-x-6',
                )
              : 'translate-x-1 bg-brand-primary',
          )}
        />
      </span>
      {label}
    </button>
  );
}
