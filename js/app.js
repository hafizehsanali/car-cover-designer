// Wait until the page is loaded
window.addEventListener("DOMContentLoaded", () => {

    // Create Fabric Canvas
    const canvas = new fabric.Canvas("canvas", {
        width: 1200,
        height: 700,
        backgroundColor: "#ffffff",
        preserveObjectStacking: true
    });

    // Test Rectangle
    const rect = new fabric.Rect({
        left: 120,
        top: 120,
        width: 180,
        height: 120,
        fill: "#3498db",
        stroke: "#1f4f75",
        strokeWidth: 2,
        rx: 6,
        ry: 6
    });

    // Test Text
    const text = new fabric.Textbox("Car Cover Designer", {
        left: 450,
        top: 150,
        fontSize: 36,
        fill: "#222",
        width: 320
    });

    canvas.add(rect);
    canvas.add(text);

    canvas.setActiveObject(rect);
    canvas.renderAll();

    console.log("Fabric.js initialized successfully.");
});