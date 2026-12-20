import { useId, useState } from 'react';
import { HelpIcon } from '../icons/sprout';
import { useT } from '../lib/text';
import { cn } from '../lib/utils';

// Sprout's Tooltip/Rich: a help icon (generic/help) beside a label, in the
// colour of the text it sits next to (it inherits it). On hover or a tap
// (never focus alone), a dark card outlined in tertiary grey opens around the icon, which
// keeps its place in the card's top left corner, with the caption (13px)
// below it in the same colour: white beside white text, brand-primary beside brand-primary.

/** The card's padding round the icon: 12px, plus its 1px outline. */
const INSET = '-top-3 -left-3';

export function TooltipRich({
  label,
  text,
  className,
}: {
  /** What it explains, for screen readers ("About <label>: <text>"). */
  label: string;
  text: string;
  className?: string;
}) {
  const t = useT();
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <span
      className={cn('relative inline-flex shrink-0 text-current', className)}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        aria-label={t('common.aboutTooltip', { label, text })}
        aria-describedby={open ? id : undefined}
        // Hover (or a click), never focus alone.
        onBlur={() => setOpen(false)}
        onClick={() => setOpen(value => !value)}
        onKeyDown={event => {
          if (event.key === 'Escape') {
            setOpen(false);
          }
        }}
        className="relative z-10 flex rounded-full focus-visible:ring-1 focus-visible:ring-brand-primary focus-visible:outline-none"
      >
        <HelpIcon aria-hidden className="size-5" />
      </button>
      {open && (
        <span
          role="tooltip"
          id={id}
          className={cn(
            'absolute z-50 flex w-max max-w-[420px] min-w-56 flex-col items-start gap-2 rounded-lg border border-tertiary bg-foreground pt-3 pr-5 pb-4 pl-3 text-left shadow-lg',
            INSET,
          )}
        >
          <HelpIcon aria-hidden className="size-5" />
          <span className="text-small leading-5">{text}</span>
        </span>
      )}
    </span>
  );
}
