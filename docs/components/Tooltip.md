# Tooltip

A short line of text in a dark box (12px corners) that explains a control, and TooltipRich, a help icon that opens a caption card.

## Parts

- `Tooltip`: `label`, `side` (`top` by default), one child that takes a ref. Every icon-only button has one (Button's `tooltip` adds it).
- `TooltipRich`: `label` (what it explains, for screen readers) and `text`. Its help icon takes the colour of the text beside it.

## Rules

Tooltips show on hover only, never on keyboard focus and never open by default.

An icon is always the same colour as the text beside it (the ? and ⓘ icons take the text's colour, `currentColor`).
