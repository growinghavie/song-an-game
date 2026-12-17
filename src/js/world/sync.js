// Nối câu chuyện với thế giới 3D: đổi nhân vật, đặt mục tiêu, dịch chuyển, đưa vào bệnh viện, đổi trời

function rebuildHero() {
  if (!world.ready) return;
  const { T, mat, scene } = world.kit;
  if (world.hero) scene.remove(world.hero.group);
  if (world.kid) scene.remove(world.kid.group);
  world.hero = createPerson(T, mat, { g: state.gender, age: state.age, ...(state.look || {}) });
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
  if (world.companySign) { scene.remove(world.companySign); unregisterOccluder(world.companySign); }
  world.companySign = sign(state.company.toUpperCase(), "#ff5a3c", "#fff", ...refs.companySignAt, 6);
  registerOccluder(world.companySign);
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

function sendToHospital(event, route) {
  const rooms = route === ROUTE.PRIVATE ? PRIVATE_ROOMS : HOSPITAL_ROOMS;
  const room = rooms[EVENT_ROOM[event.id] || "kham"];
  // nhìn toàn cảnh thì camera đứng phía hành lang (yaw 0) để không bị mặt tiền bệnh viện che
  placePlayer(room.stand[0], room.stand[1], world.firstPerson ? room.yaw : 0);
  clearWalkGoal();
  toast(route === ROUTE.PRIVATE && state.insurance.toanDien ? `Quầy bảo lãnh lo giấy tờ, bạn vào thẳng ${room.name}` : `Xe cấp cứu đưa bạn vào ${room.name}`);
}

/** Bác sĩ đứng cạnh giường bệnh lúc nhận hóa đơn */
function showDoctor(on) {
  if (!world.doctor) {
    const person = createPerson(world.T, world.kit.mat, { g: "nu", age: 38, shirt: 0xffffff, pants: 0x9fb7c9 });
    world.kit.box(0.35, 0.05, 0.02, 0x1a8cff, 0, 1.45, 0.2, false, person.group);     // bảng tên
    world.scene.add(person.group);
    world.doctor = person;
  }
  world.doctor.group.visible = on;
  if (!on) return;
  const side = world.yaw + Math.PI / 2;
  const x = world.position.x + Math.sin(side) * 1.5, z = world.position.z + Math.cos(side) * 1.5;
  world.doctor.group.position.set(x, 0, z);
  world.doctor.group.rotation.y = Math.atan2(world.position.x - x, world.position.z - z);
}

function setWeather(month) {
  const rainy = month === 6 || month === 7;
  world.kit.refs.rain.visible = rainy;
  // lựa chọn làm thâu đêm: giữ trời đêm từ lúc diễn tới lúc nhận hóa đơn, sáng hôm sau mới về ngày
  const m = state.thisMonth;
  const night = m && m.month === state.month && m.night && ["scene", "event", "bill"].includes(state.screen);
  applySkyPreset(night ? "night" : rainy ? "rainy" : month === 12 ? "sunset" : "clear");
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
  if (world.preview) placePlayer(PREVIEW_SPOT[0], PREVIEW_SPOT[1], 0);

  if (screen === "month0") {
    placePlayer(ZONES.nha.outside[0], ZONES.nha.outside[1], Math.PI);
    toast(isTouchDevice() ? "Kéo cần tròn bên trái để đi, kéo màn hình để nhìn" : "Bấm W A S D hoặc kéo chuột để đi lại");
  }
  // nhân vật diễn theo màn
  if (!["scene", "event", "bill", "summary"].includes(screen)) stopAction();
  if (screen === "payslip") playAction("cheer");
  if (screen === "scene") stopAction();
  if (screen !== "event") clearFx();
  if (screen !== "walk") stopAutoWalk();
  showDoctor(screen === "bill" && !!event);
  if (screen === "event" && event && !month.eventSeen && !month.cutsceneDone) {
    actEvent(event);
    if (playerHurt) { world.shake = 0.5; flashHurt(); }
  }
  if (screen === "bill" && event) {
    if (!month.atHospital) { month.atHospital = true; sendToHospital(event, month.route); }
    if (event.patient === "self") playAction("lying"); else stopAction();
  }
  if (screen === "summary") {
    if (month.atHospital && !month.sentHome && event?.patient === "self") {
      month.sentHome = true;
      placePlayer(-21.4, -17.6, Math.PI);          // về phòng ngủ ở nhà
      toast("Về nhà nằm nghỉ cho khỏe");
    }
    if (event?.patient === "self") playAction("lying"); else stopAction();
  }
}
