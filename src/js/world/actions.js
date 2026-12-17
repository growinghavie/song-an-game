// Nhân vật diễn theo kịch bản: nhận lương thì nhảy mừng, chọn ưu tiên thì làm động tác,
// tai nạn thì té, ốm thì ôm bụng, ba gọi thì nghe điện thoại, vào viện thì nằm giường.
// Trong lúc diễn, cần điều khiển và phím di chuyển bị khóa.

/** Mỗi động tác: thời lượng (giây, Infinity = giữ tới khi đổi màn) và hàm tạo dáng theo thời gian t */
const ACTIONS = {
  // nhảy mừng, hai tay giơ cao
  cheer: { duration: 1.6, pose: (p, t) => {
    p.group.position.y = Math.abs(Math.sin(t * 7)) * 0.55;
    p.leftArm.rotation.x = p.rightArm.rotation.x = -2.8;
    p.leftArm.rotation.z = -0.3; p.rightArm.rotation.z = 0.3;
  } },
  // đếm tiền: hai tay đưa ra trước, nhịp nhịp
  tien_bac: { duration: 1.5, pose: (p, t) => {
    p.leftArm.rotation.x = p.rightArm.rotation.x = -1.2 + Math.sin(t * 14) * 0.15;
    p.group.position.y = Math.abs(Math.sin(t * 5)) * 0.08;
  } },
  // gõ phím: hai tay thay nhau nhịp nhanh
  cong_viec: { duration: 1.5, pose: (p, t) => {
    p.leftArm.rotation.x = -1.3 + Math.sin(t * 22) * 0.25;
    p.rightArm.rotation.x = -1.3 - Math.sin(t * 22) * 0.25;
  } },
  // tập thể dục: dang tay dang chân
  suc_khoe: { duration: 1.6, pose: (p, t) => {
    const open = (Math.sin(t * 9) + 1) / 2;
    p.leftArm.rotation.z = -open * 2.6; p.rightArm.rotation.z = open * 2.6;
    p.leftLeg.rotation.z = -open * 0.35; p.rightLeg.rotation.z = open * 0.35;
    p.group.position.y = open * 0.25;
  } },
  // vẫy tay chào cả nhà
  gia_dinh: { duration: 1.5, pose: (p, t) => {
    p.rightArm.rotation.x = -2.9;
    p.rightArm.rotation.z = 0.4 + Math.sin(t * 12) * 0.35;
    p.group.rotation.y += Math.sin(t * 3) * 0.004;
  } },
  // té: ngã sấp rồi nằm luôn dưới đất tới khi chọn bệnh viện
  fall: { duration: Infinity, pose: (p, t) => {
    const k = Math.min(1, t / 0.35);
    p.group.rotation.x = k * 1.45;
    p.group.position.y = k * 0.25;
    p.leftArm.rotation.x = p.rightArm.rotation.x = -k * 2.6;
    if (t > 0.35) p.leftLeg.rotation.x = Math.sin(t * 6) * 0.15; // giãy nhẹ
  } },
  // ốm: cúi người ôm bụng, lảo đảo
  sick: { duration: Infinity, pose: (p, t) => {
    p.group.rotation.x = 0.4;
    p.group.rotation.z = Math.sin(t * 2.2) * 0.08;
    p.leftArm.rotation.x = p.rightArm.rotation.x = -0.9;
    p.leftArm.rotation.z = 0.5; p.rightArm.rotation.z = -0.5;
  } },
  // nghe điện thoại từ quê, đi qua đi lại lo lắng
  phone: { duration: Infinity, pose: (p, t) => {
    p.rightArm.rotation.x = -2.7; p.rightArm.rotation.z = 0.5;
    p.group.rotation.y += Math.sin(t * 1.5) * 0.01;
    p.leftLeg.rotation.x = Math.sin(t * 4) * 0.3; p.rightLeg.rotation.x = -Math.sin(t * 4) * 0.3;
  } },
  // ---------- động tác của cảnh diễn lựa chọn (cutscene.js đặt đồ vật và thời lượng) ----------
  leo_thang: { duration: Infinity, pose: (p, t) => {
    p.group.position.y = Math.min(1.3, t * 0.55);                          // leo dần lên thang
    p.leftLeg.rotation.x = Math.sin(t * 6) * 0.6; p.rightLeg.rotation.x = -Math.sin(t * 6) * 0.6;
    p.leftArm.rotation.x = -2.7; p.rightArm.rotation.x = -2.7 + Math.sin(t * 9) * 0.25; // giơ tay lau
    p.rightArm.rotation.z = Math.sin(t * 9) * 0.3;
  } },
  khoi_dong: { duration: Infinity, pose: (p, t) => ACTIONS.suc_khoe.pose(p, t) },
  go_laptop: { duration: Infinity, pose: (p, t) => {
    ACTIONS.cong_viec.pose(p, t);
    p.group.rotation.x = 0.15 + Math.max(0, Math.sin(t * 1.3)) * 0.12;  // gật gù buồn ngủ
  } },
  dem_tien: { duration: Infinity, pose: (p, t) => ACTIONS.tien_bac.pose(p, t) },
  an_uong: { duration: Infinity, pose: (p, t) => {
    p.rightArm.rotation.x = -2.1 + Math.sin(t * 8) * 0.45;              // gắp đưa lên miệng
    p.leftArm.rotation.x = -0.8;
    p.group.position.y = Math.abs(Math.sin(t * 4)) * 0.05;
  } },
  goi_qua: { duration: Infinity, pose: (p, t) => {
    p.leftArm.rotation.x = p.rightArm.rotation.x = -1.1;
    p.leftArm.rotation.z = Math.sin(t * 7) * 0.4; p.rightArm.rotation.z = -Math.sin(t * 7) * 0.4;
    p.group.rotation.x = 0.2;
  } },
  ngoi_phao: { duration: Infinity, pose: (p, t) => {
    p.leftLeg.rotation.x = p.rightLeg.rotation.x = -1.4;                 // ngồi duỗi chân
    p.group.position.y = 0.55 + Math.sin(t * 4) * 0.1;
    p.rightArm.rotation.x = -2.8 + Math.sin(t * 6) * 0.3;                // giơ tay sống ảo
  } },
  lan: { duration: Infinity, pose: (p, t) => {
    p.group.rotation.x = 1.45; p.group.position.y = 0.45;                 // nằm sấp bơi
    p.leftArm.rotation.x = -Math.PI + Math.sin(t * 5) * 1.2; p.rightArm.rotation.x = -Math.PI - Math.sin(t * 5) * 1.2;
    p.leftLeg.rotation.x = Math.sin(t * 10) * 0.3; p.rightLeg.rotation.x = -Math.sin(t * 10) * 0.3;
  } },
  xay_cat: { duration: Infinity, pose: (p, t) => {
    p.group.position.y = -0.35;                                           // ngồi xổm
    p.leftLeg.rotation.x = p.rightLeg.rotation.x = -1.1;
    p.leftArm.rotation.x = -1 + Math.sin(t * 6) * 0.3; p.rightArm.rotation.x = -1 - Math.sin(t * 6) * 0.3;
  } },
  lap_ke: { duration: Infinity, pose: (p, t) => {
    p.leftArm.rotation.x = -1.5; p.rightArm.rotation.x = -1.5;
    p.rightArm.rotation.y = Math.sin(t * 14) * 0.6;                       // vặn tua vít
  } },
  loi_nuoc: { duration: Infinity, pose: (p, t) => {
    p.leftLeg.rotation.x = Math.sin(t * 3) * 0.7; p.rightLeg.rotation.x = -Math.sin(t * 3) * 0.7;
    p.leftArm.rotation.z = -0.7; p.rightArm.rotation.z = 0.7;             // dang tay giữ thăng bằng
    p.group.rotation.z = Math.sin(t * 3) * 0.08;
  } },
  dien_thoai: { duration: Infinity, pose: (p, t) => ACTIONS.phone.pose(p, t) },
  quet_nha: { duration: Infinity, pose: (p, t) => {
    p.leftArm.rotation.x = p.rightArm.rotation.x = -0.8;
    p.leftArm.rotation.z = Math.sin(t * 5) * 0.6; p.rightArm.rotation.z = Math.sin(t * 5) * 0.6;
    p.group.rotation.x = 0.15;
  } },
  chay_xe: { duration: Infinity, pose: (p, t) => {
    p.leftLeg.rotation.x = p.rightLeg.rotation.x = -1.3;
    p.group.position.y = 0.5 + Math.sin(t * 20) * 0.03;                   // xe rung
    p.leftArm.rotation.x = p.rightArm.rotation.x = -1.4;
  } },
  tang_qua: { duration: Infinity, pose: (p, t) => {
    p.leftArm.rotation.x = p.rightArm.rotation.x = -1.3;
    p.group.position.y = Math.abs(Math.sin(t * 3)) * 0.1;
  } },
  om_ba_ma: { duration: Infinity, pose: (p, t) => ACTIONS.gia_dinh.pose(p, t) },
  ngu: { duration: Infinity, pose: (p) => ACTIONS.lying.pose(p) },
  long_den: { duration: Infinity, pose: (p, t) => {
    p.rightArm.rotation.x = -2.9; p.group.rotation.y += Math.sin(t * 2) * 0.01;
    p.leftLeg.rotation.x = Math.sin(t * 4) * 0.3; p.rightLeg.rotation.x = -Math.sin(t * 4) * 0.3;
  } },
  nhay: { duration: Infinity, pose: (p, t) => {
    p.leftArm.rotation.x = -1.6 - Math.sin(t * 8) * 1.1; p.rightArm.rotation.x = -1.6 + Math.sin(t * 8) * 1.1;
    p.group.position.y = Math.abs(Math.sin(t * 8)) * 0.25;
    p.group.rotation.y += 0.04;
  } },
  chay_thi: { duration: Infinity, pose: (p, t) => {
    p.leftLeg.rotation.x = Math.sin(t * 16) * 0.9; p.rightLeg.rotation.x = -Math.sin(t * 16) * 0.9;
    p.leftArm.rotation.x = -Math.sin(t * 16) * 0.9; p.rightArm.rotation.x = Math.sin(t * 16) * 0.9;
    p.group.position.y = Math.abs(Math.sin(t * 16)) * 0.12; p.group.rotation.x = 0.15;
  } },
  chup_anh: { duration: Infinity, pose: (p) => {
    p.leftArm.rotation.x = p.rightArm.rotation.x = -2.1;
    p.leftArm.rotation.z = 0.3; p.rightArm.rotation.z = -0.3;
  } },
  di_bo: { duration: Infinity, pose: (p, t) => {
    p.leftLeg.rotation.x = Math.sin(t * 5) * 0.4; p.rightLeg.rotation.x = -Math.sin(t * 5) * 0.4;
    p.leftArm.rotation.x = -Math.sin(t * 5) * 0.3; p.rightArm.rotation.x = Math.sin(t * 5) * 0.3;
  } },
  kham: { duration: Infinity, pose: (p, t) => {
    p.group.position.y = Math.sin(t * 2) * 0.02;                          // đứng thở đều cho bác sĩ khám
    p.leftArm.rotation.z = -0.2; p.rightArm.rotation.z = 0.2;
  } },
  // ôm tay đau (đứt tay, bỏng)
  dau_tay: { duration: Infinity, pose: (p, t) => {
    p.leftArm.rotation.x = -1.3; p.rightArm.rotation.x = -1.2; p.rightArm.rotation.z = -0.6;
    p.group.rotation.x = 0.25; p.group.rotation.z = Math.sin(t * 9) * 0.05;
  } },
  // nằm giường bệnh / giường ở nhà
  lying: { duration: Infinity, pose: (p) => {
    p.group.rotation.x = -Math.PI / 2;
    p.group.position.y = 0.95;
    p.leftArm.rotation.x = p.rightArm.rotation.x = 0;
  } },
};

/** Cho một nhân vật (mặc định là người chơi) diễn một động tác. onEnd chạy khi động tác có thời lượng kết thúc */
function playAction(name, { onEnd = null, person = null } = {}) {
  resetPose(person || world.hero);
  world.action = { name, time: 0, person, onEnd };
  if (name === "lying") showBed(); else hideBed();
}

function stopAction() {
  if (!world.action) return;
  resetPose(world.action.person || world.hero);
  world.action = null;
  hideBed();
}

/** Động tác đang khóa di chuyển (mọi động tác của người chơi đều khóa) */
const actionLocksMovement = () => !!world.cutscene || (!!world.action && !world.action.person);

function resetPose(p) {
  if (!p) return;
  p.group.rotation.x = p.group.rotation.z = 0;
  p.group.position.y = 0;
  [p.leftArm, p.rightArm, p.leftLeg, p.rightLeg].forEach((limb) => limb.rotation.set(0, 0, 0));
}

/** Gọi mỗi khung hình, sau khi tính di chuyển */
function updateAction(dt) {
  const action = world.action;
  if (!action) return;
  const p = action.person || world.hero;
  const def = ACTIONS[action.name];
  action.time += dt * (world.slowmo > 0 ? 0.35 : 1);      // chậm hình lúc té
  def.pose(p, action.time);
  if (action.time >= def.duration) {
    const onEnd = action.onEnd;
    stopAction();
    if (onEnd) onEnd();
  }
}

/** Giường đặt dưới người chơi khi nằm (bệnh viện hoặc ở nhà) */
function showBed() {
  if (!world.bed) {
    const { T, scene } = world;
    const bed = new T.Group();
    world.kit.box(1.4, 0.5, 2.6, 0xe8eef2, 0, 0.45, 0, false, bed);   // giường
    world.kit.box(1.2, 0.2, 0.6, 0xffffff, 0, 0.8, -0.95, false, bed); // gối
    world.kit.box(1.3, 0.12, 1.5, 0x60a5fa, 0, 0.76, 0.45, false, bed); // chăn
    scene.add(bed);
    world.bed = bed;
  }
  // nằm xuống thì đầu nằm về phía -z của nhân vật, nên giường đặt lệch về phía đó, gối ở đầu giường
  const yaw = world.yaw + Math.PI;                 // quay người theo hướng camera đang nhìn
  world.hero.group.rotation.y = yaw;
  world.bed.visible = true;
  world.bed.rotation.y = yaw;
  world.bed.position.set(world.position.x - Math.sin(yaw) * 1.3, 0, world.position.z - Math.cos(yaw) * 1.3);
}

function hideBed() {
  if (world.bed) world.bed.visible = false;
}

/** Diễn biến cố: tai nạn thì té, bệnh thì ôm bụng, ba ốm thì nghe điện thoại, con ốm thì bé té */
function actEvent(event) {
  if (event.patient === "child") return playAction("fall", { person: world.kid });
  if (event.patient === "parent") return playAction("phone");
  playAction(event.type === "tai_nan" ? "fall" : "sick");
}
