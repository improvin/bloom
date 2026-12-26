# Select

A button that opens a list of options, one of which is chosen, built on Radix Select and the shared dropdown panel.

## When to use

Choosing one of three or more options. For several choices use `MultiSelect`; for two use `Toggle`.

## Props

- `value`, `onValueChange`, `options` (`{ value, label }`).
- `variant`: `default` (filled with the floating glass, as FloatingCard: the foreground grey at 85% over a 24px blur; a brand-primary outline while hovered or open) | `filled` (brand-primary pill, dark text: a list's main filters) | `selector` (the dark selector button) | `quiet` (outlined, no fill) | `tertiary` (filled as the tertiary Button, on a card: the page's grey with brand text; it hugs its label as `selector`).
- `size`: `default` (44px) | `sm` (36px, 13px text; on `selector` and `tertiary` too, e.g. a list's filters).
- `size`: `default` | `sm`.
- `icon`: before the value, saying what kind of thing is chosen. It takes the brand colour, as the chevron (dark on `filled`).
- `options[].icon`: an option's own icon, such as a crop's `CropIcon`, shown before its label in the list and on the button once chosen, in the brand colour.
- `disabled`, `title`, `aria-label`.

## Rules

A Select always fills its container's width: its icon and value at the left, the chevron-down at the right edge. The icon is often a filter icon (`FilterIcon`), for a list's filters. Crop icons are always in the brand colour. Set the width on the container. The exception is `variant="selector"`, a list's filter: it hugs its label, with at least 20px between the label and the chevron, and a label too long for the room is cut with "…".

The list is at least as wide as its button, wider where its options need it (up to 24rem), and opens 8px below it. The chosen option is ticked.

One icon at most on the button, at the left: the filter icon when the Select filters (then the chosen option's icon shows in the list only), otherwise the chosen option's own icon, such as a crop. An option with no icon, such as All crops, is text only at the very left. The chevron down is always at the right.
