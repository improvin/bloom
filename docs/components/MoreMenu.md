# MoreMenu

The ⋯ button that opens a menu of less-used actions, in the shared dropdown panel.

## When to use

Actions that belong to one thing (a call, a farmer) but do not earn a button of their own. Keep the main action as a button outside the menu.

## Props

- `label`: the button's accessible name, such as "More for this call".
- `items`: `{ label, onSelect, disabled?, danger? }`. A `danger` item is drawn in the error colour; put it last.
