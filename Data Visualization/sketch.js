let table;
function preload() {
  table = loadTable("data.csv", "csv", "header");
}
function setup() {
  createCanvas(400, 400);
}
function draw() {
  background(255);
  let barWidth = 50;
  for (let i = 0; i < table.getRowCount(); i++) {
    let val = table.getNum(i, "value");
    fill(0, 100, 200);
    rect(i * 80 + 50, height - val * 5, barWidth, val * 5);
  }
}