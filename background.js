let stars = [];

function setupBackground() {
  stars = [];

  for (let i = 0; i < 30; i++) {
    stars.push({
      x: random(width),
      y: random(height),
      size: random(2, 4),
      speed: random(0.3, 1)
    });
  }
}

function drawBackground() {
  // 별이 없으면 자동 생성
  if (stars.length === 0) {
    setupBackground();
  }

  background(12, 20, 43);

  push();
  noStroke();
  fill(255);

  let frameStep = constrain(deltaTime / (1000 / 60), 0, 2);

  for (let star of stars) {
    circle(star.x, star.y, star.size);

    // 게임 진행 중에만 별 이동
    if (typeof gameOver === "undefined" || !gameOver) {
      star.y += star.speed * frameStep;

      if (star.y > height) {
        star.y = 0;
        star.x = random(width);
      }
    }
  }

  pop();
}
