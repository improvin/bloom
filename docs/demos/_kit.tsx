import type { ReactNode } from 'react';

// Layout for the demos on the Claude design-system page: a labelled row per
// variant, on the page background.

export interface DemoMeta {
  /** The section the card sits in on the page. */
  group: 'Actions' | 'Forms' | 'Containers' | 'Display' | 'Chips & tags' | 'Feedback' | 'Navigation' | 'Icons';
  /** The card's height in px. */
  height: number;
  /** One line under the card's name. */
  subtitle?: string;
}

export function Demo({ children }: { children: ReactNode }) {
  return <div className="flex min-h-screen flex-col gap-section bg-background p-6 font-sans text-primary">{children}</div>;
}

export function Variant({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-inline">
      <p className="text-xsmall leading-4 font-medium tracking-[0.04em] text-tertiary uppercase">
        {label}
      </p>
      <div className="flex flex-wrap items-center gap-cards">{children}</div>
    </div>
  );
}
