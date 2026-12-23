# Dialog

A modal box over the dimmed page, with an icon, a title and a close button.

## When to use

A decision that must be made before going on, such as confirming Not recorded. Prefer inline editing for everything else.

## Props

- `open`, `onOpenChange`.
- `title`, `icon` (a Sprout icon, top left).
- `children`: the content and its actions.

## Rules

- 640px wide at most; the screen less 16px a side on a phone.
- 32px inner padding on every edge (24px on a phone).
- Actions: secondary at the left edge, main at the right edge. On a phone they stack full width with the main action on top.
- The dialog focuses its close button when it opens.
