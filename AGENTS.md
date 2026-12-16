# Working in this repository

Rules for anyone, human or agent, changing the KubeSwift design system.

- `tokens/tokens.json` is the only source of colour, type, spacing, radius, stroke and shadow values. Never write a hex colour in a stylesheet, page, SVG or generator unless it is a token value; `npm run check` fails otherwise.
- `tokens/tokens.css` is generated. Change `tokens.json`, then run `npm run build`. Never edit `tokens.css` by hand.
- The PowerPoint kit and talk template are generated. Change `kits/pptx/generate.cjs`, `template.cjs`, the shared `lib.cjs` or the tokens, then run `npm run kit`. Never edit the `.pptx` files by hand.
- Every colour token keeps a light and a dark value and a usage note that names the grounds it reads on. Text holds 4.5:1 on them and control borders, focus rings and status shapes hold 3:1, in both themes. Every pair is listed in `tokens/contrast.json`; add new pairs there.
- Copy follows [docs/brand.md](docs/brand.md): sentence case, exact names in mono, no em dashes or en dashes, no marketing language.
- Diagrams follow [docs/diagrams.md](docs/diagrams.md): fill and border mean ownership.
- As a status shape the chevron means work under way and nothing else. Citron is a highlight, never a state or an action.
- Names follow [docs/naming.md](docs/naming.md).
- Storybook reads the first example of a component from its `preview.html`, its rules from its `README.md` and the foundations from `docs/` and `tokens/`. Change those files, not a copy in `stories/`. A new component needs a story file in `stories/console/` or `stories/slides/`.
- The screens in `stories/pages/` use sample data and only components and tokens. If a screen needs something new, add it to `components/` first.
- Record a decision that changes these rules as a new file in `docs/adr/`.
- Before opening a pull request: `npm run build && npm run check && npm run kit && npm run build-storybook`, and commit the regenerated files.
- The design system in Claude is a mirror. `npm run export` writes its files to `dist/claude/`; never edit the mirror first.
