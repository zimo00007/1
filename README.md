# Daylist

A tiny, dependency-free daily task list that runs entirely in your browser.
Plain HTML + CSS + JavaScript — no build step, no backend, no tracking.

## Features

- Add, complete, delete, and bulk-clear tasks
- Tasks persist in `localStorage` (private to your browser)
- Light/dark theme toggle that respects your system preference and remembers your choice
- Responsive layout (desktop and mobile) with accessible basics: semantic landmarks, keyboard-friendly controls, visible focus, and live status updates

## Open it

Just open `index.html` in any modern browser, or serve the folder with any static server:

```bash
# Python
python3 -m http.server 8000

# Node (if you have npx)
npx serve .
```

Then visit http://localhost:8000.

## Project layout

| File         | Purpose                                        |
| ------------ | ---------------------------------------------- |
| `index.html` | Page structure and content                     |
| `styles.css` | Design tokens (light/dark), layout, components |
| `script.js`  | Theme toggle and task-list logic               |
