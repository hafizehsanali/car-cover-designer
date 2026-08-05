window.addEventListener("DOMContentLoaded",()=>{

    const canvasManager = new CanvasManager();

    const canvas = canvasManager.getCanvas();

    const rect = new fabric.Rect({

        left:120,
        top:120,

        width:200,
        height:120,

        fill:"#3498db",

        rx:8,
        ry:8

    });

    const text = new fabric.Textbox("Car Cover Designer",{

        left:450,
        top:170,

        width:320,

        fontSize:34,

        fill:"#222"

    });

    canvas.add(rect);

    canvas.add(text);

    canvas.renderAll();

});