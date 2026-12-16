# Button

An action a person takes. One primary button per view, for the main action.

- Provide: a verb and its object in sentence case, "Create guest", "Take snapshot". The label says what happens; a toast confirms it in the past tense, "Guest created".
- Variants: `.ks-btn--primary` (`on-accent` on `accent`), `.ks-btn--secondary` for the action beside it, `.ks-btn--ghost` for quiet actions, `.ks-btn--danger` for a deletion.
- Sizes: 36px by default, `.ks-btn--sm` 28px in tables and toolbars, `.ks-btn--lg` 44px on pages and touch screens.
- Don't fill a button with citron: it is the highlight, not an action.
- Don't put a danger button beside a primary one without a confirmation step.
