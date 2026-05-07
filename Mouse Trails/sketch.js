function setup() {
  createCanvas(400, 400);
}

function draw() {
  background(10);
  // head
  fill(120, 255, 180);
  ellipse(200, 180, 140, 180);
  // eyes
  fill(0);
  ellipse(165, 170, 35, 55);
  ellipse(235, 170, 35, 55);
  // eye shine
  fill(255);
  ellipse(155, 160, 8, 12);
  ellipse(225, 160, 8, 12);
  // small thin mouth
  stroke(0);
  strokeWeight(2);
  line(180, 230, 220, 230);
  noStroke();
  // antennas
  stroke(120, 255, 180);
  strokeWeight(3);
  line(180, 100, 160, 60);
  line(220, 100, 240, 60);
  // antenna tips
  noStroke();
  fill(255, 0, 200);
  ellipse(160, 60, 12);
  ellipse(240, 60, 12);
}