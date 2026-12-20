# ScrollRow

A single row that scrolls sideways with no scrollbar, its hidden edges fading out, with ScrollSync for rows that scroll as one.

## Props

- `arrows`: small arrows on each edge with more, shown on hover.
- `fadeClassName`: the colour the edges fade into, as a gradient `to-` class (`to-grey-400` by default; `to-foreground` on a card).
- `rowClassName`: on the scrolling row itself.
- `sync`: scrolls as one with the other synced rows under a `ScrollSync`, such as a list's header and its rows.
- `aria-label`.

## Rules

Chips in a scroll row hug their content: 16px padding on the left and right (`px-4`), no minimum width (`min-w-0`). A crop chip has its crop icon at the left.
