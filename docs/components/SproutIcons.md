# SproutIcons

Every icon from Sprout v1.0 (200, including those Kenobi does not use yet), as React components drawn in `currentColor` on a 24px grid. `VerifiedIcon` is a 100px badge, `ZoneIcon` is 22px and `CursorIcon` keeps its white fill and black outline.

## Usage

`import { CloseIcon } from '@improvin/bloom/icons'`, sized with a class (`size-4`, `size-5`, `size-6`). Each takes the props of an `<svg>`.

## Rules

- Sprout's own (custom) icons come first. The Material-based ones are additions, used only where Sprout has no custom icon for the thing. A tractor is `TractorIcon` (Sprout's farm/tractor), not `AgricultureIcon` (Material's tractor).
- Where Sprout has no icon at all, its Material base is used, marked "Not in Sprout v1.0" in the source.
- Use no other icon set.
- Names follow Sprout's. Where a name was taken, Sprout's group leads (`SideMenuSettingsIcon`, `GenericPlayIcon`, `ProgramOverviewIcon`); a second drawing of one name ends in `Alt`.
- `WeightIcon` means volume (tonnes) and `ImpactIcon` means CO2e.
- `FactoryIcon` is Sprout's sustainability/supplier, named for what it shows.
- Removed from Bloom (not to be used): Completed, generic/filter, Incoming request, Menu opened, Flower and Reductions downwards (alt).
