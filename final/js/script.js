"use strict";

let displayText = "A";
let fontData;

let data = {
  color: null,
  font: null,
};


let controls = {
  blur: null,
  shear: null,
  size: null,
  spacing: null,
  color: null,
  font: null,
  fontStyle: null,
  scanlines: null,
  stroke: null,
};

async function setup() {
  // load the color palettes
  data.color = await loadJSON("assets/colors.json");
  fontData = await loadJSON("assets/fonts.json");
  angleMode(DEGREES);
  createCanvas(displayHeight * 0.95, displayHeight * 0.95);
  
  // These functions create sliders // 
  sliderBlur();
  sliderShear();
  colorPicker();
  sliderSize()
  checkboxScanlines();
  checkboxStrokes();
  sliderLetterSpacing();
  styleTextStyle();
  styleText();

  // This function will update whenever a slider is updated // 
  renderText();
}

//* MAIN FUNCTION TO DISPLAY ON SCREEN *// 
function renderText() {
let palette = data.color.colors[controls.color.value()];
background(palette.background);
push();
translate(width / 2, height / 2); // fixes issues caused by shear
handleScale(); // handles scaling & shearing at canvas level
// text properties // 
fill(palette.text);
noStroke();
if (controls.stroke.checked()) {
  strokeWeight(1);
  stroke(palette.stroke);
}
textStyle(styleSelect.value())
textFont(controls.font.value());
textSize(Math.max(36, height / Math.max(displayText.length, 1)));
textWrap(WORD);
textAlign(CENTER, CENTER);
// drawLetters(string, x, y, letter spacing)
drawLetters(displayText, -width * 0.35, 0, controls.spacing.value());pop();
    
  // Add scanlines if the boxes are checked
  if (controls.scanlines.checked()) {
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
 
  if (controls.blur.value() > 0) {
    filter(BLUR, controls.blur.value());
  };
  }
}

// The functions below control the visual effects // 

function drawScanLines(x, y, w, h, spacing) {
  push();
  const palette = data.color.colors[controls.color.value()];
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
shearX(controls.shear.value());
shearY(controls.shear.value());

  // scale / aspect ratio
const aspectRatio = 1 + abs(controls.size.value());
if (controls.size.value() > 0) {
  scale(aspectRatio, 1); // wider
} else if (controls.size.value() < 0) {
  scale(1, aspectRatio); // taller
}

  
}
// Manage the sliders / controllers // 

function colorPicker() {
  controls.color = createSelect(); // COLORS
  controls.color.position(10, (height / 20) * 1);

  for (const name of Object.keys(data.color.colors)) {
    controls.color.option(name);
  }
  controls.color.selected("Cranberry");
  controls.color.input(renderText);
}

function styleText() { // FONT
  controls.font = createSelect();
  controls.font.position(10, (height / 20) * 2);

  for (const font of fontData.fonts) {
    controls.font.option(font.name);
  };
  controls.font.selected("Georgia");
  controls.font.input(renderText);
}

function styleTextStyle() {
  controls.style = createSelect(); // FONT STYLE
  controls.style.position(10, (height / 20) * 3);
  for (const style of fontData.textStyles) {
    controls.style.option(style);
  }
  controls.style.selected("NORMAL");
  controls.style.input(renderText);
}

function sliderShear() { // SHEAR
  controls.shear = createSlider("Shear", -10, 10, 0);
  controls.shear.position(10, (height / 20) * 5);
  controls.shear.size(100);
  controls.shear.input(renderText);
}

function sliderSize() { // ASPECT RATIO
  controls.size = createSlider(-5, 5, 0, 0.1);
  controls.size.position(10, (height / 20) * 6);
  controls.size.size(100);
  controls.size.input(renderText);
}

function sliderLetterSpacing() { // LETTER POSITION RANDOMNESS
  controls.spacing = createSlider(0, 50, 0, 1);
  controls.spacing.position(10, (height / 20) * 8);
  controls.spacing.size(100);
  controls.spacing.input(renderText);
}

function sliderBlur() { // BLUR
  controls.blur = createSlider(0, 5, 0.1);
  controls.blur.position(10, (height / 20) * 9);
  controls.blur.size(100);
  controls.blur.input(renderText);
}

function checkboxScanlines() { //SCANLINES
controls.scanlines = createCheckbox("Scanlines", false);
controls.scanlines.position(10, (height / 20) * 10);
controls.scanlines.input(renderText);
}

function checkboxStrokes() { //STROKE/OUTLINE
controls.stroke = createCheckbox("Stroke", false);
controls.stroke.position(10, (height / 20) * 11);
controls.stroke.input(renderText);
}

// Manages the array with the text to display // 
function keyTyped() {
  if (/^[a-z0-9 ]$/i.test(key)) {
    displayText += key;
    renderText();
  }
}

function keyPressed(event) {
  if (event.key === "Backspace") {
    event.preventDefault();
    displayText = displayText.slice(0, -1);
    renderText();}
  else if (key === '=') {
    img.save('type', 'png');
     return false;
  }
}