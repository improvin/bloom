import { cva, type VariantProps } from 'class-variance-authority';
import { Slot } from 'radix-ui';
import type { ComponentProps } from 'react';
import { cn } from '../lib/utils';
import { Tooltip } from './tooltip';

// shadcn/ui button after the Sprout Button component: pills, medium (44px,
// 16px medium text, 24px icons) and small (36px, 13px text, 16px icons).
// default = Sprout primary, outline = secondary, tertiary = tertiary. Hover
// and press darken with Sprout's overlays; every style turns into a grey
// outline when disabled. Keyboard focus looks like hover (Sprout has no
// focus ring): no extra border round a focused or active button.

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-1 whitespace-nowrap rounded-full border border-transparent font-medium transition-colors focus-visible:outline-none disabled:pointer-events-none disabled:border-grey-300 disabled:bg-transparent disabled:bg-none disabled:text-disabled [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        default:
          'bg-brand-primary text-secondary hover:overlay-hover focus-visible:overlay-hover active:overlay-pressed',
        outline:
          'border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-secondary hover:overlay-hover focus-visible:bg-brand-primary focus-visible:text-secondary focus-visible:overlay-hover active:bg-brand-primary active:text-brand-primary active:overlay-pressed',
        tertiary:
          'bg-foreground text-brand-primary hover:overlay-hover focus-visible:overlay-hover active:overlay-pressed',
        ghost: 'text-brand-primary hover:bg-hover focus-visible:bg-hover',
        // Text only, underlined in the disabled grey (Sprout "Text Button"),
        // brand-primary on hover or focus: no fill or outline.
        link: 'h-auto px-0 text-brand-primary underline decoration-(--text-color-disabled) underline-offset-4 hover:decoration-brand-primary focus-visible:decoration-brand-primary disabled:border-transparent',
        destructive:
          'bg-error text-primary hover:overlay-hover focus-visible:overlay-hover active:overlay-pressed',
      },
      size: {
        // Text buttons are at least 100px wide (min-w-25), so a short label
        // such as OK still reads as a button.
        // A leading icon takes 4px off the left padding (20 → 16px).
        default:
          'h-11 min-w-25 px-5 text-base has-[>svg:first-child]:pl-4 [&_svg]:size-6',
        sm: 'h-9 min-w-25 px-5 text-small font-normal has-[>svg:first-child]:pl-4 [&_svg]:size-4.5',
        icon: 'size-11 [&_svg]:size-6',
        /** The small icon button: 36px, an 18px icon (as every small
         * button). */
        'icon-sm': 'size-9 [&_svg]:size-4.5',
      },
      // A button hugs its content. Full width (a selector, a row-wide
      // action): icon and label sit at the left, and a trailing icon such
      // as a chevron sits at the right edge.
      width: {
        hug: '',
        full: 'w-full justify-start [&>svg:last-child:not(:first-child)]:ml-auto',
      },
    },
    // A link is text in a sentence: no minimum width.
    compoundVariants: [{ variant: 'link', className: 'min-w-0' }],
    defaultVariants: { variant: 'default', size: 'default', width: 'hug' },
  },
);

export function Button({
  className,
  variant,
  size,
  width,
  asChild = false,
  tooltip,
  ...props
}: ComponentProps<'button'> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
    /** What the button does, on hover: an icon button shows its
     * aria-label by default; `false` for none. */
    tooltip?: string | false;
  }) {
  const Comp = asChild ? Slot.Root : 'button';
  const button = (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, width, className }))}
      {...props}
    />
  );
  const label =
    tooltip ??
    ((size === 'icon' || size === 'icon-sm') &&
    typeof props['aria-label'] === 'string'
      ? props['aria-label']
      : false);
  return label ? <Tooltip label={label}>{button}</Tooltip> : button;
}
