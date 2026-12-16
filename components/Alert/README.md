# Alert

A message about the page or the resource on it, in place, with the shape of its state.

- Provide: a tone class, `.ks-alert__title` with what happened, and `.ks-alert__body` with what to do next.
- Tones: `.ks-tone-progress`, `.ks-tone-warning` and `.ks-tone-error`. Add `role="alert"` only when it appears in answer to an action.
- Name the resource and the cause: "The registry refused the credentials for ubuntu-noble." Never "Something went wrong", never an apology.
- Never show a password, a token or a URL with credentials in it.
