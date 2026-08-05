import { FabricImage } from "fabric";
import { configureDesignObject, createObjectName, readImageFile } from "./utils.js";

export class UploadManager {
  constructor(canvas, printableArea) {
    this.canvas = canvas;
    this.printableArea = printableArea;
  }

  async addFile(file) {
    const dataUrl = await readImageFile(file);
    const image = await FabricImage.fromURL(dataUrl);

    if (!image.width || !image.height) throw new Error("The selected image has invalid dimensions.");

    const maxWidth = this.printableArea.width * 0.8;
    const maxHeight = this.printableArea.height * 0.8;
    const scale = Math.min(maxWidth / image.width, maxHeight / image.height, 1);

    image.set({
      left: this.printableArea.left + this.printableArea.width / 2,
      top: this.printableArea.top + this.printableArea.height / 2,
      originX: "center",
      originY: "center",
      scaleX: scale,
      scaleY: scale,
      name: createObjectName("Image"),
    });
    image.setCoords();
    configureDesignObject(image);
    this.canvas.add(image);
    this.canvas.setActiveObject(image);
    this.canvas.requestRenderAll();
    return image;
  }
}
