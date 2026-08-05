import { Canvas, version as fabricVersion } from "fabric";

const REQUIRED_FABRIC_VERSION = "6.7.1";
const DEFAULT_CANVAS_OPTIONS = Object.freeze({
  width: 900,
  height: 500,
  backgroundColor: "#ffffff",
});

function assertPositiveInteger(value, name) {
  if (!Number.isInteger(value) || value <= 0) {
    throw new TypeError(`${name} must be a positive integer.`);
  }
}

function assertFabricVersion() {
  if (fabricVersion !== REQUIRED_FABRIC_VERSION) {
    throw new Error(
      `Expected Fabric.js ${REQUIRED_FABRIC_VERSION}, but loaded ${fabricVersion}.`,
    );
  }
}

/**
 * Owns the Fabric canvas instance and its lifecycle.
 *
 * Other modules must request the canvas through this manager rather than
 * creating their own Fabric Canvas instances. This gives the application one
 * place for dimensions, rendering, and cleanup.
 */
export class CanvasManager {
  #canvas = null;
  #canvasElementId;
  #disposePromise = null;
  #state = "idle";
  #options;

  constructor({
    canvasElementId,
    width = DEFAULT_CANVAS_OPTIONS.width,
    height = DEFAULT_CANVAS_OPTIONS.height,
    backgroundColor = DEFAULT_CANVAS_OPTIONS.backgroundColor,
  }) {
    if (typeof canvasElementId !== "string" || canvasElementId.trim() === "") {
      throw new TypeError("canvasElementId must be a non-empty string.");
    }

    assertPositiveInteger(width, "width");
    assertPositiveInteger(height, "height");

    if (typeof backgroundColor !== "string" || backgroundColor.trim() === "") {
      throw new TypeError("backgroundColor must be a non-empty string.");
    }

    this.#canvasElementId = canvasElementId;
    this.#options = Object.freeze({ width, height, backgroundColor });
  }

  get state() {
    return this.#state;
  }

  get isReady() {
    return this.#state === "ready";
  }

  initialize() {
    if (this.#state !== "idle") {
      throw new Error(`Canvas Manager cannot initialize from the "${this.#state}" state.`);
    }

    assertFabricVersion();

    const canvasElement = document.getElementById(this.#canvasElementId);

    if (!(canvasElement instanceof HTMLCanvasElement)) {
      throw new Error(`Canvas element "#${this.#canvasElementId}" was not found.`);
    }

    this.#canvas = new Canvas(canvasElement, {
      width: this.#options.width,
      height: this.#options.height,
      backgroundColor: this.#options.backgroundColor,
      enableRetinaScaling: true,
      preserveObjectStacking: true,
      selection: true,
      uniformScaling: true,
    });

    this.#state = "ready";
    this.requestRender();

    return this.#canvas;
  }

  getCanvas() {
    this.#assertReady();
    return this.#canvas;
  }

  getDimensions() {
    this.#assertReady();

    return Object.freeze({
      width: this.#canvas.width,
      height: this.#canvas.height,
    });
  }

  setDimensions(width, height) {
    this.#assertReady();
    assertPositiveInteger(width, "width");
    assertPositiveInteger(height, "height");

    this.#canvas.setDimensions({ width, height });
    this.requestRender();
  }

  requestRender() {
    this.#assertReady();
    this.#canvas.requestRenderAll();
  }

  async dispose() {
    if (this.#disposePromise) {
      return this.#disposePromise;
    }

    if (this.#state !== "ready") {
      return false;
    }

    this.#state = "disposing";
    const canvas = this.#canvas;

    this.#disposePromise = canvas.dispose().finally(() => {
      this.#canvas = null;
      this.#state = "disposed";
    });

    return this.#disposePromise;
  }

  #assertReady() {
    if (!this.isReady || !this.#canvas) {
      throw new Error(`Canvas Manager is not ready. Current state: "${this.#state}".`);
    }
  }
}

export const FABRIC_VERSION = fabricVersion;
