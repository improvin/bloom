# MenuFlyout

The collapsed side menu's labels: hovering an icon opens its name, to its right, in the shared dropdown panel.

## Props

- `label`: the item's name.
- `tag`: a Tag right of the name, 8px from it: `{ label: 'WIP' }` (passive) for a page that is not ready, or `{ label: 'New', variant: 'new' }`.
- `icon`: the item's icon, drawn again in the flyout over the item's own.
- `current`: the page shown; its row darker, in brand-primary.
- `disabled`: not available; its name in the disabled grey.
- `reason`: why a disabled item is not available, under its name, such as Coming soon.
- `children`: the menu item, one element that takes a ref.

`MENU_FLYOUT_ITEM`: the classes for a menu item's hover area, 44px square. `menuItemClass({ current, disabled })` adds its state: a brand-primary icon for the page shown, a disabled-grey icon with no hover fill for a disabled item.

## Rules

It looks like a menu, not a tooltip pill, because these are the menu's own items.

The flyout is joined to the item: its glass wraps the item's icon, which stays in the same place in default, hover and clicked, and runs on to the name. It is 44px tall, as the item, and as wide as its name: 4px between the icon and the name, 16px after the name. The page shown has a darker row with its icon and name in brand-primary. A disabled item's icon and name are grey, and its flyout says why under its name.

One click opens the page: on the item's icon, or anywhere on the flyout, which clicks the item. A disabled item's flyout does nothing.
