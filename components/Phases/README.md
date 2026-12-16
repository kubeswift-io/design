# Phases

The path a resource takes, one segment per phase, cut by the chevron of the mark.

- Provide: an ordered list of the phases the API goes through, in order. Set `data-state` to `done`, `current` or `failed`, and `aria-current="step"` on the current one.
- `done` is `accent-soft`, `current` is `accent`, `failed` is `danger-bg` with a diamond, and phases to come are `raised`.
- Use it for `SwiftMigration`, `SwiftImage`, `SwiftSnapshot` and `SwiftRestore`, where the order is fixed. Not for `SwiftGuest`, which moves back and forth.
- It scrolls sideways when narrow. Don't shorten the phase names to fit.
- In a drawer or a card, add `.ks-phases--compact`: only the current or failed phase shows its word.
