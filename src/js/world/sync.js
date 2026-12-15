// Nối câu chuyện với thế giới 3D: đổi nhân vật, đặt mục tiêu, dịch chuyển, đưa vào bệnh viện, đổi trời

function rebuildHero() {
  if (!world.ready) return;
  const { T, mat, scene } = world.kit;
  if (world.hero) scene.remove(world.hero.group);
  if (world.kid) scene.remove(world.kid.group);
  world.hero = createPerson(T, mat, { g: state.gender, age: state.age });
  world.kid = createPerson(T, mat, { g: GENDER.MALE, age: 3, kid: true });
  scene.add(world.hero.group, world.kid.group);
  applyShadows(world.hero.group);
  applyShadows(world.kid.group);
  world.kid.group.position.copy(world.kidPosition);
  updateCompanySign();
}

/** Biển tên công ty trên tòa nhà đổi theo công ty người chơi chọn */
function updateCompanySign() {
  if (!world.ready || world.companyName === state.company) return;
  const { scene, sign, refs } = world.kit;
  world.companyName = state.company;
  if (world.companySign) scene.remove(world.companySign);
  world.companySign = sign(state.company.toUpperCase(), "#ff5a3c", "#fff", ...refs.companySignAt, 6);
}

function placePlayer(x, z, yaw) {
  world.position.set(x, 0, z);
  world.kidPosition.set(x + 0.8, 0, z + 1);
  world.yaw = yaw;
  world.pitch = 0;
}

function teleportToZone(zone) {
  const { stand, yaw } = ZONES[zone];
  placePlayer(stand[0], stand[1], yaw);
}

function setWalkGoal(zone, onReached) {
  world.goal = zone;
  world.onGoalReached = onReached;
}

function clearWalkGoal() {
  world.goal = null;
  world.onGoalReached = null;
  $("#hud-goal").textContent = "";
}

function sendToHospital(event) {
  const room = HOSPITAL_ROOMS[EVENT_ROOM[event.id] || "kham"];
  placePlayer(room.stand[0], room.stand[1], room.yaw);
  clearWalkGoal();
  toast(`Xe cấp cứu đưa bạn vào ${room.name}`);
}

function setWeather(month) {
  const rainy = month === 6 || month === 7;
  world.kit.refs.rain.visible = rainy;
  applySkyPreset(rainy ? "rainy" : month === 12 ? "sunset" : "clear");
}

/** Gọi sau mỗi lần đổi màn */
function syncWorldWithScreen(screen) {
  if (!world.ready) return;
  const month = state.thisMonth;
  const event = state.month >= 1 && state.month <= 12 ? eventFor(currentMonthData()) : null;
  const playerHurt = event && event.patient === "self" && month.statDelta && (screen === "event" || screen === "bill");

  updateCompanySign();
  setWeather(state.month);
  world.hero.bandage.visible = state.stats.suc_khoe < 30 || !!playerHurt;

  world.preview = screen === "intro" || screen === "setup";
  if (world.preview) placePlayer(ZONES.nha.outside[0], ZONES.nha.outside[1], 0);

  if (screen === "month0") {
    placePlayer(ZONES.nha.outside[0], ZONES.nha.outside[1], Math.PI);
    toast(isTouchDevice() ? "Kéo cần tròn bên trái để đi, kéo màn hình để nhìn" : "Bấm W A S D hoặc kéo chuột để đi lại");
  }
  if (screen === "event" && playerHurt) {
    world.shake = 0.5;
    flashHurt();
  }
  if (screen === "bill" && event && !month.atHospital) {
    month.atHospital = true;
    sendToHospital(event);
  }
  if (screen === "summary" && month.atHospital && !month.sentHome) {
    month.sentHome = true;
    placePlayer(-21.4, -17.6, Math.PI);          // giường trong phòng ngủ
    toast("Về nhà nằm nghỉ cho khỏe");
  }
}
