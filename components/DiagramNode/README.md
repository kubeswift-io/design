# DiagramNode

A box in an architecture diagram. Its fill and border say who owns the thing it names; see the Diagrams section for the full rules.

- Provide: a title (`.ks-node-title`) and optionally one subtitle line (`.ks-node-sub`).
- Variants: no class for a neutral resource; `.ks-node--own` for anything KubeSwift owns; `.ks-node--external` for Kubernetes and other projects; `.ks-node--hub` for the one thing the diagram converges on (at most one per diagram); `.ks-node--dashed` for an in-progress state or an imperative action.
- Connectors: straight `.ks-arrow` lines with an open head, in `sub`.
- Groups: `.ks-group` with a lowercase mono `.ks-group-label`, one level deep.
- Do snap nodes to the 48px grid. When ownership is the point of the slide, say it in a subtitle or a group label too.
