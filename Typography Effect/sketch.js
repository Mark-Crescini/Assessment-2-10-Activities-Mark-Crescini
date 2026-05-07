function setup() {
  createCanvas(400, 300);
}
function draw() {
  background(135, 206, 235); // sky
  // road
  fill(50);
  rect(0, 200, width, 100);
  // car top
  fill(255, 0, 0);
  rect(150, 120, 100, 40);
  // car body
  rect(120, 150, 160, 50);
  // wheels
  fill(0);
  ellipse(150, 200, 40);
  ellipse(250, 200, 40);
}