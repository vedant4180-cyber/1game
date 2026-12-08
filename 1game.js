<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
<title>Leonida Vice 3D: Jason & Lucia</title>
<style>
  * {
    box-sizing: border-box;
    -webkit-user-select: none;
    user-select: none;
    -webkit-touch-callout: none;
    touch-action: none;
  }
  html, body {
    margin: 0;
    padding: 0;
    width: 100%;
    height: 100%;
    overflow: hidden;
    background: #141923;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    color: #ffffff;
  }
  #game-canvas {
    display: block;
    width: 100vw;
    height: 100vh;
  }
  #hud {
    position: fixed;
    inset: 0;
    pointer-events: none;
    z-index: 10;
  }
  .top-bar {
    position: absolute;
    top: 10px;
    left: 10px;
    right: 10px;
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 8px;
  }
  #minimap-wrap {
    width: 118px;
    height: 118px;
    border-radius: 14px;
    overflow: hidden;
    border: 2px solid rgba(255, 255, 255, 0.28);
    background: rgba(12, 16, 24, 0.85);
    box-shadow: 0 6px 18px rgba(0, 0, 0, 0.45);
    flex-shrink: 0;
  }
  #minimap {
    width: 100%;
    height: 100%;
    display: block;
  }
  .status-cluster {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 6px;
  }
  .pill {
    background: rgba(15, 20, 30, 0.78);
    border: 1px solid rgba(255, 255, 255, 0.16);
    backdrop-filter: blur(8px);
    border-radius: 10px;
    padding: 5px 10px;
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.4px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  }
  .cash-text { color: #6ee7b7; }
  .stars-text { color: #fbbf24; }
  .weapon-text { color: #93c5fd; }
  #mission-box {
    position: absolute;
    top: 134px;
    left: 10px;
    max-width: 245px;
    background: rgba(15, 20, 30, 0.82);
    border-left: 3px solid #f472b6;
    border-radius: 8px;
    padding: 7px 10px;
    font-size: 11.5px;
    line-height: 1.35;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.35);
  }
  #mission-title {
    font-weight: 800;
    color: #f9a8d4;
    margin-bottom: 2px;
    text-transform: uppercase;
    font-size: 10.5px;
  }
  #banner-msg {
    position: absolute;
    top: 44%;
    left: 50%;
    transform: translate(-50%, -50%);
    background: rgba(12, 16, 26, 0.88);
    border: 1px solid rgba(255, 255, 255, 0.25);
    padding: 10px 18px;
    border-radius: 12px;
    font-size: 14px;
    font-weight: 800;
    text-align: center;
    opacity: 0;
    transition: opacity 0.25s ease;
    pointer-events: none;
    max-width: 82vw;
    z-index: 20;
  }
  #banner-msg.show {
    opacity: 1;
  }
  #joy-zone {
    position: fixed;
    left: 20px;
    bottom: 22px;
    width: 128px;
    height: 128px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.08);
    border: 2px solid rgba(255, 255, 255, 0.22);
    pointer-events: auto;
    z-index: 15;
  }
  #joy-knob {
    position: absolute;
    left: 50%;
    top: 50%;
    width: 52px;
    height: 52px;
    margin-left: -26px;
    margin-top: -26px;
    border-radius: 50%;
    background: radial-gradient(circle at 35% 35%, #ffffff, #cbd5e1);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.5);
    pointer-events: none;
  }
  #right-controls {
    position: fixed;
    right: 20px;
    bottom: 24px;
    display: flex;
    flex-direction: column;
    gap: 10px;
    pointer-events: auto;
    z-index: 15;
  }
  .action-btn {
    padding: 11px 16px;
    border-radius: 12px;
    border: 1px solid rgba(255, 255, 255, 0.25);
    background: rgba(20, 28, 42, 0.85);
    color: #ffffff;
    font-size: 12px;
    font-weight: 800;
    letter-spacing: 0.5px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
  }
  .action-btn:active {
    transform: scale(0.96);
    background: #ec4899;
  }
</style>
</head>
<body>
  <canvas id="game-canvas"></canvas>

  <div id="hud">
    <div class="top-bar">
      <div id="minimap-wrap">
        <canvas id="minimap" width="118" height="118"></canvas>
      </div>
      <div class="status-cluster">
        <div class="pill cash-text">CASH: $<span id="cash-val">500</span></div>
        <div class="pill stars-text">WANTED: <span id="stars-val">★☆☆☆☆</span></div>
        <div class="pill weapon-text">WEAPON: <span id="weapon-val">PISTOL</span></div>
      </div>
    </div>

    <div id="mission-box">
      <div id="mission-title">Current Objective</div>
      <div id="mission-desc">Move with joystick and collect the pink cash drop in Leonida.</div>
    </div>
  </div>

  <div id="banner-msg"></div>

  <div id="joy-zone">
    <div id="joy-knob"></div>
  </div>

  <div id="right-controls">
    <button class="action-btn" id="btn-switch">SWITCH: JASON</button>
    <button class="action-btn" id="btn-boost">SPRINT / BOOST</button>
  </div>

<script>
const canvas = document.getElementById("game-canvas");
const ctx = canvas.getContext("2d");
const miniCanvas = document.getElementById("minimap");
const mctx = miniCanvas.getContext("2d");

const cashEl = document.getElementById("cash-val");
const starsEl = document.getElementById("stars-val");
const weaponEl = document.getElementById("weapon-val");
const missionDescEl = document.getElementById("mission-desc");
const bannerEl = document.getElementById("banner-msg");
const btnSwitch = document.getElementById("btn-switch");
const btnBoost = document.getElementById("btn-boost");

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resize);
resize();

const world = { width: 1800, height: 1800 };

const player = {
  x: 900,
  y: 900,
  speed: 170,
  char: "JASON",
  cash: 500,
  stars: 1,
  weapon: "PISTOL",
  boosting: false
};

const companion = {
  x: 865,
  y: 915,
  color: "#f472b6"
};

let pickup = {
  x: 1150,
  y: 720,
  value: 250
};

const buildings = [
  { x: 650, y: 650, w: 150, h: 120, color: "#273449" },
  { x: 1020, y: 620, w: 180, h: 130, color: "#2d3b52" },
  { x: 700, y: 1040, w: 170, h: 140, color: "#243042" },
  { x: 1060, y: 1020, w: 160, h: 125, color: "#324159" },
  { x: 420, y: 840, w: 130, h: 150, color: "#29374d" },
  { x: 1320, y: 860, w: 145, h: 135, color: "#29374d" }
];

function showBanner(text) {
  bannerEl.textContent = text;
  bannerEl.classList.add("show");
  clearTimeout(showBanner._t);
  showBanner._t = setTimeout(() => bannerEl.classList.remove("show"), 1800);
}

btnSwitch.addEventListener("click", () => {
  player.char = player.char === "JASON" ? "LUCIA" : "JASON";
  btnSwitch.textContent = "SWITCH: " + player.char;
  showBanner("Active Character: " + player.char);
});

btnBoost.addEventListener("touchstart", (e) => {
  e.preventDefault();
  player.boosting = true;
});
btnBoost.addEventListener("touchend", () => {
  player.boosting = false;
});
btnBoost.addEventListener("mousedown", () => {
  player.boosting = true;
});
window.addEventListener("mouseup", () => {
  player.boosting = false;
});

// Joystick controls
const joyZone = document.getElementById("joy-zone");
const joyKnob = document.getElementById("joy-knob");
const joyState = { active: false, id: null, dx: 0, dy: 0, maxR: 38 };

function updateJoystick(clientX, clientY) {
  const rect = joyZone.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  let dx = clientX - cx;
  let dy = clientY - cy;
  const dist = Math.hypot(dx, dy);
  if (dist > joyState.maxR) {
    dx = (dx / dist) * joyState.maxR;
    dy = (dy / dist) * joyState.maxR;
  }
  joyKnob.style.transform = `translate(${dx}px, ${dy}px)`;
  joyState.dx = dx / joyState.maxR;
  joyState.dy = dy / joyState.maxR;
}

function resetJoystick() {
  joyState.active = false;
  joyState.id = null;
  joyState.dx = 0;
  joyState.dy = 0;
  joyKnob.style.transform = "translate(0px, 0px)";
}

joyZone.addEventListener("touchstart", (e) => {
  e.preventDefault();
  const t = e.changedTouches[0];
  joyState.active = true;
  joyState.id = t.identifier;
  updateJoystick(t.clientX, t.clientY);
});

window.addEventListener("touchmove", (e) => {
  if (!joyState.active) return;
  for (const t of e.changedTouches) {
    if (t.identifier === joyState.id) {
      updateJoystick(t.clientX, t.clientY);
      break;
    }
  }
}, { passive: false });

window.addEventListener("touchend", (e) => {
  for (const t of e.changedTouches) {
    if (t.identifier === joyState.id) {
      resetJoystick();
      break;
    }
  }
});

// Keyboard fallback for testing
const keys = {};
window.addEventListener("keydown", (e) => { keys[e.key.toLowerCase()] = true; });
window.addEventListener("keyup", (e) => { keys[e.key.toLowerCase()] = false; });

function updateHud() {
  cashEl.textContent = player.cash;
  starsEl.textContent = "★".repeat(player.stars) + "☆".repeat(5 - player.stars);
  weaponEl.textContent = player.weapon;
}
updateHud();

let lastTime = performance.now();
function loop(now) {
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;

  let mx = joyState.dx;
  let my = joyState.dy;
  if (keys["w"] || keys["arrowup"]) my -= 1;
  if (keys["s"] || keys["arrowdown"]) my += 1;
  if (keys["a"] || keys["arrowleft"]) mx -= 1;
  if (keys["d"] || keys["arrowright"]) mx += 1;

  const mag = Math.hypot(mx, my);
  if (mag > 1) {
    mx /= mag;
    my /= mag;
  }

  const currentSpeed = player.speed * (player.boosting ? 1.65 : 1);
  player.x = Math.max(24, Math.min(world.width - 24, player.x + mx * currentSpeed * dt));
  player.y = Math.max(24, Math.min(world.height - 24, player.y + my * currentSpeed * dt));

  // Companion follows smoothly
  const targetX = player.x - 36;
  const targetY = player.y + 22;
  companion.x += (targetX - companion.x) * Math.min(1, dt * 4.5);
  companion.y += (targetY - companion.y) * Math.min(1, dt * 4.5);

  // Cash pickup check
  if (Math.hypot(player.x - pickup.x, player.y - pickup.y) < 32) {
    player.cash += pickup.value;
    updateHud();
    showBanner("+$" + pickup.value + " Collected!");
    pickup.x = 250 + Math.random() * (world.width - 500);
    pickup.y = 250 + Math.random() * (world.height - 500);
    missionDescEl.textContent = "Nice score! Keep roaming Leonida and grab the next cash drop.";
  }

  // Render world
  const camX = player.x - canvas.width / 2;
  const camY = player.y - canvas.height / 2;

  ctx.fillStyle = "#1b2432";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Road grid
  ctx.strokeStyle = "rgba(148, 163, 184, 0.14)";
  ctx.lineWidth = 2;
  const gridSize = 180;
  const startX = -((camX % gridSize) + gridSize) % gridSize;
  const startY = -((camY % gridSize) + gridSize) % gridSize;
  for (let x = startX; x < canvas.width; x += gridSize) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke();
  }
  for (let y = startY; y < canvas.height; y += gridSize) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke();
  }

  // Buildings
  for (const b of buildings) {
    ctx.fillStyle = b.color;
    ctx.fillRect(b.x - camX, b.y - camY, b.w, b.h);
    ctx.strokeStyle = "rgba(255,255,255,0.12)";
    ctx.strokeRect(b.x - camX, b.y - camY, b.w, b.h);
  }

  // Pickup marker
  ctx.fillStyle = "#f472b6";
  ctx.beginPath();
  ctx.arc(pickup.x - camX, pickup.y - camY, 11, 0, Math.PI * 2);
  ctx.fill();

  // Companion
  ctx.fillStyle = companion.color;
  ctx.beginPath();
  ctx.arc(companion.x - camX, companion.y - camY, 12, 0, Math.PI * 2);
  ctx.fill();

  // Player
  ctx.fillStyle = player.char === "JASON" ? "#38bdf8" : "#f472b6";
  ctx.beginPath();
  ctx.arc(player.x - camX, player.y - camY, 14, 0, Math.PI * 2);
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = "#ffffff";
  ctx.stroke();

  // Minimap
  mctx.clearRect(0, 0, miniCanvas.width, miniCanvas.height);
  const sx = miniCanvas.width / world.width;
  const sy = miniCanvas.height / world.height;

  mctx.fillStyle = "#334155";
  for (const b of buildings) {
    mctx.fillRect(b.x * sx, b.y * sy, b.w * sx, b.h * sy);
  }
  mctx.fillStyle = "#f472b6";
  mctx.beginPath();
  mctx.arc(pickup.x * sx, pickup.y * sy, 3.5, 0, Math.PI * 2);
  mctx.fill();

  mctx.fillStyle = "#ffffff";
  mctx.beginPath();
  mctx.arc(player.x * sx, player.y * sy, 4, 0, Math.PI * 2);
  mctx.fill();

  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
</script>
</body>
</html>