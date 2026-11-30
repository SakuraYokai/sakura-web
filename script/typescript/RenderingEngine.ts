import * as Pixel from "./Pixel"
import PixelObject from "./PixelObject";
import Surface from "./Surface";
import Sky from "./Sky";
import Campfire from "./Campfire";
import LcdOverlay from "./LcdOverlay";

var animationFrameId: number;
var pixelObjects: PixelObject[] = 
[
    new Sky(Math.floor((window.innerHeight / 2) / Pixel.pixelSize)),
    new Surface(Math.floor((window.innerHeight / 2) / Pixel.pixelSize), Math.floor((window.innerHeight / 2) / Pixel.pixelSize + Pixel.pixelSize)),
    new Campfire(70, 50)
];
var lcdOverlay = new LcdOverlay()


export function backdrop() 
{
    Populate();
    Render();

    // setInterval(() => {
    //     render();
    // }, 1);
}

function Populate()
{
    //draw initial objects
    for (const pixelObject of pixelObjects)
    {
        pixelObject.Populate();
    }
    lcdOverlay.Populate();
}


function Render()
{
    // render each pixel object
    for (var pixelObject of pixelObjects)
    {
        pixelObject.Update();

        if (pixelObject.newData)
        {

            // console.log({
            //     type: pixelObject.constructor.name,
            //     width: pixelObject.width,
            //     canvasWidth: pixelObject.context.canvas.width,
            //     height: pixelObject.height,
            //     canvasHeight: pixelObject.context.canvas.height,
            //     expectedSize: (pixelObject.width * Pixel.pixelSize) * (pixelObject.height * Pixel.pixelSize) * 4,
            //     actualSize: pixelObject.dataBuffer.length
            // });

            // create imageData to put into the canvas context
            var imageData = new ImageData(
                new Uint8ClampedArray(pixelObject.dataBuffer),
                pixelObject.width * pixelObject.pixelSize, //no need to multiply for color channels
                pixelObject.height * pixelObject.pixelSize //no need to multiply for color channels
            );
            
            pixelObject.context.putImageData(imageData, 0, 0);
            pixelObject.newData = false;
        }
    }

    //render the lcd overlay
    if (lcdOverlay.newData)
    {
        var imageData = new ImageData(
            new Uint8ClampedArray(lcdOverlay.dataBuffer),
            lcdOverlay.width * lcdOverlay.pixelSize,        //no need to multiply for color channels
            lcdOverlay.height * (lcdOverlay.pixelSize + 1)  //no need to multiply for color channels
        );

        lcdOverlay.context.putImageData(imageData, 0, 0);
        lcdOverlay.newData = false;
    }
    

    animationFrameId = requestAnimationFrame(Render);

}


function Resize()
{
    // //handle all pixel objects
    // if (baseCanvas.width <= window.innerWidth + Pixel.pixelSize || baseCanvas.height != window.innerHeight)
    // {
    //     baseCanvas.width = window.innerWidth + Pixel.pixelSize;
    //     baseCanvas.height = window.innerHeight + Pixel.pixelSize;
        
    //     for (const pixelObject of pixelObjects)
    //     {
    //         pixelObject.Resize(baseCanvas.width, baseCanvas.height)
    //     }
    // }

    // //handle the overlay
    // if (overlayCanvas.width != window.innerWidth || overlayCanvas.height != window.innerHeight)
    // {
    //     overlayCanvas.width = window.innerWidth + lcdOverlay.pixelSize;
    //     overlayCanvas.height = window.innerHeight + lcdOverlay.pixelSize;
        
    //     lcdOverlay.Resize(overlayCanvas.width, overlayCanvas.height)
    // }
}

window.onresize = () => { Resize(); }