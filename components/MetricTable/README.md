# MetricTable

A table of figures. The first column holds labels. Each other column holds one period or case.

- Figures use the mono `data` role and align to the right.
- `null` shows "n/m" with the text "Not meaningful" for screen readers. Use it when a metric is guarded, for example a P/E for a company with no profit. Never show 0 or a dash instead.
- `note` is a caption under the label. Use it to name the reason for a guard.

- `labelHeader` sets the header of the label column. It defaults to "Metric". Use a word that fits the rows, for example "Role".

Props: `columns`, `rows` (`{label, values, note?}[]`), `labelHeader`.
