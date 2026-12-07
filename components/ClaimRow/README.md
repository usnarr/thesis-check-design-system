# ClaimRow

A claim, its check result and its evidence, as a disclosure row.

- The head shows the claim type, the text, the `CheckStatus` and optional `observed` and `expected` figures in mono.
- Children are the evidence. Pass `EvidenceQuote` elements. With children, the whole head is one button that opens and closes them. Without children, the row is static.
- `testable={false}` with `whyNot` shows "Not testable: ..." under the text. The row still shows its status.
- `addedBy` marks a claim that the user or the judge added.
- When `status` changes, the row takes the `accent-soft` ground for a short time. This is the signature moment of the system.

Props: `type`, `text`, `status`, `observed`, `expected`, `testable`, `whyNot`, `addedBy`, children.
