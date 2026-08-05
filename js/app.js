import { CanvasManager, FABRIC_VERSION } from "./canvas.js";
import { ExportManager } from "./export.js";
import { LayerManager } from "./layers.js";
import { ObjectManager } from "./objects.js";
import { createPrintableArea, PRINTABLE_AREA } from "./template.js";
import { TextManager } from "./text.js";
import { UploadManager } from "./upload.js";
import { getObjectName, requireElement, showToast } from "./utils.js";

function setStatus(message, state) {
  const statusElement = requireElement("#app-status");
  statusElement.textContent = message;
  statusElement.className = `status status--${state}`;
}

function updateSelectionUi(object) {
  const controls = ["#duplicate-button", "#delete-button", "#center-button", "#layer-up-button", "#layer-down-button"];
  controls.forEach((selector) => { requireElement(selector).disabled = !object; });
  requireElement("#selection-info").textContent = object ? `Selected: ${getObjectName(object)}` : "No object selected";
}

async function startApplication() {
  const events = new AbortController();
  const canvasManager = new CanvasManager({ canvasElementId: "designer-canvas", width: 900, height: 500 });
  const canvas = canvasManager.initialize();
  createPrintableArea(canvas);

  const uploadManager = new UploadManager(canvas, PRINTABLE_AREA);
  const textManager = new TextManager(canvas, PRINTABLE_AREA);
  const objectManager = new ObjectManager(canvas, updateSelectionUi);
  const layerManager = new LayerManager(canvas, requireElement("#layers-list"), requireElement("#layer-count"));
  const exportManager = new ExportManager(canvas);

  objectManager.initialize();
  layerManager.initialize();

  const uploadInput = requireElement("#image-upload");
  const textInput = requireElement("#text-input");
  const textColor = requireElement("#text-color");

  uploadInput.addEventListener("change", async () => {
    const [file] = uploadInput.files;
    if (!file) return;
    uploadInput.disabled = true;
    try {
      await uploadManager.addFile(file);
      showToast("Image added to the printable area.");
    } catch (error) {
      console.error(error);
      showToast(error.message, { error: true });
    } finally {
      uploadInput.value = "";
      uploadInput.disabled = false;
    }
  }, { signal: events.signal });

  const addText = () => {
    try {
      textManager.add(textInput.value, textColor.value);
      textInput.value = "";
      showToast("Editable text added.");
    } catch (error) {
      showToast(error.message, { error: true });
    }
  };

  requireElement("#add-text-button").addEventListener("click", addText, { signal: events.signal });
  textInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") addText();
  }, { signal: events.signal });

  requireElement("#delete-button").addEventListener("click", () => objectManager.deleteSelected(), { signal: events.signal });
  requireElement("#duplicate-button").addEventListener("click", async () => {
    try { await objectManager.duplicateSelected(); } catch (error) { showToast(error.message, { error: true }); }
  }, { signal: events.signal });
  requireElement("#center-button").addEventListener("click", () => objectManager.centerSelected(), { signal: events.signal });
  requireElement("#layer-up-button").addEventListener("click", () => layerManager.moveSelected("up"), { signal: events.signal });
  requireElement("#layer-down-button").addEventListener("click", () => layerManager.moveSelected("down"), { signal: events.signal });
  requireElement("#clear-button").addEventListener("click", () => {
    if (canvas.getObjects().some((object) => object.isGuide !== true) && window.confirm("Remove all design objects?")) {
      objectManager.clearDesign();
      showToast("Design cleared.");
    }
  }, { signal: events.signal });
  requireElement("#export-button").addEventListener("click", () => {
    try {
      exportManager.exportPng();
      showToast("PNG exported at 2× resolution.");
    } catch (error) {
      console.error(error);
      showToast("The PNG could not be exported.", { error: true });
    }
  }, { signal: events.signal });

  setStatus(`Ready · Fabric.js ${FABRIC_VERSION}`, "ready");

  window.addEventListener("pagehide", () => {
    events.abort();
    objectManager.dispose();
    layerManager.dispose();
    void canvasManager.dispose().catch((error) => console.error("Canvas cleanup failed.", error));
  }, { once: true });
}

startApplication().catch((error) => {
  console.error("Car Cover Designer failed to start.", error);
  setStatus("Setup failed — check the console", "error");
});
