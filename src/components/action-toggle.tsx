import type { ReactNode } from 'react';
import { cn } from '../lib/utils';
import { Tooltip } from './tooltip';

// A toggle that is also the button: two ways to do one thing (Capture call
// with the phone, or without it) in Toggle's pill track, full width. The
// chosen way is a button filled in brand-primary with its label, taking
// the rest of the track; clicking it does it. The other is a round icon
// button outlined in brand-primary (the secondary style), its label as a
// tooltip on hover; clicking it chooses it, without
// doing it. Each icon stays on its own side and in the same place, chosen
// or not: the first way's at the left, the second's at the right (an
// exception to the leading-icon rule, so the icon never moves). The track
// keeps room for the longest label, so choosing never resizes it.

/** Both ways: medium (44px, 24px icon). The chosen one's icon is 10px
 * from its end, as centred in the 44px round icon button. */
const OPTION =
  'flex h-11 items-center rounded-full text-base leading-6 font-medium whitespace-nowrap transition-colors focus-visible:outline-none [&_svg]:size-6 [&_svg]:shrink-0';

export interface ActionToggleOption<Value extends string> {
  value: Value;
  label: string;
  icon: ReactNode;
}

export function ActionToggle<Value extends string>({
  options,
  value,
  onValueChange,
  onAction,
  className,
  'aria-label': ariaLabel,
}: {
  options: readonly [ActionToggleOption<Value>, ActionToggleOption<Value>];
  value: Value;
  /** The other way was chosen. */
  onValueChange: (value: Value) => void;
  /** The chosen way was clicked: do it. */
  onAction: (value: Value) => void;
  className?: string;
  'aria-label': string;
}) {
  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className={cn(
        'flex w-full min-w-0 items-center gap-1 rounded-full bg-foreground p-1',
        className,
      )}
    >
      {options.map((option, index) =>
        option.value === value ? (
          <button
            key={option.value}
            type="button"
            onClick={() => onAction(option.value)}
            className={cn(
              OPTION,
              'min-w-0 flex-1 gap-2 bg-brand-primary text-secondary hover:overlay-hover focus-visible:overlay-hover active:overlay-pressed',
              // The icon on its own side, the label beside it: left for
              // the first way, right (right-aligned) for the second.
              index === 0 ? 'pr-5 pl-2.5' : 'pr-2.5 pl-5',
            )}
          >
            {index === 0 && option.icon}
            {/* Every label in one cell, only the chosen one shown: the
                track keeps the longest label's room, so choosing the
                other way never resizes it. */}
            <span
              className={cn(
                'grid min-w-0 flex-1',
                index === 0 ? 'text-left' : 'text-right',
              )}
            >
              {options.map(o => (
                <span
                  key={o.value}
                  aria-hidden={o.value !== value || undefined}
                  className={cn(
                    'col-start-1 row-start-1 truncate',
                    o.value !== value && 'invisible',
                  )}
                >
                  {o.label}
                </span>
              ))}
            </span>
            {index === 1 && option.icon}
          </button>
        ) : (
          <Tooltip key={option.value} label={option.label}>
            <button
              type="button"
              aria-label={option.label}
              aria-pressed={false}
              onClick={() => onValueChange(option.value)}
              className={cn(
                OPTION,
                'size-11 shrink-0 justify-center border border-brand-primary text-brand-primary hover:bg-hover focus-visible:bg-hover',
              )}
            >
              {option.icon}
            </button>
          </Tooltip>
        ),
      )}
    </div>
  );
}
