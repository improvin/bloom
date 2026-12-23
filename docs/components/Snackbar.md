# Snackbar

A brand card (brand-primary fill, a 1px tertiary border, dark text) in the top-right corner that confirms what just happened and goes by itself after 6 seconds.

## When to use

Confirming an action whose result is not otherwise visible, such as Task saved. Never for errors that need an answer.

## Usage

Wrap the app in `SnackbarProvider`, then call `useSnackbar()({ title, caption?, icon?, action? })`; `action` is `{ label, onClick? }`, a tertiary button under the caption that also closes it. A newer snackbar replaces the one shown. It is announced politely to screen readers.

## Rules

The card hugs its content, up to 500px, 16px in on every side. The icon (24px) is the title's dark colour, on the first line with the title (16px medium); a plain X (24px, no outline) sits at the right of that line, at least 60px from the title. The caption (16px) is under them, links underlined. An action is a tertiary button (dark fill, brand text) under the caption. Without an action it is just the icon, title, caption and X (the version without a button): use it when there is nothing to acknowledge.
