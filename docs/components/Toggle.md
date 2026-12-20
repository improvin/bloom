# Toggle

Two options in a pill track, after Sprout's Toggle: the chosen one filled in brand-primary.

## When to use

Switching between two views or modes of the same content, such as List and Map. For on/off use `Switch`; for three or more options use `Select`.

## Props

- `options`: exactly two `{ value, label, disabled? }`. A disabled option is muted and cannot be chosen.
- `value`, `onValueChange`: the chosen option.
- `inverted`: the track in the background grey, for a toggle on a card.
- `outlined`: an outline in brand-primary with no fill, for floating cards.
- `floating`: the floating glass track (as FloatingCard: the foreground grey at 85% over a blur), for a toggle straight on the photo or a map.
- `size`: `default` | `sm` (36px, as high as a small button).
- `aria-label`: what is being chosen.
