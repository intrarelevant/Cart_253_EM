"use strict";

let displayText = "press ctrl-s to save";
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
  style: null,
  scanlines: null,
  stroke: null,};

async function setup() {
  // load the color palettes
  data.color = await loadJSON("assets/colors.json");
  fontData = await loadJSON("assets/fonts.json");
  
  // create the canvas and the html sliders.
  angleMode(DEGREES);
  createCanvas(displayHeight * 0.95, displayHeight * 0.95); // square
  setupSliders();   // This function creates sliders //

// drop downs
  pickColor();
  pickTextStyle();
  pickFont();

// checkboxes
  checkboxScanlines();
  checkboxStrokes();

// This function will update whenever a slider is updated // 
  renderText();
}


function setupSliders() {
// additional sliders can be added here. 
//parameters:  labelText, min, max, value, step, y position //
  controls.shear = newSlider("Shear", -10, 10, 0, 1, (height / 20) * 5);
  controls.size = newSlider("Aspect ratio", -5, 5, 0, 0.1, (height / 20) * 6);
  controls.spacing = newSlider("Letter spacing", 0, 50, 0, 1, (height / 20) * 8);
  controls.blur = newSlider("Blur", 0, 5, 0.1, 0.1, (height / 20) * 9);
}

// generate the slider
function newSlider(labelText, min, max, value, step, y) {
  const label = createSpan(labelText);
  label.position(10, y);
  const slider = createSlider(min, max, value, step);
  slider.position(110, y);
  slider.size(100);
  slider.input(renderText);
  return slider;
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
textStyle(controls.style.value());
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

function pickColor() {
  controls.color = createSelect(); // COLORS
  controls.color.position(10, (height / 20) * 1);

  for (const name of Object.keys(data.color.colors)) {
    controls.color.option(name);
  }
  controls.color.selected("Cranberry");
  controls.color.input(renderText);
}

function pickFont() { // FONT
  controls.font = createSelect();
  controls.font.position(10, (height / 20) * 2);

  for (const font of fontData.fonts) {
    controls.font.option(font.name);
  };
  controls.font.selected("Georgia");
  controls.font.input(renderText);
}

function pickTextStyle() {
  controls.style = createSelect(); // FONT STYLE
  controls.style.position(10, (height / 20) * 3);
  for (const style of fontData.textStyles) {
    controls.style.option(style);
  }
  controls.style.selected("NORMAL");
  controls.style.input(renderText);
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
function keyTyped(event) {
  // Don't add the "s" from the save shortcut to the canvas text.
  if (event.ctrlKey || event.metaKey) return false;
  displayText += key;
  renderText();
}

function keyPressed(event) {
  if (event.key === "Backspace") {
    event.preventDefault();
    displayText = displayText.slice(0, -1);
    renderText();
    return false;
  }

  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "s") {
    event.preventDefault();
    saveCanvas("type", "png");
    return false;
  }
}