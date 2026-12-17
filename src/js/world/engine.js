// Khởi tạo thế giới 3D và vòng lặp mỗi khung hình

const WALK_SPEED = 5, RUN_SPEED = 9;
const NPC_TALK_DISTANCE = 2.2, NPC_TALK_COOLDOWN = 12;
const GOAL_REACHED_DISTANCE = 2.2;

/** Trạng thái của thế giới 3D (không lưu vào trình duyệt) */
const OVERVIEW_HEIGHT_RATIO = 0.85;            // camera cao = 0,85 lần khoảng cách: nhìn chéo xuống khoảng 40 độ
const ZOOM_RANGE = { min: 5, max: 16, start: 10 }; // lăn chuột hoặc chụm hai ngón để phóng to, thu nhỏ
const CUTAWAY_RADIUS = 15;                     // ẩn trần, mái, tầng trên trong bán kính này quanh nhân vật

const world = {
  ready: false,
  action: null,    // động tác nhân vật đang diễn, xem actions.js
  cutscene: null,  // cảnh diễn đang chạy, xem cutscene.js
  slowmo: 0,       // còn bao nhiêu giây chậm hình
  highSlabs: [],   // trần, mái, tầng trên: { mesh, center, radius }, điền bởi applyShadows
  firstPerson: false,        // mặc định nhìn toàn cảnh từ trên cao, phím V hoặc nút mắt để đổi sang góc nhìn thứ nhất
  zoom: ZOOM_RANGE.start,
  cameraDistance: ZOOM_RANGE.start,  // khoảng cách camera hiện tại, trượt dần về world.zoom
  preview: false,            // màn tạo nhân vật: camera xoay quanh nhân vật
  yaw: Math.PI, pitch: -0.05,
  position: null,            // vị trí người chơi (THREE.Vector3)
  kidPosition: null,
  walkPhase: 0,
  touchForward: 0,
  shake: 0,
  goal: null,                // khu cần đi tới
  onGoalReached: null,
  hero: null, kid: null,
};

function initWorld() {
  const canvas = $("#world-canvas");
  if (!window.THREE) { canvas.hidden = true; return; }
  try {
    const T = THREE;
    const renderer = new T.WebGLRenderer({ canvas, antialias: false });
    renderer.setPixelRatio(1);

    const scene = new T.Scene();
    const lighting = setupLighting(T, scene, renderer);

    const camera = new T.PerspectiveCamera(70, 1, 0.05, 220);
    const kit = createKit(T, scene);

    buildStreet(kit);
    buildHome(kit);
    buildPets(kit);
    buildOffice(kit);
    buildHospital(kit);
    buildPrivateHospital(kit);
    buildMall(kit);
    buildCountryside(kit);
    buildAmbient(kit);
    buildDetails(kit);   // sau ambient vì dùng chung danh sách xe chạy

    const start = ZONES.nha.outside;
    Object.assign(world, {
      T, renderer, scene, camera, kit, lighting,
      position: new T.Vector3(start[0], 0, start[1]),
      kidPosition: new T.Vector3(start[0] + 1, 0, start[1] + 1),
      ready: true,
    });

    applySkyPreset("clear");
    applyShadows(scene);
    initOccluders();
    rebuildHero();
    setQuality(initialQuality());
    addEventListener("resize", resizeWorld);
    bindControls(canvas);

    let last = performance.now();
    const loop = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!document.hidden) {
        updateWorld(dt, now / 1000);
        watchPerformance(dt);
      }
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  } catch (error) {
    console.error(error);
    canvas.hidden = true;
    world.ready = false;
  }
}

function resizeWorld() {
  const scale = QUALITY[world.quality || "high"].renderScale; // vẽ ở độ phân giải thấp rồi phóng to cho ra chất pixel
  world.renderer.setSize(Math.round(innerWidth * scale), Math.round(innerHeight * scale), false);
  world.camera.aspect = innerWidth / innerHeight;
  // điện thoại cầm dọc: popup che nửa dưới, nên đẩy khung hình lên để nhân vật nằm ở khoảng 1/3 phía trên
  if (innerHeight > innerWidth) {
    const extra = world.cutscene ? 0.12 : 0.4;   // lúc diễn không có popup: nhân vật về giữa
    world.camera.setViewOffset(innerWidth, innerHeight * (1 + extra), 0, innerHeight * extra, innerWidth, innerHeight);
  } else {
    world.camera.clearViewOffset();
  }
  world.camera.updateProjectionMatrix();
}

function isBlocked(x, z) {
  const b = MAP_BOUNDS;
  if (x < b.minX || x > b.maxX || z < b.minZ || z > b.maxZ) return true;
  return world.kit.colliders.some(([minX, maxX, minZ, maxZ]) => x > minX && x < maxX && z > minZ && z < maxZ);
}

// ---------- mỗi khung hình ----------
function updateWorld(dt, time) {
  if (!world.hero) return;
  world.time = time;
  const moving = moveHero(dt);
  updateAction(dt);
  updateCutscene(dt);
  if (world.slowmo > 0) world.slowmo -= dt;
  followWithKid(dt, time);
  updateAmbient(dt, time);
  letNpcsTalk(time);
  updatePets(dt, time);
  checkGoal(time);
  updateCamera(dt, moving);
  updateCutaway();
  updateOcclusion(dt);
  updateLighting();
  world.renderer.render(world.scene, world.camera);
}

function moveHero(dt) {
  const hero = world.hero;
  const input = readMoveInput(dt);
  const locked = actionLocksMovement();             // đang diễn động tác thì đứng yên
  const forward = locked ? 0 : input.forward, strafe = locked ? 0 : input.strafe, running = input.running;
  let moving = false;

  if ((forward || strafe) && world.autoWalk) stopAutoWalk();      // tự cầm joystick thì thôi tự chạy
  if (!locked && !world.preview && stepAutoWalk(dt)) {
    moving = true;
    world.walkPhase += dt * 15;
    hero.group.position.set(world.position.x, Math.abs(Math.sin(world.walkPhase)) * 0.06, world.position.z);
    animateWalk(hero, Math.sin(world.walkPhase) * 0.65, dt);
    return true;
  }

  if ((forward || strafe) && !world.preview) {
    const sin = Math.sin(world.yaw), cos = Math.cos(world.yaw);
    let dx = -sin * forward + cos * strafe;
    let dz = -cos * forward - sin * strafe;
    const length = Math.hypot(dx, dz), step = (running ? RUN_SPEED : WALK_SPEED) * dt;
    dx = (dx / length) * step;
    dz = (dz / length) * step;
    // trượt dọc tường: thử từng trục riêng
    if (!isBlocked(world.position.x + dx, world.position.z)) world.position.x += dx;
    if (!isBlocked(world.position.x, world.position.z + dz)) world.position.z += dz;
    hero.group.rotation.y = Math.atan2(dx, dz);
    moving = true;
  }

  world.walkPhase += dt * (moving ? (running ? 15 : 11) : 0);
  hero.group.position.set(world.position.x, moving ? Math.abs(Math.sin(world.walkPhase)) * 0.06 : 0, world.position.z);
  animateWalk(hero, moving ? Math.sin(world.walkPhase) * 0.65 : 0, dt);
  return moving;
}

/** Bé đi theo sau lưng bên trái (chỉ ở bối cảnh Đã có con) */
function followWithKid(dt, time) {
  const kid = world.kid, T = world.T;
  kid.group.visible = hasKids() && !["intro", "setup"].includes(state.screen);
  if (!kid.group.visible) return;

  const sin = Math.sin(world.yaw), cos = Math.cos(world.yaw);
  const target = new T.Vector3(world.position.x + sin * 1.4 + cos * 0.8, 0, world.position.z + cos * 1.4 - sin * 0.8);
  if (isBlocked(target.x, target.z)) target.set(world.position.x + sin, 0, world.position.z + cos);

  const offset = target.sub(world.kidPosition);
  if (offset.length() > 8) world.kidPosition.add(offset);       // bị bỏ xa thì dịch chuyển theo
  const walking = offset.length() > 0.15;
  world.kidPosition.addScaledVector(offset, Math.min(1, dt * 3));
  kid.group.position.copy(world.kidPosition);
  if (walking) kid.group.rotation.y = Math.atan2(offset.x, offset.z);
  animateWalk(kid, walking ? Math.sin(time * 12) * 0.7 : 0, dt);
}

function letNpcsTalk(time) {
  if (world.preview) return;
  world.kit.npcs.forEach((npc) => {
    const distance = Math.hypot(world.position.x - npc.x, world.position.z - npc.z);
    if (distance < NPC_TALK_DISTANCE && time - npc.lastTalk > NPC_TALK_COOLDOWN) {
      npc.lastTalk = time;
      npc.waveUntil = time + 2.2;                   // vẫy tay chào khi nói
      toast(npc.line);
    }
    const waving = time < (npc.waveUntil || 0);
    npc.person.rightArm.rotation.x = waving ? -2.6 : 0;
    npc.person.rightArm.rotation.z = waving ? Math.sin(time * 10) * 0.35 : 0;
  });
}

function checkGoal(time) {
  const { goalArrow, goalRing } = world.kit.refs;
  if (!world.goal) { goalArrow.visible = goalRing.visible = false; return; }

  const [x, z] = ZONES[world.goal].stand;
  goalArrow.visible = goalRing.visible = true;
  goalArrow.position.set(x, 2.6 + Math.sin(time * 3) * 0.25, z);
  goalArrow.rotation.y += 0.03;
  goalRing.position.set(x, 0.07, z);

  const distance = Math.hypot(world.position.x - x, world.position.z - z);
  $("#hud-goal").textContent = `Đi tới ${ZONES[world.goal].name} · ${Math.round(distance)} m`;
  if (distance < GOAL_REACHED_DISTANCE) {
    const zone = world.goal, done = world.onGoalReached;
    clearWalkGoal();
    toast(ZONES[zone].arriveText);
    if (done) done(zone);
  }
}

const CAMERA_MAX_DISTANCE = 4.5;
const CAMERA_MIN_DISTANCE = 0.9;

/** Khoảng cách xa nhất phía sau nhân vật mà chưa chạm tường */
function cameraDistanceFree() {
  const { position, yaw } = world;
  for (let d = 0.5; d <= CAMERA_MAX_DISTANCE; d += 0.25) {
    if (isBlocked(position.x + Math.sin(yaw) * d, position.z + Math.cos(yaw) * d)) {
      return Math.max(CAMERA_MIN_DISTANCE, d - 0.4);
    }
  }
  return CAMERA_MAX_DISTANCE;
}

/** Ẩn trần, mái, tầng trên quanh nhân vật khi nhìn toàn cảnh, như nhà búp bê mở nắp */
function updateCutaway() {
  const show = world.firstPerson || world.preview;
  const r2 = CUTAWAY_RADIUS * CUTAWAY_RADIUS;
  for (const slab of world.highSlabs) {
    const dx = slab.center.x - world.position.x, dz = slab.center.z - world.position.z;
    slab.mesh.visible = show || dx * dx + dz * dz > r2 + slab.radius * slab.radius;
  }
}

function updateCamera(dt, moving) {
  const { camera, hero, position } = world;
  let shake = 0;
  if (world.shake > 0) { world.shake -= dt; shake = (Math.random() - 0.5) * 0.25; }

  if (world.preview) {
    // màn tạo nhân vật: xoay quanh nhân vật
    world.yaw += dt * 0.4;
    // nhìn hơi cao hơn đầu để nhân vật nằm giữa khoảng trống giữa HUD và bảng tạo nhân vật
    camera.position.set(position.x + Math.sin(world.yaw) * 7.5, 2.6, position.z + Math.cos(world.yaw) * 7.5);
    camera.lookAt(position.x, innerHeight > innerWidth ? 2.4 : 1.4, position.z);
    hero.group.visible = true;
    hero.group.rotation.y = 0;
  } else if (world.firstPerson) {
    hero.group.visible = false;
    camera.rotation.order = "YXZ";
    camera.position.set(position.x, hero.eyeHeight + (moving ? Math.sin(world.walkPhase * 2) * 0.04 : 0) + shake, position.z);
    camera.rotation.set(world.pitch, world.yaw, 0);
  } else {
    // góc nhìn toàn cảnh: camera bay cao phía sau, nhìn chéo xuống; trần và mái gần nhân vật được ẩn (xem updateCutaway)
    hero.group.visible = true;
    world.cameraDistance += (world.zoom - world.cameraDistance) * Math.min(1, dt * 6);
    const d = world.cameraDistance;
    camera.position.set(position.x + Math.sin(world.yaw) * d, 1 + d * OVERVIEW_HEIGHT_RATIO + shake, position.z + Math.cos(world.yaw) * d);
    camera.lookAt(position.x, 1, position.z);
  }
}
