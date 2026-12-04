// 플레이어 담당: 이동, 우주선 모양, 피격 후 무적 시간
let playerX;
let playerY;
let playerRadius = 16;
let invincibleTime = 0;

function setupPlayer() {
  playerX = width / 2;
  playerY = height - 45;
  invincibleTime = 0;
}

function updatePlayer() {
  if (keyIsDown(LEFT_ARROW) || keyIsDown(65)) {
    playerX -= 5 * step;
  }

  if (keyIsDown(RIGHT_ARROW) || keyIsDown(68)) {
    playerX += 5 * step;
  }

  // 화면 밖으로 나가지 않게 제한
  playerX = constrain(playerX, 22, width - 22);

  invincibleTime = max(0, invincibleTime - step);
}

function drawPlayer() {
  // 무적 상태에서는 깜박인다.
  if (
    !gameOver &&
    invincibleTime > 0 &&
    floor(invincibleTime / 5) % 2 === 0
  ) {
    return;
  }

  push();
  translate(playerX, playerY);
  noStroke();

  // 불꽃
  fill(255, 175, 70);
  triangle(-7, 12, 7, 12, 0, 29);

  // 우주선
  fill(83, 185, 255);
  triangle(0, -22, -20, 17, 20, 17);

  // 창문
  fill(221, 247, 255);
  ellipse(0, 0, 10, 17);

  pop();
}