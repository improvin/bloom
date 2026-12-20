import { FLOATING_CARD } from './floating';
import { cn } from '../lib/utils';

// Sprout's Toggle (Sprout v1.0, Toggle, node 3594:2949): two options in a
// pill. The chosen one is filled in the brand colour with dark medium text;
// the other is brand-coloured text on the track. The track is the
// foreground grey, or the background grey when `inverted` (on a
// foreground-coloured card), or an outline in the brand colour with no fill
// (`outlined`, on floating cards), or the floating glass (`floating`, over
// the photo or a map, as FloatingCard). Each option is 28px either side, 8px top and
// bottom, 13/20 text; 4px round the options, 6px between them. `size="sm"`
// matches Sprout's small button: 36px high, options 16px either side. An
// option can be disabled (not available yet): muted, not clickable.

export interface ToggleOption<Value extends string> {
  value: Value;
  label: string;
  /** Not available yet: muted, and cannot be chosen. */
  disabled?: boolean;
}

export function Toggle<Value extends string>({
  options,
  value,
  onValueChange,
  inverted = false,
  outlined = false,
  floating = false,
  size = 'default',
  className,
  'aria-label': ariaLabel,
}: {
  options: readonly [ToggleOption<Value>, ToggleOption<Value>];
  value: Value;
  onValueChange: (value: Value) => void;
  /** On a foreground-coloured surface: the track in the background grey. */
  inverted?: boolean;
  /** Outlined in the brand colour, no fill (on floating cards). */
  outlined?: boolean;
  /** The floating glass track (FLOATING_CARD), over a photo or map. */
  floating?: boolean;
  /** `sm`: as high as Sprout's small button (36px). */
  size?: 'default' | 'sm';
  className?: string;
  'aria-label': string;
}) {
  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className={cn(
        'inline-flex items-center rounded-full p-1',
        size === 'sm' ? 'gap-1' : 'gap-2',
        floating
          ? cn(FLOATING_CARD, 'border-0')
          : outlined
            ? 'border border-brand-primary'
            : inverted
              ? 'bg-background'
              : 'bg-foreground',
        className,
      )}
    >
      {options.map(option => {
        const chosen = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={chosen}
            disabled={option.disabled}
            onClick={() => onValueChange(option.value)}
            className={cn(
              'flex flex-1 items-center justify-center rounded-full text-small leading-5 whitespace-nowrap transition-colors focus-visible:ring-1 focus-visible:ring-brand-primary focus-visible:outline-none',
              size === 'sm' ? 'px-4 py-1' : 'px-7 py-2',
              chosen
                ? 'bg-brand-primary font-medium text-secondary'
                : 'text-brand-primary hover:bg-brand-primary/10',
              'disabled:pointer-events-none disabled:text-disabled',
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
