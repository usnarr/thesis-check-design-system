# EvidenceLine

Evidence without a quote, for example a filed fact or a metric, on one line.

- `label` names the evidence in `ink`. `value` follows it in the mono `data` role.
- With `href`, the source is the accent source link of `EvidenceQuote`. It opens in a new tab. Without `href`, `source` shows as plain text.
- `knownAt` is the date the source became public, written as `3 Dec 2026`.
- `tier` adds a plain "Tier N" tag.
- The line wraps on narrow screens.
- For evidence with a quote, use `EvidenceQuote`.

Props: `label`, `value`, `source`, `href`, `knownAt`, `tier`.
