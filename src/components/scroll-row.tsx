import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from '../icons/sprout';
import { cn } from '../lib/utils';
import { useScrollSync } from './scroll-sync';

// A single row that scrolls sideways (no scrollbar). Where more of it is
// hidden (to the right, or to the left once scrolled), a shadow fades that
// edge into the page (or into the card it sits on: `fadeClassName`). With
// `arrows`, hovering it shows a small arrow on each edge that has more,
// which scrolls that way.

export function ScrollRow({
  children,
  className,
  rowClassName,
  fadeClassName = 'to-grey-400',
  'aria-label': ariaLabel,
  arrows = false,
  sync = false,
}: {
  /** Scrolls as one with the other such rows under a ScrollSync (a
   * list's columns). */
  sync?: boolean;
  /** Small scroll arrows on the edges, shown on hover. */
  arrows?: boolean;
  children: ReactNode;
  className?: string;
  /** On the scrolling row itself, e.g. to stretch its items. */
  rowClassName?: string;
  /** The colour the edges fade into, as a gradient `to-` class. */
  fadeClassName?: string;
  'aria-label'?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const lead = useScrollSync(ref, sync);
  const [more, setMore] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const row = ref.current;
    if (!row) {
      return;
    }
    function update() {
      if (row) {
        setMore(row.scrollLeft + row.clientWidth < row.scrollWidth - 1);
        setScrolled(row.scrollLeft > 1);
      }
    }
    update();
    row.addEventListener('scroll', update, { passive: true });
    // Not in every browser (or in tests); then only scrolling updates it.
    const observer =
      typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(update);
    observer?.observe(row);
    for (const child of Array.from(row.children)) {
      observer?.observe(child);
    }
    return () => {
      row.removeEventListener('scroll', update);
      observer?.disconnect();
    };
  }, [children]);

  function scrollBy(direction: -1 | 1) {
    const row = ref.current;
    lead();
    row?.scrollBy?.({
      left: direction * Math.max(row.clientWidth * 0.6, 80),
      behavior: 'smooth',
    });
  }
  const arrow = (direction: -1 | 1, shown: boolean) => (
    <button
      type="button"
      tabIndex={-1}
      aria-hidden
      onClick={() => scrollBy(direction)}
      className={cn(
        'absolute top-1/2 z-10 flex size-6 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-foreground text-brand-primary opacity-0 shadow-lg transition-opacity duration-150 hover:border-brand-primary',
        direction < 0 ? 'left-0' : 'right-0',
        shown ? 'group-hover/scroll:opacity-100' : 'pointer-events-none',
      )}
    >
      {direction < 0 ? (
        <ChevronLeftIcon className="size-4" />
      ) : (
        <ChevronRightIcon className="size-4" />
      )}
    </button>
  );

  return (
    <div className={cn('group/scroll relative min-w-0', className)}>
      <div
        ref={ref}
        role={ariaLabel ? 'group' : undefined}
        aria-label={ariaLabel}
        className={cn(
          // A scrolling row never squeezes its items: each keeps its width.
          // Relative, so what is placed inside it (screen-reader labels)
          // is clipped by it too, not left to widen the page.
          'relative flex items-center gap-inline overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden [&>*]:shrink-0',
          rowClassName,
        )}
      >
        {children}
      </div>
      <div
        aria-hidden
        data-testid="scroll-row-shadow-start"
        className={cn(
          'pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-l from-transparent transition-opacity duration-150',
          fadeClassName,
          scrolled ? 'opacity-100' : 'opacity-0',
        )}
      />
      <div
        aria-hidden
        data-testid="scroll-row-shadow"
        className={cn(
          'pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-r from-transparent transition-opacity duration-150',
          fadeClassName,
          more ? 'opacity-100' : 'opacity-0',
        )}
      />
      {arrows && arrow(-1, scrolled)}
      {arrows && arrow(1, more)}
    </div>
  );
}
