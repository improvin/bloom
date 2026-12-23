# Dropdown

The one dropdown panel and option row that every select, menu, popover and field list in the app is built from.

## When to use

Building any new dropdown. Never give a dropdown its own styling or width.

## Parts

- `DROPDOWN_SURFACE`, `DROPDOWN_LIST`, `DROPDOWN_OPTION`: classes for Radix Select, DropdownMenu and Popover contents.
- `DROPDOWN_WIDTH`: the panel's width (`select`, `menu`, `popover`, `field`): at least its selector's, and wider where the options need it (such as farmer names under a narrow selector), up to 24rem and the room on screen.
- `DROPDOWN_OFFSET` (8px): the gap below the selector.
- `SELECTOR_BUTTON`: the selector pill in `filled`, `dark` and `quiet` looks. It hugs its label, with at least 20px between the label and the chevron; a label too long for the room is cut with "…".
- `DropdownList`, `DropdownOption`: a combobox's list under its field; an option is `active` while hovered or picked with the arrows.

## Rules

Options and the field or button that opens them are both Body (`text-base`, 16px). A selector (the field or button that opens a dropdown) is fully rounded: `Input shape="pill"`, or the selector pill. Every dropdown's field or button has a brand-primary chevron-down (`ChevronDownIcon`, 24px) at its right edge, the label at its left.

A selector is filled with the floating glass by default (as FloatingCard); the brand-primary `filled` pill is the exception. The panel is liquid glass, as the farmer search bar (the foreground grey at 85% over a 24px blur), with 12px corners, 8px padding and 4px between 48px options. A hovered or highlighted option darkens and turns brand-primary.
