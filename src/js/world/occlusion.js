// Khi nhìn toàn cảnh, tường hay biển hiệu nằm giữa camera và nhân vật sẽ được ẩn tạm,
// để lúc nào cũng thấy nhân vật diễn. Dùng hình cầu bao quanh từng khối nên rất nhẹ (không bắn tia).

const OCCLUSION_INTERVAL = 0.2;   // giây giữa hai lần kiểm tra
let occluders = [];               // { mesh, center, radius }
let hiddenByOcclusion = new Set();
let occlusionTimer = 0;

/** Gom các khối có thể che: cao quá 1m, không phải nền, không phải người, không phải trời */
function initOccluders() {
  const sphere = new world.T.Sphere();
  const bounds = new world.T.Box3();
  occluders = [];
  const slabs = new Set(world.highSlabs.map((s) => s.mesh));   // trần, mái do updateCutaway lo
  world.scene.updateMatrixWorld(true);
  world.scene.traverse((child) => {
    if (!child.isMesh || child === world.lighting.skyDome || slabs.has(child)) return;
    addOccluder(child, sphere, bounds);
  });
}

function addOccluder(child, sphere, bounds) {
  if (child.geometry.type === "PlaneGeometry" && child.position.y < 0.2) return; // mặt đất, sàn
  bounds.setFromObject(child);
  if (bounds.max.y < 1.2) return;                                                  // đồ thấp không che
  bounds.getBoundingSphere(sphere);
  if (sphere.radius > 30) return;                                                  // nền lớn
  occluders.push({ mesh: child, center: sphere.center.clone(), radius: sphere.radius });
}

/** Đồ dựng sau khi thế giới đã có (biển công ty) */
function registerOccluder(object) {
  const sphere = new world.T.Sphere();
  const bounds = new world.T.Box3();
  object.updateMatrixWorld(true);
  object.traverse((child) => { if (child.isMesh) addOccluder(child, sphere, bounds); });
}

function unregisterOccluder(object) {
  const meshes = new Set();
  object.traverse((child) => meshes.add(child));
  occluders = occluders.filter((o) => !meshes.has(o.mesh));
}

/** Khoảng cách từ điểm p tới đoạn thẳng a-b */
function distanceToSegment(p, a, b) {
  const abx = b.x - a.x, aby = b.y - a.y, abz = b.z - a.z;
  const t = Math.max(0, Math.min(1, ((p.x - a.x) * abx + (p.y - a.y) * aby + (p.z - a.z) * abz) / (abx * abx + aby * aby + abz * abz)));
  return Math.hypot(p.x - (a.x + abx * t), p.y - (a.y + aby * t), p.z - (a.z + abz * t));
}

function updateOcclusion(dt) {
  occlusionTimer -= dt;
  if (occlusionTimer > 0) return;
  occlusionTimer = OCCLUSION_INTERVAL;
  const nowHidden = new Set();
  if (!world.firstPerson && !world.preview) {
    const cam = world.camera.position;
    const head = { x: world.position.x, y: 1.4, z: world.position.z };
    for (const o of occluders) {
      // chỉ xét khối nằm giữa camera và nhân vật, không xét khối nhân vật đang đứng trong
      const toHero = Math.hypot(o.center.x - head.x, o.center.z - head.z);
      if (toHero < 1.5) continue;
      if (distanceToSegment(o.center, cam, head) < o.radius * 0.85) nowHidden.add(o.mesh);
    }
  }
  hiddenByOcclusion.forEach((mesh) => { if (!nowHidden.has(mesh)) mesh.visible = true; });
  nowHidden.forEach((mesh) => (mesh.visible = false));
  hiddenByOcclusion = nowHidden;
}
