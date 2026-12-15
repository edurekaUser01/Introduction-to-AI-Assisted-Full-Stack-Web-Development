# Book Tracker (React)

## Rules

- **Function components only.** Never write class components.
- **One component per file in `src/components/`.** Each component gets its own file, named after the component (e.g. `src/components/BookList.jsx`).
- **Use `useState` for data that changes.** Any value that changes over time and affects what's rendered belongs in state.
- **List keys come from the item's `id`.** Every item rendered in a list needs a `key` set to its `id` (e.g. `key={book.id}`). Never use the array index as a key.
- **Keep the styling simple.** Plain CSS, minimal rules, no heavy styling libraries or elaborate effects.
