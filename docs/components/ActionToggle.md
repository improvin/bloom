# ActionToggle

A toggle that is also the button: two ways to do one thing, such as Capture call with the phone or without it, in Toggle's pill track.

## When to use

One action with two ways of doing it, where one is the usual way and space is tight, such as the agent panel's Capture call. Where there is room (the agent panel in full screen), use two Buttons instead: the usual way as the primary, the other as `outline`. Where the toggle is too narrow for its labels, use the same two Buttons stacked, of one width.

## Behaviour

- Full width. The chosen way is a medium button filled in brand-primary with its label, taking the rest of the track. Clicking it does it.
- The other way is a round icon button (44px) in the secondary style, outlined in brand-primary, with its label as a tooltip on hover. Clicking it chooses it without doing it.
- Each icon stays on its own side and in the same place, chosen or not: the first way's at the left, the second's at the right. The label sits beside its icon: left-aligned for the first way, right-aligned for the second. This is an exception to the leading-icon rule, so the icon never moves.
- The track keeps room for the longest label, so choosing the other way never resizes it; a label is cut with "…" only when the track is too narrow.

## Props

- `options`: exactly two `{ value, label, icon }`.
- `value`, `onValueChange`: the chosen way.
- `onAction`: the chosen way was clicked.
- `aria-label`: what the two ways are for.
