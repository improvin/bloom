# Card

The raised container in the foreground grey with 12px corners, with CardTitle, SmallCard, Chip and Avatar.

## Parts

- `Card`: `rounded-lg bg-foreground p-5`. Every card is `rounded-lg`, never `rounded-xl`.
- `CardTitle`: a sentence-case label in `text-sm` (14px), white (`text-primary`), at the left, and the card's icon in its top right corner, top-aligned. Pass the icon as `icon`, such as `DealIcon` for a price; it takes the text's colour.
- `SmallCard`: one figure in an outlined box on a card: no fill, outlined in the background grey, `rounded-lg`, 16px padding (`p-4`) on every side. The label first, then the value at 18px with its Sprout icon before it in the brand colour. Pass `label`, `unit`, `icon` and `value`; for no data pass "N/A" in `text-tertiary` as the value. In a grid the values stay level along the bottom however the labels wrap. Space small cards `gap-cards` (16px) apart.
- `SmallCardLabel`: the small card's label, 13px (`text-small`) in white, with its `unit` after it in the tertiary grey. Every outlined card's label uses it (Before you call, Crop types, Contact details), in sentence case, never caps.
- `Chip`: a small white-text pill in the background grey, such as a crop, hugging its content. Put it on a card: on the page it has no visible fill.
- `Avatar`: a floating circle (the glass of FloatingCard) with up to two brand-primary initials of a farm or person. Hovered, it shows a brand-primary outline and the full name in a tooltip.

## Rules

Space the blocks inside a card `gap-cards` apart. Cards are flat: no shadow.
