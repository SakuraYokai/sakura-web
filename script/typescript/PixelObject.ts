import * as Pixel from "./Pixel";

export default abstract class PixelObject
{
    public constructor(xOffset: number, yOffset: number, width: number, height: number, pixelSize: number = Pixel.pixelSize)
    {
        this.width = width;
        this.height = height;
        this.xOffset = xOffset;
        this.yOffset = yOffset;
        this._pixelSize = pixelSize;

        this.Initialise();
    }

    // ============================================== //
    // Methods                                        //
    // ============================================== //
    public abstract Populate(): void;
    public abstract Update(): void;
    public abstract Resize(width: number, height: number): void;
    public get dataBuffer(){ return this._dataBuffer };
    public get pixelSize(){ return this._pixelSize }
    public get context(){ return this._context }

    private Initialise()
    {
        this._canvas.classList.add("pixelCanvas");
        this._canvas.width = this.width * this._pixelSize;
        this._canvas.height = this.height * this._pixelSize;
        this._canvas.style.top = `${(this.yOffset * this._pixelSize).toString()}px`;
        this._canvas.style.left = `${(this.xOffset * this._pixelSize).toString()}px`;
        //console.log(`yOffset:${this.yOffset}, pixelSize:${this._pixelSize}, top:${this._canvas.style.top}`);
        document.body.appendChild(this._canvas);
    
        this._context.imageSmoothingEnabled = false;
    }

    // ============================================== //
    // Variables                                      //
    // ============================================== //
    public xOffset: number;
    public yOffset: number;
    public height: number;
    public width: number;
    public newData: boolean = false;

    protected pixels: Pixel.Pixel[][] = [];
    protected _dataBuffer: number[] = [];

    private _pixelSize: number;
    private _canvas: HTMLCanvasElement = document.createElement("canvas");
    private _context: CanvasRenderingContext2D = this._canvas.getContext("2d")!;
}