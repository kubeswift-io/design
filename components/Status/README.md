# Status

A resource's phase, written exactly as the API reports it, beside a shape in the state's colour. For tables, cards, drawers and docs.

- Provide: the phase word, and one tone class from the map in [docs/status.md](../../docs/status.md): `.ks-tone-ready` (disc), `.ks-tone-progress` (chevron), `.ks-tone-warning` (triangle), `.ks-tone-error` (diamond), `.ks-tone-idle` (ring), `.ks-tone-unknown` (dashes).
- The word is always shown. Shape and colour repeat it, so the state reads without colour.
- As a status shape, the chevron means work under way and nothing else. Add `data-pulse` while the phase is changing; it stops under reduced motion.
- An empty phase is a muted placeholder in plain text, not a status.
- Don't invent phase names, merge two phases, or use azure or citron for a state.
