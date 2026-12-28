// Four grid cells per world unit, with clearance for shoulders
const W = 137,
  N = W * 137,
  blocked = new Uint8Array(N);
const X = (i) => (i % W) / 4 - 17,
  Z = (i) => ((i / W) | 0) / 4 - 16;
const furnishings = new Uint8Array(N);
export function updateFurnishings(rectangles) {
  furnishings.fill(0);
  for (const rect of rectangles) obstacle(...rect, furnishings);
}
export function obstacle(x, z, w, d, grid = blocked) {
  for (let i = 0; i < N; i++)
    if (Math.abs(X(i) - x) < w / 2 + 0.32 && Math.abs(Z(i) - z) < d / 2 + 0.32)
      grid[i] = 1;
}
for (let i = 0; i < N; i++)
  if (
    Math.abs(X(i)) > 16.5 ||
    Z(i) > 17.5 ||
    Z(i) < (X(i) < -5.25 ? -15.5 : -10.5)
  )
    blocked[i] = 1;
let left = 0,
  right = 0;
export function setTerrace(min, max) {
  left = min;
  right = max;
}
export function onTerrace(x, z) {
  return x >= left + 0.4 && x <= right - 0.4 && z <= 17.5;
}
export const officeGrid = { blocked, seats: new Map() };
let active = officeGrid;
export function useGrid(grid) {
  active = grid;
}
export function createGrid([left, right, back, front], rectangles, chairs) {
  const grid = { blocked: new Uint8Array(N), seats: new Map() };
  for (let i = 0; i < N; i++)
    if (X(i) < left || X(i) > right || Z(i) < back || Z(i) > front)
      grid.blocked[i] = 1;
  for (const rect of rectangles) obstacle(...rect, grid.blocked);
  for (const chair of chairs) seat(chair.x, chair.z, grid.seats);
  return grid;
}
export function route(p, x, z, sitting = false, grid = active) {
  const { blocked, seats } = grid;
  const start = Math.round((p.z + 16) * 4) * W + Math.round((p.x + 17) * 4);
  const end = sitting
    ? Math.round((z + 16) * 4) * W + Math.round((x + 17) * 4)
    : -1;
  const closed = (i) =>
    blocked[i] ||
    (grid === officeGrid &&
      ((Z(i) > 10.5 && !onTerrace(X(i), Z(i))) || furnishings[i])) ||
    (seats.has(i) && seats.get(i) !== seats.get(start) && seats.get(i) !== end);
  const prev = new Int32Array(N).fill(-1),
    queue = [start];
  prev[start] = start;
  let best = start,
    min = Infinity;
  for (let i = 0; i < queue.length; i++) {
    const a = queue[i],
      dist = (X(a) - x) ** 2 + (Z(a) - z) ** 2;
    if (dist < min) {
      best = a;
      min = dist;
      if (min < 0.016) break;
    }
    for (const b of [1, -1, W, -W, W + 1, W - 1, -W + 1, -W - 1]) {
      if (prev[a + b] !== -1 || closed(a + b)) continue;
      if (
        Math.abs(b) > W / 2 &&
        Math.abs(b) !== W &&
        (closed(a + Math.sign(b) * W) || closed(a + b - Math.sign(b) * W))
      )
        continue;
      prev[a + b] = a;
      queue.push(a + b);
    }
  }
  const path = [];
  for (let i = best; i !== start; i = prev[i]) path.push([X(i), Z(i)]);
  return path;
}

// Chairs occupy the grid except when entering or leaving that specific seat.
export function seat(x, z, seats = officeGrid.seats) {
  const center = Math.round((z + 16) * 4) * W + Math.round((x + 17) * 4);
  for (let i = 0; i < N; i++)
    if (Math.abs(X(i) - x) < 0.5 && Math.abs(Z(i) - z) < 0.5)
      seats.set(i, center);
}
