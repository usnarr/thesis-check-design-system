# Tag

A 24 px label on `surface-quiet`. It has three uses: a static label, a filter toggle (`selected`), and a removable active filter (`onRemove`).

- A selected filter inverts to an `ink` fill with `surface` text. It never uses the accent, because selection is not a primary action.
- `count` sets a mono figure after the label.
- Use sentence case and one to three words.

Props: children, `selected` with `onClick`, `onRemove`, `count`.
