# SearchField

The main input of the product. It is 40 px tall (`control-lg`) on `surface-raised` with a `line-strong` border. The accent appears only as the focus ring.

- The placeholder states what the field searches.
- `scope` shows the current filter as a quiet chip on the right. The `/` key hint disappears once the field has text.
- `value` makes the field controlled. Without it, the field keeps its own state.

Props: `value` or `defaultValue`, `onChange`, `onSubmit`, `scope`, `onScope`, `placeholder`, `label`, `shortcut`.
