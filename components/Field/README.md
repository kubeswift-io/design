# Field

A label, a control and one line of help or error text.

- Provide: a `.ks-label` tied to the control with `for`, then `.ks-input` or `.ks-select`, then `.ks-field__hint` or `.ks-field__error`.
- Names, images, addresses and anything else a machine reads go in `.ks-input--mono`.
- Error: set `aria-invalid="true"` and point `aria-describedby` at the message. Say what is wrong and where, "No SwiftImage named ubuntu-nobel in this namespace.", never "Invalid value".
- Don't use a placeholder in place of a label.
