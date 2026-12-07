# ValuationRange

Horizontal ranges, one per valuation model, with the current price marked on every row.

- A bar runs from `low` to `high`. A short tick marks `mid`.
- The price line and its label use `ink`. The bars use `ink-muted`. There is no status colour, because a range is not a verdict.
- Each row has an `aria-label` that reads the numbers, and the numbers are also visible.
- The scale spans all lows, highs and the price, with a small margin.
- `unit` is added after each number, for example `USD`.

Props: `price`, `models` (`{name, low, high, mid?}[]`), `unit`.
