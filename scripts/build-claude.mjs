// Builds claude/project/: the files of the "Bloom – SI product design" page in
// Claude (a Design System artifact), all from this repository:
//   tokens.json            ← tokens/bloom.tokens.json (+ provenance)
//   README.md              ← README.md
//   fonts/*                ← assets/fonts
//   components/bundle.js   ← src + docs/demos, one IIFE with React inside (window.Bloom)
//   components/bundle.css  ← Tailwind over src/styles/bloom.css and every class used
//   components/<Name>/     ← preview.html mounting docs/demos/<Name>.tsx,
//                            README.md from docs/components/<Name>.md
//   components/Cover/      ← docs/cover.html
// Then publish claude/project as the page's project/ folder (AGENTS.md says how).

import { execFileSync } from 'node:child_process';
import { cpSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync, existsSync } from 'node:fs';
import { build } from 'esbuild';

const root = new URL('..', import.meta.url).pathname;
const out = `${root}claude/project`;
const work = `${root}claude/.build`;
rmSync(`${root}claude`, { recursive: true, force: true });
mkdirSync(`${out}/components`, { recursive: true });
mkdirSync(work, { recursive: true });

const demos = readdirSync(`${root}docs/demos`)
  .filter(file => file.endsWith('.tsx') && !file.startsWith('_'))
  .map(file => file.replace(/\.tsx$/, ''))
  .sort();

// 1. The bundle: every component and icon, the demos, and mount().
const entry = `${work}/entry.tsx`;
writeFileSync(
  entry,
  `import { createRoot } from 'react-dom/client';
import * as components from '../../src/index';
import * as icons from '../../src/icons/index';
${demos.map(name => `import ${name}, { meta as ${name}Meta } from '../../docs/demos/${name}';`).join('\n')}

const demos = { ${demos.map(name => `${name}: { Demo: ${name}, meta: ${name}Meta }`).join(', ')} };

export * from '../../src/index';
export * from '../../src/icons/index';
export { demos };

/** Mounts a demo by name into an element (the previews call this). */
export function mount(name: keyof typeof demos, element: HTMLElement) {
  const { Demo } = demos[name];
  createRoot(element).render(
    <components.BloomProvider>
      <Demo />
    </components.BloomProvider>,
  );
}
void icons;
`,
);
const header = {
  format: 4,
  namespace: 'Bloom',
  components: demos.map(name => ({ name })),
};
await build({
  entryPoints: [entry],
  bundle: true,
  format: 'iife',
  globalName: 'Bloom',
  minify: true,
  jsx: 'automatic',
  define: { 'process.env.NODE_ENV': '"production"' },
  loader: { '.png': 'dataurl' },
  // SVGs as base64 data URLs: a plain-text one breaks inside CSS url() (the
  // masked marks in logo.tsx).
  plugins: [
    {
      name: 'svg-base64',
      setup(builder) {
        builder.onLoad({ filter: /\.svg$/ }, ({ path }) => ({
          contents: `export default ${JSON.stringify(`data:image/svg+xml;base64,${readFileSync(path).toString('base64')}`)};`,
          loader: 'js',
        }));
      },
    },
  ],
  banner: { js: `/* @ds-bundle: ${JSON.stringify(header)} */` },
  outfile: `${out}/components/bundle.js`,
  logLevel: 'warning',
});
const bundle = readFileSync(`${out}/components/bundle.js`, 'utf8');
if (/<\/script|<!--/i.test(bundle)) {
  writeFileSync(
    `${out}/components/bundle.js`,
    bundle.replace(/<\/script/gi, '<\\/script').replace(/<!--/g, '\\x3C!--'),
  );
}

// 2. The stylesheet: Tailwind over Bloom's CSS and every class in src and the
// demos. The page's own tokens.css loads the fonts, so the @font-face rules go.
writeFileSync(
  `${work}/preview.css`,
  `@import 'tailwindcss';\n@import '../../src/styles/bloom.css';\n@source '../../src';\n@source '../../docs';\n`,
);
execFileSync(
  `${root}node_modules/.bin/tailwindcss`,
  ['-i', `${work}/preview.css`, '-o', `${work}/bundle.css`, '--minify'],
  { cwd: root, stdio: 'inherit' },
);
writeFileSync(
  `${out}/components/bundle.css`,
  readFileSync(`${work}/bundle.css`, 'utf8').replace(/@font-face\{[^}]*\}/g, ''),
);

// 3. A card per demo.
for (const name of demos) {
  const source = readFileSync(`${root}docs/demos/${name}.tsx`, 'utf8');
  const group = /group: '([^']+)'/.exec(source)?.[1] ?? 'Components';
  const height = /height: (\d+)/.exec(source)?.[1] ?? '240';
  const subtitle = /subtitle: (['"])(.*?)\1/.exec(source)?.[2] ?? '';
  mkdirSync(`${out}/components/${name}`, { recursive: true });
  writeFileSync(
    `${out}/components/${name}/preview.html`,
    `<!-- @dsCard group="${group}" height=${height} subtitle="${subtitle.replace(/"/g, '&quot;')}" -->
<!doctype html>
<html><head><style>html, body { margin: 0; min-height: 100%; background: var(--background-color-background); color: var(--text-color-primary); }</style></head>
<body class="bg-background text-primary font-sans antialiased"><div id="root"></div>
<script>Bloom.mount(${JSON.stringify(name)}, document.getElementById('root'));</script>
</body></html>
`,
  );
  const guide = `${root}docs/components/${name}.md`;
  if (existsSync(guide)) {
    cpSync(guide, `${out}/components/${name}/README.md`);
  } else {
    console.warn(`No guidelines for ${name}: docs/components/${name}.md`);
  }
}
mkdirSync(`${out}/components/Cover`, { recursive: true });
cpSync(`${root}docs/cover.html`, `${out}/components/Cover/preview.html`);

// 4. Tokens, README and fonts.
const tokens = JSON.parse(readFileSync(`${root}tokens/bloom.tokens.json`, 'utf8'));
let sha = 'uncommitted';
try {
  sha = execFileSync('git', ['rev-parse', '--short', 'HEAD'], { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
} catch {
  // A repository with no commit yet.
}
tokens.meta = {
  source: 'code',
  repo: 'bloom',
  ref: `main@${sha}`,
  paths: { tokens: ['tokens/bloom.tokens.json'], fonts: ['assets/fonts'], docs: ['README.md', 'docs/components'] },
  synced: new Date().toISOString().slice(0, 10),
};
writeFileSync(`${out}/tokens.json`, `${JSON.stringify(tokens, null, 2)}\n`);
cpSync(`${root}README.md`, `${out}/README.md`);
mkdirSync(`${out}/fonts`, { recursive: true });
for (const font of readdirSync(`${root}assets/fonts`)) {
  cpSync(`${root}assets/fonts/${font}`, `${out}/fonts/${font}`);
}
// Asset group notes. The pictures themselves are uploads the index names
// (AGENTS.md, Publishing to Claude).
cpSync(`${root}docs/assets`, `${out}/assets`, { recursive: true });
rmSync(work, { recursive: true, force: true });
console.log(`claude/project written: ${demos.length} components at ${sha}`);
