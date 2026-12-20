import type { ComponentProps, ComponentType, SVGProps } from 'react';
import { cn } from '../lib/utils';
import { FLOATING_CARD } from './floating';
import { Tooltip } from './tooltip';

export function Card({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      data-slot="card"
      className={cn('rounded-lg bg-foreground p-5 text-primary', className)}
      {...props}
    />
  );
}

/** A card's title: a sentence-case label, 14px white, at the left, and an
 * optional icon in the card's top right corner (top-aligned). */
export function CardTitle({
  icon: Icon,
  className,
  children,
  ...props
}: ComponentProps<'h3'> & {
  /** A Sprout icon for what the card is about, e.g. DealIcon for a price. */
  icon?: ComponentType<SVGProps<SVGSVGElement>>;
}) {
  return (
    <h3
      data-slot="card-title"
      className={cn(
        'flex items-start justify-between gap-4 text-sm text-primary',
        className,
      )}
      {...props}
    >
      <span className="min-w-0">{children}</span>
      {Icon && <Icon aria-hidden className="size-5 shrink-0" />}
    </h3>
  );
}

/** A small white-text pill, e.g. for crops (its icon in the brand colour),
 * hugging its content. */
export function Chip({ className, ...props }: ComponentProps<'span'>) {
  return (
    <span
      data-slot="chip"
      className={cn(
        'inline-flex items-center rounded-full bg-background px-3 py-1 text-small text-primary',
        className,
      )}
      {...props}
    />
  );
}

/** A floating circle (FLOATING_CARD's glass) with the brand-primary
 * initials of a farm or person; the full name in a tooltip on hover, and a
 * brand-primary outline while hovered. */
export function Avatar({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map(word => word[0]?.toUpperCase())
    .join('');
  return (
    <Tooltip label={name}>
      <span
        role="img"
        aria-label={name}
        className={cn(
          FLOATING_CARD,
          'inline-flex size-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold text-brand-primary transition-colors hover:border-brand-primary',
          className,
        )}
      >
        {initials}
      </span>
    </Tooltip>
  );
}
