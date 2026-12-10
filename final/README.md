# Little Typing Tool by Erica Mercier

An interactive typography tool built with p5.js. Type text directly onto the canvas, then shape it with sliders, dropdowns, and checkboxes to create zany, sophisticated lettering.

Play with it [here](https://intrarelevant.github.io/Cart_253_EM/final/index.html).

See the intent [here](assets/CART253-PRESENTATION-1.pdf)

## Features
 
- **Live typing**: text updates on the canvas as you type
- **Per-letter drawing**: each letter is drawn individually, so effects can be applied letter by letter
- **Letter spacing**: adjust the gap between letters
- **Blur**: a blur that compounds across the line, so earlier letters are blurred more than later ones
- **Shear**: skew the whole composition
- **Text aspect ratio**: stretch the text wider or taller
- **Color palettes**: switch between palettes defined in a JSON file
- **Fonts and text styles**: choose from system fonts and color palette
- **Stroke**: toggle an outline around the letters
- **Scanlines**: toggle a retro scanline overlay

## Examples 

![Menu](assets/sampleoutput.png)
![erica](assets/sampleoutput_1.png)      

## Known limitations
 
- The blur runs on the whole canvas after every letter, so it can get slow with long text or a large canvas.
- Canvas size is based on the screen height, so the layout is designed for desktop displays.

## Attribution

> - This project uses [p5.js](https://p5js.org).

## License

> This project is licensed under a Creative Commons Attribution ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.en)) license with the exception of libraries and other components with their own licenses.