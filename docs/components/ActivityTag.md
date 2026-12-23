# ActivityTag

A pill showing a farmer's activity, such as a new message or tasks due today, on the farmer row or the farmer's page.

## When to use

Sparingly: tags are only for the things the user most needs to act on. One or two per farmer at most.

## Props

- `icon`: a Sprout icon for the activity (`TextIcon` for a message, `InfoIcon` for tasks).
- `tone`: `primary` (default, brand-primary) | `secondary` (brand-secondary) | `accent` (a soft blue): the icon's colour. Never success, warning or error: those colours mean a state and belong to StatusTag.
- `look`: `filled` (default: the card grey, a thin white/15 border, white text, the icon in the tone) | `semantic` (the tone at 15% over the card grey as an opaque fill, text and icon in the tone).
- `onClick`: makes it a button that opens the activity; a border in the text colour shows on hover and focus.
- `activityTagClass({ tone, look, interactive })`: the same classes for a tag that is a link (a router `Link` to the activity); `interactive` adds a border in the text colour on hover and focus.
- `children`: the label. A number leads it, in the label's own colour, never in brackets: "1 New", "2 tasks today".

## Rules

Use the `semantic` look for activity and last-contact information wherever it appears, such as "1 New", "2 tasks today" and "Last message: 3 Sept".


24px tall, 12px in at the sides, a 16px icon 8px from 13px text. On the farmer row it sits on the row's top border, at the left.
