import { useId, useState, type ReactNode } from 'react';
import { ChevronDownIcon, ChevronUpIcon } from '../icons/sprout';
import { Button } from './button';
import { cn } from '../lib/utils';
import { useT } from '../lib/text';

// A section with a heading (and its count in a brand-primary badge) that can be hidden and
// shown with a small round chevron button on the right, as in My tasks &
// Reach-outs and the farmer's Tasks tab. Open unless `defaultOpen` is false.
// Anything else for the heading (e.g. Show full history) goes left of the
// chevron, while the section is open: an outlined small Button, as tall
// as the chevron button (36px), with an icon and `collapse`, so it turns into
// an icon button where the section is narrow.
//
// Folded or open, the heading row is the same fixed 36px row, never wrapping,
// so the title and the chevron keep exactly the same position in both states;
// folded, only that row shows, so a card's padding puts the same gap above
// and below it (vertically centred).
//
// Without a background only as a group in a list (Today, Done in My
// tasks); standing alone it is a card: `card` (decided by Louise, 23 Dec
// 2026).

export function CollapsibleSection({
  title,
  count,
  action,
  defaultOpen = true,
  headingClassName,
  className,
  card = false,
  children,
}: {
  title: string;
  count?: number;
  action?: ReactNode;
  defaultOpen?: boolean;
  /** The heading's text style: as SectionCard's titles unless given. */
  headingClassName?: string;
  className?: string;
  /** Standing alone, not a group in a list: on its own card (foreground,
   * 12px radius, 20px padding). */
  card?: boolean;
  /** On a card (surface/foreground). The count badge is brand-primary
   * everywhere now, so this no longer changes it. */
  onCard?: boolean;
  children?: ReactNode;
}) {
  const t = useT();
  const [open, setOpen] = useState(defaultOpen);
  const bodyId = useId();
  return (
    <section
      aria-label={title}
      // A container, so an action with `collapse` turns into an icon
      // button where the section is narrow.
      className={cn(
        '@container flex flex-col gap-3',
        card && 'rounded-lg bg-foreground p-5',
        className,
      )}
    >
      <div className="flex h-9 items-center justify-between gap-2">
        <h2
          className={cn(
            'flex min-w-0 items-center gap-2 truncate text-base leading-6 text-brand-primary',
            headingClassName,
          )}
        >
          {title}
          {count !== undefined && (
            // The semantic count: brand-primary fill, the number in the
            // secondary (dark) text colour, on the page and on a card alike.
            <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-brand-primary px-2 text-small leading-none font-medium text-secondary tabular-nums">
              {count}
            </span>
          )}
        </h2>
        <div className="ml-auto flex shrink-0 items-center gap-inline">
          {open && action}
          {/* The small outlined icon button (36px), as tall as an outlined
              small action beside it. */}
          <Button
            size="icon-sm"
            variant="outline"
            aria-expanded={open}
            aria-controls={bodyId}
            aria-label={`${open ? t('common.hide') : t('common.show')} ${title}`}
            tooltip={open ? t('common.hide') : t('common.show')}
            onClick={() => setOpen(value => !value)}
          >
            {open ? <ChevronUpIcon /> : <ChevronDownIcon />}
          </Button>
        </div>
      </div>
      <div id={bodyId} className="flex flex-col gap-2 empty:hidden">
        {open && children}
      </div>
    </section>
  );
}
