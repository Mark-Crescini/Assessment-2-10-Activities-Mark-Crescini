function setup() {
  createCanvas(400, 400);
}
function draw() {
  background(0);
  // circle follows mouse
  fill(0, 255, 200);
  ellipse(mouseX, mouseY, 50);
  // click changes background
  if (mouseIsPressed) {
    background(random(255), random(255), random(255));
  }
}