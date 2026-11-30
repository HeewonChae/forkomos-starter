// Star Catcher: move the basket with the arrow keys, A/D, or by dragging. Catch stars, miss three and the game ends.
// Plain JavaScript with no build step. The folder that holds index.html is the served folder.

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const BASKET_WIDTH = 90;
const BASKET_HEIGHT = 16;
const BASKET_SPEED = 420; // pixels per second
const STAR_RADIUS = 10;
const STAR_SPEED_MIN = 120;
const STAR_SPEED_MAX = 260;
const SPAWN_EVERY = 0.8; // seconds
const LIVES = 3;
const BEST_KEY = "star-catcher-best";

const keys = new Set();
let basketX;
let stars;
let score;
let lives;
let spawnTimer;
let over;
let best = Number(localStorage.getItem(BEST_KEY)) || 0;

function reset() {
  basketX = (canvas.width - BASKET_WIDTH) / 2;
  stars = [];
  score = 0;
  lives = LIVES;
  spawnTimer = 0;
  over = false;
}

function spawnStar() {
  stars.push({
    x: STAR_RADIUS + Math.random() * (canvas.width - STAR_RADIUS * 2),
    y: -STAR_RADIUS,
    speed: STAR_SPEED_MIN + Math.random() * (STAR_SPEED_MAX - STAR_SPEED_MIN),
  });
}

function update(dt) {
  if (over) return;
  if (keys.has("ArrowLeft") || keys.has("a")) basketX -= BASKET_SPEED * dt;
  if (keys.has("ArrowRight") || keys.has("d")) basketX += BASKET_SPEED * dt;
  basketX = Math.max(0, Math.min(canvas.width - BASKET_WIDTH, basketX));

  spawnTimer -= dt;
  if (spawnTimer <= 0) {
    spawnStar();
    spawnTimer = SPAWN_EVERY;
  }

  const basketY = canvas.height - BASKET_HEIGHT - 10;
  for (const star of stars) star.y += star.speed * dt;
  stars = stars.filter((star) => {
    const caught =
      star.y + STAR_RADIUS >= basketY && star.x >= basketX && star.x <= basketX + BASKET_WIDTH && star.y < basketY + BASKET_HEIGHT;
    if (caught) {
      score += 1;
      return false;
    }
    if (star.y - STAR_RADIUS > canvas.height) {
      lives -= 1;
      return false;
    }
    return true;
  });

  if (lives <= 0) {
    over = true;
    if (score > best) {
      best = score;
      // Saves stay in this game's own address, so they do not mix with other games.
      localStorage.setItem(BEST_KEY, String(best));
    }
  }
}

function draw() {
  ctx.fillStyle = "#0b0d1a";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#ffd84a";
  for (const star of stars) {
    ctx.beginPath();
    ctx.arc(star.x, star.y, STAR_RADIUS, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = "#4af2ff";
  ctx.fillRect(basketX, canvas.height - BASKET_HEIGHT - 10, BASKET_WIDTH, BASKET_HEIGHT);

  ctx.fillStyle = "#f2f2f7";
  ctx.font = "18px system-ui, sans-serif";
  ctx.textAlign = "left";
  ctx.fillText(`Score ${score}   Lives ${lives}   Best ${best}`, 12, 28);

  if (over) {
    ctx.textAlign = "center";
    ctx.font = "32px system-ui, sans-serif";
    ctx.fillText("Game over", canvas.width / 2, canvas.height / 2);
    ctx.font = "18px system-ui, sans-serif";
    ctx.fillText("Press Space or tap to play again", canvas.width / 2, canvas.height / 2 + 32);
  }
}

let last = performance.now();
function frame(now) {
  // A long pause (the tab was hidden) would move everything at once, so cap the step.
  const dt = Math.min((now - last) / 1000, 0.05);
  last = now;
  update(dt);
  draw();
  requestAnimationFrame(frame);
}

addEventListener("keydown", (event) => {
  keys.add(event.key);
  if (over && event.key === " ") reset();
});
addEventListener("keyup", (event) => keys.delete(event.key));

// Touch and mouse: the basket follows the pointer.
canvas.addEventListener("pointerdown", (event) => {
  if (over) reset();
  canvas.setPointerCapture(event.pointerId);
  follow(event);
});
canvas.addEventListener("pointermove", (event) => {
  if (event.buttons > 0) follow(event);
});

function follow(event) {
  const rect = canvas.getBoundingClientRect();
  const x = ((event.clientX - rect.left) / rect.width) * canvas.width;
  basketX = Math.max(0, Math.min(canvas.width - BASKET_WIDTH, x - BASKET_WIDTH / 2));
}

reset();
requestAnimationFrame(frame);
