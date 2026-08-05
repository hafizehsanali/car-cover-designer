import { getGuideObjects } from "./template.js";
import { downloadDataUrl, makeTimestamp } from "./utils.js";

export class ExportManager {
  constructor(canvas) {
    this.canvas = canvas;
  }

  exportPng() {
    const guides = getGuideObjects(this.canvas);
    const visibility = guides.map((guide) => guide.visible);
    this.canvas.discardActiveObject();
    guides.forEach((guide) => guide.set({ visible: false }));

    try {
      this.canvas.renderAll();
      const dataUrl = this.canvas.toDataURL({ format: "png", multiplier: 2 });
      downloadDataUrl(dataUrl, `car-cover-design-${makeTimestamp()}.png`);
      return dataUrl;
    } finally {
      guides.forEach((guide, index) => guide.set({ visible: visibility[index] }));
      this.canvas.requestRenderAll();
    }
  }
}
