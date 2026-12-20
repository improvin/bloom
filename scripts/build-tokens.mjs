// Builds src/styles/tokens.css from tokens/bloom.tokens.json, the one source
// of Bloom's values. Run: yarn build:tokens. Never edit tokens.css by hand.
//
// A token's name picks its Tailwind v4 namespace, so the class says the name:
//   brand-*, success, error, warning, grey-*, pink-*  → --color-*        (bg-, text-, border-…)
//   surface-<x>                                       → --background-color-<x> (bg-<x>)
//   text-<x>                                          → --text-color-<x>       (text-<x>)
//   border-<x>                                        → --border-color-<x>     (border-<x>)
//   ring-offset-<x>                                   → --ring-offset-color-<x>
//   crop-<x>                                          → :root --color-crop-<x> (read at run time)
//   space-<x> → --spacing-<x>, radius-* and shadow-* as named, type styles → --text-<name>
// The first colour theme goes in @theme (the default); each further theme
// overrides its differing values under [data-theme='<id>'].

import { readFileSync, writeFileSync } from 'node:fs';

const tokens = JSON.parse(
  readFileSync(new URL('../tokens/bloom.tokens.json', import.meta.url), 'utf8'),
);
const [first, ...others] = tokens.color.themes;

function colourVar(name) {
  const rules = [
    [/^surface-/, '--background-color-'],
    [/^text-/, '--text-color-'],
    [/^border-/, '--border-color-'],
    [/^ring-offset-/, '--ring-offset-color-'],
  ];
  for (const [prefix, namespace] of rules) {
    if (prefix.test(name)) {
      return namespace + name.replace(prefix, '');
    }
  }
  return `--color-${name}`;
}

function valueIn(token, themeId) {
  if (typeof token.value === 'string') {
    return token.value;
  }
  return token.value[themeId] ?? token.value[first.id];
}

const theme = [];
const crops = [];
for (const token of tokens.color.tokens) {
  const line = `  ${colourVar(token.name)}: ${valueIn(token, first.id)};`;
  (token.name.startsWith('crop-') ? crops : theme).push(line);
}
for (const token of tokens.spacing.tokens) {
  theme.push(`  --spacing-${token.name.replace(/^space-/, '')}: ${token.value};`);
}
for (const token of tokens.radius.tokens) {
  theme.push(`  --${token.name}: ${token.value};`);
}
for (const token of tokens.shadow.tokens) {
  theme.push(`  --${token.name}: ${token.value};`);
}
theme.push(`  --font-sans: ${tokens.type.families.sans};`);
for (const style of tokens.type.groups.flatMap(group => group.styles)) {
  if (style.name === 'label-caps') {
    continue; // a utility in base.css, not a size
  }
  theme.push(`  --text-${style.name}: ${style.fontSize};`);
  theme.push(`  --text-${style.name}--line-height: ${style.lineHeight};`);
}

const themeBlocks = others.map(other => {
  const lines = tokens.color.tokens
    .filter(token => valueIn(token, other.id) !== valueIn(token, first.id))
    .map(token => `  ${colourVar(token.name)}: ${valueIn(token, other.id)};`);
  return `/* ${other.name} */\n[data-theme='${other.id}'] {\n${lines.join('\n')}\n}`;
});

const css = `/* Generated from tokens/bloom.tokens.json by scripts/build-tokens.mjs. Do not edit. */

/* ${first.name}: the default theme. */
@theme {
${theme.join('\n')}
}

${themeBlocks.join('\n\n')}

/* The crop palette: plain variables, read at run time by the field map. */
:root {
${crops.join('\n')}
}
`;

writeFileSync(new URL('../src/styles/tokens.css', import.meta.url), css);
console.log('src/styles/tokens.css written');
