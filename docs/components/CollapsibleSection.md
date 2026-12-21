# CollapsibleSection

A titled group with its count that can be hidden and shown with a round chevron button.

## When to use

Groups in a list, such as Today and Done in My tasks.

## Folded and open

- Folded, the content is vertically centred: the same gap above as below.
- The visible content, the title, count and chevron, keeps exactly the same position folded and open. Only what is below the heading row appears or goes.

## Props

- `title`, `count`.
- `action`: left of the chevron while open, such as Add task: an outlined small Button (`variant="outline" size="sm"`), 36px tall like the chevron button. Give it an icon and `collapse`: where the section is under 24rem wide it turns into an icon button, so the heading row never spills out of its card.
- `onCard`: kept for callers; the count badge no longer changes on a card.
- `defaultOpen`, `headingClassName`, `className`.

The count is a semantic badge: brand-primary fill with the number in the secondary (dark) text colour, on the page and on a card.

