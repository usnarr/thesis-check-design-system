# Button

Three variants, one job each. `primary` (accent fill) is for the one action the view exists for. `secondary` (raised, `line-strong` border) is for the rest. `quiet` (no chrome until hover) is for toolbars and rows.

- Use at most one `primary` per view, for example "Run check".
- Height is `control-md` (32 px) on desktop and `control-sm` (28 px) for dense rows. Height is `control-touch` (44 px) inside `.tc-touch` or with `size="touch"`. Phones switch automatically under 640 px.
- An icon-only button needs `aria-label`. Start labels with a verb. Use sentence case and no full stop.
- Never colour a secondary action blue to give it weight.

Props: `variant`, `size`, `icon`, `iconRight` (names from `Icon`), children, and the native button props.
