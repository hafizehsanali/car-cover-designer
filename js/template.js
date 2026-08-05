import { Rect } from "fabric";

export const PRINTABLE_AREA = Object.freeze({ left: 70, top: 60, width: 760, height: 380 });

export function createPrintableArea(canvas) {
  const guide = new Rect({
    ...PRINTABLE_AREA,
    name: "Printable area",
    fill: "rgba(37, 99, 235, 0.035)",
    stroke: "#2563eb",
    strokeDashArray: [10, 7],
    strokeWidth: 2,
    selectable: false,
    evented: false,
    excludeFromExport: true,
  });

  guide.isGuide = true;
  canvas.add(guide);
  canvas.sendObjectToBack(guide);
  canvas.requestRenderAll();
  return guide;
}

export function getGuideObjects(canvas) {
  return canvas.getObjects().filter((object) => object.isGuide === true);
}
