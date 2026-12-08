# ClaimRow

A claim, its check result and its evidence, as a disclosure row.

- The head shows the claim type, the text, the `CheckStatus` and optional `observed` and `expected` figures in mono.
- Without `status`, the head shows no `CheckStatus`. Use it for a claim that has no check yet.
- Children are the evidence. Pass `EvidenceQuote` or `EvidenceLine` elements. With children, the head is one button that opens and closes them. Without children, the row is static.
- `actions` sits at the right of the head, outside the disclosure button, for example quiet "Edit" and "Reject" buttons. A click on an action does not open the row. On phones, the actions move under the text.
- `testable={false}` with `whyNot` shows "Not testable: ..." under the text. The row still shows its status.
- `note` shows one line under the text, also while the row is closed. Use it for the reason of an unknown check or for the question of the judge.
- `addedBy` marks a claim that the user or the judge added.
- When `status` changes to a value, the row takes the `accent-soft` ground for a short time. This is the signature moment of the system.

Props: `type`, `text`, `status`, `observed`, `expected`, `testable`, `whyNot`, `note`, `addedBy`, `actions`, children.
