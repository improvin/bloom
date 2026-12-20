// Writes claude/gallery.html: every demo on one local page, with a theme
// switch, to look at the build before publishing. Run after build:claude.
import { readdirSync, writeFileSync } from 'node:fs';

const root = new URL('..', import.meta.url).pathname;
const names = readdirSync(`${root}claude/project/components`).filter(name => !name.includes('.') && name !== 'Cover');
writeFileSync(
  `${root}claude/gallery.html`,
  `<!doctype html><html data-theme="hankkija"><head><meta charset="utf-8"><title>Bloom gallery</title>
<style>@font-face{font-family:Mikro;font-weight:400;src:url(project/fonts/Mikro-Regular.woff2)}@font-face{font-family:Mikro;font-weight:500 700;src:url(project/fonts/Mikro-Medium.woff2)}</style>
<link rel="stylesheet" href="project/components/bundle.css"></head><body>
<div style="position:sticky;top:0;z-index:60;padding:12px 24px;background:#111;display:flex;gap:12px">
<button onclick="document.documentElement.dataset.theme='hankkija'" style="color:#fff">Hankkija</button>
<button onclick="document.documentElement.dataset.theme='commonfields'" style="color:#fff">Commonfields</button></div>
${names.map(name => `<section id="${name}" style="border-top:1px solid #444"><h2 style="padding:12px 24px 0;color:#929292">${name}</h2><div id="m-${name}"></div></section>`).join('\n')}
<script src="project/components/bundle.js"></script>
<script>${JSON.stringify(names)}.forEach(n => Bloom.mount(n, document.getElementById('m-' + n)));</script>
</body></html>`,
);
console.log('claude/gallery.html');
