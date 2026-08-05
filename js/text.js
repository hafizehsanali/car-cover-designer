import { IText } from "fabric";
import { configureDesignObject, createObjectName } from "./utils.js";

export class TextManager {
  constructor(canvas, printableArea) {
    this.canvas = canvas;
    this.printableArea = printableArea;
  }

  add(text, color = "#172033") {
    const content = text.trim();
    if (!content) throw new Error("Enter some text first.");

    const textObject = new IText(content, {
      left: this.printableArea.left + this.printableArea.width / 2,
      top: this.printableArea.top + this.printableArea.height / 2,
      originX: "center",
      originY: "center",
      fill: color,
      fontFamily: "Arial",
      fontSize: 48,
      fontWeight: "700",
      name: createObjectName("Text"),
    });

    configureDesignObject(textObject);
    this.canvas.add(textObject);
    this.canvas.setActiveObject(textObject);
    textObject.enterEditing();
    textObject.selectAll();
    this.canvas.requestRenderAll();
    return textObject;
  }
}
