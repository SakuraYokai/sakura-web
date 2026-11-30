// script/typescript/Pixel.ts
var viewWidth = Math.floor(screen.width / 100);
var viewHeight = Math.floor(screen.height / 100);
var defaultSize = viewHeight < viewWidth ? viewHeight : viewWidth;
var sizeModifier = 1;
var pixelSize = defaultSize * sizeModifier;

// script/typescript/PixelObject.ts
class PixelObject {
  constructor(xOffset, yOffset, width, height, pixelSize2 = pixelSize) {
    this.width = width;
    this.height = height;
    this.xOffset = xOffset;
    this.yOffset = yOffset;
    this._pixelSize = pixelSize2;
    this.Initialise();
  }
  get dataBuffer() {
    return this._dataBuffer;
  }
  get pixelSize() {
    return this._pixelSize;
  }
  get context() {
    return this._context;
  }
  Initialise() {
    this._canvas.classList.add("pixelCanvas");
    this._canvas.width = this.width * this._pixelSize;
    this._canvas.height = this.height * this._pixelSize;
    this._canvas.style.top = `${(this.yOffset * this._pixelSize).toString()}px`;
    this._canvas.style.left = `${(this.xOffset * this._pixelSize).toString()}px`;
    document.body.appendChild(this._canvas);
    this._context.imageSmoothingEnabled = false;
  }
  xOffset;
  yOffset;
  height;
  width;
  newData = false;
  pixels = [];
  _dataBuffer = [];
  _pixelSize;
  _canvas = document.createElement("canvas");
  _context = this._canvas.getContext("2d");
}

// script/typescript/Surface.ts
class Surface extends PixelObject {
  constructor(yOffset = 0, height = 0) {
    var xOffset = 0;
    var width = Math.floor(window.innerWidth / pixelSize + 1);
    super(xOffset, yOffset, width, height);
  }
  Update() {
    for (var i = 0;i < 20; ++i) {
      var pixel = this.pixels[Math.floor(Math.random() * this.pixels.length)][Math.floor(Math.random() * this.pixels[0].length)];
      if (typeof pixel !== "undefined") {
        pixel.g = this.GetRandomColor();
        this.UpdateBuffer(pixel);
      }
    }
    this.newData = true;
  }
  Populate() {
    var newPixel;
    for (var y = 0;y < this.height; ++y) {
      this.pixels.push([]);
      for (var x = 0;x < this.width; ++x) {
        newPixel = {
          x,
          y,
          r: 5,
          g: this.GetRandomColor(),
          b: 17,
          a: 255
        };
        this.pixels[y].push(newPixel);
      }
    }
    this.GenerateUpscaledBuffer();
  }
  Resize(width, height) {
    this.width = Math.floor(width / this.pixelSize);
    this.height = Math.floor(height / this.pixelSize / 2);
    this.CropPixels();
    for (var y = 0;y < this.height; ++y) {
      for (var x = 0;x < this.width; ++x) {
        this.pixels[y][x] ??= {
          x,
          y,
          r: 5,
          g: this.GetRandomColor(),
          b: 17,
          a: 255
        };
      }
    }
    this.GenerateUpscaledBuffer();
  }
  CropPixels() {
    this.pixels.length = this.height;
    for (var y = 0;y < this.pixels.length; y++) {
      this.pixels[y] ??= [];
      this.pixels[y].length = this.width;
    }
  }
  UpdateBuffer(pixel) {
    const scaledWidth = this.width * this.pixelSize;
    const startX = pixel.x * this.pixelSize;
    const startY = pixel.y * this.pixelSize;
    for (let dy = 0;dy < this.pixelSize; dy++) {
      for (let dx = 0;dx < this.pixelSize; dx++) {
        const index = ((startY + dy) * scaledWidth + (startX + dx)) * 4;
        this.dataBuffer[index] = pixel.r;
        this.dataBuffer[index + 1] = pixel.g;
        this.dataBuffer[index + 2] = pixel.b;
        this.dataBuffer[index + 3] = pixel.a;
      }
    }
  }
  GenerateUpscaledBuffer() {
    const factor = this.pixelSize;
    const scaledWidth = this.width * factor;
    this._dataBuffer = new Array(this.width * factor * this.height * factor * 4).fill(0);
    for (var row of this.pixels) {
      for (var pixel of row) {
        const startX = pixel.x * factor;
        const startY = pixel.y * factor;
        for (var dy = 0;dy < factor; dy++) {
          for (var dx = 0;dx < factor; dx++) {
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
  GetRandomColor() {
    return Math.floor(Math.random() * 7) + 25;
  }
}

// script/typescript/Sky.ts
class Sky extends PixelObject {
  blueValue = 238;
  opacity = 255;
  constructor(height = 0) {
    var xOffset = 0;
    var yOffset = 0;
    var width = Math.floor(window.innerWidth / pixelSize + 1);
    super(xOffset, yOffset, width, height);
  }
  Update() {
    for (var i = 0;i < 20; ++i) {
      var pixel = this.pixels[Math.floor(Math.random() * this.pixels.length)][Math.floor(Math.random() * this.pixels[0].length)];
      if (typeof pixel !== "undefined") {
        const greenValue = this.GetRandomColor();
        const redValue = Math.floor(greenValue / 1.2);
        pixel.r = redValue;
        pixel.g = greenValue;
        this.UpdateBuffer(pixel);
      }
    }
    this.newData = true;
  }
  Populate() {
    var newPixel;
    for (var y = 0;y < this.height; ++y) {
      this.pixels.push([]);
      for (var x = 0;x < this.width; ++x) {
        const greenValue = this.GetRandomColor();
        const redValue = Math.floor(greenValue / 1.2);
        newPixel = {
          x,
          y,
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
  Resize(width, height) {
    this.width = Math.floor(width / this.pixelSize);
    this.height = Math.floor(height / this.pixelSize / 2);
    this.CropPixels();
    for (var y = 0;y < this.height; ++y) {
      for (var x = 0;x < this.width; ++x) {
        const greenValue = this.GetRandomColor();
        const redValue = Math.floor(greenValue / 1.2);
        this.pixels[y][x] ??= {
          x,
          y,
          r: redValue,
          g: greenValue,
          b: this.blueValue,
          a: this.opacity
        };
      }
    }
    this.GenerateUpscaledBuffer();
  }
  CropPixels() {
    this.pixels.length = this.height;
    for (var y = 0;y < this.pixels.length; y++) {
      this.pixels[y] ??= [];
      this.pixels[y].length = this.width;
    }
  }
  UpdateBuffer(pixel) {
    const scaledWidth = this.width * this.pixelSize;
    const startX = pixel.x * this.pixelSize;
    const startY = pixel.y * this.pixelSize;
    for (let dy = 0;dy < this.pixelSize; dy++) {
      for (let dx = 0;dx < this.pixelSize; dx++) {
        const index = ((startY + dy) * scaledWidth + (startX + dx)) * 4;
        this.dataBuffer[index] = pixel.r;
        this.dataBuffer[index + 1] = pixel.g;
        this.dataBuffer[index + 2] = pixel.b;
        this.dataBuffer[index + 3] = pixel.a;
      }
    }
  }
  GenerateUpscaledBuffer() {
    const factor = this.pixelSize;
    const scaledWidth = this.width * factor;
    this._dataBuffer = new Array(this.width * factor * this.height * factor * 4).fill(0);
    for (var row of this.pixels) {
      for (var pixel of row) {
        const startX = pixel.x * factor;
        const startY = pixel.y * factor;
        for (var dy = 0;dy < factor; dy++) {
          for (var dx = 0;dx < factor; dx++) {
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
  GetRandomColor() {
    return Math.floor(Math.random() * 4) + 220;
  }
}

// script/Assets/CampfireBaseColourMap.ts
var campfireBaseColourMap = [
  new Uint32Array([0, 0, 0, 0, 0, 0, 0, 2102013439, 1715024383, 0, 1378559231, 0, 0, 0, 0, 0]),
  new Uint32Array([0, 0, 0, 0, 0, 0, 2102013439, 1715024383, 1378559231, 1378559231, 1715024383, 0, 0, 0, 0, 0]),
  new Uint32Array([0, 0, 0, 0, 0, 2102013439, 1715024383, 1378559231, 2102013439, 1715024383, 1378559231, 1715024383, 0, 0, 0, 0]),
  new Uint32Array([0, 2222884863, 2071363071, 0, 2102013439, 1715024383, 1378559231, 2102013439, 1378559231, 1715024383, 2102013439, 1378559231, 1715024383, 0, 0, 0]),
  new Uint32Array([2071363071, 1970043391, 1818846975, 0, 0, 1378559231, 2102013439, 1715024383, 1378559231, 1378559231, 0, 0, 0, 0, 0, 0]),
  new Uint32Array([1818846975, 1768581887, 1313360127, 0, 0, 0, 0, 0, 1378559231, 0, 0, 0, 0, 0, 0, 0]),
  new Uint32Array([1498829567, 1313360127, 2222884863, 2071363071, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]),
  new Uint32Array([0, 2071363071, 1768581887, 1818846975, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]),
  new Uint32Array([0, 0, 1818846975, 1498829567, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]),
  new Uint32Array([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0])
];

// script/typescript/Campfire.ts
class Campfire extends PixelObject {
  constructor(xOffset = 0, yOffset = 0, height = 0) {
    var width = 16;
    height = 16;
    super(xOffset, yOffset, width, height);
  }
  Update() {}
  Populate() {
    var newPixel;
    this.height = campfireBaseColourMap.length;
    this.width = campfireBaseColourMap[0].length;
    for (var y = 0;y < this.height; ++y) {
      this.pixels.push([]);
      for (var x = 0;x < this.width; ++x) {
        const colour = campfireBaseColourMap[y][x].toString(16);
        const redValue = Number(colour) == 0 ? 0 : Number(Number(`0x${colour[0]}${colour[1]}`).toString(10));
        const greenValue = Number(colour) == 0 ? 0 : Number(Number(`0x${colour[2]}${colour[3]}`).toString(10));
        const blueValue = Number(colour) == 0 ? 0 : Number(Number(`0x${colour[4]}${colour[5]}`).toString(10));
        const opacity = Number(colour) == 0 ? 0 : Number(Number(`0x${colour[6]}${colour[7]}`).toString(10));
        newPixel = {
          x,
          y,
          r: redValue,
          g: greenValue,
          b: blueValue,
          a: opacity
        };
        this.pixels[y].push(newPixel);
      }
    }
    this.GenerateUpscaledBuffer();
  }
  Resize(width, height) {
    this.width = Math.floor(width / this.pixelSize);
    this.height = Math.floor(height / this.pixelSize / 2);
    this.CropPixels();
    for (var y = 0;y < this.height; ++y) {
      for (var x = 0;x < this.width; ++x) {
        this.pixels[y][x] ??= {
          x,
          y,
          r: 255,
          g: 0,
          b: 17,
          a: 255
        };
      }
    }
    this.GenerateUpscaledBuffer();
  }
  CropPixels() {
    this.pixels.length = this.height;
    for (var y = 0;y < this.pixels.length; y++) {
      this.pixels[y] ??= [];
      this.pixels[y].length = this.width;
    }
  }
  UpdateBuffer(pixel) {
    const scaledWidth = this.width * this.pixelSize;
    const startX = pixel.x * this.pixelSize;
    const startY = pixel.y * this.pixelSize;
    for (let dy = 0;dy < this.pixelSize; dy++) {
      for (let dx = 0;dx < this.pixelSize; dx++) {
        const index = ((startY + dy) * scaledWidth + (startX + dx)) * 4;
        this.dataBuffer[index] = pixel.r;
        this.dataBuffer[index + 1] = pixel.g;
        this.dataBuffer[index + 2] = pixel.b;
        this.dataBuffer[index + 3] = pixel.a;
      }
    }
  }
  GenerateUpscaledBuffer() {
    const factor = this.pixelSize;
    const scaledWidth = this.width * factor;
    this._dataBuffer = new Array(this.width * factor * this.height * factor * 4).fill(0);
    for (var row of this.pixels) {
      for (var pixel of row) {
        const startX = pixel.x * factor;
        const startY = pixel.y * factor;
        for (var dy = 0;dy < factor; dy++) {
          for (var dx = 0;dx < factor; dx++) {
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
  GetRandomColor() {
    return Math.floor(Math.random() * 7) + 25;
  }
}

// script/typescript/LcdOverlay.ts
class LcdOverlay extends PixelObject {
  redValue = 255;
  greenValue = 255;
  blueValue = 255;
  opacity = 21;
  constructor() {
    const pixelSize = 3;
    super(0, 0, Math.floor(window.innerWidth + pixelSize), Math.floor(window.innerHeight + pixelSize), pixelSize);
  }
  get pixelSize() {
    return 3;
  }
  Update() {
    var updatedPixels = [];
    this.newData = true;
    return updatedPixels;
  }
  Populate() {
    var newPixel;
    for (var y = 0;y < Math.floor(this.height / 4); ++y) {
      this.pixels.push([]);
      for (var x = 0;x < this.width; ++x) {
        newPixel = {
          x,
          y,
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
  Resize(width, height) {
    this.width = Math.floor(width / this.pixelSize);
    this.height = Math.floor(height / (this.pixelSize + 1));
    this.CropPixels();
    console.log({
      width: this.width,
      canvasWidth: width,
      height: this.height,
      canvasHeight: height,
      expectedSize: this.width * this.pixelSize * (this.height * this.pixelSize) * 4,
      actualSize: this.dataBuffer.length
    });
    for (var y = 0;y < this.height; ++y) {
      for (var x = 0;x < this.width; ++x) {
        this.pixels[y][x] ??= {
          x,
          y,
          r: this.redValue,
          g: this.greenValue,
          b: this.blueValue,
          a: this.opacity
        };
      }
    }
    this.GenerateUpscaledBuffer();
  }
  CropPixels() {
    this.pixels.length = this.height;
    for (var y = 0;y < this.pixels.length; y++) {
      this.pixels[y] ??= [];
      this.pixels[y].length = this.width;
    }
  }
  GenerateUpscaledBuffer() {
    const factor = this.pixelSize;
    const scaledWidth = this.width * factor;
    this._dataBuffer = new Array(this.width * factor * this.height * (factor + 1) * 4).fill(0);
    for (var row of this.pixels) {
      for (var pixel of row) {
        const startX = pixel.x * factor;
        const startY = pixel.y * (factor + 1);
        for (var dy = 0;dy < factor; dy++) {
          for (var dx = 0;dx < factor; dx++) {
            const index = ((startY + dy) * scaledWidth + startX + dx) * 4;
            this.dataBuffer[index] = dx === 0 ? pixel.r : 0;
            this.dataBuffer[index + 1] = dx === 1 ? pixel.g : 0;
            this.dataBuffer[index + 2] = dx === 2 ? pixel.b : 0;
            this.dataBuffer[index + 3] = pixel.a;
          }
        }
      }
      const spacerY = (row[0].y * (factor + 1) + factor) * scaledWidth;
      for (let x = 0;x < scaledWidth; x++) {
        const index = (spacerY + x) * 4;
        this._dataBuffer[index + 3] = this.opacity;
      }
    }
    this.newData = true;
  }
}

// script/typescript/RenderingEngine.ts
var animationFrameId;
var pixelObjects = [
  new Sky(Math.floor(window.innerHeight / 2 / pixelSize)),
  new Surface(Math.floor(window.innerHeight / 2 / pixelSize), Math.floor(window.innerHeight / 2 / pixelSize + pixelSize)),
  new Campfire(70, 50)
];
var lcdOverlay = new LcdOverlay;
function backdrop() {
  Populate();
  Render();
}
function Populate() {
  for (const pixelObject of pixelObjects) {
    pixelObject.Populate();
  }
  lcdOverlay.Populate();
}
function Render() {
  for (var pixelObject of pixelObjects) {
    pixelObject.Update();
    if (pixelObject.newData) {
      var imageData = new ImageData(new Uint8ClampedArray(pixelObject.dataBuffer), pixelObject.width * pixelObject.pixelSize, pixelObject.height * pixelObject.pixelSize);
      pixelObject.context.putImageData(imageData, 0, 0);
      pixelObject.newData = false;
    }
  }
  if (lcdOverlay.newData) {
    var imageData = new ImageData(new Uint8ClampedArray(lcdOverlay.dataBuffer), lcdOverlay.width * lcdOverlay.pixelSize, lcdOverlay.height * (lcdOverlay.pixelSize + 1));
    lcdOverlay.context.putImageData(imageData, 0, 0);
    lcdOverlay.newData = false;
  }
  animationFrameId = requestAnimationFrame(Render);
}
function Resize() {}
window.onresize = () => {
  Resize();
};

// script/typescript/Main.ts
var greeting = "Welcome to SakuraYokai!";
console.log(greeting);
var heading = document.querySelector("h1");
if (heading) {}
backdrop();
