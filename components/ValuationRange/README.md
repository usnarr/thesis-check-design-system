# ValuationRange

Horizontal ranges, one per valuation model, with the current price marked on every row.

- A bar runs from `low` to `high`. A short tick marks `mid`.
- A model without `low` or `high` has no bar. Its row shows the name and the `note`, for example "No forecast for this model". The row keeps its place in the list.
- `note` on a model with a range shows as a caption under the name.
- The price line and its label use `ink`. The bars use `ink-muted`. There is no status colour, because a range is not a verdict.
- Each row with a bar has an `aria-label` that reads the numbers, and the numbers are also visible.
- The scale spans all lows, highs and the price, with a small margin. Models without a range do not change the scale.
- `unit` is added after each number, for example `USD`.

Props: `price`, `models` (`{name, low?, high?, mid?, note?}[]`), `unit`.
