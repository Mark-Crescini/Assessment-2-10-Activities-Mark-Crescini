let player, enemy;
let gameOver = false;
function setup() {
  createCanvas(400, 400);
  resetGame();
}
function draw() {
  background(0);
  if (gameOver) {
    fill(255);
    textSize(32);
    textAlign(CENTER);
    text("Game Over\nClick to Restart", 200, 200);
    return;
  }
  // player
  fill(0, 255, 0);
  rect(player.x, player.y, 40, 40);
  // movement
  if (keyIsDown(LEFT_ARROW)) player.x -= 5;
  if (keyIsDown(RIGHT_ARROW)) player.x += 5;
  // enemy
  fill(255, 0, 0);
  rect(enemy.x, enemy.y, 40, 40);
  enemy.y += 10;
  // collision
  if (
    player.x < enemy.x + 40 &&
    player.x + 40 > enemy.x &&
    player.y < enemy.y + 40 &&
    player.y + 40 > enemy.y
  ) {
    gameOver = true;
  }
  // reset enemy
  if (enemy.y > height) {
    enemy.y = 0;
    enemy.x = random(width);
  }
}
function mousePressed() {
  if (gameOver) {
    resetGame();
  }
}
function resetGame() {
  player = { x: 180, y: 350 };
  enemy = { x: random(width), y: 0 };
  gameOver = false;
}