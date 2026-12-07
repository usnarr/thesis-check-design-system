# RunRow

One run of the pipeline in a list. Rows join with a `line` hairline.

- Left: run id (a link when `href` is set) and kind, then start time and models.
- Middle: cost in USD and token counts in mono.
- Right: the run status as an icon and a word. A failed run uses the `critical` icon colour. The word stays in `ink`.

- Cost shows four decimals below 1 USD and two decimals from 1 USD up. Only a cost of exactly zero shows `$0.00`.
- The link stays a real `<a href>`. Open-in-new-tab keeps working.
- `onNavigate(href, event)` runs for an unmodified primary-button click only: button 0, with no ctrl, meta, shift or alt key. Call `event.preventDefault()` in the handler to stop the page load, for example to use a client router.

Props: `runId`, `kind`, `status`, `startedAt`, `costUsd`, `tokensIn`, `tokensOut`, `models`, `href`, `onNavigate`.
