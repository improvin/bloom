# SectionCard

A card with an icon and title in brand-primary that folds to its header with a chevron.

## When to use

Sections of a detail page that the user may want out of the way, such as Contracts or Fields on a farmer.

## Props

- `title`, `icon` (a Sprout icon), `titleNote` (after the title, tertiary grey), `titleTooltip` (on hover of the title).
- `action`: top right, before the chevron, while open (a toggle, say), 12px from it. 12px is the default gap for any button beside a chevron button. With `actionWhenClosed` it stays in the same place while the card is folded too.
- `open` and `onOpenChange`: open or folded, set from outside; without `open` the card keeps its own state.
- `small`: 20px icons, for a card inside a list row.
- `defaultOpen`, `onOpenChange`.
- `className`, `closedClassName`, `bodyClassName`.

## Rules

Where the card is too narrow for the action beside the title, the action moves to its own line rather than wrapping the title.
