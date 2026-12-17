// Bấm "Tự đi tới": nhân vật tự chạy trên bản đồ tới nơi (tìm đường A* trên lưới 0,5m, né tường),
// camera xoay theo hướng chạy. Tới nơi thì checkGoal báo "Đã tới…" như khi tự đi bằng joystick.

const PATH_CELL = 0.5;
const PATH_BOUNDS = { x0: -74, x1: 46, z0: -38, z1: 38 };
const AUTO_WALK_MIN_SPEED = 9;       // m/s, nhanh như chạy
const AUTO_WALK_MAX_SECONDS = 6;     // đường dài thì chạy nhanh hơn để không chờ quá lâu

let pathGrid = null;                 // Uint8Array: 1 = vướng

function buildPathGrid() {
  const cols = Math.ceil((PATH_BOUNDS.x1 - PATH_BOUNDS.x0) / PATH_CELL);
  const rows = Math.ceil((PATH_BOUNDS.z1 - PATH_BOUNDS.z0) / PATH_CELL);
  const grid = new Uint8Array(cols * rows);
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const [x, z] = cellCenter(c, r);
    grid[r * cols + c] = isBlocked(x, z) ? 1 : 0;
  }
  pathGrid = { cols, rows, grid };
}

const cellCenter = (c, r) => [PATH_BOUNDS.x0 + (c + 0.5) * PATH_CELL, PATH_BOUNDS.z0 + (r + 0.5) * PATH_CELL];
const cellOf = (x, z) => [Math.floor((x - PATH_BOUNDS.x0) / PATH_CELL), Math.floor((z - PATH_BOUNDS.z0) / PATH_CELL)];

/** Ô trống gần nhất (điểm đứng có khi nằm sát tường) */
function nearestFree(c, r) {
  const { cols, rows, grid } = pathGrid;
  for (let radius = 0; radius < 8; radius++)
    for (let dr = -radius; dr <= radius; dr++) for (let dc = -radius; dc <= radius; dc++) {
      const cc = c + dc, rr = r + dr;
      if (cc >= 0 && rr >= 0 && cc < cols && rr < rows && !grid[rr * cols + cc]) return [cc, rr];
    }
  return null;
}

/** A* 8 hướng, trả về danh sách điểm [x, z] hoặc null */
function findPath(fromX, fromZ, toX, toZ) {
  if (!pathGrid) buildPathGrid();
  const { cols, rows, grid } = pathGrid;
  const start = nearestFree(...cellOf(fromX, fromZ)), goal = nearestFree(...cellOf(toX, toZ));
  if (!start || !goal) return null;
  const startId = start[1] * cols + start[0], goalId = goal[1] * cols + goal[0];
  const g = new Float32Array(cols * rows).fill(Infinity);
  const came = new Int32Array(cols * rows).fill(-1);
  const closed = new Uint8Array(cols * rows);
  const heap = [];                                   // [f, id], heap nhị phân
  const push = (f, id) => {
    heap.push([f, id]);
    for (let i = heap.length - 1; i > 0;) { const p = (i - 1) >> 1; if (heap[p][0] <= heap[i][0]) break; [heap[p], heap[i]] = [heap[i], heap[p]]; i = p; }
  };
  const pop = () => {
    const top = heap[0], last = heap.pop();
    if (heap.length) {
      heap[0] = last;
      for (let i = 0; ;) {
        const l = 2 * i + 1, r = l + 1; let m = i;
        if (l < heap.length && heap[l][0] < heap[m][0]) m = l;
        if (r < heap.length && heap[r][0] < heap[m][0]) m = r;
        if (m === i) break; [heap[m], heap[i]] = [heap[i], heap[m]]; i = m;
      }
    }
    return top;
  };
  const h = (id) => Math.hypot(id % cols - goal[0], Math.floor(id / cols) - goal[1]);
  g[startId] = 0; push(h(startId), startId);
  const DIRS = [[1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1], [1, 1, 1.414], [1, -1, 1.414], [-1, 1, 1.414], [-1, -1, 1.414]];
  while (heap.length) {
    const [, id] = pop();
    if (id === goalId) break;
    if (closed[id]) continue;
    closed[id] = 1;
    const c = id % cols, r = Math.floor(id / cols);
    for (const [dc, dr, cost] of DIRS) {
      const cc = c + dc, rr = r + dr;
      if (cc < 0 || rr < 0 || cc >= cols || rr >= rows) continue;
      const nid = rr * cols + cc;
      if (grid[nid] || closed[nid]) continue;
      if (dc && dr && (grid[r * cols + cc] || grid[rr * cols + c])) continue;   // không cắt góc tường
      const ng = g[id] + cost;
      if (ng < g[nid]) { g[nid] = ng; came[nid] = id; push(ng + h(nid), nid); }
    }
  }
  if (came[goalId] < 0 && goalId !== startId) return null;
  const cells = [];
  for (let id = goalId; id !== -1; id = came[id]) cells.push(id);
  cells.reverse();
  const points = cells.map((id) => cellCenter(id % cols, Math.floor(id / cols)));
  points.push([toX, toZ]);
  return smoothPath(points);
}

/** Bỏ bớt điểm thừa: nối thẳng nếu giữa hai điểm không vướng gì */
function smoothPath(points) {
  const clear = (a, b) => {
    const steps = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.25);
    for (let i = 1; i < steps; i++) if (isBlocked(a[0] + (b[0] - a[0]) * i / steps, a[1] + (b[1] - a[1]) * i / steps)) return false;
    return true;
  };
  const out = [points[0]];
  let i = 0;
  while (i < points.length - 1) {
    let j = points.length - 1;
    while (j > i + 1 && !clear(points[i], points[j])) j--;
    out.push(points[j]);
    i = j;
  }
  return out;
}

/** Bắt đầu tự chạy tới điểm đứng của khu */
function startAutoWalk(zone) {
  const [x, z] = ZONES[zone].stand;
  const path = findPath(world.position.x, world.position.z, x, z);
  if (!path) return false;
  let length = 0;
  for (let i = 1; i < path.length; i++) length += Math.hypot(path[i][0] - path[i - 1][0], path[i][1] - path[i - 1][1]);
  world.autoWalk = { path, index: 1, speed: Math.max(AUTO_WALK_MIN_SPEED, length / AUTO_WALK_MAX_SECONDS), finalYaw: ZONES[zone].yaw };
  return true;
}

function stopAutoWalk() { world.autoWalk = null; }

/** Gọi trong moveHero: trả về true nếu đang tự chạy (đã tự di chuyển nhân vật) */
function stepAutoWalk(dt) {
  const walk = world.autoWalk;
  if (!walk) return false;
  let budget = walk.speed * dt, dx = 0, dz = 0;
  while (budget > 0 && walk.index < walk.path.length) {
    const [tx, tz] = walk.path[walk.index];
    const ex = tx - world.position.x, ez = tz - world.position.z;
    const distance = Math.hypot(ex, ez);
    if (distance <= budget) {
      world.position.x = tx; world.position.z = tz; budget -= distance; walk.index++;
      dx = ex; dz = ez;
    } else {
      world.position.x += (ex / distance) * budget; world.position.z += (ez / distance) * budget;
      dx = ex; dz = ez; budget = 0;
    }
  }
  if (dx || dz) {
    world.hero.group.rotation.y = Math.atan2(dx, dz);
    // camera xoay dần ra sau lưng nhân vật theo hướng chạy
    const targetYaw = Math.atan2(-dx, -dz);
    let diff = targetYaw - world.yaw;
    diff = Math.atan2(Math.sin(diff), Math.cos(diff));
    world.yaw += diff * Math.min(1, dt * 3);
  }
  if (walk.index >= walk.path.length) {
    world.yaw = walk.finalYaw;
    world.autoWalk = null;
  }
  return true;
}
