# Input

A text field with a grey outline that turns brand-primary when focused. Its text is Body (`text-base`, 16px), as the dropdown options under it.

## When to use

Every single-line text entry: search, names, numbers. While a field has focus, the text being typed is in brand-primary; it turns white once the user leaves the field. An empty field shows short guiding text in tertiary grey, saying what to do: "Type to search".

## Props

- `shape`: `field` (12px corners, `rounded-lg`; the default, for fields you type into) | `pill` (fully rounded: search bars and selectors).
- `icon`: an icon inside the field at the left, 20px, in brand-primary. A search bar always has the magnifier (`SearchIcon`).

Every prop of a native `<input>`. Give it a visible label or an `aria-label`.

## Search bar width

A search bar is never wider than 600px, however wide its row (decided by Louise, 26 Dec 2026). The `pill` shape applies it; a search bar built by hand takes `SEARCH_MAX_WIDTH` (`max-w-[600px]`).
