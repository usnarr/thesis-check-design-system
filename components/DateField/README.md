# DateField

A date input in the box of `SearchField`: 40 px tall (`control-lg`) on `surface-raised` with a `line-strong` border. Put it beside a `SearchField` in one row.

- The label sits inside the box, before the date, in `ink-muted`. It is the `<label>` of the input.
- `value` and the value of `onChange` are ISO dates, for example `2026-12-03`. An empty string is no date.
- `max` is the latest date the user can pick.
- The date uses the mono role. The browser shows it in the local date format.
- The native date picker follows the theme.

Props: `value`, `onChange`, `label`, `max`.
