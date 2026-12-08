# PillarTable

One row per thesis pillar: name, state and a one-sentence summary.

- `state` is the pillar state: `positive`, `mixed`, `negative` or `unknown`. It shows an icon and a word in `ink`: Positive, Mixed, Negative, Unknown. A pillar state is not a check result, so it has no status colour.
- `status` takes a `CheckStatus` in place of `state`. Give a pillar one of the two, not both.
- `children` on a pillar is detail under the row, for example a `MetricTable` of signals. The pillar name becomes a button that opens and closes it.
- Rows are separated by `line` hairlines. Nothing else casts a boundary.
- Keep summaries to one sentence.

Props: `pillars` (`{name, state, summary, children?}[]`, or `{name, status, summary, children?}[]`).
