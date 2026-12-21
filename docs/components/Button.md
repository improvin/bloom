# Button

A pill button in six styles and three sizes, after Sprout's Button.

## When to use

- `default` (primary): the one main action of a card, dialog or page. Use one per group.
- `outline` (secondary): the alternative beside it, such as Cancel.
- `tertiary`: an action on a dark fill that should not compete, such as Add task in a section header.
- `ghost`: an icon or text action with no fill until hovered.
- `link`: an underlined text action inside content, such as Change farmer. The underline is the disabled grey and turns brand-primary on hover or focus.
- `destructive`: deletes or ends something, such as End call.

## Props

- `variant`: `default` | `outline` | `tertiary` | `ghost` | `link` | `destructive`.
- `size`: `default` (44px, 16px text, 24px icons) | `sm` (36px, 13px text, 18px icons) | `icon` (44px square) | `icon-sm` (36px square, 18px icon: a small icon button, such as a snackbar's close).
- `width`: `hug` (default, as wide as its content) | `full` (fills its container: icon and label at the left, a trailing icon such as a chevron at the right edge).
- `collapse`: where its card is too narrow (the nearest `@container` under 24rem), the button turns into an icon button of its size, and its label shows as a tooltip on hover. It needs an icon.
- `tooltip`: what the button does, shown on hover. An icon button shows its `aria-label` unless you pass `false`.
- `asChild`: renders the child element (a link) with the button's look.

## Rules

- A button hugs its content. Its text never overflows the button. Only when the page width forces it does the button shrink (down to its 100px minimum), and then its label is shortened with "…". Icon buttons never shrink, and a scrolling row (`ScrollRow`) never squeezes its buttons.
- A card hugs its content: nothing spills out of it. Where a card is too narrow for all its buttons, give them `collapse` so they turn into icon buttons; never let a button reach past the card's edge. SectionCard, CollapsibleSection and Dialog are containers already; elsewhere add `@container` to the card.
- Use `width="full"` only where the button fills a row, such as a selector.
- A full-width button left-aligns its icon and label, and right-aligns a trailing icon (the chevron on a selector).
- Minimum button width is 100px (`default` and `sm`). Icon buttons stay square, and `link` and filter chips have no minimum.
- In a row of two, the secondary action sits at the left edge and the main action at the right edge (`justify-between`).
- Every icon-only button has an `aria-label`.
- Hover and press darken the fill with `overlay-hover` and `overlay-pressed`. Every style turns into a grey outline when disabled.

Every small (36px) button has 18px icons: `sm`, `icon-sm`, the filter chip's ×, the pagers' ‹ ›, the More menu's ⋯ and the dialog's close.

A button with an icon before its label has 4px less padding at the left: 16px instead of 20px. The right side stays 20px.
