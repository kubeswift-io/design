# 0005. The palette is azure and citron

Status: accepted, 16 December 2026

## Context

The first palette was azure, teal, navy and mist. A review on 15 December 2026 measured three problems:

- The teal accent (`#1ED7C9`) is 3.0 OKLab units from `#3ACCC5` in the KubeVirt logo, too close to tell apart from memory. KubeVirt is the obvious comparison for a Kubernetes VM project.
- The accent was azure in light and teal in dark, 77 degrees of hue apart, so the two themes looked like two brands.
- The dark ground was a saturated navy, with panels, grid and tints in the same blue, so nothing receded.

Mulberry and graphite palettes were compared and not chosen. The first sits close to the Failed colour in dark; the second drops azure.

## Decision

- Azure is the one accent in both themes: `azure` #1A43AA on light, `azure-light` #91B1FA on dark.
- Citron (#DCE351) is the highlight, for prompts, the key value in code, numerals and the chevron motif on azure. It is never a state, an action or text on a light ground.
- The neutrals are one slate ramp at the azure hue and very low strength. Navy and mist are gone.
- Title, section and closing slides are azure (`field`), deeper in the dark deck.
- In diagrams, what KubeSwift owns is azure tint with an azure border, and everything else is neutral. This replaces teal against blue.
- Teal remains in one place, the colour of work under way.

## Consequences

- Azure is 14 units from Kubernetes blue (#326CE5). It reads as a relative. That is accepted.
- Logos, motifs and the PowerPoint kits are regenerated. Decks made before this keep the old palette until they are rebuilt from the template.
- Token names changed:

| Before | Now |
| --- | --- |
| `teal` | `signal` as a highlight, `accent` as an accent |
| `navy` | `field` for slides, `code` for panels, `deep` for bands |
| `mist` | `bg` |
| `brand-ink`, `brand-swift` | `accent`, with "Kube" in `ink` |
| `tint-teal` | `accent-soft` |
| `tint-blue` | `raised` |
| `accent-fill`, `on-accent-fill`, `accent-fill-sub` | `accent`, `on-accent` |
| `stroke` | `line-strong` for borders, `sub` for arrows |
| `rule` | `line` |
| `faint` | `muted` |
| `focus` | `accent-line` |
| `slab` | `field` or `deep` |
| `on-speed` | `on-accent`, or `on-signal` on citron |
| `teal-text` | `link`, or `info` for work under way |
| `code-bg`, `code-value` | `code`, `code-key` |
| `code-key` (YAML keys) | `code-name` |
| `status-success`, `status-info`, `status-warning`, `status-danger`, `status-neutral` | `ok`, `info`, `warn`, `danger`, `idle` |
| `radius-node`, `radius-panel`, `radius-card` | `radius-base`, `radius-lg`, `radius-lg` |

`code-key` and `status-warning` keep their names with a new meaning. Check each use by hand.
