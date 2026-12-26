import {
  useId,
  useState,
  type ComponentType,
  type ReactNode,
  type SVGProps,
} from 'react';
import { ChevronDownIcon, ChevronUpIcon } from '../icons/sprout';
import { useT } from '../lib/text';
import { cn } from '../lib/utils';
import { Tooltip } from './tooltip';

// A card with a Sprout card header (as "Farmer engagement" and "Farmer
// metrics" in Sprout): a 24px brand-primary icon on the left of a 16px brand-primary
// title in sentence case, and a chevron on the right that folds the card to
// its header (it then hugs it, even in a grid row). 24px padding all round.
// An action (e.g. a toggle) sits before the chevron, 12px from it (the
// default for any button beside a chevron button, as on Today's market
// update; decided by Louise, 26 Dec 2026); where the card is too
// narrow for it beside the title, it moves down to a line of its own rather
// than wrapping the title. A collapsing button (Button `collapse`) stays
// beside the title instead, as an icon button with its label in a tooltip.

export function SectionCard({
  title,
  titleNote,
  titleTooltip,
  small = false,
  icon: Icon,
  className,
  closedClassName,
  bodyClassName,
  action,
  defaultOpen = true,
  open: openProp,
  onOpenChange,
  actionWhenClosed = false,
  children,
}: {
  title: string;
  /** After the title in tertiary grey, e.g. an abbreviation. */
  titleNote?: string;
  /** Shown on hovering or focusing the title. */
  titleTooltip?: string;
  /** 20px icons (the title stays 16px body text), e.g. on the farmer
   * list's expanded farmer. */
  small?: boolean;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  /** On the card, e.g. its background. */
  className?: string;
  bodyClassName?: string;
  /** On the card while folded, e.g. a plain background. */
  closedClassName?: string;
  /** Top right, before the chevron (shown while open), e.g. a toggle. */
  action?: ReactNode;
  /** Folded at first when false, e.g. a list loaded only when opened. */
  defaultOpen?: boolean;
  /** Open or folded, set from outside (with onOpenChange); without it the
   * card keeps its own state. */
  open?: boolean;
  /** Told each time the card is opened or folded. */
  onOpenChange?: (open: boolean) => void;
  /** The action stays in its place while the card is folded too. */
  actionWhenClosed?: boolean;
  children: ReactNode;
}) {
  const t = useT();
  const [ownOpen, setOwnOpen] = useState(defaultOpen);
  const open = openProp ?? ownOpen;
  const bodyId = useId();
  const heading = (
    <h3
      tabIndex={titleTooltip ? 0 : undefined}
      className={cn(
        'flex min-w-0 items-center rounded-sm focus-visible:ring-1 focus-visible:ring-brand-primary focus-visible:outline-none text-base leading-6 whitespace-nowrap text-brand-primary',
        small ? 'gap-2' : 'gap-3',
      )}
    >
      <Icon
        aria-hidden
        className={cn('shrink-0', small ? 'size-5' : 'size-6')}
      />
      <span className="truncate">{title}</span>
      {titleNote && <span className="text-tertiary">{titleNote}</span>}
    </h3>
  );
  return (
    <section
      aria-label={title}
      className={cn(
        '@container flex flex-col gap-cards rounded-lg p-6',
        className,
        // Folded, it hugs its header in height (a card beside it keeps its
        // height) and keeps its width in a column.
        !open && cn('h-fit', closedClassName),
      )}
    >
      {/* With a collapsing button the header stays one line: the title is
          cut short with "…" only if even the icon button doesn't fit. */}
      <div className="flex flex-wrap items-center gap-3 has-[>div>[data-collapse]]:flex-nowrap">
        {/* With a tooltip, it says more on hover or focus. */}
        <div className="mr-auto flex min-w-0">
          {titleTooltip ? (
            <Tooltip label={titleTooltip}>{heading}</Tooltip>
          ) : (
            heading
          )}
        </div>
        {(open || actionWhenClosed) && action && (
          // On the header's line it adds no height (a 36px button beside the
          // 32px chevron): the icon, title and chevron stay put, open or
          // folded.
          <div className="order-last flex w-full @sm:order-none @sm:-my-0.5 @sm:w-auto has-[>[data-collapse]]:order-none! has-[>[data-collapse]]:-my-0.5 has-[>[data-collapse]]:w-auto!">
            {action}
          </div>
        )}
        <Tooltip label={open ? t('common.hide') : t('common.show')}>
          <button
            type="button"
            aria-expanded={open}
            aria-controls={bodyId}
            aria-label={`${open ? t('common.hide') : t('common.show')} ${title}`}
            onClick={() => {
              setOwnOpen(!open);
              onOpenChange?.(!open);
            }}
            className="flex size-8 shrink-0 items-center justify-center rounded-full text-brand-primary hover:bg-brand-primary/10 focus-visible:ring-1 focus-visible:ring-brand-primary focus-visible:outline-none"
          >
            {open ? (
              <ChevronUpIcon
                aria-hidden
                className={small ? 'size-5' : 'size-6'}
              />
            ) : (
              <ChevronDownIcon
                aria-hidden
                className={small ? 'size-5' : 'size-6'}
              />
            )}
          </button>
        </Tooltip>
      </div>
      <div
        id={bodyId}
        hidden={!open}
        className={cn('flex flex-col gap-3', bodyClassName)}
      >
        {children}
      </div>
    </section>
  );
}
