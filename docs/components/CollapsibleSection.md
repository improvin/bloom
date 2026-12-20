# CollapsibleSection

A titled group with its count that can be hidden and shown with a round chevron button.

## When to use

Groups in a list, such as Today and Done in My tasks.

## Props

- `title`, `count`.
- `action`: left of the chevron while open, such as Add task: an outlined small Button (`variant="outline" size="sm"`), 36px tall like the chevron button.
- `onCard`: kept for callers; the count badge no longer changes on a card.
- `defaultOpen`, `headingClassName`, `className`.

The count is a semantic badge: brand-primary fill with the number in the secondary (dark) text colour, on the page and on a card.

