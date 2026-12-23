# StatusTag

A pill showing a state, success, warning or error, in the palette's colours, with the state's own icon.

## When to use

Only when something needs attention (Overdue) or to make clear that nothing more is needed (Completed). The default state shows no status: a task that is simply open has no tag.

## Props

- `status`: `success` (CheckCircleIcon) | `warning` (InfoIcon; Sprout has no warning triangle) | `error` (ErrorIcon).
- `look`: `filled` (default: the card grey, white text, the icon in the state's colour) | `semantic` (the state’s colour at 15% over the card grey as an opaque fill, text and icon in the colour).
- `iconOnly`: the icon alone in a 24px circle; the label is read to screen readers only.
- `children`: the label (text).

## Rules

The same pill as ActivityTag: 24px, 12px sides, 16px icon, 13px text. Colours are `success`, `warning` and `error` from the palette, never others; and those colours are used on statuses only (Needs attention, Overdue, Completed), never on activity. `statusTagClass(status, look)` gives the pill's classes for a state with its own content.
