# Acceptance Testing

Start the project with `php -S localhost:8000`, open `http://localhost:8000`, and complete these checks.

## Startup and layout

- [ ] The status badge reads `Ready · Fabric.js 6.7.1`.
- [ ] A white 900 × 500 canvas and dashed blue printable area appear.
- [ ] The tool panel, workspace, and layer panel render without overlap.
- [ ] The browser console contains no startup errors.

## Images

- [ ] A PNG, JPG, or WebP upload appears centered inside the printable area.
- [ ] Images larger than 10 MB and unsupported file types show an error.
- [ ] The file picker can upload the same file twice consecutively.

## Text and object controls

- [ ] Adding text selects it and enters inline editing mode.
- [ ] Text can be edited by double-clicking it.
- [ ] Objects can be dragged, resized, and rotated.
- [ ] Duplicate, Delete, Center, Delete/Backspace, and Escape work as documented.
- [ ] Objects cannot finish outside the printable area.

## Layers

- [ ] Every design object appears in the layer list.
- [ ] Clicking a layer selects its canvas object.
- [ ] Move up and Move down change both stacking order and the layer list.
- [ ] The printable-area guide never appears as a user layer.

## Export

- [ ] Export downloads a PNG named `car-cover-design-<timestamp>.png`.
- [ ] The PNG is 1800 × 1000 pixels.
- [ ] The PNG contains the flattened artwork on white.
- [ ] The dashed printable-area guide and selection controls are absent.

## Responsive layout

- [ ] At tablet width, layers move below the editor.
- [ ] At mobile width, tools and workspace stack vertically and the canvas area scrolls.
