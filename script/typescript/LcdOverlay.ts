
import * as Pixel from "./Pixel"
import PixelObject from "./PixelObject";

export default class LcdOverlay extends PixelObject
{
    private redValue = 0xFF;
    private greenValue = 0xFF;
    private blueValue = 0xFF;
    private opacity = 0x15;
    //private opacity = 0xFF;

    public constructor()
    { 
        const pixelSize: number = 3;
        super(0, 0, Math.floor(window.innerWidth + pixelSize), Math.floor(window.innerHeight + pixelSize), pixelSize);
    }

    public override get pixelSize(){ return 3}

    public Update() 
    {
        var updatedPixels: Pixel.Pixel[] = [];
        // for(var i = 0; i < 20; ++i)
        // {
        //     //update random pixel
        //     var pixel = this.pixels[Math.floor(Math.random() * this.pixels.length)][Math.floor(Math.random() * this.pixels[0].length)];

        //     pixel.color = this.GetRandomColor();

        //     context.fillStyle = pixel.color;
        //     context.fillRect(pixel.x, pixel.y, this.pixelSize, this.pixelSize);
        // }
        
        this.newData = true;
        return updatedPixels;
    }

    public Populate() 
    {
        var newPixel: Pixel.Pixel;

        //create all pixels
        for(var y = 0; y < Math.floor(this.height / 4); ++y)
        {
            this.pixels.push([]);

            for(var x = 0; x < this.width; ++x)
            {
                newPixel = 
                {
                    x: x, 
                    y: y,
                    r: this.redValue,
                    g: this.greenValue,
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
        this.height = Math.floor(height / (this.pixelSize + 1));

        //crop to the right dimentions
        this.CropPixels();


        console.log({
            width: this.width,
            canvasWidth: width,
            height: this.height,
            canvasHeight: height,
            expectedSize: (this.width * this.pixelSize) * (this.height * this.pixelSize) * 4,
            actualSize: this.dataBuffer.length
        });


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
                    r: this.redValue,
                    g: this.greenValue,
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

    private GenerateUpscaledBuffer(): void
    {
        const factor = this.pixelSize;
        const scaledWidth = this.width * factor;

        this._dataBuffer = new Array(
            this.width * factor * this.height * (factor + 1) * 4
        ).fill(0);

        for (var row of this.pixels)
        {
            for (var pixel of row)
            {
                const startX = pixel.x * factor;
                const startY = pixel.y * (factor + 1);

                for (var dy = 0; dy < factor; dy++)
                {
                    for (var dx = 0; dx < factor; dx++)
                    {
                        const index = ((startY + dy) * scaledWidth + startX + dx) * 4;

                        this.dataBuffer[index]     = dx === 0 ? pixel.r : 0;
                        this.dataBuffer[index + 1] = dx === 1 ? pixel.g : 0;
                        this.dataBuffer[index + 2] = dx === 2 ? pixel.b : 0;
                        this.dataBuffer[index + 3] = pixel.a;
                    }
                }
            }

            const spacerY = (row[0].y * (factor + 1) + factor) * scaledWidth;

            for (let x = 0; x < scaledWidth; x++)
            {
                const index = (spacerY + x) * 4;

                //this._dataBuffer[index]     = 0;
                //this._dataBuffer[index + 1] = 0;
                //this._dataBuffer[index + 2] = 0;
                this._dataBuffer[index + 3] = this.opacity;
            }

        }

        this.newData = true;
    }
}
