let img;
function preload() {
  img = loadImage("Frame 1.png");
}
function setup() {
  createCanvas(400, 400);
}
function draw() {
  background(255);
  // create mask
  let maskShape = createGraphics(400, 400);
  maskShape.ellipse(200, 200, 250);
  let masked = img.get();
  masked.mask(maskShape);
  image(masked, 0, 0);
  // text inside shape
  fill(0);
  textSize(24);
  textAlign(CENTER);
  text("Harmoniq", 200, 350);
}