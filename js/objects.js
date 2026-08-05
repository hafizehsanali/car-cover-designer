import { PRINTABLE_AREA } from "./template.js";
import { configureDesignObject } from "./utils.js";

function isDesignObject(object) {
  return Boolean(object && object.isGuide !== true);
}

export class ObjectManager {
  constructor(canvas, onSelectionChange = () => {}) {
    this.canvas = canvas;
    this.onSelectionChange = onSelectionChange;
    this.disposers = [];
  }

  initialize() {
    const reportSelection = () => this.onSelectionChange(this.getActiveObject());
    this.disposers.push(
      this.canvas.on("selection:created", reportSelection),
      this.canvas.on("selection:updated", reportSelection),
      this.canvas.on("selection:cleared", reportSelection),
      this.canvas.on("object:moving", ({ target }) => this.constrain(target)),
      this.canvas.on("object:scaling", ({ target }) => this.constrain(target)),
      this.canvas.on("object:rotating", ({ target }) => this.constrain(target)),
      this.canvas.on("object:modified", ({ target }) => this.constrain(target)),
    );

    document.addEventListener("keydown", this.handleKeydown);
    reportSelection();
  }

  getActiveObject() {
    const object = this.canvas.getActiveObject();
    return isDesignObject(object) ? object : null;
  }

  deleteSelected() {
    const active = this.getActiveObject();
    if (!active) return false;

    const objects = active.isType?.("ActiveSelection") ? [...active.getObjects()] : [active];
    this.canvas.discardActiveObject();
    objects.filter(isDesignObject).forEach((object) => this.canvas.remove(object));
    this.canvas.requestRenderAll();
    this.onSelectionChange(null);
    return true;
  }

  async duplicateSelected() {
    const active = this.getActiveObject();
    if (!active) return null;
    if (active.isType?.("ActiveSelection")) {
      throw new Error("Select one object at a time to duplicate it.");
    }

    const clone = await active.clone();
    clone.set({ left: active.left + 20, top: active.top + 20, name: `${active.name || "Object"} copy` });
    clone.setCoords();
    configureDesignObject(clone);
    this.canvas.add(clone);
    this.canvas.setActiveObject(clone);
    this.constrain(clone);
    this.canvas.requestRenderAll();
    return clone;
  }

  centerSelected() {
    const active = this.getActiveObject();
    if (!active) return false;

    active.set({
      left: PRINTABLE_AREA.left + PRINTABLE_AREA.width / 2,
      top: PRINTABLE_AREA.top + PRINTABLE_AREA.height / 2,
      originX: "center",
      originY: "center",
    });
    active.setCoords();
    this.constrain(active);
    this.canvas.requestRenderAll();
    return true;
  }

  clearDesign() {
    this.canvas.discardActiveObject();
    this.canvas.getObjects().filter(isDesignObject).forEach((object) => this.canvas.remove(object));
    this.canvas.requestRenderAll();
    this.onSelectionChange(null);
  }

  constrain(object) {
    if (!isDesignObject(object)) return;
    object.setCoords();
    let bounds = object.getBoundingRect();

    if (bounds.width > PRINTABLE_AREA.width || bounds.height > PRINTABLE_AREA.height) {
      const factor = Math.min(PRINTABLE_AREA.width / bounds.width, PRINTABLE_AREA.height / bounds.height);
      object.set({ scaleX: object.scaleX * factor, scaleY: object.scaleY * factor });
      object.setCoords();
      bounds = object.getBoundingRect();
    }

    let deltaX = 0;
    let deltaY = 0;
    const areaRight = PRINTABLE_AREA.left + PRINTABLE_AREA.width;
    const areaBottom = PRINTABLE_AREA.top + PRINTABLE_AREA.height;

    if (bounds.left < PRINTABLE_AREA.left) deltaX = PRINTABLE_AREA.left - bounds.left;
    if (bounds.top < PRINTABLE_AREA.top) deltaY = PRINTABLE_AREA.top - bounds.top;
    if (bounds.left + bounds.width > areaRight) deltaX = areaRight - (bounds.left + bounds.width);
    if (bounds.top + bounds.height > areaBottom) deltaY = areaBottom - (bounds.top + bounds.height);

    if (deltaX || deltaY) {
      object.set({ left: object.left + deltaX, top: object.top + deltaY });
      object.setCoords();
    }
  }

  handleKeydown = (event) => {
    const target = event.target;
    const isEditingField = target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement || target?.isContentEditable;
    if (isEditingField) return;

    if (event.key === "Delete" || event.key === "Backspace") {
      if (this.deleteSelected()) event.preventDefault();
    }
    if (event.key === "Escape") {
      this.canvas.discardActiveObject();
      this.canvas.requestRenderAll();
    }
  };

  dispose() {
    this.disposers.forEach((dispose) => dispose());
    this.disposers = [];
    document.removeEventListener("keydown", this.handleKeydown);
  }
}
