# Easy Checklists

Static, mobile-first checklists for elderly users and people with memory problems.

## Features

- Large typeface + large tap targets
- Home screen with a big dropdown (Vacation, Going out)
- Checklists are defined in code (no editing in the UI)
- Sections supported (larger type)
- Mark/unmark items
- Clear a checklist with a big trash icon
- Multiple checklists can be in progress at the same time
- Progress is stored in device LocalStorage
- Translation support (see `src/i18n/translations.js`)

## Run locally

Because this uses ES Modules, open it via a local web server (not `file://`).

1. Start a simple server from the repository root, for example:

```sh
python3 -m http.server 5173
```

2. Open:

```text
http://localhost:5173
```

## Tests (TDD)

State handling is implemented as pure functions and tested with Vitest.

1. Install dependencies:

```sh
npm install
```

2. Run tests:

```sh
npm test
```

## Modify checklists

Edit a single file:

- `src/data/checklists.js`

Each checklist is a key-value object with `titleKey` and a `content` array containing:

- `{ type: "section", key: "section.someSection" }`
- `{ type: "item", key: "item.someItem" }`

## Add / modify translations

Edit:

- `src/i18n/translations.js`

Add keys for new items/sections (same keys as in `checklists.js`).
