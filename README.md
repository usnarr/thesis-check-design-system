# ThesisCheck design system

Tokens, fonts and typed React components for ThesisCheck. ThesisCheck splits an investment thesis into claims, checks each claim against filed data, values the business and reports what holds. Read [`docs/brand-book.md`](docs/brand-book.md) first. It holds the rules.

## Contents

| Path | What |
|---|---|
| `tokens/tokens.json` | The source of truth: colours (light and dark), type, spacing, radius, elevation, motion, control sizes. |
| `tokens/tokens.css` | Generated CSS custom properties, `@font-face` rules and type-role classes. Do not edit by hand. |
| `fonts/` | Geist and Geist Mono variable fonts and their licence, `OFL.txt`. |
| `components/<Name>/<Name>.tsx` | One typed component per folder. |
| `components/<Name>/README.md` | Usage rules for the component. |
| `components/styles.css` | Component styles. They use token variables only. |
| `components/index.ts` | The package entry. |
| `examples/` | A small Vite page that shows every component in light and dark. |
| `docs/` | The brand book. |
| `design-system.json` | Index for the Claude design-system viewer. |

## Install and import

React 18 is a peer dependency.

```tsx
import 'thesis-check-design-system/tokens.css';
import 'thesis-check-design-system/styles.css';
import { Button, ClaimRow, CheckStatus } from 'thesis-check-design-system';
```

Import `tokens.css` before `styles.css`. Fonts ship in the package. `tokens.css` loads them with relative `url()` paths to `fonts/`, so a bundler such as Vite or webpack copies them. The `./fonts/*` export also exposes the files.

## Build

```bash
npm install
npm run build        # tokens, then the ES module and types in dist/, then dist/styles.css
npm run typecheck    # tsc --noEmit
npm run examples     # dev server for the example page
npm run build:examples
```

Run `npm run build:tokens` after any change to `tokens/tokens.json`.

## Theming

Light (sand) is the default. Set `data-theme="dark"` on `<html>` or on any section. With no `data-theme` attribute, the page follows the system setting (`prefers-color-scheme`).

## Components

`Button`, `Tag`, `State`, `Sidebar`, `SearchField`, `DateField`, `TextField`, `TextArea`, `Select`, `SegmentedControl`, `FieldList`, `Icon`, `CheckStatus`, `CallBadge`, `TierTag`, `EvidenceQuote`, `EvidenceLine`, `ClaimRow`, `PillarTable`, `MetricTable`, `ValuationRange`, `JudgeReview`, `StepList`, `Prose`, `RunRow`, `CostStat`, `ScoreTrend`.

## Licence

Fonts: SIL Open Font License 1.1, see `fonts/OFL.txt`. The rest of this repo: MIT, see `LICENSE`.
