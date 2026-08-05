const MAX_IMAGE_BYTES = 10 * 1024 * 1024;
const ALLOWED_IMAGE_TYPES = new Set(["image/png", "image/jpeg", "image/webp"]);

export function requireElement(selector) {
  const element = document.querySelector(selector);
  if (!element) throw new Error(`Required element "${selector}" was not found.`);
  return element;
}

export function readImageFile(file) {
  if (!(file instanceof File)) throw new TypeError("An image file is required.");
  if (!ALLOWED_IMAGE_TYPES.has(file.type)) throw new Error("Choose a PNG, JPG, or WebP image.");
  if (file.size > MAX_IMAGE_BYTES) throw new Error("The image must be 10 MB or smaller.");

  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.addEventListener("load", () => resolve(reader.result), { once: true });
    reader.addEventListener("error", () => reject(new Error("The image could not be read.")), { once: true });
    reader.readAsDataURL(file);
  });
}

export function createObjectName(prefix) {
  return `${prefix} ${new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`;
}

export function configureDesignObject(object) {
  object.set({
    borderColor: "#2563eb",
    cornerColor: "#2563eb",
    cornerStyle: "circle",
    padding: 4,
    transparentCorners: false,
  });
  return object;
}

export function getObjectType(object) {
  if (object.isType?.("IText", "Text", "Textbox")) return "Text";
  if (object.isType?.("Image")) return "Image";
  return "Object";
}

export function getObjectName(object) {
  if (typeof object.name === "string" && object.name.trim()) return object.name;
  if (typeof object.text === "string" && object.text.trim()) return object.text.slice(0, 30);
  return getObjectType(object);
}

export function downloadDataUrl(dataUrl, filename) {
  const link = document.createElement("a");
  link.download = filename;
  link.href = dataUrl;
  link.click();
}

export function makeTimestamp() {
  return new Date().toISOString().replace(/[:.]/g, "-");
}

export function showToast(message, { error = false } = {}) {
  const toast = requireElement("#toast");
  toast.textContent = message;
  toast.className = error ? "toast toast--error" : "toast";
  toast.hidden = false;
  window.clearTimeout(showToast.timeoutId);
  showToast.timeoutId = window.setTimeout(() => { toast.hidden = true; }, 3200);
}
