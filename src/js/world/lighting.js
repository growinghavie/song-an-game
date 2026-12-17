// Ánh sáng, bầu trời, bóng đổ và mức chất lượng đồ họa của thế giới 3D

/** Màu trời theo thời tiết: đỉnh trời, đường chân trời (cũng là màu sương mù), nắng */
const SKY_PRESETS = {
  clear: { top: 0x3f8fd8, horizon: 0xcde8f4, sun: 0xfff0d2, sunIntensity: 0.8, hemi: 0.6 },
  rainy: { top: 0x55636c, horizon: 0x9fadb5, sun: 0xc9d3dc, sunIntensity: 0.35, hemi: 0.75 },
  sunset: { top: 0x5b6fc0, horizon: 0xffc08a, sun: 0xffb27a, sunIntensity: 0.85, hemi: 0.6 },
  night: { top: 0x050b1f, horizon: 0x1b2850, sun: 0x8fa8ff, sunIntensity: 0.12, hemi: 0.28 },   // làm thâu đêm
};

/** Hai mức đồ họa. Máy yếu tự hạ xuống "low" nếu khung hình bị giật */
const QUALITY = {
  high: { renderScale: 0.6, shadows: true, shadowMapSize: 1024 },
  medium: { renderScale: 0.55, shadows: true, shadowMapSize: 512 },   // mặc định trên điện thoại
  low: { renderScale: 0.45, shadows: false, shadowMapSize: 512 },
};

const SUN_OFFSET = [18, 30, 10];   // hướng nắng so với người chơi
const SHADOW_RANGE = 24;           // bóng đổ được vẽ trong bán kính này quanh người chơi

const SKY_VERTEX = `
  varying vec3 vDirection;
  void main() {
    vDirection = normalize(position);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }`;
const SKY_FRAGMENT = `
  uniform vec3 topColor;
  uniform vec3 horizonColor;
  varying vec3 vDirection;
  void main() {
    float h = max(vDirection.y, 0.0);
    gl_FragColor = vec4(mix(horizonColor, topColor, pow(h, 0.6)), 1.0);
  }`;

/** Tạo trời, nắng, ánh sáng môi trường. Trả về các đối tượng để cập nhật về sau */
function setupLighting(T, scene, renderer) {
  renderer.shadowMap.type = T.PCFShadowMap;

  // vòm trời: một quả cầu lớn tô màu chuyển từ chân trời lên đỉnh, luôn đi theo camera
  const skyDome = new T.Mesh(
    new T.SphereGeometry(180, 24, 12),
    new T.ShaderMaterial({
      uniforms: { topColor: { value: new T.Color() }, horizonColor: { value: new T.Color() } },
      vertexShader: SKY_VERTEX, fragmentShader: SKY_FRAGMENT,
      side: T.BackSide, depthWrite: false, fog: false,
    }),
  );
  skyDome.renderOrder = -1;
  scene.add(skyDome);

  const hemi = new T.HemisphereLight(0xffffff, 0xc2b49a, 0.62);
  scene.add(hemi);

  const sun = new T.DirectionalLight(0xffffff, 0.95);
  sun.shadow.camera.left = sun.shadow.camera.bottom = -SHADOW_RANGE;
  sun.shadow.camera.right = sun.shadow.camera.top = SHADOW_RANGE;
  sun.shadow.camera.near = 1;
  sun.shadow.camera.far = 90;
  sun.shadow.bias = -0.0015;
  sun.shadow.normalBias = 0.08;
  scene.add(sun, sun.target);

  scene.fog = new T.Fog(0xcde8f4, 30, 115);
  return { skyDome, hemi, sun };
}

/** Đổi màu trời, sương mù và nắng theo thời tiết của tháng */
function applySkyPreset(name) {
  const preset = SKY_PRESETS[name];
  const { skyDome, hemi, sun } = world.lighting;
  skyDome.material.uniforms.topColor.value.setHex(preset.top);
  skyDome.material.uniforms.horizonColor.value.setHex(preset.horizon);
  world.scene.fog.color.setHex(preset.horizon);
  world.scene.background = new world.T.Color(preset.horizon);
  sun.color.setHex(preset.sun);
  sun.intensity = preset.sunIntensity;
  hemi.intensity = preset.hemi;
}

/**
 * Mọi khối đều nhận bóng. Khối đổ bóng thì trừ:
 * - mặt phẳng (nền, sàn)
 * - tấm lớn nằm trên cao (trần, tầng trên, mái): nếu để chúng đổ bóng thì trong phòng tối om,
 *   bỏ đi thì nắng rọi vào phòng như nhà búp bê, nhìn sáng và rõ hơn
 */
function applyShadows(object) {
  const bounds = new world.T.Box3();
  object.updateMatrixWorld(true);
  object.traverse((child) => {
    if (!child.isMesh || child === world.lighting?.skyDome) return;
    child.receiveShadow = true;
    if (child.geometry.type === "PlaneGeometry" || child.material.transparent) return (child.castShadow = false); // sàn, kính
    bounds.setFromObject(child);
    const isHighSlab = bounds.min.y > 2.6 && Math.max(bounds.max.x - bounds.min.x, bounds.max.z - bounds.min.z) > 4;
    child.castShadow = !isHighSlab;
    if (isHighSlab) {
      const center = bounds.getCenter(new world.T.Vector3());
      const radius = Math.max(bounds.max.x - bounds.min.x, bounds.max.z - bounds.min.z) / 2;
      world.highSlabs.push({ mesh: child, center, radius });
    }
  });
}

/** Nắng và vòm trời đi theo người chơi, để bóng đổ luôn sắc nét quanh nhân vật */
function updateLighting() {
  const { sun, skyDome } = world.lighting;
  const p = world.position;
  sun.position.set(p.x + SUN_OFFSET[0], SUN_OFFSET[1], p.z + SUN_OFFSET[2]);
  sun.target.position.set(p.x, 0, p.z);
  skyDome.position.copy(world.camera.position);
}

/** Áp dụng một mức đồ họa */
function setQuality(level) {
  const quality = QUALITY[level];
  const { renderer, scene, lighting } = world;
  world.quality = level;
  renderer.shadowMap.enabled = quality.shadows;
  lighting.sun.castShadow = quality.shadows;
  if (quality.shadows) {
    lighting.sun.shadow.mapSize.set(quality.shadowMapSize, quality.shadowMapSize);
    if (lighting.sun.shadow.map) { lighting.sun.shadow.map.dispose(); lighting.sun.shadow.map = null; }
  }
  // bật tắt bóng đổ thì vật liệu phải biên dịch lại
  scene.traverse((child) => { if (child.material) child.material.needsUpdate = true; });
  resizeWorld();
}

/** Đo tốc độ khung hình 3 giây đầu; dưới 28 khung/giây thì hạ xuống mức "low" */
const fpsProbe = { time: 0, frames: 0, done: false };
function watchPerformance(dt) {
  if (fpsProbe.done || world.quality === "low") return;
  fpsProbe.time += dt;
  fpsProbe.frames++;
  if (fpsProbe.time < 3) return;
  fpsProbe.done = true;
  if (fpsProbe.frames / fpsProbe.time < 28) setQuality("low");
}

/** Mức đồ họa lúc mở game: điện thoại bắt đầu ở "medium" */
function initialQuality() {
  const forced = new URLSearchParams(location.search).get("quality"); // ?quality=low|medium|high để ép mức
  if (QUALITY[forced]) {
    fpsProbe.done = true;
    return forced;
  }
  return isTouchDevice() ? "medium" : "high";
}
