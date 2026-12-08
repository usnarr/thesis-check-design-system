# Select

A labelled list of options: a native `<select>` in the box of `TextField`, with a `chevronDown` icon.

- `help` on an option shows under the box while that option is selected. Use it for a short description of the option.
- An empty `value` shows the `placeholder` choice. The user cannot pick it again.
- A `value` that is not in `options` shows as an extra option with the raw value. The field never shows a different value than it holds.
- `error` and `required` work as in `TextField`.
- The field is controlled.

Props: `label`, `value`, `onChange`, `options` (`{value, label, help?}[]`), `placeholder`, `error`, `required`.
