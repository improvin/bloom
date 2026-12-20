# Card

The raised container in the foreground grey with 12px corners, with CardTitle, Chip and Avatar.

## Parts

- `Card`: `rounded-lg bg-foreground p-5`. Every card is `rounded-lg`, never `rounded-xl`.
- `CardTitle`: a sentence-case label in `text-sm` (14px), white (`text-primary`), at the left, and the card's icon in its top right corner, top-aligned. Pass the icon as `icon`, such as `DealIcon` for a price; it takes the text's colour.
- `Chip`: a small white-text pill in the background grey, such as a crop, hugging its content. Put it on a card: on the page it has no visible fill.
- `Avatar`: a floating circle (the glass of FloatingCard) with up to two brand-primary initials of a farm or person. Hovered, it shows a brand-primary outline and the full name in a tooltip.

## Rules

Space the blocks inside a card `gap-cards` apart. Cards are flat: no shadow.
