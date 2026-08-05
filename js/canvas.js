class CanvasManager {

    constructor() {

        this.canvas = new fabric.Canvas("canvas",{

            width:1200,
            height:700,

            backgroundColor:"#ffffff",

            preserveObjectStacking:true

        });

    }

    getCanvas(){

        return this.canvas;

    }

    render(){

        this.canvas.renderAll();

    }

}