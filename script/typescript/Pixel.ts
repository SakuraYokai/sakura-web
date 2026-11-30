/**
 * #### Definition of a Pixel
 * 
 * ```js
 * * var x: number; - The x coordinate
 * * var y: number; - The y coordinate
 * * var r: number; - The red color channel
 * * var g: number; - The green color channel
 * * var b: number; - The blue color channel
 * * var a: number; - The alpha color channel
 * ```
 */
export interface Pixel
{
    x: number;
    y: number;
    r: number;
    g: number;
    b: number;
    a: number;
}

var viewWidth = Math.floor(screen.width / 100);
var viewHeight = Math.floor(screen.height/ 100);
var defaultSize = viewHeight < viewWidth ? viewHeight : viewWidth;
var sizeModifier = 1;

export var pixelSize: number = defaultSize * sizeModifier;