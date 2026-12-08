# StepList

The steps of a run, in order. One row per step: the status, the label, the duration and the cost.

- Each status shows an icon and a word in `ink`. A step status is not a claim status, so it has no status colour.

| Status | Icon | Word |
| --- | --- | --- |
| `pending` | small circle | Pending |
| `running` | turning circle | Running |
| `done` | check | Done |
| `failed` | alert, in `critical` | Failed |
| `skipped` | double chevron | Skipped |

- The running step has `aria-current="step"` and a bold label.
- `duration` and `cost` are text that the page formats, for example `4.2 s` and `$0.0123`. They use the mono role and align to the right.
- Rows join with a `line` hairline.

Props: `steps` (`{key, label, status, duration?, cost?}[]`).
