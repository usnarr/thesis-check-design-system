# Prose

A section of report text: a title, an optional tag and paragraphs of plain text.

- `body` is plain text. A blank line starts a paragraph. A single line break shows as a space. The component does not parse numbers or markup.
- Lines cap at 68 characters.
- `tag` adds a static `Tag` after the title, for example "Template".
- With `onCite`, each citation mark `[n]` is a button in the accent. A click calls `onCite(n)`, for example to scroll to entry `n` of a source list. Without `onCite`, the marks stay plain text.

Props: `title`, `body`, `tag`, `onCite`.
