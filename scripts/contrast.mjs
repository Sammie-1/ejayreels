// Computes WCAG 2.2 contrast ratios for every text/background pair the site uses.
// Reads the tokens straight from src/styles/global.css. Run: npm run contrast
import { readFileSync } from 'node:fs';

const css = readFileSync(new URL('../src/styles/global.css', import.meta.url), 'utf8');
const inkStart = css.indexOf('.ink {');
const scopes = { page: css.slice(0, inkStart), ink: css.slice(inkStart, css.indexOf('}', inkStart)) };
let scope = 'page';
const token = (name) => {
  const pattern = new RegExp(`--${name}:\\s*(#[0-9a-fA-F]{6})`);
  const m = scopes[scope].match(pattern) ?? scopes.page.match(pattern);
  if (!m) throw new Error(`Token --${name} not found`);
  return m[1];
};

const lum = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

// [foreground, background, minimum, where it is used]
const pairs = [
  ['text', 'bg', 4.5, 'body text'],
  ['text', 'surface', 4.5, 'text on tinted sections, message preview'],
  ['text', 'surface-raised', 4.5, 'text typed into fields'],
  ['text-muted', 'bg', 4.5, 'secondary text'],
  ['text-muted', 'surface', 4.5, 'secondary text on tinted sections'],
  ['accent-ink', 'accent', 4.5, 'primary button label'],
  ['accent-ink', 'accent-hover', 4.5, 'primary button label, hover'],
  ['bg', 'text', 4.5, 'active filter, skip link'],
  ['danger', 'bg', 4.5, 'form error text'],
  ['accent', 'bg', 3, 'trim marks, primary button edge'],
  ['accent', 'surface', 3, 'primary button on tinted sections'],
  ['line', 'bg', 3, 'field and outlined button borders'],
  ['line', 'surface-raised', 3, 'field border against field fill'],
  ['danger', 'surface-raised', 3, 'invalid field border'],
  ['text', 'bg', 3, 'focus ring'],
  ['on-media', 'media-bg', 3, 'play icon on its scrim, worst case'],
];

let failed = 0;
for (scope of ['page', 'ink']) {
  console.log(scope === 'page' ? 'Off-white page' : 'Ink sections');
  for (const [fg, bg, min, use] of pairs) {
    const r = ratio(token(fg), token(bg));
    const ok = r >= min;
    if (!ok) failed += 1;
    console.log(`${ok ? 'PASS' : 'FAIL'}  ${r.toFixed(2).padStart(5)}:1 (needs ${min})  --${fg} on --${bg}  ${use}`);
  }
}
process.exit(failed ? 1 : 0);
