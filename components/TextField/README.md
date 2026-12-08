# TextField

A labelled one-line input. The box is 32 px tall (`control-md`) on `surface-raised` with a `line-strong` border, as `SearchField`. The accent appears only as the focus ring.

- The label sits above the box in the `label` role. `required` adds the word "Required" after it in `ink-muted` and sets the native `required` attribute.
- `help` sits under the box in `ink-muted`.
- `error` sits under the box with the `alert` icon in `critical`. The copy stays in `ink`. The input gets `aria-invalid`. Say what to change, for example "Enter a whole number of months".
- `type="number"` uses the mono role. `value` and the value of `onChange` stay strings.
- The field is controlled.
- Under 640 px and inside `.tc-touch`, the box is 44 px tall.

Props: `label`, `value`, `onChange`, `type`, `help`, `error`, `required`.
