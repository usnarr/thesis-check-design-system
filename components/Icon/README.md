# Icon

A set of 16 px line icons. The stroke is 1.5 px with round caps. The colour is `currentColor`.

- An icon always sits beside a word. The exception is an icon button, which carries an `aria-label`.
- Icons are `aria-hidden`. The word carries the meaning.
- Status icons are fixed: `check` (supported), `cross` (refuted), `help` (unknown), `untestable` (dashed circle).
- Pillar state icons: `plus` (positive), `mixed` (plus-minus), `minus` (negative), `help` (unknown).
- Step icons: `pending` (small circle), `running`, `check` (done), `alert` (failed), `skip` (skipped).
- An unknown name renders nothing.

Props: `name`, `size` (default 16), `className`.
