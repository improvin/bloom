# Bloom – SI product design.

Bloom is Improvin's design system and the source of truth for every token
and component in Kenobi. It is a dark, calm interface for people who buy
grain from farmers: dark grey surfaces, white text, and the company's brand
colour where something can be done.

## Company themes.

Kenobi is white-label. A company theme has two colours:

- **Primary**: the company's brand colour (`brand-primary`).
- **Secondary**: a set hex code (`brand-secondary`).

The hover colour is always the primary under a 25% black (`#000000`)
overlay, never a colour of its own. Every other colour, the type, the
spacing and the components stay the same for every company.

| Theme | When | brand-primary | brand-secondary |
| --- | --- | --- | --- |
| `hankkija`: Hankkija Puntari | Kenobi's default | `#b7c868` green | `#da8a1b` orange |
| `commonfields`: Commonfields | A made-up company, for demos of the white-label app | `#ffa866` orange | `#88b792` sage green |

- The theme is `data-theme="<id>"` on `<html>`. With no attribute the page
  shows Hankkija Puntari.
- Use `brand-primary` for what the user can act on: primary buttons, links,
  selected and focused states, and the text being typed.
- Dark text (`text-secondary`) goes on a `brand-primary` fill.
- Hovered, a `brand-primary` fill darkens with `overlay-hover`. Text and
  outlines that cannot take an overlay use `text-brand-primary-hover`
  (or `border-`), the same mix computed in `base.css`.
- `brand-secondary` is for accents beside `brand-primary`, and no component
  uses it yet. Dark text (`text-secondary`) goes on it too.
- To add a company, see "Adding a company theme" in `AGENTS.md`.

## Colour.

- **Surfaces.** The page is `surface-background` (#2a2a2a). Cards, menus and
  dialogs sit on it in `surface-foreground` (#1e1e1e). Anything raised is
  darker than the page.
- **Hover and press.** A filled control darkens under a black overlay:
  `overlay-hover` (25%) and `overlay-pressed` (40%). One rule works over
  every fill, so there are no per-colour hover shades.
- **Text.** Use `text-primary` (white) for content and `text-tertiary` for
  meta and captions. Use `text-secondary` (near black) on light fills.
  Long reading passages only (a transcript, an Agent message, a report's
  body) use `text-grey-100`, a warm off-white; never for labels or titles.
  `text-tertiary` and `error` were lightened from Sprout's values so both
  reach 4.5:1 on both surfaces.
- **States.** `success`, `error` and `warning` carry meaning only. A state
  is never the only signal: pair it with an icon or a word.
- **Activity.** An ActivityTag uses `brand-primary`, `brand-secondary` or
  `accent` (#7fb3d5, a soft blue), never a state colour, so `success`,
  `warning` and `error` keep meaning a state.
- **Crops.** `crop-*` colours are for the field map and the rotation bar
  only. That palette is not approved yet.
- **Raw values.** Use the tokens' class names, never raw hex. A colour
  Bloom lacks is added to `tokens/bloom.tokens.json` first.

## Type.

Mikro, Improvin's typeface, is the only family. It has a regular (400) and
a medium (500) cut, and the medium cut also stands in for semibold and
bold.

| Style | Size / line | Use |
| --- | --- | --- |
| `text-display` | 28 / 36 | The login title, a big figure |
| `text-2xl` | 20 / 28 | Page titles |
| `text-lg` | 18 / 28 | Card and dialog titles |
| `text-base` | 16 / 24 | Body text, medium buttons |
| `text-sm` | 14 / 20 | Dense rows |
| `text-small` | 13 / 20 | Row meta, captions, small buttons |
| `label-caps` | 13 / 20, medium, capitals | Section labels such as TODAY'S PRICE |
| `text-xsmall` | 11 / 16 | Breadcrumbs, menu headings, tags |

Names of crops and other things are capitalised: "Malting barley", not
"malting barley".

## Space, shape and depth.

- **Spacing.** There are three gaps, from widest to narrowest:
  - `gap-section` (24px) between a page's sections.
  - `gap-cards` (16px) between cards, and between the blocks inside a card.
  - `gap-inline` (8px) between chips, counts or buttons in a row, and
    between the rows of a list: farmer rows in My farmers, tasks in My tasks.

  Nothing inside a section is wider apart than `gap-cards`, so a section
  break always reads as one.
- **Radius.** Every card, menu and dialog is `rounded-lg` (12px), never
  `rounded-xl`. Buttons, fields and toggles are pills (`rounded-full`).
- **Depth.** `shadow-menu` is the only shadow, for dropdowns and popovers.
  Cards are flat.
- **Motion.** Motion is short and eased out (`cubic-bezier(0.22, 1, 0.36, 1)`).
  Use `animate-pop-in` when one control replaces another, `animate-open-page`
  for a page opened over another, and `animate-curtain-down` for Add new.
  Every animation stops under reduced motion.

## Layout rules.

- **Simple first.** Aim for the simplest, friendliest layout that does the
  job:
  - Show each piece of information once per card. If it's in the header,
    don't repeat it in the body.
  - One button per action in a view. If a header already has Add task, the
    list under it doesn't get a second one.
  - Tooltips and instructions are short and clear: one sentence, plain
    words, saying what happens, not how the UI works.
  - Keep rarely changed settings, such as language, in Settings and out
    of the working views.
- **Button order.** The secondary action (Cancel) sits at the left edge and
  the main action at the right edge, with `justify-between`. This holds in
  cards, dialogs, forms and page headers. Never group the two on one side.
- **Icons in a row.** Status icons sit top-left and close or icon buttons
  top-right, both aligned with the first line of text, never centred
  vertically.
- **Typing in a field.** Text being typed is brand-primary; once the field
  is left it is white. An empty field shows short guiding text in tertiary
  grey that says what to do, such as "Type to search".
- **Search bars.** A search bar is never wider than 600px, however wide
  its row (`SEARCH_MAX_WIDTH`).
- **Small cards.** A single figure sits on a `SmallCard`: outlined, 16px
  padding, its label 13px in white with the unit in grey after it. Every
  outlined card's label is set the same way (`SmallCardLabel`), never in
  caps.
- **Tags, sparingly.** Show a status tag only when something needs
  attention (Overdue) or to make clear nothing more is needed (Completed).
  The default state shows no status: a task that is simply open has no tag.
- **Buttons hug their content.** Text never overflows a button. Only when
  the page width forces it is the label shortened with "…".
- **Cards hug their content.** Nothing spills out of a card. Where a card
  is too narrow for all its buttons, they turn into icon buttons (Button's
  `collapse`), with the label as a tooltip on hover.
- **Folded sections.** Folded content is vertically centred: the same gap
  above as below. The visible content, such as the label and the chevron,
  keeps exactly the same position folded and expanded.
- **Counts.** A count is "(N)" in the regular weight and the tertiary grey
  (`Count`). In an ActivityTag the number leads the label instead: "1 New".
- **Tooltips.** Tooltips show on hover only, never on keyboard focus and
  never open by default. A dialog focuses its close button.
- **Dropdowns.** Every dropdown, menu and listbox uses the shared panel
  (`dropdown.tsx`) and is as wide as the control that opens it. The panel
  and the dark selector are liquid glass, as the farmer search bar:
  `bg-foreground/85` over `backdrop-blur-xl`.
- **Focus.** Keyboard focus is always visible: a 2px `brand-primary`
  outline, unless a component draws its own focus state.

## Iconography.

Every icon in Sprout v1.0, Improvin's Figma library, is in Bloom, as
`src/icons/sprout.tsx`, including those Kenobi does not use yet:

- Every icon is a 24px grid drawn in `currentColor`, so it takes the colour
  of its text. Size it with a class (`size-4`, `size-5`, `size-6`).
- An icon next to text is always the same colour as that text. Leave its
  colour to `currentColor`; only an icon on its own takes its own colour.
- Sprout's own (custom) icons come first; its Material-based icons are
  additions, for when a custom one is missing (a tractor is `TractorIcon`,
  not `AgricultureIcon`). Where Sprout has none, use the Material icon it is
  based on, marked "Not in Sprout v1.0" in the source.
- Names follow Sprout's (`generic/download` is `DownloadIcon`). Where a name
  was already taken, Sprout's group leads (`SideMenuSettingsIcon`,
  `GenericPlayIcon`); a second drawing of one name ends in `Alt`.
- Use no other icon set.
- `WeightIcon` means volume (tonnes) and `ImpactIcon` means CO2e.
- A crop shows its icon through `CropIcon`, so the same crop always gets the
  same icon. A crop Sprout has no icon for shows none.
- `AgentMark` (two sparkles) is the Agent, and `ImprovinMark`,
  `ImprovinWordmark` and `ImprovinBlock` are Improvin.

## Using Bloom in code.

Bloom is a source package: the consuming app compiles it with its own
Tailwind v4 and React 19.

```css
/* the app's stylesheet */
@import 'tailwindcss';
@import '@improvin/bloom/styles.css';
@source '../node_modules/@improvin/bloom/src';
```

```tsx
import { BloomProvider, Button } from '@improvin/bloom';
import { CloseIcon } from '@improvin/bloom/icons';

// Once, near the root: the app's translate function, date locale and router link.
<BloomProvider t={t} locale="fi-FI" Link={RouterLink}>
  <App />
</BloomProvider>;
```

Without a `BloomProvider`, components show English, format dates `en-GB`
and link with a plain `<a>`.

## Where things are.

| Path | What |
| --- | --- |
| `tokens/bloom.tokens.json` | Every token value: the only place values are set |
| `src/styles/tokens.css` | Generated from the tokens; never edited by hand |
| `src/styles/base.css` | Fonts, utilities (`overlay-hover`, `label-caps`, `menu-surface`, `panel-gradient`), motion, base rules |
| `src/components/` | The components |
| `src/icons/` | Sprout icons, `CropIcon`, the marks |
| `assets/` | Fonts, company logos, login photos |
| `docs/demos/`, `docs/components/` | Each component's live demo and guidelines, shown in Claude |

To change Bloom, follow `AGENTS.md`.
