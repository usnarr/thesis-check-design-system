# ScoreTrend

A line of one score over time, drawn as inline SVG. There is one series, an `ink` stroke, and the last point is labelled with its value.

- The first and last labels show under the line. The SVG has an `aria-label` that lists every point.
- `format` turns a value into text, for example `(v) => (v * 100).toFixed(1) + '%'`. It applies to the last-point label and to the `aria-label`. Without it, the value shows as a plain number.
- The width follows the container. `height` sets the height in pixels (default 96).
- `min` and `max` fix the scale. Without them, the scale spans the data.
- Use it for one series only. Compare series in a table.

Props: `points` (`{label, value}[]`), `min`, `max`, `height`, `format`.
