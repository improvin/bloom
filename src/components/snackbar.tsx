import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ComponentType,
  type ReactNode,
  type SVGProps,
} from 'react';
import { Button } from './button';
import { CloseIcon } from '../icons/sprout';
import { useT } from '../lib/text';
import { cn } from '../lib/utils';

// Sprout's Snackbar/Notification: a light brand card (brand-primary mixed
// with white) with dark text, in the top right corner, as wide as its
// content (500px at most), 16px in on every side. The icon (24px, dark, as
// the title) and the title (16px medium) on the first line, a plain X at the
// right of it, 60px clear; the caption below (16px), and an optional dark
// pill action under that. It goes by itself after a few seconds; a newer one
// replaces it. Announced politely to screen readers.

const SHOW_MS = 6000;

export interface Snack {
  title: string;
  caption?: string;
  icon?: ComponentType<SVGProps<SVGSVGElement>>;
  /** A button under the caption, e.g. "Okay, got it"; closes it too. */
  action?: { label: string; onClick?: () => void };
}

const SnackbarContext = createContext<(snack: Snack) => void>(() => {});

/** Shows a snackbar in the top right corner. */
export function useSnackbar() {
  return useContext(SnackbarContext);
}

export function SnackbarProvider({ children }: { children: ReactNode }) {
  const t = useT();
  const [snack, setSnack] = useState<(Snack & { id: number }) | null>(null);
  const show = useCallback(
    (next: Snack) => setSnack({ ...next, id: Date.now() }),
    [],
  );
  useEffect(() => {
    if (!snack) {
      return;
    }
    const timer = setTimeout(() => setSnack(null), SHOW_MS);
    return () => clearTimeout(timer);
  }, [snack]);
  const value = useMemo(() => show, [show]);
  const Icon = snack?.icon;
  return (
    <SnackbarContext.Provider value={value}>
      {children}
      <div
        role="status"
        aria-live="polite"
        className="pointer-events-none fixed top-4 right-4 z-50 flex w-[500px] max-w-[calc(100vw-32px)] justify-end"
      >
        {snack && (
          <div
            key={snack.id}
            data-testid="snackbar"
            className="pointer-events-auto flex w-fit max-w-full flex-col gap-2 rounded-lg border border-tertiary bg-brand-primary p-4 text-secondary shadow-lg shadow-black/30"
          >
            {/* Top-aligned: the X on the title's line. */}
            <div className="flex items-start justify-between gap-15">
              <p className="flex items-center gap-3 text-base leading-6 font-medium">
                {Icon && <Icon aria-hidden className="size-6 shrink-0" />}
                {snack.title}
              </p>
              <button
                type="button"
                aria-label={t('common.close')}
                onClick={() => setSnack(null)}
                className="flex size-6 shrink-0 items-center justify-center rounded-full hover:bg-black/10 focus-visible:outline-2 focus-visible:outline-secondary [&_svg]:size-6"
              >
                <CloseIcon aria-hidden />
              </button>
            </div>
            {snack.caption && (
              <p className="text-base leading-6 [&_a]:underline [&_a]:underline-offset-4">
                {snack.caption}
              </p>
            )}
            {snack.action && (
              <Button
                variant="tertiary"
                onClick={() => {
                  snack.action?.onClick?.();
                  setSnack(null);
                }}
                className="mt-2 w-fit focus-visible:outline-2 focus-visible:outline-secondary"
              >
                {snack.action.label}
              </Button>
            )}
          </div>
        )}
      </div>
    </SnackbarContext.Provider>
  );
}
