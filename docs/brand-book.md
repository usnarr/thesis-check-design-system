ThesisCheck tests an investment thesis. It splits the thesis into claims, checks each claim against filed data, values the business and reports what holds. The interface stays out of the way: content first, chrome almost invisible, detail on demand.

## Principles

- **The evidence is the interface.** Every screen leads with the claim and what supports or refutes it. Controls, filters and metadata sit quieter than the words.
- **No quote without its source.** An `EvidenceQuote` always carries a source link and a `knownAt` date. The source link is the most recognisable element of the system. Never restyle it.
- **One accent, three jobs.** Electric blue (`accent`) marks only primary actions, links (including source links) and focus rings. Selection, success, active navigation and emphasis use `ink`, weight or `surface-quiet`. `CallBadge` uses `ink` and weight, never the accent.
- **Hierarchy from size and weight.** Not from colour. `ink-muted` is for metadata only.
- **Disclose progressively.** Show the claim and its status. Open the row to see the evidence.
- **No decoration without meaning.** No gradients on numbers, no zero-padded 01/02/03 markers, no serif display type, no neon-on-black, no heavy shadows, no illustrations in states.

## Content

- The UI language is English. Use sentence case everywhere, including buttons and headings.
- Do not use emoji.
- Write numbers with their units: `14.2%`, `118 USD`, `4.2 h`. Use the mono `data` role for numbers.
- Write dates as `3 Dec 2026`. Write times as `14:05`.
- When a metric is guarded, show "n/m" and say "not meaningful". Never show 0, a dash or a guess. Give the reason in a note, for example "Not meaningful when pre-profit".
- Name claim types, tiers and statuses with the same words everywhere: Supported, Refuted, Unknown, Untestable. Tier 1, Tier 2, Tier 3.
- Errors are confident and specific. Name what failed, what still works and what to do. "EDGAR does not respond. The saved claims still work." Never write "Sorry", "Oops" or "Something went wrong".

## Colour

Three families, each with a role. Light (sand) is the default theme. Dark (charcoal) mirrors it.

| Role | Light | Dark |
|---|---|---|
| Page surface `surface` | `sand-100` #F4F1EB | `charcoal-950` #121314 |
| Raised surface `surface-raised` (cards, inputs, sidebar) | `sand-0` #FBFAF7 | `charcoal-900` #1B1C1E |
| Quiet surface `surface-quiet` (hover, tags, current nav) | `sand-200` #EBE6DC | `charcoal-800` #26272A |
| Text `ink` | `charcoal-900` #1B1C1E | `sand-200` #EBE6DC |
| Secondary text `ink-muted` | `charcoal-600` #5B5850 | `sand-400` #A7A196 |
| Accent `accent` | `blue-500` #1F4FFF | `blue-300` #6E95FF |

Contrast (WCAG 2), light / dark. Every pair meets 4.5:1, so it is safe for text at any size. The 3:1 floor applies only to `line-strong` and the focus ring.

| Text | on `surface` | on `surface-raised` | on `surface-quiet` | on `accent-soft` |
|---|---|---|---|---|
| `ink` | 15.1 / 15.0 | 16.3 / 13.7 | 13.7 / 12.0 | 14.2 / 12.2 |
| `ink-muted` | 6.3 / 7.2 | 6.8 / 6.6 | 5.7 / 5.8 | 5.9 / 5.9 |
| `accent` | 5.1 / 6.6 | 5.6 / 6.0 | 4.7 / 5.3 | 4.8 / 5.3 |
| `on-accent` on `accent` | 5.8 / 6.6 | | | |
| `ink` on `mark` | 12.9 / 8.3 | | | |
| `line-strong` (control borders, 3:1) | 3.2 / 3.5 | 3.5 / 3.3 | | |

- Text on an `accent` fill is `on-accent`: white in light, charcoal in dark.
- `accent-soft` is the ground of a claim row when its check result arrives, and the hover ground of a source link. It has no other use. `mark` (warm) highlights matched terms, so a match never looks like a link.
- `line` hairlines separate content. `line-strong` outlines controls.
- Focus is a 2 px solid `focus-ring` outline with a 2 px offset, on every interactive element.

### Status

Status colours always come with an icon and a word. They read in greyscale and for colour-blind readers. `status-supported` and `status-refuted` share a lightness on purpose. The check and the cross carry the difference.

| Status | Token | Icon | Light on `surface` | Dark on `surface` |
|---|---|---|---|---|
| Supported | `status-supported` #17734A / #4CC28A | check | 5.2 | 8.3 |
| Refuted | `status-refuted` #B33219 / #FF8166 | cross | 5.5 | 7.6 |
| Unknown | `status-unknown` #82630F / #D9B45A | question mark | 5.0 | 9.4 |
| Untestable | `status-untestable` #66625A / #9A958C | dashed circle | 5.4 | 6.2 |

- Use status colours on `surface` and `surface-raised` only.
- Run and step status (`pending`, `running`, `done`, `failed`, `skipped`), judge question status (`open`, `answered`, `unanswered`, `disputed`, `listed`, `resolved`) and pillar state (`positive`, `mixed`, `negative`, `unknown`) are not claim statuses. They use `ink` with an icon and a word. A failed run, step or judge round adds the `critical` icon colour.
- A range or a call is not a verdict. `ValuationRange` and `CallBadge` use `ink`, not status colours.

## Type

One sans and one mono, both by Vercel under the SIL Open Font License. They ship as variable files in `fonts/`.

- `sans` is Geist. It is used for all UI and reading text.
- `mono` is Geist Mono. It is used for numbers, dates in source links, run ids and any figure that must align.

| Role | Size / line | Weight | Use |
|---|---|---|---|
| `display` | 28 / 34 | 600 | Thesis or report title. One per screen. |
| `title` | 20 / 26 | 600 | Section titles, stat values. |
| `heading` | 15 / 20 | 600 | Claim and group headings. |
| `quote` | 15 / 23 | 400 | Quoted evidence. |
| `body` | 14 / 21 | 400 | Desktop body. |
| `label` | 13 / 18 | 500 | Buttons, nav, fields. |
| `caption` | 12 / 16 | 400 | Metadata. |
| `micro` | 11 / 14 | 500 | The floor: counts, tier notes. |
| `body-m`, `label-m`, `caption-m`, `title-m`, `display-m` | 17, 15, 13, 20, 24 | as above | Phones (under 640 px). Mobile body is 17 px. |
| `timestamp`, `timestamp-lg`, `data` | 12, 13, 13 | 500 | Mono roles. Use `data` for figures. Use `timestamp` for dates. |

- Nothing below 11 px. No weight below 400 anywhere. Use weight 500 or more at 11 px.
- Quotes and long text cap at 68 characters per line.
- Stat values use the mono family at the `title` size.

## Space, shape, depth

- Spacing: `space-1` 4, `space-2` 8, `space-3` 12, `space-4` 16, `space-6` 24, `space-8` 32, `space-12` 48. Nothing in between.
- Radii: `radius-sm` 4 (source links, tags, marks, range bars), `radius-md` 8 (controls, rows), `radius-lg` 14 (floating layers only), `radius-full` (switch).
- Elevation: content is flat and separated by `line`. `elev-overlay` is for menus and popovers. `elev-float` is for floating bars. Nothing else casts a shadow.
- Glass (`glass` plus a 20 px backdrop blur) is for floating layers over content: floating bars and popovers. Never use it on cards, rows or the page.
- Targets: `control-sm` is 28 px minimum on desktop. `control-md` is 32 px by default. `control-touch` is 44 px on touch. Small visible elements (source links, tag close buttons) extend their hit area to these sizes.

## Layout

- Desktop: 232 px sidebar. The content column is up to 880 px wide with `space-8` gutters.
- The sidebar has at most two levels.
- Phones: the sidebar becomes a sheet. Gutters are `space-6`.

## Motion

Brief and rare. `dur-fast` is 120 ms for hover and press. `dur-base` is 200 ms for disclosures and switches. `ease-standard` applies to both.

The one signature moment: a claim row takes the `accent-soft` ground when its check result arrives. The change runs over `dur-highlight` (320 ms). The ground then fades back. Under `prefers-reduced-motion: reduce`, every transition is instant.

## Iconography

A small set of 16 px line icons drawn in code (`Icon`). The stroke is 1.5 px with round caps and `currentColor`. Icons always sit beside a word, except in icon buttons, which carry an `aria-label`. No logo has been supplied. The product name is set in plain type with the `brand` icon in the sidebar.

## Using this system

- Install the package. Import the components from `thesis-check-design-system`.
- Import `thesis-check-design-system/tokens.css` first. It holds all colours, spacing, radii, shadows, motion and control sizes as custom properties, plus the `@font-face` rules. Light is on `:root` and `[data-theme="light"]`. Dark is on `[data-theme="dark"]`.
- Import `thesis-check-design-system/styles.css` second. It holds the component styles.
- Set `data-theme` on `<html>`. The page follows `prefers-color-scheme` by default, and the user can override it.
- Wrap touch layouts in `.tc-touch` to raise every control to 44 px.
- The package does not style `body`. Set the font, colour and background from the tokens in your app.
- Components: `Button`, `Tag`, `State`, `Sidebar`, `SearchField`, `DateField`, `TextField`, `TextArea`, `Select`, `SegmentedControl`, `FieldList`, `CheckStatus`, `CallBadge`, `TierTag`, `EvidenceQuote`, `EvidenceLine`, `ClaimRow`, `PillarTable`, `MetricTable`, `ValuationRange`, `JudgeReview`, `StepList`, `Prose`, `RunRow`, `CostStat`, `ScoreTrend`. Helper: `Icon`.
