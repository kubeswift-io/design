# KubeSwift design

The design system for [KubeSwift](https://github.com/kubeswift-io), Kubernetes-native VM orchestration on Cloud Hypervisor: tokens, logos, fonts, console components, diagram rules, slide components, an editable PowerPoint diagram kit and a talk template.

Run `npm install && npm run storybook` to browse the system: foundations, every component with controls, and the planned console screens. Without Node, open [`index.html`](index.html) from a checkout to see the logos and every component in light and dark.

## Contents

| Path | What |
| --- | --- |
| [`tokens/tokens.json`](tokens/tokens.json) | Every colour (light and dark), type style, spacing step, radius and stroke, each with a usage note. The only source of values. |
| [`tokens/contrast.json`](tokens/contrast.json) | Every text, border and focus pair with the ratio it must hold. |
| [`tokens/tokens.css`](tokens/tokens.css) | CSS custom properties, `@font-face` rules and type classes, generated from `tokens.json`. |
| [`docs/brand.md`](docs/brand.md) | The brand book: voice, colour, status, type, shape, motifs, logo, slides, accessibility. |
| [`docs/diagrams.md`](docs/diagrams.md) | Diagram rules. Fill and border mean ownership. |
| [`docs/naming.md`](docs/naming.md) | How to write KubeSwift, its 21 kinds and its tools. |
| [`docs/status.md`](docs/status.md) | How every phase maps to a shape and a colour. |
| [`docs/adr/`](docs/adr/) | Design decisions. |
| [`assets/logos/`](assets/logos/) | Mark and lockups as SVG, wordmark in outlines. |
| [`assets/motifs/`](assets/motifs/) | Chevron, chevron stream, title-slide hexagon, blueprint grid. |
| [`fonts/`](fonts/) | Space Grotesk, IBM Plex Mono and Architects Daughter as WOFF2, with their OFL licences. |
| [`components/`](components/) | Console and slide components: `bundle.css`, plus a preview and guidelines per component. |
| [`stories/`](stories/) | The Storybook: one story file per component, the foundations pages and the planned console screens. |
| [`kits/pptx/`](kits/pptx/) | The PowerPoint talk template and diagram kit, light and dark, and their generators. |

## Using it

On a web page:

```html
<link rel="stylesheet" href="tokens/tokens.css">
<link rel="stylesheet" href="components/bundle.css">
```

Wrap a page or a region in `class="ks"` and use the `ks-` classes; each component's markup is in its `preview.html`. Colours follow the system theme, or set `data-theme="light"` or `data-theme="dark"` on the root element.

In a talk: start from the talk template in [`kits/pptx/`](kits/pptx/), in the theme your deck uses, and copy diagram shapes from the kit. Every deck ships in a light and a dark version.

## Changing it

```sh
npm install
npm run build   # tokens.json -> tokens.css
npm run check   # tokens.css is current, every hex colour is a token, every contrast pair holds
npm run kit     # regenerate the PowerPoint kit and talk template
npm run storybook        # the Storybook, on port 6006
npm run build-storybook  # the same as a static site, in dist/storybook
npm run export  # write the files of the Claude design system to dist/
```

Read [AGENTS.md](AGENTS.md) before changing anything. CI runs `npm run check`, `npm run kit` and `npm run build-storybook` on every pull request.

## Licence

Apache-2.0, see [LICENSE](LICENSE). The fonts in [`fonts/`](fonts/) are licensed separately under the SIL Open Font License; each family's licence sits next to its files. The KubeSwift name and logo identify the KubeSwift project: use them to refer to KubeSwift, following the logo rules in [docs/brand.md](docs/brand.md), and not to suggest endorsement.
