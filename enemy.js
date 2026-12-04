// 적 담당: 운석 생성, 낙하, 충돌 검사
let enemies = [];

function makeEnemy() {
  let radius = random(13, 25);

  return {
    x: random(radius, width - radius),
    y: -random(40, 300),
    r: radius,
    speed: random(2, 3.5)
  };
}

function setupEnemy() {
  enemies = [];

  for (let i = 0; i < 5; i++) {
    enemies.push(makeEnemy());
  }
}

function updateEnemy() {
  for (let i = 0; i < enemies.length; i++) {
    let enemy = enemies[i];

    // 점수가 오르면 조금씩 빨라진다.
    enemy.y += (enemy.speed + min(score / 150, 3)) * step;

    let touching =
      dist(playerX, playerY, enemy.x, enemy.y) <
      playerRadius + enemy.r;

    if (invincibleTime === 0 && touching) {
      lives -= 1;
      invincibleTime = 60;
      enemies[i] = makeEnemy();

      if (lives === 0) {
        gameOver = true;
        break;
      }
    } else if (enemy.y - enemy.r > height) {
      // 운석을 피하면 10점
      score += 10;
      enemies[i] = makeEnemy();
    }
  }
}

function drawEnemy() {
  noStroke();

  for (let enemy of enemies) {
    fill(212, 112, 79);
    circle(enemy.x, enemy.y, enemy.r * 2);

    // 운석 표면의 구멍
    fill(153, 77, 62);
    circle(
      enemy.x - enemy.r * 0.3,
      enemy.y - enemy.r * 0.2,
      enemy.r * 0.55
    );
    circle(
      enemy.x + enemy.r * 0.3,
      enemy.y + enemy.r * 0.35,
      enemy.r * 0.4
    );
  }
}