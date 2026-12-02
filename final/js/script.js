"use strict";
// adding a comment to clock in.. 
let char = "thequickbrownfoxjumpsoverthelazydog";
let sliderBlur;
let sliderShear;
let colorPicker;
let colorPalette;
let fontData;
let fontSelect;
let scanlinesCheckbox;
let sliderSize;
let strokesCheckbox;
let styleSelect;
let letterSpacing;

async function setup() {
  // load the color palettes
  colorPalette = await loadJSON("assets/colors.json");
  fontData = await loadJSON("assets/fonts.json");
  angleMode(DEGREES);
  createCanvas(displayHeight * 0.95, displayHeight * 0.95);
  
  // These functions create sliders // 
  sliderBlurr();
  sliderShearr();
  colorPickerr();
  sliderSizee()
  checkboxScanliness();
  checkboxStrokes();
  sliderLetterSpacing();
  styleTextStyle();
  styleText();

  // This function will update whenever a slider is updated // 
  renderText();
}

//* MAIN FUNCTION TO DISPLAY ON SCREEN *// 
function renderText() {
const palette = colorPalette.colors[colorPicker.value()];
background(palette.background);
push();
translate(width / 2, height / 2); // fixes issues caused by shear
handleScale(); // handles scaling & shearing at canvas level
// text properties // 
fill(palette.text);
noStroke();
if (strokesCheckbox.checked()) {
  strokeWeight(1);
  stroke(palette.stroke);
}
textStyle(styleSelect.value())
textFont(fontSelect.value());
textSize(Math.max(36, height / Math.max(char.length, 1)));
textWrap(WORD);
textAlign(CENTER, CENTER);
// drawLetters(string, x, y, letter spacing)
drawLetters(char, -width * 0.35, 0, letterSpacing.value());pop();
    
  // Add scanlines if the boxes are checked
  if (scanlinesCheckbox.checked()) {
  drawScanLines(0, 0, width, height, 4, 1);
}
};

// draw letters individually

function drawLetters(str, x, y, spacing) {
  textAlign(LEFT, CENTER);
  randomSeed(304);
  for (let i = 0; i < str.length; i++) {
    text(str[i], x, y+ random(-spacing,spacing));
    x += textWidth(str[i]) + random(-spacing,spacing);
 
  if (sliderBlur.value() > 0) {
    filter(BLUR, sliderBlur.value());
  };
  }
}

// The functions below control the visual effects // 

function drawScanLines(x, y, w, h, spacing) {
  push();
  const palette = colorPalette.colors[colorPicker.value()];
  stroke(palette.background);
  strokeWeight(3); // Keep this below spacing to leave gaps between lines
  for (let scanlineY = y; scanlineY < y + h; scanlineY += spacing) {
    line(x, scanlineY, x + w, scanlineY);
  }
  pop();
};

function handleScale()
{
  // shear the image // 
shearX(sliderShear.value());
shearY(sliderShear.value());

  // scale / aspect ratio
const aspectRatio = 1 + abs(sliderSize.value());
if (sliderSize.value() > 0) {
  scale(aspectRatio, 1); // wider
} else if (sliderSize.value() < 0) {
  scale(1, aspectRatio); // taller
}

  
}
// Manage the sliders / controllers // 

function colorPickerr() {
  colorPicker = createSelect(); // COLORS
  colorPicker.position(10, (height / 20) * 1);

  for (const name of Object.keys(colorPalette.colors)) {
    colorPicker.option(name);
  }
  colorPicker.selected("Cranberry");
  colorPicker.input(renderText);
}

function styleText() { // FONT
  fontSelect = createSelect();
  fontSelect.position(10, (height / 20) * 2);

  for (const font of fontData.fonts) {
    fontSelect.option(font.name);
  };
  fontSelect.selected("Georgia");
  fontSelect.input(renderText);
}

function styleTextStyle() {
  styleSelect = createSelect(); // FONT STYLE
  styleSelect.position(10, (height / 20) * 3);
  for (const style of fontData.textStyles) {
    styleSelect.option(style);
  }
  styleSelect.selected("NORMAL");
  styleSelect.input(renderText);
}

function sliderShearr() { // SHEAR
  sliderShear = createSlider(-10, 10, 0);
  sliderShear.position(10, (height / 20) * 5);
  sliderShear.size(100);
  sliderShear.input(renderText);
}

function sliderSizee() { // ASPECT RATIO
  sliderSize = createSlider(-5, 5, 0, 0.1);
  sliderSize.position(10, (height / 20) * 6);
  sliderSize.size(100);
  sliderSize.input(renderText);
}

function sliderLetterSpacing() { // LETTER POSITION RANDOMNESS
  letterSpacing = createSlider(0, 50, 0, 1);
  letterSpacing.position(10, (height / 20) * 8);
  letterSpacing.size(100);
  letterSpacing.input(renderText);
}

function sliderBlurr() { // BLUR
  sliderBlur = createSlider(0, 5, 0.1);
  sliderBlur.position(10, (height / 20) * 9);
  sliderBlur.size(100);
  sliderBlur.input(renderText);
}

function checkboxScanliness() { //SCANLINES
scanlinesCheckbox = createCheckbox("Scanlines", false);
scanlinesCheckbox.position(10, (height / 20) * 10);
scanlinesCheckbox.input(renderText);
}

function checkboxStrokes() { //STROKE/OUTLINE
strokesCheckbox = createCheckbox("Stroke", false);
strokesCheckbox.position(10, (height / 20) * 11);
strokesCheckbox.input(renderText);
}

// Manages the array with the text to display // 
function keyTyped() {
  if (/^[a-z0-9 ]$/i.test(key)) {
    char += key;
    renderText();
  }
}

function keyPressed(event) {
  if (event.key === "Backspace") {
    event.preventDefault();
    char = char.slice(0, -1);
    renderText();}
  else if (key === '=') {
    img.save('type', 'png');
     return false;
  }
}