// Điều khiển: bàn phím (WASD, mũi tên, Shift, V), kéo chuột để nhìn, chạm giữ để đi trên điện thoại

const pressedKeys = {};
const MOVE_KEYS = ["w", "a", "s", "d", "arrowup", "arrowdown", "arrowleft", "arrowright", "shift"];
const LOOK_SPEED = { yaw: 0.005, pitch: 0.004, keyTurn: 2.2 };
const MAX_PITCH = 1.2;

function bindControls(canvas) {
  let dragging = false, lastX = 0, lastY = 0, holdTimer = null;

  canvas.addEventListener("pointerdown", (e) => {
    dragging = true;
    lastX = e.clientX; lastY = e.clientY;
    canvas.setPointerCapture(e.pointerId);
    // trên màn hình cảm ứng: chạm giữ 0,35 giây để đi thẳng
    if (e.pointerType === "touch") holdTimer = setTimeout(() => (world.touchForward = 1), 350);
  });

  canvas.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const dx = e.clientX - lastX, dy = e.clientY - lastY;
    lastX = e.clientX; lastY = e.clientY;
    if (Math.abs(dx) + Math.abs(dy) > 3) clearTimeout(holdTimer);
    world.yaw -= dx * LOOK_SPEED.yaw;
    world.pitch = Math.max(-MAX_PITCH, Math.min(MAX_PITCH, world.pitch - dy * LOOK_SPEED.pitch));
  });

  const release = () => { dragging = false; clearTimeout(holdTimer); world.touchForward = 0; };
  canvas.addEventListener("pointerup", release);
  canvas.addEventListener("pointercancel", release);

  addEventListener("keydown", (e) => {
    if (e.target.matches("input")) return;
    const key = e.key.toLowerCase();
    if (MOVE_KEYS.includes(key)) {
      pressedKeys[key] = true;
      if (key.startsWith("arrow")) e.preventDefault();
    }
    if (key === "v") {
      world.firstPerson = !world.firstPerson;
      toast(world.firstPerson ? "Góc nhìn thứ nhất" : "Góc nhìn thứ ba");
      renderHud();
    }
  });
  addEventListener("keyup", (e) => (pressedKeys[e.key.toLowerCase()] = false));
  addEventListener("blur", () => { for (const key in pressedKeys) pressedKeys[key] = false; });
}

/** Hướng đi người chơi đang bấm: { forward, strafe } trong khoảng -1..1 */
function readMoveInput(dt) {
  let forward = 0, strafe = 0;
  if (pressedKeys.w || pressedKeys.arrowup) forward += 1;
  if (pressedKeys.s || pressedKeys.arrowdown) forward -= 1;
  if (pressedKeys.a) strafe -= 1;
  if (pressedKeys.d) strafe += 1;
  if (pressedKeys.arrowleft) world.yaw += dt * LOOK_SPEED.keyTurn;
  if (pressedKeys.arrowright) world.yaw -= dt * LOOK_SPEED.keyTurn;
  if (world.touchForward) forward += world.touchForward;
  return { forward, strafe, running: !!pressedKeys.shift };
}
