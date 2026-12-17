// Điều khiển: bàn phím (WASD, mũi tên, Shift, V), kéo chuột để nhìn.
// Điện thoại: cần điều khiển ảo ở góc trái để đi (đẩy hết cỡ là chạy), kéo màn hình để nhìn, nút mắt để đổi góc nhìn

const pressedKeys = {};
const MOVE_KEYS = ["w", "a", "s", "d", "arrowup", "arrowdown", "arrowleft", "arrowright", "shift"];
const LOOK_SPEED = { yaw: 0.005, pitch: 0.004, keyTurn: 2.2 };
const MAX_PITCH = 1.2;
const JOYSTICK_RADIUS = 46;     // px, bán kính vùng kéo của cần điều khiển
const JOYSTICK_RUN_AT = 0.9;    // đẩy quá 90% thì chạy

/** Hướng đang đẩy cần điều khiển ảo: x sang phải, y xuống dưới, trong khoảng -1..1 */
const joystick = { x: 0, y: 0 };

function toggleView() {
  world.firstPerson = !world.firstPerson;
  toast(world.firstPerson ? "Góc nhìn thứ nhất" : "Nhìn toàn cảnh");
  renderHud();
}

/** Cần điều khiển ảo cho màn hình cảm ứng */
function bindJoystick() {
  const base = $("#joystick"), knob = $("#joystick-knob");
  let pointerId = null, centerX = 0, centerY = 0;
  const move = (e) => {
    let dx = e.clientX - centerX, dy = e.clientY - centerY;
    const length = Math.hypot(dx, dy);
    if (length > JOYSTICK_RADIUS) { dx *= JOYSTICK_RADIUS / length; dy *= JOYSTICK_RADIUS / length; }
    knob.style.transform = `translate(${dx}px, ${dy}px)`;
    joystick.x = dx / JOYSTICK_RADIUS;
    joystick.y = dy / JOYSTICK_RADIUS;
  };
  const release = () => {
    pointerId = null;
    joystick.x = joystick.y = 0;
    knob.style.transform = "";
    base.classList.remove("active");
  };
  base.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    pointerId = e.pointerId;
    base.setPointerCapture(pointerId);
    const rect = base.getBoundingClientRect();
    centerX = rect.left + rect.width / 2;
    centerY = rect.top + rect.height / 2;
    base.classList.add("active");
    move(e);
  });
  base.addEventListener("pointermove", (e) => { if (e.pointerId === pointerId) move(e); });
  base.addEventListener("pointerup", release);
  base.addEventListener("pointercancel", release);
  $("#view-toggle").addEventListener("click", toggleView);

  // giữ cần điều khiển ngay phía trên bảng câu chuyện, kể cả khi bảng cao thấp khác nhau
  const story = $("#story");
  const place = () => {
    const sideLayout = innerWidth > innerHeight; // xoay ngang hoặc máy tính bảng: bảng truyện nằm bên phải
    const top = story.classList.contains("collapsed") || sideLayout ? innerHeight : story.getBoundingClientRect().top;
    $("#touch-controls").style.bottom = `${Math.max(12, innerHeight - top + 12)}px`;
  };
  new ResizeObserver(place).observe(story);
  addEventListener("resize", place);
  place();
}

function bindControls(canvas) {
  let dragging = false, lastX = 0, lastY = 0, holdTimer = null;

  let downX = 0, downY = 0;
  canvas.addEventListener("pointerdown", (e) => {
    dragging = true;
    lastX = downX = e.clientX; lastY = downY = e.clientY;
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
    if (world.firstPerson) world.pitch = Math.max(-MAX_PITCH, Math.min(MAX_PITCH, world.pitch - dy * LOOK_SPEED.pitch));
  });

  const release = () => { dragging = false; clearTimeout(holdTimer); world.touchForward = 0; };
  canvas.addEventListener("pointerup", (e) => {
    // chạm nhẹ (không kéo): thử vuốt ve thú cưng
    if (Math.hypot(e.clientX - downX, e.clientY - downY) < 8) tapPets(e.clientX, e.clientY);
    release();
  });
  canvas.addEventListener("pointercancel", release);

  addEventListener("keydown", (e) => {
    if (e.target.matches("input")) return;
    const key = e.key.toLowerCase();
    if (MOVE_KEYS.includes(key)) {
      pressedKeys[key] = true;
      if (key.startsWith("arrow")) e.preventDefault();
    }
    if (key === "v") toggleView();
  });
  bindJoystick(); // hiện trên cả máy tính lẫn điện thoại
  // lăn chuột để phóng to, thu nhỏ khi nhìn toàn cảnh
  canvas.addEventListener("wheel", (e) => {
    e.preventDefault();
    world.zoom = Math.max(ZOOM_RANGE.min, Math.min(ZOOM_RANGE.max, world.zoom + Math.sign(e.deltaY) * 1.2));
  }, { passive: false });
  // hai ngón tay chụm/mở để thu nhỏ, phóng to trên điện thoại
  const touches = new Map();
  let pinchStart = 0, zoomStart = 0;
  canvas.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "touch") return;
    touches.set(e.pointerId, e);
    if (touches.size === 2) {
      const [a, b] = [...touches.values()];
      pinchStart = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
      zoomStart = world.zoom;
    }
  });
  canvas.addEventListener("pointermove", (e) => {
    if (!touches.has(e.pointerId)) return;
    touches.set(e.pointerId, e);
    if (touches.size === 2 && pinchStart) {
      const [a, b] = [...touches.values()];
      const distance = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
      world.zoom = Math.max(ZOOM_RANGE.min, Math.min(ZOOM_RANGE.max, (zoomStart * pinchStart) / distance));
    }
  });
  const dropTouch = (e) => { touches.delete(e.pointerId); if (touches.size < 2) pinchStart = 0; };
  canvas.addEventListener("pointerup", dropTouch);
  canvas.addEventListener("pointercancel", dropTouch);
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
  forward -= joystick.y;
  strafe += joystick.x;
  const pushedHard = Math.hypot(joystick.x, joystick.y) > JOYSTICK_RUN_AT;
  return { forward, strafe, running: !!pressedKeys.shift || pushedHard };
}
