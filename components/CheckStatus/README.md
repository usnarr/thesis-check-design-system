# CheckStatus

The result of a check on one claim: an icon and a word, in the status colour.

| Status | Icon | Word |
| --- | --- | --- |
| `supported` | check | Supported |
| `refuted` | cross | Refuted |
| `unknown` | question mark | Unknown |
| `untestable` | dashed circle | Untestable |

- The colour never stands alone. With `label={false}` the word stays in the DOM for screen readers and shows as a tooltip.
- Use it on `surface` and `surface-raised` only.

Props: `status`, `label` (default true), `size` (default 14).
