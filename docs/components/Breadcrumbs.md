# Breadcrumbs

The path under a page title, in xsmall caps and tertiary grey; the current page is bolder.

## Props

- `crumbs`: `{ label, to?, onClick? }`. A step links (`to`, through the app's router link from `BloomProvider`) or acts (`onClick`). The last crumb is the current page.

## Rules

An earlier step turns brand-primary only while hovered or pressed.
