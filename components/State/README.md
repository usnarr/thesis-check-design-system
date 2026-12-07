# State

Empty and error states. Say what happened and what to do next. Do not apologise. Do not add illustrations.

- **Empty** (`kind="empty"`): the title names the query and scope. The body offers the next step.
- **Error** (`kind="error"`): the `critical` icon colour is the only signal. The copy stays in `ink`. Name the failing source and what still works, for example "EDGAR does not respond. The saved claims still work."
- Use at most one primary action.

Props: `kind`, `title`, `body`, `action` with `onAction`, `secondary` with `onSecondary`, `icon`.
