# Pagination

Previous and next steps with the page number, and the PagerBar under long lists.

## When to use

- `Pagination`: a list paged inside a card. `round` gives the farmer list's look: "Page 1 of 9" and two outlined round steps.
- `PagerBar`: the bar fixed to the bottom of a long page (My farmers), in the bottom right corner on desktop with 40px to the right edge (centred on a phone), with three page numbers (the current one and its neighbours, no first or last page) between ‹ and › icon buttons; every step 28px round; the current page in the tertiary button style (the foreground grey, numbered in white); the ‹ and › steps outlined in white (white, not the brand colour: decided by Louise, 26 Dec 2026); a grey "…" after them when there are more pages.

## Props

- `page`, `pageCount`, `onPageChange`, on both.
- `round`: Pagination only.

## Rules

Changing page scrolls the list back to its top. Previous and next are outlined round icon buttons (‹ and ›, 28px; every pagination button is 28px) with their names in a tooltip on hover, on every pagination. A step with nowhere to go is shown in grey, not hidden, so nothing moves.

On desktop every page bar, Pagination included, sits at the bottom right of its list.
