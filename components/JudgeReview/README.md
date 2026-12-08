# JudgeReview

One round of the judge: scores on top, then the questions the judge raised.

- The header shows the round. `closed` adds a "Closed" or "Open" mark, each with an icon and a word. The mark belongs to the whole review, so set `closed` on the last round only. Without `closed`, the header shows no mark.
- `state="failed"` adds a "Failed" mark with the `critical` icon colour and hides the scores. Put the reason in `summary`, for example "The reply of the judge model did not parse".
- `summary` is a short text under the header.
- Each score shows `value / max` in mono and a thin `ink` bar. `reason` shows under the bar in `ink-muted`.
- Each question shows its kind (`Clarify`, `Evidence`, `Challenge`), its text, an optional resolution and its status. The status uses an icon and a word in `ink`, not a status colour.

| Status | Icon | Word |
| --- | --- | --- |
| `open` | open circle | Open |
| `answered` | check | Answered |
| `unanswered` | alert | Unanswered |
| `disputed` | cross | Disputed |
| `listed` | list | Listed |
| `resolved` | check | Resolved |

Props: `round`, `closed`, `state`, `summary`, `scores` (`{name, value, max, reason?}[]`), `questions` (`{kind, text, status, resolution?}[]`).
