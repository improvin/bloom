import type { ReactNode } from 'react';
import { CheckCircleIcon, ErrorIcon, InfoIcon } from '../icons/sprout';
import { cn } from '../lib/utils';

// Tags are used sparingly: only for what the user most needs to act on.
// Both kinds are 24px pills with a 16px icon and 13px text, in two looks:
// "filled" is the card grey with a thin border, white text and the icon in
// its colour (as on Kenobi's farmer rows); "semantic" fills the pill with
// the tone at 15% over the card grey (opaque, so nothing shows through,
// such as the border of the card it sits on) and gives the text and icon
// the tone itself.

/** ActivityTag colours: the two brand colours and the accent. success,
 * warning and error belong to StatusTag only. */
export type ActivityTone = 'primary' | 'secondary' | 'accent';
type Status = 'success' | 'warning' | 'error';
export type TagLook = 'filled' | 'semantic';

// Whole class names, so Tailwind sees them.
const ICON_COLOUR: Record<ActivityTone | Status, string> = {
  primary: '[&_svg]:text-brand-primary',
  secondary: '[&_svg]:text-brand-secondary',
  accent: '[&_svg]:text-accent',
  success: '[&_svg]:text-success',
  warning: '[&_svg]:text-warning',
  error: '[&_svg]:text-error',
};

const SEMANTIC: Record<ActivityTone | Status, string> = {
  primary:
    'bg-[color-mix(in_srgb,var(--color-brand-primary)_15%,var(--background-color-foreground))] text-brand-primary',
  secondary:
    'bg-[color-mix(in_srgb,var(--color-brand-secondary)_15%,var(--background-color-foreground))] text-brand-secondary',
  accent:
    'bg-[color-mix(in_srgb,var(--color-accent)_15%,var(--background-color-foreground))] text-accent',
  success:
    'bg-[color-mix(in_srgb,var(--color-success)_15%,var(--background-color-foreground))] text-success',
  warning:
    'bg-[color-mix(in_srgb,var(--color-warning)_15%,var(--background-color-foreground))] text-warning',
  error:
    'bg-[color-mix(in_srgb,var(--color-error)_15%,var(--background-color-foreground))] text-error',
};

function pillClass(tone: ActivityTone | Status, look: TagLook) {
  return cn(
    'inline-flex h-6 shrink-0 items-center gap-2 rounded-full border px-3 text-small leading-5 whitespace-nowrap [&_svg]:size-4 [&_svg]:shrink-0',
    look === 'filled'
      ? cn('border-white/15 bg-foreground text-primary', ICON_COLOUR[tone])
      : cn('border-transparent', SEMANTIC[tone]),
  );
}

/** ActivityTag's classes, for a tag that is a link (e.g. a router Link to
 * the activity): `interactive` adds the brand border on hover and focus,
 * as ActivityTag with `onClick`. */
export function activityTagClass({
  tone = 'primary',
  look = 'filled',
  interactive = false,
}: {
  tone?: ActivityTone;
  look?: TagLook;
  interactive?: boolean;
} = {}) {
  return cn(
    pillClass(tone, look),
    interactive &&
      'transition-colors hover:border-brand-primary focus-visible:border-brand-primary focus-visible:outline-none',
  );
}

/** StatusTag's pill classes, for a state shown with its own content. */
export function statusTagClass(status: Status, look: TagLook = 'filled') {
  return pillClass(status, look);
}

/** A farmer's activity, such as a new message or tasks due today, on the
 * farmer row or the farmer's page. With `onClick` it is a button that
 * opens that activity. */
export function ActivityTag({
  icon,
  tone = 'primary',
  look = 'filled',
  onClick,
  className,
  children,
  ...aria
}: {
  icon: ReactNode;
  tone?: ActivityTone;
  look?: TagLook;
  onClick?: () => void;
  className?: string;
  children: ReactNode;
  'aria-label'?: string;
}) {
  const classes = cn(pillClass(tone, look), className);
  const content = (
    <>
      <span aria-hidden className="flex">
        {icon}
      </span>
      {children}
    </>
  );
  return onClick ? (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        classes,
        'transition-colors hover:border-brand-primary focus-visible:border-brand-primary focus-visible:outline-none',
      )}
      {...aria}
    >
      {content}
    </button>
  ) : (
    <span className={classes} {...aria}>
      {content}
    </span>
  );
}

const STATUS_ICON = {
  success: CheckCircleIcon,
  warning: InfoIcon,
  error: ErrorIcon,
} as const;

/** A state: success, warning or error, in the palette's colours, with its
 * own icon. `iconOnly` shows the icon alone in a 24px circle; the label is
 * then read by screen readers only. */
export function StatusTag({
  status,
  look = 'filled',
  iconOnly = false,
  className,
  children,
}: {
  status: Status;
  look?: TagLook;
  iconOnly?: boolean;
  className?: string;
  children: string;
}) {
  const Icon = STATUS_ICON[status];
  return (
    <span
      className={cn(
        pillClass(status, look),
        iconOnly && 'w-6 justify-center px-0',
        className,
      )}
      {...(iconOnly ? { role: 'img', 'aria-label': children } : {})}
    >
      <Icon aria-hidden />
      {!iconOnly && children}
    </span>
  );
}
