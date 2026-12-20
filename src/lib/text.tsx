import {
  createContext,
  useContext,
  type ComponentType,
  type ReactNode,
} from 'react';

// Bloom's components carry no translations of their own: the app hands them
// its translate function, its date locale and its link component through
// <BloomProvider>. Without one they speak English, format dates en-GB and
// link with a plain <a>. The keys are the app's (Kenobi's) message keys, so
// Kenobi passes its own t unchanged.

/** The English text for every key a Bloom component shows. */
export const BLOOM_TEXT = {
  'common.close': 'Close',
  'common.previous': 'Previous',
  'common.next': 'Next',
  'common.prevShort': 'Prev',
  'common.hide': 'Hide',
  'common.show': 'Show',
  'common.breadcrumb': 'Breadcrumb',
  'common.pagination': 'Pagination',
  'common.page': 'Page {page}',
  'common.pageOf': 'Page {page} of {count}',
  'common.ofCount': 'of {count}',
  'common.previousMonth': 'Previous month',
  'common.nextMonth': 'Next month',
  'common.weekdays': 'Mo Tu We Th Fr Sa Su',
  'common.aboutTooltip': 'About {label}: {text}',
  'farmers.removeFilter': 'Remove filter: {label}',
  'farmers.multiple': 'Multiple',
} as const;

export type BloomTextKey = keyof typeof BLOOM_TEXT;
export type BloomVars = Record<string, string | number>;
export type BloomTranslate = (key: BloomTextKey, vars?: BloomVars) => string;

/** A link as the app routes it (Kenobi: react-router's Link). */
export type BloomLink = ComponentType<{
  to: string;
  className?: string;
  children?: ReactNode;
}>;

function englishT(key: BloomTextKey, vars?: BloomVars) {
  const text: string = BLOOM_TEXT[key];
  if (!vars) {
    return text;
  }
  return text.replace(/\{(\w+)\}/g, (match, name: string) =>
    name in vars ? String(vars[name]) : match,
  );
}

function PlainLink({
  to,
  className,
  children,
}: {
  to: string;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <a href={to} className={className}>
      {children}
    </a>
  );
}

interface BloomContext {
  t: BloomTranslate;
  locale: string;
  Link: BloomLink;
}

const Context = createContext<BloomContext>({
  t: englishT,
  locale: 'en-GB',
  Link: PlainLink,
});

export function BloomProvider({
  t = englishT,
  locale = 'en-GB',
  Link = PlainLink,
  children,
}: {
  /** The app's translate function; English when left out. */
  t?: BloomTranslate;
  /** The locale dates are written in (fi-FI, sv-FI, en-GB). */
  locale?: string;
  /** The app's router link; a plain <a> when left out. */
  Link?: BloomLink;
  children: ReactNode;
}) {
  return (
    <Context.Provider value={{ t, locale, Link }}>{children}</Context.Provider>
  );
}

/** The translate function the app provided. */
export function useT(): BloomTranslate {
  return useContext(Context).t;
}

/** The locale dates are written in. */
export function useLocale(): string {
  return useContext(Context).locale;
}

/** The app's link component. */
export function useLink(): BloomLink {
  return useContext(Context).Link;
}
