import * as Pixel from "./Pixel"
import PixelObject from "./PixelObject";

export default class Sky extends PixelObject
{
    private blueValue = 0xEE;
    private opacity = 0xFF;

    public constructor(height: number = 0)
    { 
        var xOffset = 0;
        var yOffset = 0;
        var width = Math.floor(window.innerWidth / Pixel.pixelSize + 1);

        super(xOffset, yOffset, width, height);
    }


    public Update() 
    {
        for(var i = 0; i < 20; ++i)
        {
            //update random pixel
            var pixel = this.pixels[Math.floor(Math.random() * this.pixels.length)][Math.floor(Math.random() * this.pixels[0].length)];

            if (typeof pixel !== 'undefined')
            {
                const greenValue = this.GetRandomColor();
                const redValue = Math.floor(greenValue / 1.2);

                pixel.r = redValue;
                pixel.g = greenValue;

                this.UpdateBuffer(pixel);
            }
        }
        
        this.newData = true;
    }

    public Populate() 
    {
        var newPixel: Pixel.Pixel;

        //create all pixels
        for(var y = 0; y < this.height; ++y)
        {
            this.pixels.push([]);

            for(var x = 0; x < this.width; ++x)
            {
                const greenValue = this.GetRandomColor();
                const redValue = Math.floor(greenValue / 1.2);

                newPixel = 
                {
                    x: x, 
                    y: y,
                    r: redValue,
                    g: greenValue,
                    b: this.blueValue,
                    a: this.opacity
                };

                this.pixels[y].push(newPixel);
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
                const greenValue = this.GetRandomColor();
                const redValue = Math.floor(greenValue / 1.2);

                this.pixels[y][x] ??= 
                {
                    x: x, 
                    y: y,
                    r: redValue,
                    g: greenValue,
                    b: this.blueValue,
                    a: this.opacity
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
        return Math.floor(Math.random()*0x04)+0xDC;
    }
}
