import { useState } from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from '../icons/sprout';
import { cn } from '../lib/utils';
import { useLocale, useT } from '../lib/text';

// The date fields' calendar (in place of the browser's own, which cannot
// take the app's colours): a month, Monday first, on the foreground grey.
// ‹ and › step a month; the chosen day is filled in the brand colour,
// today outlined in it; the others white, brand-coloured while hovered.
// Dates are YYYY-MM-DD, as a date input's value.

function monthFormat(locale: string) {
  return new Intl.DateTimeFormat(locale, {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

function pad(value: number) {
  return String(value).padStart(2, '0');
}

/** YYYY-MM-DD for a year, a month (0–11) and a day. */
function isoDay(year: number, month: number, day: number) {
  return `${year}-${pad(month + 1)}-${pad(day)}`;
}

/** Today on this device, as YYYY-MM-DD. */
export function localToday(now = new Date()) {
  return isoDay(now.getFullYear(), now.getMonth(), now.getDate());
}

/** The year and month (0–11) a YYYY-MM-DD falls in. */
function monthOf(date: string) {
  const [year, month] = date.split('-').map(Number);
  return { year: year!, month: month! - 1 };
}

export function Calendar({
  value,
  onChoose,
  today = localToday(),
}: {
  /** The chosen day, or '' for none. */
  value: string;
  onChoose: (date: string) => void;
  today?: string;
}) {
  const t = useT();
  const locale = useLocale();
  const [shown, setShown] = useState(() => monthOf(value || today));
  const first = new Date(Date.UTC(shown.year, shown.month, 1));
  const days = new Date(Date.UTC(shown.year, shown.month + 1, 0)).getUTCDate();
  // Blank cells before the 1st, Monday first.
  const lead = (first.getUTCDay() + 6) % 7;

  function step(by: number) {
    const next = new Date(Date.UTC(shown.year, shown.month + by, 1));
    setShown({ year: next.getUTCFullYear(), month: next.getUTCMonth() });
  }

  const stepButton =
    'flex size-8 items-center justify-center rounded-full text-brand-primary hover:bg-black/30 focus-visible:ring-1 focus-visible:ring-brand-primary focus-visible:outline-none [&_svg]:size-5';

  return (
    <div className="flex w-[280px] flex-col gap-2">
      <div className="flex items-center justify-between">
        <button
          type="button"
          aria-label={t('common.previousMonth')}
          onClick={() => step(-1)}
          className={stepButton}
        >
          <ChevronLeftIcon aria-hidden />
        </button>
        <p aria-live="polite" className="text-sm font-medium text-primary">
          {monthFormat(locale).format(first)}
        </p>
        <button
          type="button"
          aria-label={t('common.nextMonth')}
          onClick={() => step(1)}
          className={stepButton}
        >
          <ChevronRightIcon aria-hidden />
        </button>
      </div>
      <div role="grid" className="grid grid-cols-7 gap-1 text-center">
        {t('common.weekdays')
          .split(' ')
          .map(day => (
            <span
              key={day}
              role="columnheader"
              className="text-xsmall leading-6 text-tertiary"
            >
              {day}
            </span>
          ))}
        {Array.from({ length: lead }, (_, index) => (
          <span key={`lead-${index}`} aria-hidden />
        ))}
        {Array.from({ length: days }, (_, index) => {
          const date = isoDay(shown.year, shown.month, index + 1);
          const chosen = date === value;
          return (
            <button
              key={date}
              type="button"
              aria-label={date}
              aria-pressed={chosen}
              aria-current={date === today ? 'date' : undefined}
              onClick={() => onChoose(date)}
              className={cn(
                'mx-auto flex size-9 items-center justify-center rounded-full text-sm tabular-nums focus-visible:ring-1 focus-visible:ring-brand-primary focus-visible:outline-none',
                chosen
                  ? 'bg-brand-primary font-medium text-secondary'
                  : date === today
                    ? 'text-brand-primary ring-1 ring-brand-primary ring-inset hover:bg-black/30'
                    : 'text-primary hover:bg-black/30 hover:text-brand-primary',
              )}
            >
              {index + 1}
            </button>
          );
        })}
      </div>
    </div>
  );
}
