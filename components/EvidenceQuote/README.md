# EvidenceQuote

A quote with its source. No quote appears without a source and a `knownAt` date.

- The source link is the only accent element. It takes the place the timestamp link had in the old product. It opens in a new tab.
- Without `href`, the source shows as plain text in `ink`, with no link. Use it for a source that has no public address, for example a private upload.
- `knownAt` is the date the source became public, written as `3 Dec 2026`. It uses the mono role.
- `tier` adds a plain "Tier N" tag.
- Quotes use curly marks and cap at 68 characters per line.
- For evidence without a quote, use `EvidenceLine`.

Props: `quote`, `source`, `href`, `knownAt`, `tier`.
