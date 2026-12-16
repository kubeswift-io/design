// Fails when a pair in tokens/contrast.json drops under its floor in any theme.
// Each entry is [text or mark, ground, minimum ratio]. Run: npm run check (add -- --report to print every ratio)
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { ROOT, loadTokens, themes, resolveColor } from './lib/tokens.mjs';

const tok = loadTokens();
const pairs = JSON.parse(readFileSync(path.join(ROOT, 'tokens', 'contrast.json'), 'utf8'));
const channel = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const luminance = (hex) => {
  if (!/^#[0-9a-f]{6}$/i.test(hex)) throw new Error(`contrast needs an opaque hex colour, got ${hex}`);
  const [r, g, b] = [1, 3, 5].map((i) => channel(parseInt(hex.slice(i, i + 2), 16) / 255));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

const problems = [];
let count = 0;
for (const theme of themes(tok)) {
  for (const [fg, bg, floor] of pairs) {
    const r = ratio(resolveColor(tok, fg, theme), resolveColor(tok, bg, theme));
    count += 1;
    if (process.argv.includes('--report')) console.log(`${theme.padEnd(5)} ${fg} on ${bg} ${r.toFixed(2)} (floor ${floor})`);
    if (r < floor) problems.push(`${theme}: ${fg} on ${bg} is ${r.toFixed(2)}:1, under ${floor}:1`);
  }
}
if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log(`contrast ok: ${count} pairs hold their floor`);
