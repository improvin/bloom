import type { ComponentType, SVGProps } from 'react';
import { Tooltip } from './tooltip';
import { cn } from '../lib/utils';

// The icon button toggle: two views in a pill track, each with an icon.
// The chosen one is a brand-coloured pill with its icon and word in the
// dark text colour; the other is only its icon, in the brand colour, a
// round icon button on the track (its word in its name and in a tooltip
// on hover). Choosing the other swaps them: the icon moves into the pill,
// before the word. `iconOnly`: both are round icon buttons, the chosen one
// filled in the brand colour, each naming itself in a tooltip on hover.

export interface IconToggleOption<Value extends string> {
  value: Value;
  label: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
}

export function IconButtonToggle<Value extends string>({
  options,
  value,
  onValueChange,
  inverted = false,
  iconOnly = false,
  className,
  'aria-label': ariaLabel,
}: {
  options: readonly [IconToggleOption<Value>, IconToggleOption<Value>];
  value: Value;
  onValueChange: (value: Value) => void;
  /** On a foreground-coloured card: the track in the background grey. */
  inverted?: boolean;
  /** Icons only, the chosen one filled (for tight spaces). */
  iconOnly?: boolean;
  className?: string;
  'aria-label': string;
}) {
  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className={cn(
        // 4px round the options, 8px between them.
        'inline-flex h-10 items-center gap-2 rounded-full p-1',
        inverted ? 'bg-background' : 'bg-foreground',
        className,
      )}
    >
      {options.map(({ value: option, label, icon: Icon }) => {
        const chosen = option === value;
        const named = !chosen || iconOnly;
        const button = (
          <button
            key={option}
            type="button"
            aria-pressed={chosen}
            aria-label={named ? label : undefined}
            onClick={() => onValueChange(option)}
            className={cn(
              'flex h-8 shrink-0 items-center justify-center gap-2 rounded-full text-small leading-5 whitespace-nowrap transition-colors focus-visible:ring-1 focus-visible:ring-brand-primary focus-visible:outline-none [&_svg]:size-5',
              chosen && iconOnly
                ? 'w-8 bg-brand-primary text-secondary'
                : chosen
                  ? 'bg-brand-primary pr-4 pl-3 font-medium text-secondary'
                  : 'w-8 text-brand-primary hover:bg-brand-primary/10',
            )}
          >
            <Icon aria-hidden />
            {chosen && !iconOnly && label}
          </button>
        );
        // An icon-only option names itself in a tooltip on hover.
        return !named ? (
          button
        ) : (
          <Tooltip key={option} label={label}>
            {button}
          </Tooltip>
        );
      })}
    </div>
  );
}
