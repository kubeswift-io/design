# KubeSwift brand book

KubeSwift is Kubernetes-native VM orchestration on Cloud Hypervisor: VMs as first-class CRDs. This system covers the logo, colour, type, the components of the console, docs and project pages, the diagram language and the slide kits. Light and dark are equal themes; every slide deck ships in both.

One shape runs through it: the chevron carved out of the mark. In the console it marks work under way and cuts the Phases bar in the direction of the work. On slides it is the motif.

## Voice

Write the way an engineer explains a system to another engineer at a whiteboard.

- **Name the job.** Lead with what the reader is trying to do, then the mechanism. "Running VMs, not only booting them." Not "Unlock the power of virtualization."
- **Show the command.** If it can be typed, show it in mono: `kubectl get swiftguests`, `swiftctl`, the YAML field that changes. The command is the proof.
- **Use exact names.** Kinds in PascalCase and mono (`SwiftGuestPool`), never paraphrased ("guest pools"). Versions, phases and fields as they appear in the API. See [Naming](naming.md).
- **Calm and exact.** Numbers with units and a source, states not adjectives. "Applied CRD is not a running guest." Not "blazing fast", "supercharged", "seamless", "next-generation".
- **Sentence case** for titles, buttons and headings. Uppercase only in mono eyebrows, labels and tags.
- **Punctuation.** No em dashes or en dashes in any copy; use a comma, a colon or a new sentence. The middle dot separates eyebrow parts: `02 · ARCHITECTURE`. No exclamation marks. No emoji.
- **One message per slide.** A slide title can be two short sentences when the second is the turn: "Two control loops. One Kubernetes API."
- **I and you.** Talks speak as "I" (the speaker) and "you" (the operator). Docs speak to "you". The project is "KubeSwift", never "we" in docs.

Real titles from the decks that set the tone:

> Running VMs, not only booting them
>
> Resource applied ≠ VM ready.
>
> Git should own outcomes, not every action.

## Colour

The palette is azure and citron on a slate neutral. Azure is the brand and the one accent, in both themes. Citron is the highlight. Everything else is neutral or a state.

- `azure` (#1A43AA) and `azure-light` (#91B1FA) are the same hue for light and dark grounds. `azure-deep` is for large areas in a dark deck.
- `citron` (#DCE351) marks one thing at a time: the prompt, the key value in a code panel, a section numeral, "Swift" and the chevron motif on azure. Never a state, never a button, never text on a light ground.
- The slate ramp (`slate-50` to `slate-975`) carries the azure hue at very low strength. There is no navy, no pure grey and no pure black.

Paint with the semantic tokens, never with the ramp or the brand colours directly:

- Grounds: `bg` (page), `side` (sidebar), `surface` (cards, inputs, tables), `inner` (a well inside a surface), `head` (table heads), `hover`, `raised` (tracks, tags).
- Text: `ink` for headings and primary text, `sub` for body copy, `muted` for labels and captions. All three read on every ground above, in both themes.
- Lines: `line` divides and is decorative. `line-strong` outlines anything a person can operate.
- Accent: `accent` for the one main action, the current item and slide eyebrows, with `on-accent` text. `accent-soft` for selected rows and finished phases. `accent-line` for focus and the active tab. `link` for links.
- Brand ground: `field` for title, section and closing slides and hero bands. On it, `on-field` for headings, `field-sub` for supporting copy, `signal` for the highlight.
- Highlight: `signal`, with `on-signal` text.
- Code: `code`, `code-bar`, `code-ink`, `code-name` (YAML keys), `code-key` (the prompt and the key value), `code-muted`.
- States: `ok`, `info`, `warn`, `danger` and `idle` as text and shapes, each with a `-bg` ground except `idle`; the `status-*` fills are for badges.

The role names are the ones Beskar7 and VirtRigaud use, so a console component moves between the projects by changing its class prefix. `field` and its companions, `grid` and `code-name` are KubeSwift's own.

Focus is a solid 2px ring in `accent-line` with a 2px offset.

## Status

- Every state has a shape, a colour and a word. A disc is running or ready, a chevron is work under way, a triangle is waiting or partly healthy, a diamond is failed, a ring is stopped, three dashes are unknown.
- The word is the phase exactly as the API writes it.
- Work under way is a quiet teal (`info`), apart from both azure and the green of running. Teal has no other use.
- Azure and citron are never states. The phase map is in [Status](status.md).

## Type

Three families, each with one job.

- **Space Grotesk** (`sans`) for everything people read: titles, body, node labels. Bold 700 for titles, 600 for node titles, 400 for body. Tight tracking on large sizes (`-0.03em` at slide-title, `-0.04em` at display).
- **IBM Plex Mono** (`mono`) for eyebrows, labels, tags, code, commands, versions, hostnames and kind names. Uppercase with wide tracking for labels (`0.12em` to `0.16em`); normal case for code.
- **Architects Daughter** (`hand`) only for handwritten annotations on slides and diagrams. Never in UI, docs or body text.

Fonts are self-hosted under [`fonts/`](../fonts/), each with its OFL licence. Do not load them from a CDN on pages that may run offline or air-gapped. Install the three families before presenting a PowerPoint export, or the deck falls back to system fonts and reflows.

Console, docs and page styles: `display` once per page at most, `h1` to `h3`, `body-lg` for leads, `body` for running text, `label` for tables, buttons and tabs, `overline` for table heads and section labels, `mono` for everything a machine reads. Nothing is set below 12px.

Slide styles (`slide-*`) are sized for a 1920 x 1080 canvas; in PowerPoint at 13.333 in wide, divide px by 2 for points (64px title = 32pt).

## Grid, spacing and shape

Console, docs and pages:

- Space from the scale: 4, 8, 12, 16, 24, 32, 48, 64, 96. `space-24` inside a card and between cards, `space-96` between sections.
- Corners: `radius-sm` (3px) on badges and inline code, `radius-base` (6px) on controls, cards, tables and diagram nodes, `radius-lg` (10px) on dialogs and slide code panels. `radius-full` only for toggles and avatars, never buttons.
- There are no shadows and no gradients. Separate surfaces with a `line` border and a change of ground.
- Motion is short (120 and 180ms) and stops when the reader asks for reduced motion.

Slides:

- Content slides sit on the **blueprint grid**: `grid` lines every 48px (`space-48`) over `bg`. Snap node edges and region boundaries to it. Title, section and closing slides are plain `field` with no grid.
- Slide padding: `slide-pad-top` 96px, `slide-pad-x` 120px, `slide-pad-bottom` 72px.
- Gaps: `space-12` inside a group, `space-32` between columns, `space-64` between regions.
- Nodes are outlined at `stroke-node` (3px); column headers sit under a `stroke-rule` (2px) rule in `ink`; rows are separated by `stroke-hair` in `line`.

## Motifs

- **The carved chevron** is the brand's atom: the forward cut inside the mark. Pulled out and repeated it becomes the loading and progress motif ([`chevron-stream.svg`](../assets/motifs/chevron-stream.svg)) and the `ChevronLoader` component. Citron on azure, azure on light grounds.
- **The outlined hexagon** on title slides: the mark drawn as two offset outlines in citron at partial opacity with a dashed `field-line` crosshair, bleeding off the right edge ([`hexagon-outline.svg`](../assets/motifs/hexagon-outline.svg)). Title slides only.
- **The blueprint grid** behind content slides ([`blueprint-grid-light.svg`](../assets/motifs/blueprint-grid-light.svg), [`blueprint-grid-dark.svg`](../assets/motifs/blueprint-grid-dark.svg)).

Use one motif per surface, never behind text. Do not use filled hexagon tiles or tessellations: that is the Kairos visual language, and KubeSwift stays line-based.

## Logo

- The mark is a regular hexagon with a chevron carved out as negative space. It is one ink and never traps a second colour.
- Lockups: horizontal and stacked, in [`assets/logos/`](../assets/logos/). On light: mark and "Swift" in `azure`, "Kube" in `slate-900`. On dark: mark and "Swift" in `azure-light`, "Kube" in `slate-100`. On azure (`-field`): mark and "Kube" in white, "Swift" in `citron`.
- The app icon is the mark in citron on an azure tile (`kubeswift-icon.svg`). Use it for favicons, avatars and stickers.
- The wordmark is one word, "Kube" at 400 and "Swift" at 700, tracking `-0.02em`. The heavier half marks the speed half of the name.
- Clear space: at least the height of the carved chevron on every side. Minimum height 24px on screen for the horizontal lockup, 16px for the mark alone.
- Single-ink contexts use `kubeswift-mark-black.svg` (`mark-black`) or `kubeswift-mark-white.svg`.
- Never recolour the mark outside these inks, outline it, rotate it, put it on citron, or place it over the grid or the hexagon motif.

## Diagrams

Architecture diagrams are the most used part of this system. The fill and border of a node say who owns it; the full rules are in [Diagrams](diagrams.md). In short: `accent-soft` with an `accent-line` border for KubeSwift, `raised` for Kubernetes and external systems, `accent` for the API or runtime everything converges on, outline only for neutral resources, dashed for groups and in-progress states, `hand` annotations in `accent` for the speaker's asides.

## Slides

- Every deck ships in two versions, light and dark, from the same source. Diagrams stay editable shapes in both, never pictures. Start from the [talk template](../kits/pptx/) and copy diagram shapes from the kit beside it.
- Structure: title slide (`field`, outlined hexagon), section dividers (`field`, `slide-numeral` in `signal`), content slides on the grid, closing slide (`field`, takeaways, links, QR).
- Content slide header: `slide-eyebrow` in `accent` as `NN · LABEL`, then `slide-title` in `ink`, top-left, the same position on every slide. The logo sits top-right at 26px.
- A takeaway line closes a slide when it needs one: a `line` rule above, `slide-body` at 700 in `ink`.
- Code panels: 10 to 14 lines, line numbers in `code-muted`, the one line that matters highlighted with `code-highlight` and its value in `code-key`.

## Charts

- A chart with one series draws it in `accent`; its title or label names it, so it needs no legend. Small multiples of different metrics (the console's sparklines) are one series each and all use `accent`.
- Status colours are reserved for state. A series that is just a metric never wears them; a series that means good or bad (an error rate, pass and fail) wears `ok`, `warn` or `danger` and nothing else in that chart does.
- Marks sit on `surface`; grid lines and baselines use `line`; values and labels use `ink`, `sub` or `muted`, never the series colour.
- There is no categorical palette yet. The first chart that needs two or more series defines one: hues in a fixed order, a light and a dark step each, validated for colour-vision deficiency and for 3:1 against `surface` in both themes, then added to `tokens.json`. Do not pick series colours by eye.

## Iconography

- Slides use no icons. Use the chevron motif, mono labels and tags instead.
- The console and docs use [Lucide](https://lucide.dev) at a 1.5px stroke in `currentColor`: 16px in controls, 20px in navigation. Do not mix icon libraries.
- A word is better than an icon when there is room for one, and a state is never an icon.
- Never filled icons, never emoji.

## Accessibility

- Text holds 4.5:1 and control borders, focus rings and status shapes hold 3:1, in both themes. `tokens/contrast.json` lists every pair and `npm run check` fails when one drops under its floor.
- `line`, `grid` and `field-line` are decorative and below 3:1. Never use them as the only edge of a control.
- Colour never carries a state or an owner alone: states have a shape and a word, and diagram nodes KubeSwift owns have their own border as well as their own fill.
- Any new text and ground pair goes into `tokens/contrast.json` before it is used.
