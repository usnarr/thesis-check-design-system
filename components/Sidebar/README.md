# Sidebar

A 232 px column on `surface` with a hairline right edge. It has at most two levels. A top-level item may hold one list of children. Children never nest.

- The current item has a `surface-quiet` ground and weight 600. It never uses the accent.
- Group labels use `micro`-sized `ink-muted` text in sentence case.
- Counts are mono, right-aligned and `ink-muted`.
- The product name is plain type with the `brand` icon. No logo has been supplied.
- On phones, the sidebar becomes a sheet opened from the header.
- Links stay real `<a href>` elements. Open-in-new-tab keeps working.
- `onNavigate(href, event)` runs for an unmodified primary-button click only: button 0, with no ctrl, meta, shift or alt key. Call `event.preventDefault()` in the handler to stop the page load, for example to use a client router.
- `footer` is a slot at the bottom of the sidebar, for example a theme switch. It sits below a hairline and uses token variables only.

Props: `groups` (`{label?, items: {label, icon?, href?, current?, count?, children?}[]}[]`), `brand`, `onNavigate`, `footer`.
