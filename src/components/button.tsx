import { cva, type VariantProps } from 'class-variance-authority';
import { Slot } from 'radix-ui';
import {
  Children,
  isValidElement,
  useRef,
  type ComponentProps,
  type ReactNode,
} from 'react';
import { cn } from '../lib/utils';
import { Tooltip } from './tooltip';

// shadcn/ui button after the Sprout Button component: pills, medium (44px,
// 16px medium text, 24px icons) and small (36px, 13px text, 16px icons).
// default = Sprout primary, outline = secondary, tertiary = tertiary. Hover
// and press darken with Sprout's overlays; every style turns into a grey
// outline when disabled. Keyboard focus looks like hover (Sprout has no
// focus ring): no extra border round a focused or active button.
//
// A button hugs its content: its text never spills out of it. Only when the
// page is too narrow for it does it shrink (never under its 100px minimum),
// and its label is cut short with "…". Icon buttons never shrink.
//
// `collapse`: where its card is too narrow for every button (a container
// under 24rem, the nearest `@container`), the button turns into an icon
// button of its size, and its label shows as a tooltip on hover (instead of
// the button being pushed down to a line of its own). A `tooltip` given as
// well shows while it is full size.

const buttonVariants = cva(
  'inline-flex max-w-full items-center justify-center gap-1 whitespace-nowrap rounded-full border border-transparent font-medium transition-colors focus-visible:outline-none disabled:pointer-events-none disabled:border-grey-300 disabled:bg-transparent disabled:bg-none disabled:text-disabled [&_svg]:shrink-0',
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
        icon: 'size-11 shrink-0 [&_svg]:size-6',
        /** The small icon button: 36px, an 18px icon (as every small
         * button). */
        'icon-sm': 'size-9 shrink-0 [&_svg]:size-4.5',
      },
      // A button hugs its content. Full width (a selector, a row-wide
      // action): icon and label sit at the left, and a trailing icon such
      // as a chevron sits at the right edge.
      width: {
        hug: '',
        full: 'w-full justify-start [&>svg:last-child:not(:first-child)]:ml-auto',
      },
      collapse: { true: 'shrink-0', false: '' },
    },
    // A link is text in a sentence: no minimum width.
    compoundVariants: [
      { variant: 'link', className: 'min-w-0' },
      // Collapsed (a container under 24rem): square, icon only. The label
      // stays in the button (font size 0) for screen readers.
      {
        collapse: true,
        size: 'sm',
        className:
          '@max-[24rem]:size-9 @max-[24rem]:min-w-0 @max-[24rem]:gap-0 @max-[24rem]:px-0! @max-[24rem]:text-[0px]',
      },
      {
        collapse: true,
        size: 'default',
        className:
          '@max-[24rem]:size-11 @max-[24rem]:min-w-0 @max-[24rem]:gap-0 @max-[24rem]:px-0! @max-[24rem]:text-[0px]',
      },
    ],
    defaultVariants: {
      variant: 'default',
      size: 'default',
      width: 'hug',
      collapse: false,
    },
  },
);

/** The label's text in one span that is cut short with "…" when the button
 * has to shrink (text next to text, such as "Barley · Feed" written in
 * parts, stays one label); icons and other elements stay as they are. */
function truncateText(children: ReactNode) {
  const out: ReactNode[] = [];
  let text: (string | number)[] = [];
  const flush = () => {
    if (text.length > 0) {
      out.push(
        <span key={`text-${out.length}`} className="min-w-0 truncate">
          {text.join('')}
        </span>,
      );
      text = [];
    }
  };
  Children.toArray(children).forEach(child => {
    if (typeof child === 'string' || typeof child === 'number') {
      text.push(child);
    } else {
      flush();
      out.push(child);
    }
  });
  flush();
  return out;
}

/** The text in a button's children (through an `asChild` link). */
function textOf(node: ReactNode): string {
  return Children.toArray(node)
    .map(child =>
      typeof child === 'string' || typeof child === 'number'
        ? String(child)
        : isValidElement<{ children?: ReactNode }>(child)
          ? textOf(child.props.children)
          : '',
    )
    .join('')
    .trim();
}

export function Button({
  className,
  children,
  variant,
  size,
  width,
  collapse,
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
  const ref = useRef<HTMLButtonElement>(null);
  const button = (
    <Comp
      ref={ref}
      data-slot="button"
      data-collapse={collapse || undefined}
      className={cn(
        buttonVariants({ variant, size, width, collapse, className }),
      )}
      {...props}
    >
      {asChild ? children : truncateText(children)}
    </Comp>
  );
  if (collapse && tooltip !== false) {
    // The label as a tooltip while the button is an icon; else the
    // tooltip given, if any.
    const collapsed = () =>
      !!ref.current && getComputedStyle(ref.current).fontSize === '0px';
    return (
      <Tooltip
        label={() => (collapsed() || !tooltip ? textOf(children) : tooltip)}
        when={() => collapsed() || !!tooltip}
      >
        {button}
      </Tooltip>
    );
  }
  const label =
    tooltip ??
    ((size === 'icon' || size === 'icon-sm') &&
    typeof props['aria-label'] === 'string'
      ? props['aria-label']
      : false);
  return label ? <Tooltip label={label}>{button}</Tooltip> : button;
}
