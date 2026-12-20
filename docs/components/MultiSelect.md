# MultiSelect

A dropdown where several options can be ticked; its width never changes, whatever is chosen.

## When to use

Filters where several values may apply, such as regions.

## Props

- `values`, `onValuesChange`, `options`.
- `allLabel`: shown when nothing is chosen, and the first menu item, which clears the choice.
- `variant`: `dark` (default: the floating glass pill, as FloatingCard) | `filled` (brand-primary pill).
- `aria-label`.

## Rules

Nothing chosen shows `allLabel`, one choice shows its name, and several show "Multiple". The menu stays open while ticking.
