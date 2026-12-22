/*!
 * Hyper Knowledge Protocol
 * © 2026 HK · Hyper Knowledge. All rights reserved except as granted by the MIT License (see LICENSE).
 * https://hyperknowledge.info/ · https://github.com/alisadhk
 */
// Places the devices of one lesson on the isometric board and routes the cables between them.
// Everything here works in board units: u runs down-right, v runs down-left.
window.HK.layout = (() => {
const H = window.HK;
const toUV = (x, y) => [(x / 0.866 + y / 0.5) / 2, (y / 0.5 - x / 0.866) / 2];
const toXY = (u, v) => [(u - v) * 0.866, (u + v) * 0.5];

/* push overlapping platforms apart; items = {id: {u, v, w, d, fixed}} */
/* extra room behind a tall model, so it does not hide the name of what stands behind it */
const room = i => Math.max(0, (i.tall || 60) - 60) * .4;
function spread(items, gap, rounds = 240) {
  const L = Object.values(items);
  for (let r = 0; r < rounds; r++) {
    let moved = false;
    for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) {
      const a = L[i], b = L[j]; if (a.fixed && b.fixed) continue;
      const du = b.u - a.u, dv = b.v - a.v, ou = (a.w + b.w) / 2 + gap + room(du >= 0 ? b : a) - Math.abs(du), ov = (a.d + b.d) / 2 + gap + room(dv >= 0 ? b : a) - Math.abs(dv);
      if (ou <= 0.5 || ov <= 0.5) continue;
      moved = true;
      const k = a.fixed || b.fixed ? 1 : .5;
      if (ou < ov) { const s = (du >= 0 ? 1 : -1) * ou * k; if (!a.fixed) a.u -= s; if (!b.fixed) b.u += s; }
      else { const s = (dv >= 0 ? 1 : -1) * ov * k; if (!a.fixed) a.v -= s; if (!b.fixed) b.v += s; }
    }
    if (!moved) break;
  }
}
/* pull linked devices to a comfortable distance, keeping the direction they had */
function settle(items, links, len, gap) {
  for (let r = 0; r < 160; r++) {
    for (const [p, q] of links) {
      const a = items[p], b = items[q]; if (!a || !b) continue;
      const du = b.u - a.u, dv = b.v - a.v, D = Math.hypot(du, dv) || 1, want = len + (a.w + a.d + b.w + b.d) / 8, f = (D - want) / D * .09;
      a.u += du * f; a.v += dv * f; b.u -= du * f; b.v -= dv * f;
    }
    spread(items, gap, 2);
  }
  spread(items, gap);
  for (const k in items) { items[k].u = Math.round(items[k].u / 10) * 10; items[k].v = Math.round(items[k].v / 10) * 10; }
}
/* cable: straight, or one corner, whichever passes under fewer platforms */
function cable(items, p, q) {
  const a = items[p], b = items[q];
  const hits = pts => { let n = 0; for (const k in items) { if (k === p || k === q) continue; const c = items[k]; if (c.ghost) continue;
    for (let i = 1; i < pts.length; i++) for (let t = 0; t <= 1; t += .05) { const u = pts[i-1][0] + (pts[i][0] - pts[i-1][0]) * t, v = pts[i-1][1] + (pts[i][1] - pts[i-1][1]) * t;
      if (Math.abs(u - c.u) < c.w / 2 && Math.abs(v - c.v) < c.d / 2) n++; } } return n; };
  if (Math.abs(a.u - b.u) < 24 || Math.abs(a.v - b.v) < 24) return [[a.u, a.v], [b.u, b.v]].map(c => toXY(...c));
  const one = [[a.u, a.v], [b.u, a.v], [b.u, b.v]], two = [[a.u, a.v], [a.u, b.v], [b.u, b.v]];
  return (hits(one) <= hits(two) ? one : two).map(c => toXY(...c));
}
const length = pts => pts.reduce((s, p, i) => i ? s + Math.hypot(p[0] - pts[i-1][0], p[1] - pts[i-1][1]) : 0, 0);
function at(pts, d) {
  for (let i = 1; i < pts.length; i++) { const s = Math.hypot(pts[i][0] - pts[i-1][0], pts[i][1] - pts[i-1][1]);
    if (d <= s || i === pts.length - 1) { const f = s ? Math.min(1, d / s) : 1; return [pts[i-1][0] + (pts[i][0] - pts[i-1][0]) * f, pts[i-1][1] + (pts[i][1] - pts[i-1][1]) * f]; } d -= s; }
  return pts[0];
}
/* the stretch of a cable between two distances */
function part(pts, d0, d1) {
  const out = [at(pts, d0)]; let s = 0;
  for (let i = 1; i < pts.length; i++) { s += Math.hypot(pts[i][0] - pts[i-1][0], pts[i][1] - pts[i-1][1]); if (s > d0 && s < d1) out.push(pts[i]); }
  out.push(at(pts, d1)); return out;
}
const path = pts => 'M' + pts.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L');
/* bounding box on screen, with room above for tall devices and packet names */
function bounds(list, extra = []) {
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  const add = (x, y) => { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); };
  list.forEach(i => { const [x, y] = toXY(i.u, i.v), w = (i.w + i.d) / 2 * .866, h = (i.w + i.d) / 4; add(x - w, y - h - (i.tall || 60)); add(x + w, y + h + 28); });
  extra.forEach(p => add(p[0], p[1]));
  return {x0, y0, x1, y1};
}
/* view box that shows a bounding box inside an element */
function view(b, el, pad = 44, top = 84, bottom = 26, minW = 620) {
  const cw = el.clientWidth || 1000, ch = el.clientHeight || 600, r = cw / ch;
  let w = b.x1 - b.x0, h = b.y1 - b.y0;
  let vw = Math.max(minW, w * cw / Math.max(200, cw - pad * 2), h * ch / Math.max(160, ch - top - bottom) * r);
  const vh = vw / r, k = vw / cw;
  return {x: (b.x0 + b.x1) / 2 - vw / 2, y: (b.y0 + b.y1) / 2 - vh / 2 - (top - bottom) / 2 * k, w: vw, h: vh};
}
return {toUV, toXY, spread, settle, cable, length, at, part, path, bounds, view};
})();
