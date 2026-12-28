// Distances and areas for shapes drawn on the map. Points are [x, y] in meters.
// Small sites only: the earth is treated as flat around the center.
const flatten = (center) => ([lng, lat]) => [(lng - center[0]) * Math.cos((center[1] * Math.PI) / 180) * 111320, (lat - center[1]) * 111320];
const toSegment = (p, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], L = dx * dx + dy * dy, t = L ? Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / L)) : 0; return Math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dy); };
const side = (a, b, c) => Math.sign((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]));
const crosses = (a, b, c, d) => side(a, b, c) !== side(a, b, d) && side(c, d, a) !== side(c, d, b);
const pairs = (pts) => pts.slice(1).map((p, i) => [pts[i], p]);
const inside = (p, ring) => pairs(ring).reduce((x, [a, b]) => ((a[1] > p[1]) !== (b[1] > p[1]) && p[0] < (b[0] - a[0]) * (p[1] - a[1]) / (b[1] - a[1]) + a[0] ? !x : x), false);
// Meters between two shapes, 0 when they touch. area: the first shape is filled, so anything inside it touches.
function apart(A, B, area) {
  if ((area && B.some((p) => inside(p, A))) || (B.length > 3 && String(B[0]) === String(B.at(-1)) && inside(A[0], B))) return 0;
  let best = Infinity;
  for (const [a, b] of pairs(A)) for (const [c, d] of pairs(B)) best = crosses(a, b, c, d) ? 0 : Math.min(best, toSegment(a, c, d), toSegment(b, c, d), toSegment(c, a, b), toSegment(d, a, b));
  return best;
}
const squareMeters = (ring) => Math.abs(pairs(ring).reduce((t, [a, b]) => t + a[0] * b[1] - b[0] * a[1], 0)) / 2;
const lengthOf = (line) => pairs(line).reduce((t, [a, b]) => t + Math.hypot(a[0] - b[0], a[1] - b[1]), 0);
