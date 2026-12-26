import type { ComponentProps, ComponentType, ReactNode, SVGProps } from 'react';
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

/** A small card's label: 13px in white, its unit after it in grey
 * ("Today's price €/t"). Also the label of any outlined card (Before you
 * call, Crop types, Contact details), without a unit. */
export function SmallCardLabel({
  unit,
  className,
  children,
  ...props
}: ComponentProps<'span'> & {
  /** The unit, in the tertiary grey after the label. */
  unit?: string;
}) {
  return (
    <span
      data-slot="small-card-label"
      className={cn('text-small leading-5 text-primary', className)}
      {...props}
    >
      {children}
      {unit && <span className="text-tertiary"> {unit}</span>}
    </span>
  );
}

/**
 * The small card (decided by Louise, 26 Dec 2026): one figure in an
 * outlined box, no fill, 12px corners, 16px padding all round. Its label
 * first (SmallCardLabel: 13px white, the unit in grey), then the value at
 * 18px with its icon before it in the brand colour. In a grid, the values
 * stay level along the bottom however the labels wrap.
 */
export function SmallCard({
  label,
  unit,
  icon: Icon,
  value,
  className,
  ...props
}: Omit<ComponentProps<'div'>, 'children'> & {
  label: string;
  unit?: string;
  /** A Sprout icon for what the figure is, e.g. DealIcon for a price. */
  icon?: ComponentType<SVGProps<SVGSVGElement>>;
  /** The figure, or what stands in for it (e.g. "N/A" in grey). */
  value: ReactNode;
}) {
  return (
    <div
      data-slot="small-card"
      className={cn(
        'flex min-w-0 flex-col justify-between gap-1 rounded-lg border border-[var(--background-color-background)] p-4',
        className,
      )}
      {...props}
    >
      <SmallCardLabel unit={unit}>{label}</SmallCardLabel>
      <span className="flex min-w-0 items-center gap-2 text-lg leading-6 whitespace-nowrap text-primary">
        {Icon && (
          <Icon aria-hidden className="size-5 shrink-0 text-brand-primary" />
        )}
        {value}
      </span>
    </div>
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
