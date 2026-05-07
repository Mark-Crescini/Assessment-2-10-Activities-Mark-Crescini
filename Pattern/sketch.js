function setup() {
  createCanvas(400, 200);
}
function draw() {
  background(0);
  fill(255);
  textSize(20);
  // wave effect
  for (let i = 0; i < 10; i++) {
    let y = 100 + sin(frameCount * 0.1 + i) * 20;
    text("HEY", i * 40, y);
  }
}