/*!
 * Hyper Knowledge Protocol
 * © 2026 HK · Hyper Knowledge. All rights reserved except as granted by the MIT License (see LICENSE).
 * https://hyperknowledge.info/ · https://github.com/alisadhk
 */
// Shared helpers for every tab: text escaping and the isometric drawing kit.
// The protocol map and the operating-system scenes are both drawn with these functions, so they look the same.
window.HK = (() => {
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const SVG = 'http://www.w3.org/2000/svg';

/* screen point of (a, b, c) on an isometric board whose origin is at x, y */
const I = (x, y, a, b, c = 0) => [x + (a - b) * 0.866, y + (a + b) * 0.5 - c];
const f1 = n => (+n).toFixed(1);
const pts = a => a.map(p => f1(p[0]) + ',' + f1(p[1])).join(' ');
const poly = (cls, a) => `<polygon class="${cls}" points="${pts(a)}"/>`;
const ln = (p, q, cls = 'dl') => `<line class="${cls}" x1="${f1(p[0])}" y1="${f1(p[1])}" x2="${f1(q[0])}" y2="${f1(q[1])}"/>`;
const dot = (p, r, cls = 'led') => `<circle class="${cls}" cx="${f1(p[0])}" cy="${f1(p[1])}" r="${r}"/>`;

/* solid block: w along the right axis, d along the left axis, h tall, lifted by z */
function box(x, y, w, d, h, z = 0) {
  const a = w / 2, b = d / 2;
  return poly('fr', [I(x,y,a,-b,z), I(x,y,a,b,z), I(x,y,a,b,z+h), I(x,y,a,-b,z+h)]) +
         poly('fl', [I(x,y,-a,b,z), I(x,y,a,b,z), I(x,y,a,b,z+h), I(x,y,-a,b,z+h)]) +
         poly('ft', [I(x,y,-a,-b,z+h), I(x,y,a,-b,z+h), I(x,y,a,b,z+h), I(x,y,-a,b,z+h)]);
}
/* flat shapes on a block's faces: L = front-left face, R = front-right face, T = top */
const qL = (x, y, a0, a1, b, z0, z1, c = 'sc') => poly(c, [I(x,y,a0,b,z0), I(x,y,a1,b,z0), I(x,y,a1,b,z1), I(x,y,a0,b,z1)]);
const qR = (x, y, a, b0, b1, z0, z1, c = 'sc') => poly(c, [I(x,y,a,b0,z0), I(x,y,a,b1,z0), I(x,y,a,b1,z1), I(x,y,a,b0,z1)]);
const qT = (x, y, a0, a1, b0, b1, z, c = 'in') => poly(c, [I(x,y,a0,b0,z), I(x,y,a1,b0,z), I(x,y,a1,b1,z), I(x,y,a0,b1,z)]);
/* lettering that lies on a face */
const FACE = {L: '.866 .5 0 1', R: '.866 -.5 0 1', T: '.866 .5 -.866 .5'};
function word(face, s, p, size, cls = 'tx', maxW = 0) {
  const w = textW(s, size), fit = maxW && w > maxW ? size * maxW / w : size;
  return `<text class="${cls}" transform="matrix(${FACE[face]} ${f1(p[0])} ${f1(p[1])})" font-size="${f1(fit)}" text-anchor="middle" dominant-baseline="central">${esc(s)}</text>`;
}
const textW = (s, size) => [...String(s)].reduce((w, c) => w + (/[ilI1.,:;'| ]/.test(c) ? .32 : /[mwMW@%]/.test(c) ? .9 : /[A-Z]/.test(c) ? .7 : .57), 0) * size;

/* the platform a device stands on: its name is on the left face, its address on the right one */
const TH = 30;
const slabW = (name, w) => Math.max(w + 34, Math.min(250, textW(name, 18) + 28));
function slab(x, y, w, d, name, note) {
  const a = w / 2, b = d / 2, W = a + 9, D = b + 9;
  return qT(x, y, -W, W, -D, D, -TH, 'halo2') +
    qL(x, y, -a, a, b, -TH, 0, 'sl') + qR(x, y, a, -b, b, -TH, 0, 'sr') + qT(x, y, -a, a, -b, b, 0, 'st') + qT(x, y, -a + 6, a - 6, -b + 6, b - 6, 0, 'si') + ln(I(x, y, -a, b, -TH + 4), I(x, y, a, b, -TH + 4), 'rim') + ln(I(x, y, a, b, -TH + 4), I(x, y, a, -b, -TH + 4), 'rim') +
    (name ? word('L', name, I(x, y, 0, b, -TH / 2), 18, 'nl', w - 16) : '') + (note ? word('R', note, I(x, y, a, 0, -TH / 2), 14.5, 'ni', d - 12) : '');
}

/* models are in shapes.js: DEV[name](x, y, options) draws one, FOOT[name] is its width and depth */
const DEV = {}, FOOT = {};
/* flat ring lying on the board */
const disc = (x, y, r, z = 0, cls = 'dl') => `<ellipse class="${cls}" cx="${f1(x)}" cy="${f1(y - z)}" rx="${f1(r * 1.22)}" ry="${f1(r * 0.707)}"/>`;

function grid(X0, X1, Y0, Y1, step = 70) {
  let s = ''; const k = 0.57735;
  for (let c = Y0 - (X1 - X0) * k; c <= Y1 + (X1 - X0) * k; c += step) {
    s += `<line x1="${X0}" y1="${f1(c)}" x2="${X1}" y2="${f1(c + (X1 - X0) * k)}"/><line x1="${X0}" y1="${f1(c)}" x2="${X1}" y2="${f1(c - (X1 - X0) * k)}"/>`;
  }
  return `<g class="grid">${s}</g>`;
}

/* a packet: a glowing block with its name above it and a comet tail along the cable */
function packet(name, colour) {
  const g = document.createElementNS(SVG, 'g'), w = name.length * 7.7 + 16;
  g.setAttribute('class', 'pk');
  g.style.setProperty('--c', colour);
  g.innerHTML = `<path class="tr t1"/><path class="tr t2"/><path class="tr t3"/><ellipse class="burst"/><g class="mv">${disc(0, 0, 22, 0, 'halo')}${disc(0, 0, 13, 0, 'halo')}${box(0, 0, 20, 20, 14, 4)}<rect x="${f1(-w / 2)}" y="-48" width="${f1(w)}" height="21" rx="10.5"/><text y="-33" text-anchor="middle">${esc(name)}</text></g>`;
  return g;
}
/* put a packet at share u (0-1) of its cable; back = travelling the other way */
function movePacket(g, pts, len, u, scale, back) {
  const LY = window.HK.layout, d = (back ? 1 - u : u) * len, s = back ? 1 : -1, [x, y] = LY.at(pts, d), up = 8 + Math.sin(Math.min(1, u) * Math.PI) * 10;
  [150, 90, 40].forEach((n, i) => { const e = Math.max(0, Math.min(len, d + s * n)); g.children[i].setAttribute('d', LY.path(LY.part(pts, Math.min(d, e), Math.max(d, e)))); });
  const b = g.children[3], k = Math.max(0, (u - .86) / .14), r = 20 + k * 80;
  b.setAttribute('cx', f1(x)); b.setAttribute('cy', f1(y)); b.setAttribute('rx', f1(r * 1.22)); b.setAttribute('ry', f1(r * .707)); b.style.opacity = k ? 1 - k * .8 : 0;
  g.children[4].setAttribute('transform', `translate(${f1(x)},${f1(y - up)}) scale(${scale})`);
}
/* a cable: glow, core, light pulses, and an arrow in the middle when it has a direction */
function cableArt(pts, arrow) {
  const LY = window.HK.layout, d = LY.path(pts), len = LY.length(pts); let a = '';
  if (arrow) { const [x0, y0] = LY.at(pts, len / 2 - 4), [x1, y1] = LY.at(pts, len / 2 + 4); a = `<path class="aw" transform="translate(${f1((x0 + x1) / 2)} ${f1((y0 + y1) / 2)}) rotate(${f1(Math.atan2(y1 - y0, x1 - x0) * 57.3)})" d="M-9-9L10 0L-9 9L-4 0Z"/>`; }
  return `<path class="c0" d="${d}"/><path class="c1" d="${d}"/><path class="c2" d="${d}"/><path class="c3" d="${d}"/>${a}`;
}

/* reading time for a step, so playback never outruns the text */
const readMs = text => Math.max(2600, text.trim().split(/\s+/).length * 290);
const ease = u => u < .5 ? 2 * u * u : 1 - ((-2 * u + 2) ** 2) / 2;
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : v; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
};
return {esc, SVG, I, f1, pts, poly, ln, dot, box, slab, slabW, disc, word, textW, DEV, FOOT, TH, grid, packet, movePacket, cableArt, readMs, ease, store};
})();
