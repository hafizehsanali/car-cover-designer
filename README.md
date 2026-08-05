# Car Cover Designer

A production-oriented browser editor for creating printable car-cover artwork with plain HTML, CSS, JavaScript, and Fabric.js 6.7.1.

## Features

- Upload PNG, JPG, and WebP images up to 10 MB
- Add and edit text directly on the canvas
- Drag, resize, rotate, center, duplicate, and delete objects
- Select multiple objects with Fabric's standard selection behavior
- View, select, and reorder design layers
- Keep artwork inside a defined printable area
- Export a flattened PNG at 2× canvas resolution
- Responsive editor interface with keyboard support

## Technology constraints

- Fabric.js 6.7.1, pinned through an ES-module import map
- Plain HTML, CSS, and JavaScript
- PHP built-in server for local development
- No framework, TypeScript, Konva.js, or Fabric.js 5 compatibility code

## Run locally

From the project directory:

```bash
php -S localhost:8000
```

Open `http://localhost:8000`.

Do not open `index.html` through a `file://` URL because the application uses native ES modules.

## Module architecture

- `js/app.js` — application composition, DOM events, and startup feedback
- `js/canvas.js` — single owner of the Fabric canvas and its lifecycle
- `js/template.js` — printable-area guide and dimensions
- `js/upload.js` — image validation, loading, scaling, and placement
- `js/text.js` — editable text creation
- `js/objects.js` — selection, duplication, deletion, centering, keyboard controls, and boundary enforcement
- `js/layers.js` — live layer list, selection, and stack ordering
- `js/export.js` — flattened high-resolution PNG export
- `js/utils.js` — shared validation, naming, DOM, download, and notification helpers

Feature modules receive the initialized canvas; they never create additional Fabric canvas instances. Fabric-dependent loading uses Promise-based Fabric 6 APIs.

## Keyboard controls

- `Delete` or `Backspace` — delete the selected design object
- `Escape` — clear the current selection
- Double-click text — enter Fabric's inline text editor

Keyboard deletion is disabled while typing in an HTML input or editable field.

## Printable output

The dashed blue rectangle is an editor-only guide. It is hidden during PNG generation. The exported image is 1800 × 1000 pixels because export uses a 2× multiplier on the 900 × 500 logical canvas.

## Testing

Run the PHP smoke test:

```bash
php tests/smoke.php
```

Then complete the browser checklist in `TESTING.md`.
