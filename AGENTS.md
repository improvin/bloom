# Bloom agent guide

Bloom is the single source of truth for Kenobi's design. A change starts
here, and then flows to two places: Kenobi, which imports this package,
and the "Bloom – SI product design" page in Claude, which is built from
this repository. Never change a design value in Kenobi or on the Claude
page directly; a change made there is overwritten by the next sync.

Read `README.md` first: it is the brand book, and its rules bind every
change here.

## Non-negotiables

- Use `yarn` (classic) and Node 24 (`export PATH=/opt/homebrew/opt/node@24/bin:$PATH`).
- Every value lives in `tokens/bloom.tokens.json`. `src/styles/tokens.css` is
  generated from it: change the JSON, then run `yarn build:tokens`.
- A company theme sets two colours, nothing else: `brand-primary` (the
  brand colour) and `brand-secondary` (a set hex code). Hover is always
  `brand-primary` under a 25% black overlay (`overlay-hover`, and
  `--color-brand-primary-hover` in `base.css`): never give a theme its own
  hover colour. Every other token holds one value for all companies.
- Components take text through `useT()` (from `src/lib/text.tsx`) and
  links through `useLink()`. A new string gets an English default in
  `BLOOM_TEXT` under the key Kenobi already uses, if Kenobi has one.
- Use synthetic data only in demos and tests: made-up farm and person names.
- Braces on every `if`; no one-line `if`.

## Changing a token

1. Edit the token in `tokens/bloom.tokens.json`, and its `usage` sentence
   if what it is for changed.
2. Run `yarn build:tokens`.
3. Check contrast: text tokens reach 4.5:1 on `surface-background` and
   `surface-foreground` in every theme.
4. Correct any value or description of the token in `README.md`.
5. Run `yarn check`, then publish (below).

Done when `yarn check` passes and the README states no stale value.

## Adding or changing a component

1. Make the change in `src/components/<name>.tsx`. Export anything new from
   `src/index.ts`.
2. Add or update its tests in a `*.spec.tsx` file beside it.
3. Update its demo in `docs/demos/<Name>.tsx`: one `Variant` row per variant,
   size and state the component has.
4. Update its guidelines in `docs/components/<Name>.md`. The first sentence
   is the summary. Then cover when to use it, its props, and its rules.
5. Run `yarn check` and `yarn build:claude`, then look at every changed demo
   in both themes with `node scripts/gallery.mjs` (it writes
   `claude/gallery.html`; serve the `claude/` folder over http to view it).

Done when every variant in the code has a row in the demo and both themes
render it correctly.

## Adding a company theme

1. Add `{ "id": "<id>", "name": "<Company>" }` to `color.themes`, after
   `hankkija`. Hankkija must stay first: it is the default.
2. Give `brand-primary` and `brand-secondary` a value for the new id. Take the colours
   from the company's own logo files, never from memory.
3. Add its logo, mark and login photo under `assets/brand/` and
   `assets/backgrounds/`.
4. Check `text-secondary` on `brand-primary` reaches 4.5:1, then follow
   steps 2–5 of "Changing a token".

Kenobi also needs the id in `packages/shared` (`themes.ts`) and a `BRANDS`
entry in `apps/web/src/lib/brand.ts`. Those are Kenobi changes, made in the
Kenobi repository.

## Publishing to Claude

The Claude page is the artifact `ddb6f5e9-9831-4fce-bc47-959565b81602`
(https://claude.ai/artifact/UNwX1tLzQ6B1NA8fZ9s37F), a Design System kept
in files. Its logos and photos are uploads named in its index's
`assetGroups`: keep those records, and upload a new picture with
`upload_asset` before naming it there. The index sets
`"editing": "code"`, so the page is read-only and this repository is its
only writer.

1. Run `yarn build:claude`. It writes the page's files to `claude/project/`.
2. Call `list_files` on the artifact, then `publish_files` with `mode: "patch"`
   and one entry per file under `claude/project/`, served as
   `project/<its path>`. Put any `project/components/<Name>/` path the build no
   longer writes in `remove`.
3. In the last call, publish `project/design-system.json`. Read it first
   and keep every key; set `lastChange` (`by`, `at` now, `via: "Claude Code ·
   bloom@<short sha>"`, and a one-line `note`).

Done when the artifact's file list matches `claude/project/` plus the index.

## Kenobi

Kenobi imports this package (`@improvin/bloom`): its stylesheet, its
components and its icons. After a change here lands, bump Bloom's
version in Kenobi and run Kenobi's checks. Kenobi's own rules are in its
`AGENTS.md`.

Kenobi still uses names Bloom has changed. Move them over when Kenobi
switches to Bloom:

- `brand` is `brand-primary`. `brand-hover` is `brand-primary-hover`, now
  worked out from the primary in `base.css`, not set per theme.
- `pink-500` is gone: the T&Cs total bar (`TcsSection.tsx`) uses
  `bg-brand-primary`. Pink stays only where the Improvin logo or favicon
  draws it, in their own files.
