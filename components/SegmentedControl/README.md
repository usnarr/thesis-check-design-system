# SegmentedControl

Two to four options. The user picks exactly one, for example Long or Short.

- It is a group of native radio buttons in a `fieldset`. The arrow keys move the choice.
- The track is 32 px tall (`control-md`) on `surface-quiet`. The selected option inverts to an `ink` fill with `surface` text, as a selected `Tag`. It never uses the accent, because selection is not a primary action.
- Use sentence case and one or two words per option.
- With more than four options, use `Select`.
- `value` and `options[].value` share one string type, so `onChange` returns that type.

Props: `label`, `value`, `onChange`, `options` (`{value, label}[]`).
