# SplitButton

A selector button: one primary pill split in two. The main half does the chosen option; the chevron at the right opens the list of options.

## When to use

One main action with a few other ways to do it, such as Call <farmer> (Call with phone, Call from this computer, Record without calling) or Capture incoming call (Capture without phone). Use a plain Button when there is only one way, and a MoreMenu for unrelated actions.

## Behaviour

- The first option is the default.
- Choosing an option in the menu only changes the main half (its icon and text) and marks it with a check. Nothing starts until the user presses the main half.
- An option that can't be used now stays listed, greyed out, with an optional note under it saying why. If the chosen option becomes unusable, the main half falls back to the first.

## Look

- Primary style on both halves; never greyed out unless the action really can't run.
- Icon and text at the left of the main half; the text is cut with "…" only when forced.
- Medium size: 44px high, both halves.
- The main half is a whole pill with a 1px dark outline, laid over the chevron's own outlined pill, whose left end tucks 40px under it.
- Chevron in the part of its pill that shows: 16px before it, 20px after; the main half takes the rest of the width.
- The chevron's pill is darkened with black at 25% at rest and 40% on hover or while its menu is open.
- Open or focused, the chevron keeps its colour; a ring shows focus.
- The menu is the shared dropdown panel, aligned to the right edge.

## Props

- `label`: the group's accessible name, e.g. "Call Helmi Malli".
- `options`: `{ value, label, mainLabel?, icon, disabled?, note? }`. `mainLabel` is shown on the main half when it differs from the menu label.
- `value`, `onChange`: the chosen option (controlled).
- `onMain(value)`: runs the chosen option.
- `mainLabel`, `mainDisabled`: override the main half, e.g. "Ringing…".
- `menuLabel`: the chevron's accessible name, e.g. "More ways to call".
- `menuDisabled`, `describedBy`.
