/**
 * prototype for a typography system, reworked and refactored.
 * Erica Mercier
 */

"use strict";

//** calling variables so they exist *//
// these will store the keyboard press and create sliders for user control 
let keyPress;
let char = 'A'; // starting character, this is the text written by the user.
let charNum = 1; // starting number of characters is 1, because of A.

let sliderBlur;
let sliderShear;
let colorPicker;
let colorPalette;


/** Setup create canvas & do some math on the base positions **/ 
async function setup() {
  colorPalette = await loadJSON("assets/colors.json");

  angleMode(DEGREES);
  createCanvas(displayHeight*0.95, displayHeight*0.95); // square based on display height.
  background(255); // background
  
  // create the sliders
  sliderBlurr();
  sliderShearr();
  colorPickerr();
}

function draw(){
  renderText();
  drawScanLines();
}

function renderText() {
    const palette = colorPalette.colors[colorPicker.value()];
    background(palette.background); // reset the background when a slider runs
    shearText();
    fill(palette.text);
    textSize(height / char.length);  // set the size of the text to be appropriate for the viewer size.
    textAlign(CENTER, CENTER);
    text(char, width / 2, height / 2);
    textFont('Times New Roman');
    blurText();
}

/** VISUAL EFFECTS */

// handles the visual effects

function shearText(){
  shearX(sliderShear.value()); 
  shearY(sliderShear.value());
}

function blurText(){
  filter(BLUR, sliderBlur.value());
}

function drawScanLines(x,y, w, h, spacing = 4, alpha = 45){
  push();
  stroke(palette.background, alpha)
  strokeWeight(1);
  for (let scanlineY = y; 
    lineY < y + h; 
    lineY += spacing) {
      line(x, scanlineY, x + w, scanlineY);
  }
  pop();

}

/** SLIDERS */
// create the sliders + sliders & user controls // 
function sliderBlurr(){
  sliderBlur = createSlider(0, 25, 0);
  sliderBlur.position(10, height / 9);
  sliderBlur.size(100);
}

function sliderShearr() {
  sliderShear = createSlider(-10, 10, 0);
  sliderShear.position(10, height / 9 * 2);
  sliderShear.size(100);
}


function colorPickerr() {
  colorPicker = createSelect();
  colorPicker.position(10, height / 9 * 3);

  for (const name of Object.keys(colorPalette.colors)) {
    colorPicker.option(name);
  }
  colorPicker.selected("Default");
  colorPicker.changed(renderText);
  
}

//* User Controls */
// handle typing. 
function keyTyped() {
if (/^[a-z0-9 ]$/i.test(key)) {
    char += key.toUpperCase();
    charNum = char.length;
    renderText();
  }
}

//handle backspace
function keyPressed(event) {
  if (event.key === "Backspace") {
    event.preventDefault();

    char = char.slice(0, -1);
    charNum = char.length;
    renderText();
    return false;
  }
}

