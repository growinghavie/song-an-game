// Cảnh diễn: sau khi chọn, nhân vật làm đúng hành động của lựa chọn (đồ vật tự hiện ra),
// rồi biến cố bắt buộc ập tới với hiệu ứng (fx.js). Chạm màn hình để tua nhanh.
//
// Một cảnh = danh sách bước { anim | fx | night, duration }. Dữ liệu lấy từ JSON:
//   lựa chọn: "anim": ["khoi_dong", "leo_thang"], "night": true
//   biến cố: "fx": "te_dung" (không ghi thì tự chọn theo loại biến cố)

/** Thời lượng mặc định mỗi động tác (giây) */
const ANIM_SECONDS = 2.4;
const FX_SECONDS = 2;
const NIGHT_SECONDS = 1.4;
const CUTSCENE_ZOOM = 7;

/** Đồ vật cho từng động tác. Trả về một Group đặt trước mặt nhân vật, hoặc gắn vào tay (held) */
const ANIM_PROPS = {
  leo_thang: (k) => {
    const g = new k.T.Group();
    [-0.4, 0.4].forEach((x) => k.box(0.1, 3, 0.1, 0xc9a26b, x, 1.5, 0, false, g));
    for (let y = 0.4; y < 3; y += 0.45) k.box(0.8, 0.07, 0.1, 0xc9a26b, 0, y, 0, false, g);
    k.box(1.6, 0.12, 1.6, 0xdddddd, 0, 3.9, -0.2, false, g);              // cánh quạt trần
    return { group: g, forward: 0.55 };
  },
  go_laptop: (k) => {
    const g = new k.T.Group();
    k.box(1.3, 0.08, 0.7, 0x8b5e3c, 0, 0.8, 0, false, g);
    [-0.55, 0.55].forEach((x) => k.box(0.08, 0.8, 0.6, 0x6b4a2e, x, 0.4, 0, false, g));
    k.box(0.6, 0.04, 0.4, 0x333333, 0, 0.86, 0.05, false, g);
    k.box(0.6, 0.4, 0.04, 0x9fe3ff, 0, 1.08, -0.15, false, g);              // màn hình sáng
    k.box(0.12, 0.16, 0.12, 0xffffff, 0.45, 0.92, 0.1, false, g);           // ly cà phê
    return { group: g, forward: 0.75 };
  },
  an_uong: (k) => {
    const g = new k.T.Group();
    k.box(1.3, 0.08, 0.9, 0xffffff, 0, 0.8, 0, false, g);
    [-0.55, 0.55].forEach((x) => k.box(0.08, 0.8, 0.8, 0xbbbbbb, x, 0.4, 0, false, g));
    k.cyl(0.32, 0.28, 0.3, 0xd62828, 0, 1, 0, 12, g);                      // nồi lẩu cay
    k.cyl(0.3, 0.3, 0.02, 0xff7b00, 0, 1.16, 0, 12, g);
    return { group: g, forward: 0.75 };
  },
  goi_qua: (k) => {
    const g = new k.T.Group();
    k.box(1.3, 0.08, 0.8, 0x8b5e3c, 0, 0.8, 0, false, g);
    [-0.55, 0.55].forEach((x) => k.box(0.08, 0.8, 0.7, 0x6b4a2e, x, 0.4, 0, false, g));
    [[-0.35, 0xf472b6], [0.05, 0xffd23f], [0.4, 0x60a5fa]].forEach(([x, c]) => {
      k.box(0.3, 0.25, 0.3, c, x, 0.97, 0, false, g);
      k.box(0.05, 0.27, 0.32, 0xffffff, x, 0.97, 0, false, g);
    });
    return { group: g, forward: 0.75 };
  },
  ngoi_phao: (k) => {
    const g = new k.T.Group();
    const boat = k.cyl(0.35, 0.35, 3, 0xffd23f, 0, 0.35, 0, 10, g);
    boat.rotation.x = Math.PI / 2;
    k.cyl(2.4, 2.4, 0.04, 0x3aa0d8, 0, 0.05, 0, 18, g);                     // mặt nước
    return { group: g, forward: 0 };
  },
  lan: (k) => {
    const g = new k.T.Group();
    k.cyl(2.6, 2.6, 0.04, 0x3aa0d8, 0, 0.3, 0, 18, g);
    return { group: g, forward: 0 };
  },
  xay_cat: (k) => {
    const g = new k.T.Group();
    k.cyl(0.5, 0.7, 0.5, 0xe9cf8f, 0, 0.25, 0, 8, g);
    k.cyl(0, 0.35, 0.5, 0xe9cf8f, 0, 0.75, 0, 8, g);
    [-0.5, 0.5].forEach((x) => k.cyl(0.18, 0.2, 0.6, 0xe9cf8f, x, 0.3, 0, 6, g));
    return { group: g, forward: 0.9 };
  },
  lap_ke: (k) => {
    const g = new k.T.Group();
    [-0.6, 0.6].forEach((x) => k.box(0.08, 1.8, 0.08, 0x999999, x, 0.9, 0, false, g));
    [0.3, 0.9, 1.5].forEach((y) => k.box(1.3, 0.05, 0.5, 0xbbbbbb, 0, y, 0, false, g));
    k.box(0.5, 0.35, 0.4, 0xc9a26b, 0.8, 0.18, 0.5, false, g);              // hộp carton
    return { group: g, forward: 0.8 };
  },
  loi_nuoc: (k) => {
    const g = new k.T.Group();
    const water = k.cyl(3, 3, 0.5, 0x5aa9d6, 0, 0.25, 0, 18, g);
    water.material = new k.T.MeshLambertMaterial({ color: 0x5aa9d6, transparent: true, opacity: 0.55 });
    return { group: g, forward: 0 };
  },
  quet_nha: (k) => ({ group: held(k, () => {
    const g = new k.T.Group();
    k.box(0.06, 1.6, 0.06, 0x8b5e3c, 0, 0.2, 0.45, false, g);
    k.box(0.4, 0.2, 0.1, 0xd9b26f, 0, -0.6, 0.55, false, g);
    return g;
  }), held: true }),
  chay_xe: (k) => {
    const g = new k.T.Group();
    k.box(0.35, 0.45, 1.5, 0xd94f3d, 0, 0.55, 0, false, g);
    k.box(0.4, 0.15, 0.6, 0x222222, 0, 0.85, -0.2, false, g);
    k.box(0.7, 0.08, 0.1, 0x333333, 0, 1.25, 0.62, false, g);
    [-0.55, 0.6].forEach((z) => (k.cyl(0.3, 0.3, 0.15, 0x1a1a1a, 0, 0.3, z, 10, g).rotation.z = Math.PI / 2));
    return { group: g, forward: 0 };
  },
  tang_qua: (k) => ({ group: held(k, () => {
    const g = new k.T.Group();
    k.box(0.45, 0.4, 0.4, 0xd62828, 0, 1.3, 0.55, false, g);
    k.box(0.08, 0.42, 0.42, 0xffd23f, 0, 1.3, 0.55, false, g);
    return g;
  }), held: true }),
  long_den: (k) => ({ group: held(k, () => {
    const g = new k.T.Group();
    const a = k.box(0.5, 0.5, 0.1, 0xff3b30, 0.35, 2.7, 0.1, false, g);
    a.rotation.z = Math.PI / 4;
    k.box(0.45, 0.45, 0.11, 0xffd23f, 0.35, 2.7, 0.1, false, g);
    return g;
  }), held: true }),
  dien_thoai: (k) => ({ group: held(k, () => {
    const g = new k.T.Group();
    k.box(0.12, 0.25, 0.05, 0x111111, 0.4, 2.05, 0.15, false, g);
    return g;
  }), held: true }),
  chup_anh: (k) => ({ group: held(k, () => {
    const g = new k.T.Group();
    k.box(0.3, 0.18, 0.04, 0x111111, 0, 2.05, 0.7, false, g);
    return g;
  }), held: true }),
  nhay: (k) => {
    const g = new k.T.Group();
    k.box(0.6, 1, 0.5, 0x222222, 1.4, 0.5, 0.5, false, g);                 // loa
    k.cyl(0.18, 0.18, 0.06, 0x555555, 1.4, 0.7, 0.76, 10, g).rotation.x = Math.PI / 2;
    return { group: g, forward: 0 };
  },
  kham: (k) => {
    const doctor = createPerson(k.T, k.mat, { g: "nam", age: 45, shirt: 0xffffff, pants: 0x9fb7c9 });
    doctor.group.rotation.y = Math.PI;                                       // quay mặt về phía nhân vật
    doctor.leftArm.rotation.x = -1.2;
    k.box(0.3, 0.4, 0.04, 0x7ab8e8, 0.25, 1.3, 0.45, false, doctor.group); // bảng khám
    return { group: doctor.group, forward: 1.4 };
  },
};

/** Đồ vật cầm tay: gắn vào nhân vật để đi theo động tác */
function held(k, build) {
  const g = build();
  world.hero.group.add(g);
  return g;
}

/** Hiệu ứng biến cố: lấy từ JSON, không có thì đoán theo loại biến cố */
function fxForEvent(event) {
  if (event.fx) return event.fx;
  if (event.patient === "child") return "be_te";
  if (event.patient === "parent") return "goi_tu_que";
  if (event.type === "hiem_ngheo") return "tin_du";
  const id = event.id;
  if (/dao|dut|vat_nhon|bong|ong_dot|sua/.test(id)) return "dut_tay";
  if (/ngat|kiet_suc|say_nang/.test(id)) return "ngat";
  if (/sot|phoi|phe_quan|viem_ket|tay_chan/.test(id)) return "sot";
  if (event.type === "tai_nan") return "te_dung";
  return "om_bung";
}

// ---------- chạy cảnh diễn ----------
let activeProps = [];

function clearProps() {
  activeProps.forEach((g) => g.parent && g.parent.remove(g));
  activeProps = [];
}

/** Dựng cảnh từ lựa chọn và biến cố của tháng */
function cutsceneForChoice(choice, event) {
  const steps = [];
  if (choice.night) steps.push({ night: true, duration: NIGHT_SECONDS });
  (choice.anim || [choice.pillar]).forEach((anim) => steps.push({ anim, duration: ANIM_SECONDS }));
  // biến cố bốc ngẫu nhiên không phải hậu quả trực tiếp của lựa chọn: chen một câu chuyển cảnh
  steps.push({ fx: fxForEvent(event), event, duration: FX_SECONDS });
  return steps;
}

/** Chạy cảnh diễn; onDone gọi khi hết cảnh hoặc khi người chơi chạm để tua */
function runCutscene(steps, onDone) {
  world.cutscene = { steps, index: -1, time: 0, onDone, zoomBefore: world.zoom };
  world.zoom = CUTSCENE_ZOOM;                      // lại gần nhân vật cho rõ động tác
  resizeWorld();
  document.body.classList.add("in-cutscene");
  nextCutsceneStep();
}

function nextCutsceneStep() {
  const scene = world.cutscene;
  clearProps();
  scene.index++;
  scene.time = 0;
  const step = scene.steps[scene.index];
  if (!step) return finishCutscene();
  if (step.night) {
    setNight(true);
  } else if (step.caption) {
    stopAction();
    fxLayerAdd(`<div class="fx-caption">${escapeHtml(step.caption)}</div>`);
  } else if (step.anim) {
    const build = ANIM_PROPS[step.anim];
    if (build) placeProp(build(world.kit));
    if (step.anim === "ngu") playAction("lying");
    else playAction(ACTIONS[step.anim] ? step.anim : "cheer");
  } else if (step.fx) {
    playFx(step.fx, step.event);
  }
}

function placeProp(prop) {
  if (!prop) return;
  if (!prop.held) {
    const yaw = world.hero.group.rotation.y;
    prop.group.position.set(world.position.x + Math.sin(yaw) * prop.forward, 0, world.position.z + Math.cos(yaw) * prop.forward);
    prop.group.rotation.y = yaw;
    world.scene.add(prop.group);
  }
  activeProps.push(prop.group);
}

/** Gọi mỗi khung hình */
function updateCutscene(dt) {
  const scene = world.cutscene;
  if (!scene) return;
  scene.time += dt;
  if (scene.time >= scene.steps[scene.index].duration) nextCutsceneStep();
}

/** Tua nhanh: bỏ qua các bước còn lại nhưng vẫn diễn hiệu ứng biến cố cuối (không thì người chơi không biết chuyện gì xảy ra) */
function skipCutscene() {
  const scene = world.cutscene;
  if (!scene) return;
  const fxIndex = scene.steps.findIndex((s) => s.fx);
  if (scene.index < fxIndex) {
    scene.index = fxIndex - 1;
    nextCutsceneStep();
  } else {
    finishCutscene();
  }
}

function finishCutscene() {
  const scene = world.cutscene;
  clearProps();
  world.cutscene = null;
  if (scene) world.zoom = scene.zoomBefore;
  resizeWorld();
  document.body.classList.remove("in-cutscene");
  if (scene && scene.onDone) scene.onDone();
}
