# FieldList

A labelled list of inputs that the user can extend, for example the reasons of a thesis.

- Children are the inputs, one per entry. Give each child a stable `key`.
- Each entry has a quiet remove button. `onRemove(index)` gets the position of the entry.
- The add button sits under the list and calls `onAdd`. `addLabel` sets its text. Start it with a verb, for example "Add a reason".
- The legend shows the count in mono, for example `2 of 5`.
- At `max` entries the add button is disabled. At `min` entries the remove buttons are disabled.
- The list holds no state. The page keeps the values and adds or removes them.

Props: `label`, `min` (default 0), `max`, children, `onAdd`, `onRemove`, `addLabel`.
