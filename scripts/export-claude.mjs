// Writes the files of the KubeSwift design system in Claude to dist/claude/project, from this repository.
// The repository is the source; the copy in Claude is a mirror. Run: npm run export
// Images under assets/ are uploaded there one by one and named by its index, so they are copied here as they are.
import { cpSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { ROOT, loadTokens, textVars } from './lib/tokens.mjs';

const OUT = path.join(ROOT, 'dist', 'claude', 'project');
const read = (p) => readFileSync(path.join(ROOT, p), 'utf8');
const write = (p, text) => {
  const file = path.join(OUT, p);
  mkdirSync(path.dirname(file), { recursive: true });
  writeFileSync(file, text);
};
// Relative links have nothing to point at there: name the section, or keep the link's text.
const SECTIONS = { diagrams: 'Diagrams', naming: 'Naming', status: 'Status' };
const unlink = (md) => md
  .replace(/\[[^\]]+\]\((?:\.\.\/)*(?:docs\/)?(diagrams|naming|status)\.md\)/g, (_, f) => `the ${SECTIONS[f]} section`)
  .replace(/\[([^\]]+)\]\((?!https?:)[^)]+\)/g, '$1')
  .replace(/`assets\/(logos|motifs)\/`/g, (_, d) => `\`assets/${d[0].toUpperCase()}${d.slice(1)}/\``);

const brand = unlink(read('docs/brand.md')).replace(/^# .*\n+/, '');
const source = 'The source is the repository [kubeswift-io/design](https://github.com/kubeswift-io/design). Change values in its `tokens/tokens.json` first; this system mirrors it. The PowerPoint template and diagram kit are in its `kits/pptx/`.';
write('README.md', brand.replace('\n## Voice', `\n${source}\n\n## Voice`));
for (const f of ['diagrams', 'naming', 'status']) write(`${f}.md`, unlink(read(`docs/${f}.md`)));

const tok = loadTokens();
write('tokens.json', JSON.stringify(tok, null, 2) + '\n');
write('components/bundle.css', textVars(tok) + '\n\n' + read('components/bundle.css'));
for (const d of readdirSync(path.join(ROOT, 'components'), { withFileTypes: true }).filter((x) => x.isDirectory())) {
  for (const f of readdirSync(path.join(ROOT, 'components', d.name))) {
    const text = read(`components/${d.name}/${f}`);
    write(`components/${d.name}/${f}`, f.endsWith('.md') ? unlink(text) : text.replace(/<link rel="stylesheet" href="\.\.\/[^>]*>\n/g, ''));
  }
}
for (const f of readdirSync(path.join(ROOT, 'fonts')).filter((x) => x.endsWith('.woff2'))) {
  mkdirSync(path.join(OUT, 'fonts'), { recursive: true });
  cpSync(path.join(ROOT, 'fonts', f), path.join(OUT, 'fonts', f));
}
for (const [dir, group] of [['logos', 'Logos'], ['motifs', 'Motifs']]) {
  cpSync(path.join(ROOT, 'assets', dir), path.join(OUT, 'assets', group), { recursive: true });
}
console.log('wrote', path.relative(ROOT, OUT));
