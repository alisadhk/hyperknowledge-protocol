/*!
 * Hyper Knowledge Protocol
 * © 2026 HK · Hyper Knowledge. All rights reserved except as granted by the MIT License (see LICENSE).
 * https://hyperknowledge.info/ · https://github.com/alisadhk
 */
// Operating-system lessons: draws a lesson from os/lessons.js and plays it step by step.
// It uses the same drawing kit, panels and controls as the protocol lessons.
window.HK.os = (() => {
const H = window.HK, {esc, SVG, DEV, FOOT, layout: LY} = H;
const LESSONS = window.HK_OS_LESSONS || [], LOOK = window.HK_OS_LOOK || {}, AR = window.HK_OS_AR || {};
const CH = {
  en: ['Foundations','Processes & threads','CPU scheduling','Concurrency','Memory','I/O & storage','File systems','Security','Virtualization','End to end'],
  ar: ['الأساسيات','العمليات والخيوط','جدولة المعالج','التزامن','الذاكرة','الإدخال والتخزين','أنظمة الملفات','الأمان','المحاكاة الافتراضية','من البداية للنهاية']
};
const NAME = {cpu:'CPU', os:'Operating system', disk:'Disk', monitor:'Screen', ram:'RAM', sched:'Scheduler', kern:'Kernel', ring:'Rings', user:'User', alert:'Alert'};
const PK = {data:'var(--name)', ok:'var(--link)', irq:'var(--sec)', bad:'var(--sec)', flow:'var(--app)'};
const SOLID = new Set(['wire','cable','tie']);
const $ = id => document.getElementById(id);

let api, L = null, S = {t: 0, idx: -1, playing: false, stopAt: null, speed: 1, q: '', open: null, on: false};
let items = {}, wires = {}, shown = new Set(), flows = [], marks = [], total = 1;
const vb = {x: 0, y: 0, w: 1000, h: 600}; let tgt = {...vb}, snap = true;
const lang = () => api.lang(), t$ = k => api.t(k);
const title = l => (lang() === 'ar' && AR[l.id]?.t) || l.title;
const say = i => (lang() === 'ar' && AR[L.id]?.b?.[i]) || L.B[i][1];
const refs = () => (lang() === 'ar' && AR[L.id]?.d) || L.D || [];

/* ── scene ── */
function size(type, label) {
  if (type === 'proc') return {w: 82, d: 82, tall: 70};
  if (type === 'plabel') return {w: 226, d: 226, tall: 20};
  const f = FOOT[type] || FOOT.box;
  return {w: Math.max(f[0], Math.min(250, H.textW(label, 18) + 28)), d: f[1], tall: H.TALL[type] || 60};
}
function build() {
  items = {}; wires = {}; let procs = 0;
  const group = Object.values(L.E).some(e => e[0] === 'plabel');
  for (const id in L.E) {
    const [kind, x, y, lb, sz] = L.E[id], look = LOOK[L.id]?.[id], label = lb || NAME[kind] || '', type = look ? look[0] : kind;
    const neon = look ? look[1] : kind === 'proc' ? H.PROCS[procs++ % 5] : H.NEON[kind] || 'cyan';
    items[id] = {type, u: x, v: y, lb, label, neon, opt: {lb, sz, ...(look && look[2])}, ...size(type, label), fixed: group && (type === 'proc' || type === 'plabel'), ghost: type === 'plabel'};
  }
  const all = Object.values(items);
  if (group) { const ps = all.filter(i => i.type === 'proc'), m = k => ps.reduce((s, i) => s + i[k], 0) / ps.length; all.filter(i => i.ghost).forEach(i => { i.u = m('u'); i.v = m('v'); }); }
  all.forEach(i => { if (!i.fixed) { i.u *= .92; i.v *= .92; } });
  LY.spread(items, 74);
  const svg = $('osNet');
  svg.innerHTML = H.grid(-1400, 1400, -1000, 1000) + '<g id="osW"></g><g id="osN"></g><g id="osP"></g>';
  for (const [id, a, b, kind] of L.K || []) {
    if (!items[a] || !items[b]) continue;
    const pts = LY.cable(items, a, b), g = document.createElementNS(SVG, 'g');
    g.setAttribute('class', `lnk k-${kind} ${SOLID.has(kind) ? 'solid' : 'dash'} off`);
    g.innerHTML = H.cableArt(pts, !SOLID.has(kind));
    $('osW').append(g); wires[id] = {g, pts, len: LY.length(pts), a, b};
  }
  Object.entries(items).sort(([, a], [, b]) => (a.ghost ? -1e6 : 0) - (b.ghost ? -1e6 : 0) + (a.u + a.v) - (b.u + b.v)).forEach(([id, i]) => {
    const [x, y] = LY.toXY(i.u, i.v), g = document.createElementNS(SVG, 'g');
    g.setAttribute('class', 'nd off'); g.style.setProperty('--a', `var(--n-${i.neon})`);
    const body = i.ghost ? '' : (DEV[i.type] || DEV.box)(x, y, i.opt);
    g.innerHTML = (i.type === 'proc' ? '' : H.slab(x, y, i.w, i.d, i.label)) + `<g class="body">${body}</g>`;
    $('osN').append(g); i.g = g;
  });
}
function load(id, beat = 0) {
  L = LESSONS.find(l => l.id === id) || LESSONS[0]; S.open = L.ch; S.playing = false; S.stopAt = null;
  build(); times(); snap = true; seek(marks[Math.min(beat, marks.length - 1)].a); list(); btn();
}
function times() {
  let t = 0; marks = L.B.map((b, i) => { const a = t; t += H.readMs(say(i)) + 500; return {a, b: t}; }); total = t;
  const bar = $('osBar'); bar.querySelectorAll('.tick').forEach(n => n.remove());
  marks.forEach(m => { const d = document.createElement('div'); d.className = 'tick'; d.style.insetInlineStart = m.a / total * 100 + '%'; bar.append(d); });
}
function apply(i, live) {
  const o = L.B[i][2] || {};
  const set = (el, on) => { el.classList.toggle('off', !on); if (on && live) { el.classList.remove('in'); void el.getBoundingClientRect(); el.classList.add('in'); } };
  (o.on || []).forEach(k => { if (items[k]) { set(items[k].g, true); shown.add(k); } });
  (o.off || []).forEach(k => { if (items[k]) { set(items[k].g, false); shown.delete(k); } });
  const wire = (k, on) => { const w = wires[k]; if (w) { if (on) [w.a, w.b].forEach(n => { if (!shown.has(n)) { shown.add(n); set(items[n].g, true); } }); set(w.g, on); } };
  (o.lk || []).forEach(k => wire(k, true)); (o.ul || []).forEach(k => wire(k, false));
  if (o.fl) { wire(o.fl[0], true); flows.push(o.fl); }
  if (o.pk) { wire(o.pk[0], true); if (live) send(o.pk); }
  if (live) (o.hit || []).forEach(k => { const g = items[k]?.g; if (g) { g.classList.remove('hit'); void g.getBoundingClientRect(); g.classList.add('hit'); } });
}
let pks = [];
function send([wire, kind, label, back]) {
  if (typeof label === 'number') label = '';
  const w = wires[wire]; if (!w) return;
  const g = H.packet(label || (kind in PK ? {data:'data', ok:'ok', irq:'IRQ', bad:'fault', flow:'flow'}[kind] : kind), PK[kind] || 'var(--name)');
  $('osP').append(g); pks.push({g, w, back, t: 0, dur: Math.max(1100, Math.min(2200, w.len * 4))});
}
/* rebuild the picture for time t; the newest step is played live */
function seek(t, quiet) {
  S.t = Math.max(0, Math.min(total, t)); shown = new Set(); flows = []; pks.forEach(p => p.g.remove()); pks = [];
  Object.values(items).forEach(i => { i.g.classList.add('off'); i.g.classList.remove('in', 'hit'); });
  Object.values(wires).forEach(w => { w.g.classList.add('off'); w.g.classList.remove('in'); });
  let last = 0; marks.forEach((m, i) => { if (S.t >= m.a) last = i; });
  for (let i = 0; i <= last; i++) apply(i, !quiet && i === last);
  S.idx = last; stepped();
}
function stepped() {
  /* the first step introduces nothing yet: show the whole scene lit; later steps leave the parts not reached yet as a dim outline */
  $('osNet').classList.toggle('preview', !shown.size);
  const vis = Object.values(items);
  tgt = LY.view(LY.bounds(vis, Object.values(wires).flatMap(w => w.pts)), $('osNet'));
  spot(); info(); url();
  if (S.idx === marks.length - 1) { api.done('os:' + L.id); count(); }
}
function spot() { const o = L.B[S.idx][2] || {}, hot = new Set([...(o.sp || []), ...(o.on || []), ...(o.hit || [])]); Object.entries(items).forEach(([k, i]) => i.g.classList.toggle('hot', hot.has(k))); }

/* ── panels ── */
function block(b) {
  const table = (h, rows) => `<div class="tscroll"><table><thead><tr>${h.map(c => `<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  switch (b[0]) {
    case 'callout': return `<div class="callout">${esc(b[1])}</div>`;
    case 'num': return `<div class="fig"><b dir="ltr">${esc(b[1])}</b><span>${esc(b[2])}</span></div>`;
    case 'code': return `<pre dir="ltr"><code>${esc(b[1])}</code></pre>`;
    case 'table': return table(b[1], b[2]);
    case 'check': return `<ul class="chk">${b[1].map(i => `<li>${esc(i)}</li>`).join('')}</ul>`;
    case 'cmp': return table(b[1], b.slice(2));
  }
  return '';
}
function info() {
  const n = LESSONS.indexOf(L) + 1, c = CH[lang()][L.ch - 1];
  $('osInfo').innerHTML = `<span class="tag">${esc(t$('stepOf')(S.idx + 1, L.B.length))} · ${esc(c)}</span><h3>${esc(title(L))}</h3><p class="say">${esc(say(S.idx))}</p>
    <div class="nav2"><button class="btn" data-go="-1" ${S.idx ? '' : 'disabled'}>${esc(t$('prev'))}</button><button class="btn" data-go="1" ${S.idx < L.B.length - 1 ? '' : 'disabled'}>${esc(t$('next'))}</button></div>
    <h2>${esc(t$('keyPts'))}</h2>${refs().map(block).join('')}`;
  $('osCapS').textContent = `${esc(t$('lesson'))} ${n} / ${LESSONS.length}`; $('osCapT').textContent = title(L);
}
function list() {
  const q = S.q.trim().toLowerCase();
  const hit = l => !q || [l.title, AR[l.id]?.t, l.id, ...l.B.map(b => b[1]), ...(AR[l.id]?.b || [])].join(' ').toLowerCase().includes(q);
  let any = false;
  $('osList').innerHTML = CH[lang()].map((c, i) => {
    const ls = LESSONS.filter(l => l.ch === i + 1), show = ls.filter(hit); if (!show.length) return ''; any = true;
    const open = q || S.open === i + 1;
    return `<li class="${open ? 'open' : ''}"><button data-ch="${i + 1}" aria-expanded="${!!open}"><span class="idx">${String(i + 1).padStart(2, '0')}</span><span class="pn"><b>${esc(c)}</b></span><span class="lay">${ls.filter(l => api.isDone('os:' + l.id)).length}/${ls.length}</span></button>
      ${open ? `<ol class="steps">${show.map(l => `<li class="${l === L ? 'cur' : ''}${api.isDone('os:' + l.id) ? ' done' : ''}"><button data-id="${l.id}"><i></i><span>${esc(title(l))}</span></button></li>`).join('')}</ol>` : ''}</li>`;
  }).join('') || `<li class="none">${esc(t$('noLib'))}</li>`;
  count();
}
function count() { const n = LESSONS.filter(l => api.isDone('os:' + l.id)).length; $('osCount').textContent = `${n} / ${LESSONS.length}`; $('osProg').style.width = n / LESSONS.length * 100 + '%'; }
function btn() { $('osPlay').innerHTML = api.playIcon(S.playing); }
function url() { if (S.on) try { history.replaceState(null, '', `#os/${L.id}/${S.idx}`); } catch (e) {} }

/* ── playback ── */
function play() { if (S.playing) { S.playing = false; } else { if (S.t >= total - 1) seek(0); S.playing = true; } btn(); }
function go(d) { S.playing = false; btn(); const i = S.idx + d; if (i >= 0 && i < marks.length) seek(marks[i].a); }
function reset() { S.playing = false; btn(); seek(0); }
let flowT = 0;
function frame(dt) {
  if (!L || !S.on) return;
  if (S.playing) {
    S.t = Math.min(total, S.t + dt * S.speed);
    while (S.idx + 1 < marks.length && S.t >= marks[S.idx + 1].a) { S.idx++; apply(S.idx, true); stepped(); }
    if (S.t >= total) { S.playing = false; btn(); list(); }
  }
  if (flows.length && (flowT += dt) > 2200) { flowT = 0; if (pks.length < 3) flows.forEach(send); }
  pks = pks.filter(p => { p.t += dt * (S.playing ? S.speed : 1); const u = Math.min(1, p.t / p.dur), k = H.ease(u);
    H.movePacket(p.g, p.w.pts, p.w.len, k, 1.4, p.back); if (u >= 1) { p.g.remove(); return false; } return true; });
  const k = snap ? 1 : Math.min(1, dt / 240); snap = false;
  for (const p in vb) vb[p] += (tgt[p] - vb[p]) * k;
  $('osNet').setAttribute('viewBox', `${vb.x.toFixed(1)} ${vb.y.toFixed(1)} ${vb.w.toFixed(1)} ${vb.h.toFixed(1)}`);
  const f = S.t / total * 100; $('osFill').style.width = f + '%'; $('osKnob').style.insetInlineStart = f + '%'; $('osBar').setAttribute('aria-valuenow', Math.round(f));
  $('osBack').disabled = S.idx <= 0; $('osStep').disabled = S.idx >= marks.length - 1;
}
function init(a) {
  api = a;
  $('osPlay').onclick = play; $('osStep').onclick = () => go(1); $('osBack').onclick = () => go(-1); $('osReset').onclick = reset;
  $('osSpeed').onclick = () => { S.speed = api.nextSpeed(S.speed); $('osSpeed').textContent = S.speed + '×'; };
  $('osList').onclick = e => { const l = e.target.closest('[data-id]'), c = e.target.closest('[data-ch]'); if (l) load(l.dataset.id); else if (c) { S.open = S.open === +c.dataset.ch ? null : +c.dataset.ch; list(); } };
  $('osInfo').onclick = e => { const b = e.target.closest('[data-go]'); if (b) go(+b.dataset.go); };
  api.scrub($('osBar'), f => { S.playing = false; btn(); seek(f * total, true); }, () => go(1), () => go(-1));
  new ResizeObserver(() => { if (L && S.on) { const k = S.idx; snap = true; stepped(); S.idx = k; } }).observe($('osNet'));
}
return {init, frame, play, go, reset,
  open(id, beat) { S.on = true; if (!L || (id && (id !== L.id || beat !== S.idx))) load(id || (L && L.id) || LESSONS[0].id, beat || 0); else { snap = true; stepped(); } },
  close() { S.on = false; S.playing = false; if (L) btn(); },
  search(q) { S.q = q; list(); }, first() { const b = $('osList').querySelector('[data-id]'); if (b) load(b.dataset.id); },
  relang() { if (L) { const i = S.idx; times(); seek(marks[i].a, true); list(); btn(); } },
  jump(d) { const i = (LESSONS.indexOf(L) + d + LESSONS.length) % LESSONS.length; load(LESSONS[i].id); },
  count: LESSONS.length};
})();
