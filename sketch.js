let score = 0;
let lives = 3;
let gameOver = false;
let step = 1;

function setup() {
  createCanvas(600, 400).parent("game");
  textFont("sans-serif");

  setupBackground();
  restartGame();
}

function restartGame() {
  score = 0;
  lives = 3;
  gameOver = false;

  setupPlayer();
  setupEnemy();
}

function draw() {
  // 화면 주사율에 따른 속도 차이를 줄인다.
  step = constrain(deltaTime / (1000 / 60), 0, 2);

  drawBackground();

  if (!gameOver) {
    updatePlayer();
    updateEnemy();
  }

  drawEnemy();
  drawPlayer();
  drawHUD();

  if (gameOver) {
    drawGameOver();
  }
}

function drawHUD() {
  noStroke();
  fill(12, 20, 43, 220);
  rect(0, 0, width, 48);

  fill(240);
  textSize(18);

  textAlign(LEFT, CENTER);
  text("점수 " + score, 18, 24);

  textAlign(RIGHT, CENTER);
  text("목숨 " + "♥".repeat(lives), width - 18, 24);
}

function drawGameOver() {
  fill(0, 0, 0, 175);
  rect(0, 0, width, height);

  textAlign(CENTER, CENTER);

  fill(255);
  textSize(34);
  text("게임 종료", width / 2, 150);

  textSize(22);
  text("최종 점수 " + score, width / 2, 205);

  textSize(16);
  fill(170, 210, 255);
  text("Enter를 누르면 다시 시작", width / 2, 252);
}

function keyPressed() {
  if (gameOver && keyCode === ENTER) {
    restartGame();
  }

  // 방향키로 웹페이지가 스크롤되는 것을 방지
  if (
    keyCode === LEFT_ARROW ||
    keyCode === RIGHT_ARROW ||
    keyCode === ENTER
  ) {
    return false;
  }
}