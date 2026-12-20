# Calendar

The date fields' month calendar, Monday first, in place of the browser's own.

## When to use

Inside a date field's popover. Dates are `YYYY-MM-DD`, as a date input's value.

## Props

- `value`: the chosen day, or `''`.
- `onChoose(date)`.
- `today`: defaults to today on this device (`localToday()`).

## Rules

The chosen day is filled in brand-primary and today is outlined in it. The month name follows the locale given to `BloomProvider`; weekday initials come from `common.weekdays`.
