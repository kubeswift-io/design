# 0006. A console layer with shared role names

Status: accepted, 16 December 2026

## Context

The system covered slides. The console, docs and project pages had no button, field, table, card, tabs or alert to use, and ten interface roles had no token. Beskar7 and VirtRigaud already share one set of role names and one framework-free component layer.

## Decision

- Semantic tokens use the names those two systems use (`bg`, `surface`, `raised`, `line-strong`, `accent-soft` and so on). KubeSwift adds `field`, `on-field`, `field-sub`, `field-line`, `grid`, `code-name` and `code-highlight`.
- `components/bundle.css` gains a console layer under the `ks-` prefix: Button, Status, Badge, Field, GuestCard, GuestTable, Tabs, Alert, Phases and Terminal. Markup matches the other two systems except for the prefix.
- Status is a shape, a colour and the phase word, after VirtRigaud. KubeSwift's shape for work under way is the chevron of its mark, and the same chevron cuts the Phases bar. This is what keeps the layer from being a recolour.
- Three corner sizes and no shadows.
- The console and docs use Lucide icons. Slides still use none.
- Contrast is enforced: `tokens/contrast.json` lists the pairs and `npm run check` fails under the floor.

## Consequences

- StatusChip is replaced by Status. The tones are ready, progress, warning, error, idle and unknown.
- The slide component classes are renamed to the same pattern: `.ks-node--own`, `.ks-node--external`, `.ks-node--hub`, `.ks-tag--fill`, `.ks-codepanel`.
- There is no React package. The classes work in any framework.
- This is a breaking change for `kubeswift-ui`, which carries a copy of the tokens in `src/design`. Of the 28 tokens it uses, 19 no longer exist, and `status-warning` is now a badge fill, not a text colour. Do not run its `scripts/sync-design.sh` against 0.2.0 without changing `src/styles.scss` and the component styles in the same pull request.
