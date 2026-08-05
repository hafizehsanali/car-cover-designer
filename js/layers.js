import { getObjectName, getObjectType } from "./utils.js";

function designObjects(canvas) {
  return canvas.getObjects().filter((object) => object.isGuide !== true);
}

export class LayerManager {
  constructor(canvas, listElement, countElement) {
    this.canvas = canvas;
    this.listElement = listElement;
    this.countElement = countElement;
    this.disposers = [];
  }

  initialize() {
    const render = () => this.render();
    this.disposers.push(
      this.canvas.on("object:added", render),
      this.canvas.on("object:removed", render),
      this.canvas.on("object:modified", render),
      this.canvas.on("selection:created", render),
      this.canvas.on("selection:updated", render),
      this.canvas.on("selection:cleared", render),
    );
    this.render();
  }

  moveSelected(direction) {
    const active = this.canvas.getActiveObject();
    if (!active || active.isGuide === true || active.isType?.("ActiveSelection")) return false;

    const allObjects = this.canvas.getObjects();
    const currentIndex = allObjects.indexOf(active);
    const guideCount = allObjects.filter((object) => object.isGuide === true).length;
    const targetIndex = direction === "up"
      ? Math.min(currentIndex + 1, allObjects.length - 1)
      : Math.max(currentIndex - 1, guideCount);

    if (targetIndex === currentIndex) return false;
    this.canvas.moveObjectTo(active, targetIndex);
    this.canvas.requestRenderAll();
    this.render();
    return true;
  }

  render() {
    const objects = designObjects(this.canvas).reverse();
    const active = this.canvas.getActiveObject();
    this.countElement.textContent = String(objects.length);
    this.listElement.replaceChildren();

    if (objects.length === 0) {
      const empty = document.createElement("p");
      empty.className = "empty-state";
      empty.textContent = "Your layers will appear here.";
      this.listElement.append(empty);
      return;
    }

    objects.forEach((object) => {
      const button = document.createElement("button");
      const type = document.createElement("span");
      const name = document.createElement("span");
      button.type = "button";
      button.className = object === active ? "layer-item layer-item--active" : "layer-item";
      type.className = "layer-type";
      type.textContent = getObjectType(object);
      name.className = "layer-name";
      name.textContent = getObjectName(object);
      button.append(type, name);
      button.addEventListener("click", () => {
        this.canvas.setActiveObject(object);
        this.canvas.requestRenderAll();
        this.render();
      });
      this.listElement.append(button);
    });
  }

  dispose() {
    this.disposers.forEach((dispose) => dispose());
    this.disposers = [];
  }
}
