
import * as Pixel from "./Pixel"
import PixelObject from "./PixelObject";
import { campfireBaseColourMap } from "../Assets/CampfireBaseColourMap";

export default class Campfire extends PixelObject
{
    public constructor(xOffset: number = 0, yOffset: number = 0, height: number = 0)
    { 
        var width = 16;
        height = 16;

        super(xOffset, yOffset, width, height);
    }

    public Update() 
    {
        // for(var i = 0; i < 20; ++i)
        // {
        //     //update random pixel
        //     var pixel = this.pixels[Math.floor(Math.random() * this.pixels.length)][Math.floor(Math.random() * this.pixels[0].length)];

        //     if (typeof pixel !== 'undefined')
        //     {
        //         pixel.g = this.GetRandomColor();
        //         this.UpdateBuffer(pixel);
        //     }
        // }
        
        // this.newData = true;
    }

    public Populate() 
    {
        var newPixel: Pixel.Pixel;

        this.height = campfireBaseColourMap.length;
        this.width = campfireBaseColourMap[0].length;

        //create all pixels
        for(var y = 0; y < this.height; ++y)
        {
            this.pixels.push([]);

            for(var x = 0; x < this.width; ++x)
            {
                const colour = campfireBaseColourMap[y][x].toString(16);
                const redValue   = ((Number)(colour) == 0 ? 0 : (Number)((Number)(`0x${(colour[0])}${(colour[1])}`).toString(10)));
                const greenValue = ((Number)(colour) == 0 ? 0 : (Number)((Number)(`0x${(colour[2])}${(colour[3])}`).toString(10)));
                const blueValue  = ((Number)(colour) == 0 ? 0 : (Number)((Number)(`0x${(colour[4])}${(colour[5])}`).toString(10)));
                const opacity    = ((Number)(colour) == 0 ? 0 : (Number)((Number)(`0x${(colour[6])}${(colour[7])}`).toString(10)));

                newPixel = 
                {
                    x: x, 
                    y: y,
                    r: redValue,
                    g: greenValue,
                    b: blueValue,
                    a: opacity
                };

                this.pixels[y].push(newPixel);
                //console.log(`rgb: ${redValue}, ${greenValue}, ${blueValue}, ${opacity}    hex: 0x${colour}`);
                //console.log(`pixel: ${this.pixels[y][x].r}, ${this.pixels[y][x].g}, ${this.pixels[y][x].b}, ${this.pixels[y][x].a}`);
            }
        }
        
        this.GenerateUpscaledBuffer();
    }

    public Resize(width: number, height: number) 
    {
        this.width = Math.floor(width / this.pixelSize);
        this.height = Math.floor(height / this.pixelSize / 2);

        //crop to the right dimentions
        this.CropPixels();

        //create rows
        for(var y = 0; y < this.height; ++y)
        {
            //create columns
            for(var x = 0; x < this.width; ++x)
            {
                this.pixels[y][x] ??= 
                {
                    x: x, 
                    y: y,
                    r: 0xff,
                    g: 0x00,
                    b: 0x11,
                    a: 0xff
                };
            }
        }

        this.GenerateUpscaledBuffer();
    }

    private CropPixels()
    {
        this.pixels.length = this.height;

        for (var y = 0; y < this.pixels.length; y++)
        {
            this.pixels[y] ??= [];
            this.pixels[y].length = this.width;
        }
    }

    private UpdateBuffer(pixel: Pixel.Pixel)
    {
        const scaledWidth = this.width * this.pixelSize;
        const startX = pixel.x * this.pixelSize;
        const startY = pixel.y * this.pixelSize;

        for (let dy = 0; dy < this.pixelSize; dy++)
        {
            for (let dx = 0; dx < this.pixelSize; dx++)
            {
                const index = ((startY + dy) * scaledWidth + (startX + dx)) * 4;

                this.dataBuffer[index] = pixel.r;
                this.dataBuffer[index + 1] = pixel.g;
                this.dataBuffer[index + 2] = pixel.b;
                this.dataBuffer[index + 3] = pixel.a;
            }
        }
    }


    private GenerateUpscaledBuffer(): void
    {
        const factor = this.pixelSize;
        const scaledWidth = this.width * factor;

        this._dataBuffer = new Array(
            this.width * factor * this.height * factor * 4
        ).fill(0);

        for (var row of this.pixels)
        {
            for (var pixel of row)
            {
                const startX = pixel.x * factor;
                const startY = pixel.y * factor;

                for (var dy = 0; dy < factor; dy++)
                {
                    for (var dx = 0; dx < factor; dx++)
                    {
                        const index = ((startY + dy) * scaledWidth + (startX + dx)) * 4;

                        this.dataBuffer[index] = pixel.r;
                        this.dataBuffer[index + 1] = pixel.g;
                        this.dataBuffer[index + 2] = pixel.b;
                        this.dataBuffer[index + 3] = pixel.a;
                    }
                }
            }
        }
        
        this.newData = true;
    }
    
    private GetRandomColor()
    {
        return Math.floor(Math.random()*0x07)+0x19;
    }
}
