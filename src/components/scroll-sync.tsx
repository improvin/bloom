import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
  type RefObject,
} from 'react';

// Rows that scroll sideways as one: scrolling one of them (by hand, by its
// arrows, or by tabbing to something out of view) scrolls the others to
// the same place. For a list whose header and rows each scroll their
// columns: without it, a header and its values part ways.
//
// One row leads at a time: the one the user last touched, wheeled over,
// focused into or scrolled by its arrows. The others follow and never
// answer back, so a shorter row stopping at its own end does not pull the
// rest back with it.

class Sync {
  private left = 0;
  private leader: HTMLElement | null = null;
  private readonly rows = new Set<HTMLElement>();

  /** A row that comes later (the next page, a row folded again) starts
   * where the others are, or at its own end before that. */
  join(row: HTMLElement) {
    this.rows.add(row);
    row.scrollLeft = this.left;
  }

  leave(row: HTMLElement) {
    this.rows.delete(row);
    if (this.leader === row) {
      this.leader = null;
    }
  }

  lead(row: HTMLElement) {
    this.leader = row;
  }

  scrolled(row: HTMLElement) {
    // Scrolled with nobody leading (from code): it leads.
    this.leader ??= row;
    if (this.leader !== row || row.scrollLeft === this.left) {
      return;
    }
    this.left = row.scrollLeft;
    for (const other of this.rows) {
      if (other !== row && other.scrollLeft !== this.left) {
        other.scrollLeft = this.left;
      }
    }
  }
}

const ScrollSyncContext = createContext<Sync | null>(null);

export function ScrollSync({ children }: { children: ReactNode }) {
  const [sync] = useState(() => new Sync());
  return (
    <ScrollSyncContext.Provider value={sync}>
      {children}
    </ScrollSyncContext.Provider>
  );
}

const LEADS = ['pointerdown', 'touchstart', 'wheel', 'focusin'] as const;

/** With `enabled`, scrolls the element with the others under the nearest
 * ScrollSync; on its own outside one. Returns `lead`, to call before
 * scrolling the element from code on the user's behalf (an arrow). */
export function useScrollSync(
  ref: RefObject<HTMLElement | null>,
  enabled = true,
): () => void {
  const context = useContext(ScrollSyncContext);
  const sync = enabled ? context : null;
  useEffect(() => {
    const row = ref.current;
    if (!sync || !row) {
      return;
    }
    sync.join(row);
    const lead = () => sync.lead(row);
    const follow = () => sync.scrolled(row);
    row.addEventListener('scroll', follow, { passive: true });
    for (const event of LEADS) {
      row.addEventListener(event, lead, { passive: true });
    }
    return () => {
      row.removeEventListener('scroll', follow);
      for (const event of LEADS) {
        row.removeEventListener(event, lead);
      }
      sync.leave(row);
    };
  }, [sync, ref]);
  return useCallback(() => {
    if (sync && ref.current) {
      sync.lead(ref.current);
    }
  }, [sync, ref]);
}
