# CodePanel

YAML, shell or Go on a slide, on a `code` panel with line numbers and the one line that matters highlighted. In the console and docs use Terminal.

- Provide: 10 to 14 lines of real code. Mark the line the slide is about with `.ks-codepanel__line--hl` and wrap its value in `.ks-codepanel__key`; wrap YAML keys in `.ks-codepanel__name`.
- Shell: replace line numbers with a `$` prompt in `code-key`.
- Do highlight one line, two at most. Don't shrink the font to fit more lines; cut the code instead.
