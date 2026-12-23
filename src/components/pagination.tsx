import type { MouseEvent } from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from '../icons/sprout';
import { cn } from '../lib/utils';
import { Tooltip } from './tooltip';
import { useT } from '../lib/text';

// Previous / next as outlined round icon buttons (‹ ›, their names in a
// tooltip on hover) with the page number. `round` is the farmer list's look:
// "Page 1 of 9" (the current page in brand-primary), then two outlined round
// steps (as the outline Button): a brand-primary outline and chevron, filled
// in the brand colour on hover; grey when there is no step.

/** The outline Button's look, for the steps that are not Buttons. */
const OUTLINED =
  'border border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-secondary hover:overlay-hover focus-visible:bg-brand-primary focus-visible:text-secondary disabled:border-grey-300 disabled:text-disabled';

/** An outlined round step, 28px (every pagination button is 28px). */
const ROUND_STEP = cn(
  'inline-flex size-7 shrink-0 items-center justify-center rounded-full focus-visible:outline-none disabled:pointer-events-none [&_svg]:size-4',
  OUTLINED,
);

export function Pagination({
  page,
  pageCount,
  onPageChange,
  round = false,
  className,
}: {
  page: number;
  pageCount: number;
  onPageChange: (page: number) => void;
  round?: boolean;
  className?: string;
}) {
  const t = useT();
  if (pageCount <= 1) {
    return null;
  }

  function goTo(event: MouseEvent<HTMLButtonElement>, next: number) {
    onPageChange(next);
    // Back to the top: <main> scrolls on wide screens, the window on phones.
    const main = event.currentTarget.closest('main');
    if (main) {
      main.scrollTop = 0;
      main.scrollIntoView();
    }
  }

  if (round) {
    return (
      <nav
        aria-label={t('common.pagination')}
        className={cn(
          // Bottom right on desktop, as every page bar.
          'flex shrink-0 items-center gap-4 lg:justify-end',
          className,
        )}
      >
        {/* As wide as the widest page ("Page 12 of 12"), so the buttons
            never move. */}
        <span
          className="grid text-right text-sm whitespace-nowrap text-tertiary tabular-nums"
          aria-label={t('common.pageOf', { page, count: pageCount })}
        >
          <span aria-hidden className="invisible col-start-1 row-start-1">
            {t('common.pageOf', { page: pageCount, count: pageCount })}
          </span>
          <span className="col-start-1 row-start-1">
            <span className="text-primary">{t('common.page', { page })}</span>{' '}
            {t('common.ofCount', { count: pageCount })}
          </span>
        </span>
        <span className="flex items-center gap-2">
          <Tooltip label={t('common.previous')}>
            <button
              type="button"
              className={ROUND_STEP}
              aria-label={t('common.previous')}
              disabled={page <= 1}
              onClick={event => goTo(event, page - 1)}
            >
              <ChevronLeftIcon aria-hidden />
            </button>
          </Tooltip>
          <Tooltip label={t('common.next')}>
            <button
              type="button"
              className={ROUND_STEP}
              aria-label={t('common.next')}
              disabled={page >= pageCount}
              onClick={event => goTo(event, page + 1)}
            >
              <ChevronRightIcon aria-hidden />
            </button>
          </Tooltip>
        </span>
      </nav>
    );
  }

  return (
    <nav
      aria-label={t('common.pagination')}
      className={cn(
        // Bottom right on desktop, as every page bar.
        'flex items-center gap-3 lg:justify-end',
        className,
      )}
    >
      <Tooltip label={t('common.previous')}>
        <button
          type="button"
          className={ROUND_STEP}
          aria-label={t('common.previous')}
          disabled={page <= 1}
          onClick={event => goTo(event, page - 1)}
        >
          <ChevronLeftIcon aria-hidden />
        </button>
      </Tooltip>
      <span className="text-sm text-tertiary">
        {t('common.pageOf', { page, count: pageCount })}
      </span>
      <Tooltip label={t('common.next')}>
        <button
          type="button"
          className={ROUND_STEP}
          aria-label={t('common.next')}
          disabled={page >= pageCount}
          onClick={event => goTo(event, page + 1)}
        >
          <ChevronRightIcon aria-hidden />
        </button>
      </Tooltip>
    </nav>
  );
}

/** The page numbers shown: three, the current one with its neighbours
 * (the first three or the last three at either end). No first or last page
 * and no "…": Prev and Next reach the rest. */
export function pageWindow(page: number, pageCount: number): number[] {
  const count = Math.min(3, pageCount);
  const start = Math.max(1, Math.min(page - 1, pageCount - count + 1));
  return Array.from({ length: count }, (_, index) => start + index);
}

/** A page step, 28px round as ‹ and ›:
 * brand text, a dark fill on hover; the current page in the tertiary
 * button style (the foreground grey, brand text). */
const PAGE_STEP =
  'inline-flex size-7 shrink-0 items-center justify-center gap-1 rounded-full px-0 text-sm font-medium tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand-primary disabled:pointer-events-none [&_svg]:size-5';

/**
 * The page bar at the bottom of a long list (My farmers): fixed to the
 * bottom of the page over a shadow that fades the list out under it, in
 * the bottom right corner on desktop (40px from the right edge), centred
 * on a phone: an outlined ‹ icon button, three page numbers (the current one in the tertiary
 * button style: the foreground grey, numbered in the brand colour), an outlined › icon button.
 */
export function PagerBar({
  page,
  pageCount,
  onPageChange,
  className,
}: {
  page: number;
  pageCount: number;
  onPageChange: (page: number) => void;
  className?: string;
}) {
  const t = useT();
  function goTo(event: MouseEvent<HTMLButtonElement>, next: number) {
    onPageChange(next);
    const main = event.currentTarget.closest('main');
    if (main) {
      main.scrollTop = 0;
      main.scrollIntoView();
    }
  }
  return (
    <div
      className={cn(
        // The shadow: the page's background fading in from above, so the
        // list goes dark under the bar.
        'pointer-events-none sticky bottom-0 z-30 mt-auto bg-linear-to-b from-transparent via-background via-40% to-background px-10 pt-12 pb-6',
        className,
      )}
    >
      <nav
        aria-label={t('common.pagination')}
        className="pointer-events-auto flex flex-wrap items-center justify-center gap-x-cards gap-y-3 lg:justify-end"
      >
        <span
          className="sr-only"
          aria-label={t('common.pageOf', { page, count: pageCount })}
        >
          {t('common.pageOf', { page, count: pageCount })}
        </span>
        <div className="flex items-center gap-1">
          <Tooltip label={t('common.previous')}>
            <button
              type="button"
              aria-label={t('common.previous')}
              disabled={page <= 1}
              onClick={event => goTo(event, page - 1)}
              className={cn(ROUND_STEP, 'mr-2')}
            >
              <ChevronLeftIcon aria-hidden />
            </button>
          </Tooltip>
          {pageWindow(page, pageCount).map(step => (
            <button
              key={step}
              type="button"
              aria-label={t('common.page', { page: step })}
              aria-current={step === page ? 'page' : undefined}
              onClick={event => goTo(event, step)}
              className={cn(
                PAGE_STEP,
                step === page
                  ? // The tertiary button style.
                    'bg-foreground text-brand-primary hover:overlay-hover'
                  : 'text-primary hover:bg-foreground hover:text-brand-primary',
              )}
            >
              {step}
            </button>
          ))}
          {/* More pages after the last one shown. */}
          {pageWindow(page, pageCount).at(-1)! < pageCount && (
            <span
              aria-hidden
              className="inline-flex h-7 min-w-7 items-center justify-center text-sm text-tertiary"
            >
              …
            </span>
          )}
          <Tooltip label={t('common.next')}>
            <button
              type="button"
              aria-label={t('common.next')}
              disabled={page >= pageCount}
              onClick={event => goTo(event, page + 1)}
              className={cn(ROUND_STEP, 'ml-2')}
            >
              <ChevronRightIcon aria-hidden />
            </button>
          </Tooltip>
        </div>
      </nav>
    </div>
  );
}
