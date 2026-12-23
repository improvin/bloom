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

## IconButtonToggle

Two views in a pill track, each with an icon: the chosen one is a brand-primary pill with its icon and word; the other shows only its icon.

### When to use

Switching between two views of the same content where each has a clear icon, such as Graph and List on Today's price. Use `Toggle` when the options have no icons.

### Props

- `options`: exactly two `{ value, label, icon }` (a Sprout icon).
- `value`, `onValueChange`: the chosen option.
- `inverted`: the track in the background grey, for a toggle on a card.
- `iconOnly`: icons only, the chosen one filled (see Rules).
- `aria-label`: what is being chosen.

### Rules

- The chosen option: brand-primary fill, its icon then its word in the dark text colour.
- The other: only its icon, in brand-primary, as a round icon button (32px) on the track; its word is its accessible name and shows in a tooltip on hover, which also tints it.
- Choosing the other swaps them: the icon moves into the pill, before the word, and the first option's icon stays at the left.
- `iconOnly`: both options are round 32px icon buttons; the chosen one is filled in brand-primary with its icon in the dark text colour, the other is its icon in brand-primary. Each names itself in a tooltip on hover. Use it where the words do not fit, such as a narrow card.
- 40px high: the track has 4px inside it round the options and 8px between the chosen pill and the icon button.
