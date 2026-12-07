// Generates tokens/tokens.css from tokens/tokens.json. Run: node scripts/build-tokens.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const t = JSON.parse(readFileSync(join(root, 'tokens/tokens.json'), 'utf8'));
const themes = t.color.themes.map((th) => th.id);
const [first] = themes;

const ref = (v) => (typeof v === 'string' && /^\{[^}]+\}$/.test(v) ? `var(--${v.slice(1, -1)})` : v);
// A later theme re-declares its overrides plus every alias, so nested [data-theme] sections resolve aliases locally.
const isAlias = (v) => typeof v === 'string' && /^\{[^}]+\}$/.test(v);
const valueFor = (tok, theme) => {
  if (typeof tok.value === 'string') return theme === first || isAlias(tok.value) ? tok.value : undefined;
  return tok.value[theme] ?? (isAlias(tok.value[first]) ? tok.value[first] : undefined);
};
const themed = [...t.color.tokens, ...(t.shadow?.tokens ?? [])];
const block = (sel, theme, indent = '') => {
  const lines = themed.map((tok) => [tok.name, valueFor(tok, theme)]).filter(([, v]) => v !== undefined).map(([n, v]) => `${indent}  --${n}: ${ref(v)};`);
  return `${indent}${sel} {\n${lines.join('\n')}\n${indent}}`;
};

const out = [`/* ${t.name} — generated from tokens.json. Do not edit by hand. */`, ''];
for (const f of t.type.fonts) {
  out.push(`@font-face {\n  font-family: "${f.family}";\n  src: url("../${f.file}") format("woff2");\n  font-weight: ${f.weight};\n  font-style: ${f.style ?? 'normal'};\n  font-display: swap;\n}`);
}
out.push('', block(`:root, [data-theme="${first}"]`, first));
for (const th of themes.slice(1)) {
  out.push('', block(`[data-theme="${th}"]`, th));
  out.push('', `@media (prefers-color-scheme: ${th}) {\n${block(':root:not([data-theme])', th, '  ')}\n}`);
}
const flat = Object.entries(t).filter(([k, v]) => !['name', 'version', 'color', 'type', 'shadow'].includes(k) && v && Array.isArray(v.tokens));
const rootLines = flat.flatMap(([, fam]) => fam.tokens.map((tok) => `  --${tok.name}: ${tok.value};`));
for (const [k, stack] of Object.entries(t.type.families)) rootLines.push(`  --font-${k}: ${stack};`);
out.push('', `:root {\n${rootLines.join('\n')}\n}`);
for (const g of t.type.groups) {
  out.push('', `/* ${g.name} */`);
  for (const s of g.styles) {
    const decl = [`font-family: var(--font-${s.family ?? g.family})`, `font-size: ${s.fontSize}`, `line-height: ${s.lineHeight}`, `font-weight: ${s.fontWeight}`];
    if (s.letterSpacing) decl.push(`letter-spacing: ${s.letterSpacing}`);
    out.push(`.${s.name} { ${decl.join('; ')}; }`);
  }
}
writeFileSync(join(root, 'tokens/tokens.css'), out.join('\n') + '\n');
console.log('tokens/tokens.css written');
