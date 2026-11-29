"use strict";

let char = "!!!";
let sliderBlur;
let sliderShear;
let colorPicker;
let colorPalette;
let scanlinesCheckbox;
let sliderSize;

async function setup() {
  colorPalette = await loadJSON("assets/colors.json");

  angleMode(DEGREES);
  createCanvas(displayHeight * 0.95, displayHeight * 0.95);
  // These functions create sliders // 
  sliderBlurr();
  sliderShearr();
  colorPickerr();
  sliderSizee()
  checkboxScanliness();

  // This function will update whenever a slider is updated // 
  renderText();
}

//* MAIN FUNCTION TO DISPLAY ON SCREEN *// 
function renderText() {
  const palette = colorPalette.colors[colorPicker.value()];
  background(palette.background);
  push();
  translate(width / 2, height / 2);
  
  // Shear the text using the Shear Slider values // 
  shearX(sliderShear.value());
  shearY(sliderShear.value());

  // render the text // 
  fill(palette.text);
  noStroke();
  textFont("Times New Roman");
  textSize(Math.max(36, height / Math.max(char.length, 1)));
  textWrap(WORD);
  textAlign(CENTER, CENTER);


  // scale

  const amount = Number(sliderSize.value());
const factor = 1 + Math.abs(amount);

if (amount > 0) {
  scale(factor, 1); // wider
} else if (amount < 0) {
  scale(1, factor); // taller
}

  // write the text
  text(char, -width / 2 *0.8, -height / 2*0.8, width*0.8, height*0.8);
  pop();
  
  // ensure the blur is applied before the scanlines // 
  push();
  if (sliderBlur.value() > 0) {
    filter(BLUR, sliderBlur.value());
  };
  pop();
  
  // Add scanlines if the boxes are checked
  if (scanlinesCheckbox.checked()) {
  drawScanLines(0, 0, width, height, 4, 1);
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

// Manage the sliders // 

function sliderBlurr() { // blur
  sliderBlur = createSlider(0, 25, 0);
  sliderBlur.position(10, height / 9);
  sliderBlur.size(100);
  sliderBlur.input(renderText);
}

function sliderShearr() { // shear text
  sliderShear = createSlider(-10, 10, 0);
  sliderShear.position(10, (height / 9) * 2);
  sliderShear.size(100);
  sliderShear.input(renderText);
}

function sliderSizee() { // text aspect ratio
  sliderSize = createSlider(-5, 5, 0, 0.1);
  sliderSize.position(10, (height / 9) * 5);
  sliderSize.size(100);
  sliderSize.input(renderText);
}

function colorPickerr() {
  colorPicker = createSelect();
  colorPicker.position(10, (height / 9) * 3);

  for (const name of Object.keys(colorPalette.colors)) {
    colorPicker.option(name);
  }
  colorPicker.selected("Raspberry");
  colorPicker.changed(renderText);
}

function checkboxScanliness() {
scanlinesCheckbox = createCheckbox("Scanlines", false);
scanlinesCheckbox.position(10, (height / 9) * 4);
scanlinesCheckbox.changed(renderText);
}

// Manages the array with the text to display // 
function keyTyped() {
  if (/^[a-z0-9 ]$/i.test(key)) {
    char += key.toLowerCase();
    renderText();
  }
}

function keyPressed(event) {
  if (event.key === "Backspace") {
    event.preventDefault();

    char = char.slice(0, -1);
    renderText();
    return false;
  }
}