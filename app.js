{
const N = window.HK_NODES, LINKS = window.HK_LINKS, PR = window.HK_PROTOCOLS, CATS = window.HK_CATS, STK = window.HK_STACK, FAM = window.HK_FAM;
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const COL = {name:'#7cc4ff', link:'#5fd8b8', app:'#efd0a6', sec:'#ff907f', ctl:'#bcadff'};
const FAMN = {name:{en:'Naming & time',ar:'الأسماء والوقت'}, link:{en:'Link & transport',ar:'الربط والنقل'}, app:{en:'Application',ar:'التطبيقات'}, sec:{en:'Security',ar:'الأمان'}, ctl:{en:'Control',ar:'التحكم'}};
const CATC = {core:'link', lan:'ctl', ha:'ctl', route:'ctl', app:'app', sec:'sec', ops:'name'};
const OSI = {en:['Physical','Data link','Network','Transport','Session','Presentation','Application'], ar:['الفيزيائية','ربط البيانات','الشبكة','النقل','الجلسة','العرض','التطبيقات']};
const T = {
 en:{tag:'See how the network talks, packet by packet', osi:'OSI layer', protocols:'Protocols', network:'Network', sequence:'Sequence', step:'Step', reset:'Reset', flow:'Packet flow',
   foot:'Official MikroTik Training Center · Baghdad', keys:'Keys: Space play · → step · ← back · R reset · V view · / search', docip:'Addresses use documentation ranges (RFC 5737)',
   play:'Play', pause:'Pause', search:'Search protocols', layer:'Layer', port:'Port', transport:'Transport', rfc:'Defined in', steps:'Steps', stepOf:(a,b)=>`Step ${a} of ${b}`,
   inStep:'Packets in this step', packet:'Packet', backStep:'Back to the step', overview:'Overview', enc:'Encapsulation, outermost first', from:'From', to:'To', size:'Size', time:'Time', info:'Info',
   hint:'Press Play to watch every step, or Step to go one stage at a time. Click any packet to open its layers.', none:'No protocols match that search.', ready:'Ready', noPk:'No packets in this step: read the note, then continue.', lang:'عربي', empty:'Press Play or Step to send the first packet.',
   pgL:'Animated lessons', pgO:'Operating systems', pgB:'Protocol library', pgN:'Ports & numbers', libT:'Protocol library', numT:'Ports & numbers', numSub:'Well-known TCP/UDP ports, IP protocol numbers and EtherTypes.',
   nPorts:'TCP / UDP ports', nProto:'IP protocol numbers', nEth:'EtherTypes', numSrc:'Sources: IANA Service Name and Port Number registry and Protocol Numbers registry (via the Debian netbase copy), IEEE EtherType registry. Only well-known entries are listed; the full registries are at iana.org.',
   libSub:(a,b,c)=>`${a} protocols and ${b} variants and sub-protocols in ${c} categories, each explained in English and Arabic.`, allCats:'All categories', watch:'Watch it animated', vars:'Variants and sub-protocols', std:'Standard', ports:'Ports / numbers', readLib:'Read more in the library', libSearch:'Search 178 protocols, ports, RFCs', numSearch:'Filter by number or name', noLib:'Nothing matches that search.',
   hPort:'Port', hTr:'Transport', hSvc:'Service', hAlias:'Also known as', hDesc:'Description', hNum:'Number', hName:'Name', hVal:'Value'},
 ar:{tag:'شاهد كيف تتكلم الشبكة، حزمة بعد حزمة', osi:'طبقة OSI', protocols:'البروتوكولات', network:'الشبكة', sequence:'التسلسل', step:'خطوة', reset:'إعادة', flow:'تدفق الحزم',
   foot:'مركز تدريب MikroTik الرسمي · بغداد', keys:'الاختصارات: Space تشغيل · → خطوة · ← رجوع · R إعادة · V العرض · / بحث', docip:'العناوين من نطاقات التوثيق (RFC 5737)',
   play:'تشغيل', pause:'إيقاف', search:'ابحث عن بروتوكول', layer:'الطبقة', port:'المنفذ', transport:'النقل', rfc:'المرجع', steps:'الخطوات', stepOf:(a,b)=>`الخطوة ${a} من ${b}`,
   inStep:'حزم هذه الخطوة', packet:'حزمة', backStep:'رجوع للخطوة', overview:'نظرة عامة', enc:'التغليف، من الخارج للداخل', from:'من', to:'إلى', size:'الحجم', time:'الوقت', info:'التفاصيل',
   hint:'اضغط تشغيل لمشاهدة كل الخطوات، أو خطوة للتقدم مرحلة واحدة. اضغط على أي حزمة لترى طبقاتها.', none:'لا يوجد بروتوكول بهذا الاسم.', ready:'جاهز', noPk:'لا توجد حزم في هذه الخطوة: اقرأ الشرح ثم تابع.', lang:'English', empty:'اضغط تشغيل أو خطوة لإرسال أول حزمة.',
   pgL:'الدروس المتحركة', pgO:'أنظمة التشغيل', pgB:'مكتبة البروتوكولات', pgN:'المنافذ والأرقام', libT:'مكتبة البروتوكولات', numT:'المنافذ والأرقام', numSub:'منافذ TCP و UDP المعروفة وأرقام بروتوكولات IP وأنواع الإيثرنت.',
   nPorts:'منافذ TCP / UDP', nProto:'أرقام بروتوكولات IP', nEth:'أنواع EtherType', numSrc:'المصادر: سجل أسماء الخدمات والمنافذ وسجل أرقام البروتوكولات من IANA (عبر نسخة Debian netbase)، وسجل EtherType من IEEE. القائمة تضم المعروف فقط، والسجلات الكاملة في iana.org.',
   libSub:(a,b,c)=>`${a} بروتوكول و${b} نوعاً فرعياً في ${c} تصنيفاً، كلها مشروحة بالعربي والإنجليزي.`, allCats:'كل التصنيفات', watch:'شاهده متحركاً', vars:'الأنواع والبروتوكولات الفرعية', std:'المعيار', ports:'المنافذ / الأرقام', readLib:'اقرأ المزيد في المكتبة', libSearch:'ابحث في 178 بروتوكولاً والمنافذ و RFC', numSearch:'صفّ حسب الرقم أو الاسم', noLib:'لا توجد نتائج لهذا البحث.',
   hPort:'المنفذ', hTr:'النقل', hSvc:'الخدمة', hAlias:'أسماء أخرى', hDesc:'الوصف', hNum:'الرقم', hName:'الاسم', hVal:'القيمة'}
};

let lang = 'en';
try { lang = localStorage.getItem('hkp-lang') || 'en'; } catch (e) {}
const t$ = k => T[lang][k];
const nm = id => N[id][lang];

/* ── graph ── */
const adj = {};
LINKS.forEach(([a, b]) => { (adj[a] = adj[a] || []).push(b); (adj[b] = adj[b] || []).push(a); });
const rc = {};
function route(a, b) {
  const key = a + '>' + b;
  if (rc[key]) return rc[key];
  const prev = {[a]: null}, q = [a];
  while (q.length) { const c = q.shift(); if (c === b) break; for (const n of adj[c] || []) if (!(n in prev)) { prev[n] = c; q.push(n); } }
  const path = [];
  for (let c = b; c != null; c = prev[c]) path.unshift(c);
  return (rc[key] = path[0] === a ? path : [a, b]);
}
const dist = (a, b) => Math.hypot(N[a].x - N[b].x, N[a].y - N[b].y);
const plen = p => p.reduce((s, n, i) => i ? s + dist(p[i - 1], n) : 0, 0);
function along(path, len, u) {
  let d = u * len;
  for (let i = 1; i < path.length; i++) {
    const s = dist(path[i - 1], path[i]);
    if (d <= s || i === path.length - 1) { const f = s ? Math.min(1, d / s) : 1, A = N[path[i - 1]], B = N[path[i]]; return [A.x + (B.x - A.x) * f, A.y + (B.y - A.y) * f - 40]; }
    d -= s;
  }
  const L = N[path[path.length - 1]]; return [L.x, L.y - 40];
}

/* ── isometric drawing ── */
const I = (x, y, a, b, c) => [x + (a - b) * 0.866, y + (a + b) * 0.5 - c];
const pts = a => a.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ');
const poly = (cls, a) => `<polygon class="${cls}" points="${pts(a)}"/>`;
const ln = (p, q, cls = 'dl') => `<line class="${cls}" x1="${p[0].toFixed(1)}" y1="${p[1].toFixed(1)}" x2="${q[0].toFixed(1)}" y2="${q[1].toFixed(1)}"/>`;
function box(x, y, w, d, h, z = 0) {
  const a = w / 2, b = d / 2;
  return poly('fr', [I(x,y,a,-b,z), I(x,y,a,b,z), I(x,y,a,b,z+h), I(x,y,a,-b,z+h)]) +
         poly('fl', [I(x,y,-a,b,z), I(x,y,a,b,z), I(x,y,a,b,z+h), I(x,y,-a,b,z+h)]) +
         poly('ft', [I(x,y,-a,-b,z+h), I(x,y,a,-b,z+h), I(x,y,a,b,z+h), I(x,y,-a,b,z+h)]);
}
const shadow = (x, y, w, d) => { const a = w / 2 + 6, b = d / 2 + 6; return poly('sh', [I(x+16,y+4,-a,-b,0), I(x+16,y+4,a,-b,0), I(x+16,y+4,a,b,0), I(x+16,y+4,-a,b,0)]); };
function device(id) {
  const n = N[id], x = n.x, y = n.y; let s = '';
  switch (n.t) {
    case 'srv': {
      s += shadow(x, y, 34, 34) + box(x, y, 34, 34, 74);
      for (let z = 14; z <= 62; z += 12) s += ln(I(x,y,17,-12,z), I(x,y,17,12,z));
      for (let z = 14; z <= 62; z += 12) s += `<circle class="led" cx="${I(x,y,-10,17,z)[0].toFixed(1)}" cy="${I(x,y,-10,17,z)[1].toFixed(1)}" r="1.8"/>`;
      break; }
    case 'rtr': {
      s += shadow(x, y, 56, 40) + ln(I(x,y,-18,-14,16), I(x,y,-18,-14,46)) + ln(I(x,y,18,-14,16), I(x,y,18,-14,46)) + box(x, y, 56, 40, 16);
      for (let i = 0; i < 4; i++) { const p = I(x,y,-18 + i * 9,20,8); s += `<circle class="led" cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="1.8"/>`; }
      break; }
    case 'core': {
      s += shadow(x, y, 66, 66) + box(x, y, 66, 66, 24);
      const c = I(x,y,0,0,24);
      s += `<ellipse class="dl" cx="${c[0]}" cy="${c[1]}" rx="22" ry="12"/>` + ln(I(x,y,-14,0,24), I(x,y,14,0,24)) + ln(I(x,y,0,-14,24), I(x,y,0,14,24));
      break; }
    case 'sw': {
      s += shadow(x, y, 96, 30) + box(x, y, 96, 30, 13);
      for (let i = -42; i <= 36; i += 9) s += poly('sc', [I(x,y,i,15,3), I(x,y,i+6,15,3), I(x,y,i+6,15,9), I(x,y,i,15,9)]);
      break; }
    case 'laptop': {
      s += shadow(x, y, 54, 38) + poly('fl', [I(x,y,-27,-19,4), I(x,y,27,-19,4), I(x,y,27,-27,44), I(x,y,-27,-27,44)]) +
           poly('sc', [I(x,y,-23,-20,8), I(x,y,23,-20,8), I(x,y,23,-26,40), I(x,y,-23,-26,40)]) + box(x, y, 54, 38, 4);
      for (let i = -12; i <= 6; i += 6) s += ln(I(x,y,-18,i,4), I(x,y,18,i,4));
      break; }
    case 'phone': {
      s += shadow(x, y, 22, 8) + box(x, y, 22, 8, 42) + poly('sc', [I(x,y,-8,4,6), I(x,y,8,4,6), I(x,y,8,4,38), I(x,y,-8,4,38)]);
      break; }
    case 'ap': {
      s += shadow(x, y, 38, 38) + box(x, y, 38, 38, 7);
      const c = I(x,y,0,0,12);
      for (const r of [12, 22, 32]) s += `<path class="dl" d="M${c[0]-r} ${c[1]-r*0.2} Q${c[0]} ${c[1]-r*1.1} ${c[0]+r} ${c[1]-r*0.2}"/>`;
      break; }
    case 'cam': {
      s += shadow(x, y, 16, 16) + ln(I(x,y,0,0,0), I(x,y,0,0,36)) + box(x, y, 18, 36, 14, 36);
      const l = I(x,y,0,18,43); s += `<ellipse class="sc" cx="${l[0]}" cy="${l[1]}" rx="6" ry="5"/>`;
      break; }
    case 'plc': {
      s += shadow(x, y, 48, 26) + box(x, y, 48, 26, 40);
      for (let i = -14; i <= 14; i += 9) s += ln(I(x,y,i,13,6), I(x,y,i,13,34));
      break; }
    case 'tv': {
      s += shadow(x, y, 44, 30) + box(x, y, 44, 30, 10);
      const p = I(x,y,14,15,5); s += `<circle class="led" cx="${p[0]}" cy="${p[1]}" r="2"/>`;
      break; }
  }
  const ring = `<ellipse class="ring" cx="${x}" cy="${y}" rx="58" ry="32"/>`;
  return `<g class="nd" id="n-${id}">${ring}${s}<text class="nl" x="${x}" y="${y + 40}" text-anchor="middle">${esc(nm(id))}</text><text class="ni" x="${x}" y="${y + 58}" text-anchor="middle" direction="ltr">${esc(n.ip)}</text></g>`;
}

/* ── build the board ── */
const svg = $('net');
function board() {
  // a taller grid: repeat the pattern down the board
  const grid = `<g class="grid" transform="translate(0,0)">${gridLines()}</g>`;
  const areas = [['Office LAN','الشبكة المحلية',230,260],['Internet','الإنترنت',1000,640],['Hosting','الاستضافة',1480,520]]
    .map(a => `<text class="cloudt" x="${a[2]}" y="${a[3]}" text-anchor="middle">${esc(lang === 'ar' ? a[1] : a[0])}</text>`).join('');
  const links = LINKS.map(([a, b]) => `<line class="lnk" id="l-${a}-${b}" x1="${N[a].x}" y1="${N[a].y}" x2="${N[b].x}" y2="${N[b].y}"/>`).join('');
  const nodes = Object.keys(N).sort((a, b) => N[a].y - N[b].y).map(device).join('');
  svg.innerHTML = grid + areas + `<g>${links}</g><g>${nodes}</g><g id="pk"></g>`;
}
function gridLines() {
  let s = '';
  const X0 = -800, X1 = 2400, Y0 = -400, Y1 = 1500, k = 0.57735, step = 70;
  for (let c = Y0 - (X1 - X0) * k; c <= Y1 + (X1 - X0) * k; c += step) {
    s += `<line x1="${X0}" y1="${(c + X0 * k).toFixed(0)}" x2="${X1}" y2="${(c + X1 * k).toFixed(0)}"/>`;
    s += `<line x1="${X0}" y1="${(c - X0 * k).toFixed(0)}" x2="${X1}" y2="${(c - X1 * k).toFixed(0)}"/>`;
  }
  return s;
}

/* ── state ── */
const S = {p: null, tl: null, t: 0, playing: false, stopAt: null, speed: 1, view: 'net', sel: null, cat: 'all', q: '', cur: -2, flyKey: '', rowKey: '', infoKey: ''};
const SPEEDS = [0.5, 1, 2, 4];
const vb = {x: 0, y: 0, w: 1600, h: 1000}, tgt = {x: 0, y: 0, w: 1600, h: 1000};

function timeline(p) {
  const ev = [], st = []; let t = 300, sim = 0;
  p.s.forEach((s, i) => {
    const a = t, pk = s.slice(4);
    if (!pk.length) t += 1900;
    pk.forEach(str => {
      const [ft, k, info, size] = str.split('|'), [f, to] = ft.split('>');
      const path = route(f, to), len = plen(path), dur = Math.max(700, Math.min(2400, len / 0.6));
      sim += (path.length - 1) * 2.9 + 0.4;
      ev.push({i, f, to, k, info, size: +size, path, len, t0: t, t1: t + dur, sim, fam: FAM(k)});
      t += dur + 170;
    });
    st.push({a, b: t});
    t += 520;
  });
  return {ev, st, total: t};
}
const famOf = p => CATC[p.cat] || 'app';
const pNodes = p => { const s = new Set(p.nodes); S.tl.ev.forEach(e => e.path.forEach(n => s.add(n))); return s; };

function select(id, keepHash) {
  const p = PR.find(x => x.id === id) || PR.find(x => x.id === 'http');
  S.p = p; S.tl = timeline(p); S.t = 0; S.playing = false; S.stopAt = null; S.sel = null; S.cur = -2; S.flyKey = S.rowKey = S.infoKey = '';
  const act = pNodes(p), edges = new Set();
  S.tl.ev.forEach(e => e.path.forEach((n, i) => { if (i) edges.add(e.path[i - 1] + '-' + n).add(n + '-' + e.path[i - 1]); }));
  for (const id of Object.keys(N)) $('n-' + id).classList.toggle('off', !act.has(id));
  LINKS.forEach(([a, b]) => $(`l-${a}-${b}`).classList.toggle('act', edges.has(a + '-' + b)));
  $('pk').innerHTML = ''; pool.clear();
  osi(); list(); seqBuild(); ticks(); focus(); snap = true;
  if (!keepHash && location.hash.slice(1) !== p.id) { try { history.replaceState(null, '', '#' + p.id); } catch (e) { location.hash = p.id; } }
  frame(0, true);
}

/* ── camera ── */
function focus() {
  let ids;
  if (S.cur >= 0) { const ev = S.tl.ev.filter(e => e.i === S.cur); ids = ev.length ? [...new Set(ev.flatMap(e => e.path))] : [...pNodes(S.p)]; }
  else ids = [...pNodes(S.p)];
  if (S.sel != null) ids = S.tl.ev[S.sel].path;
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  ids.forEach(i => { x0 = Math.min(x0, N[i].x); x1 = Math.max(x1, N[i].x); y0 = Math.min(y0, N[i].y); y1 = Math.max(y1, N[i].y); });
  x0 -= 130; x1 += 130; y0 -= 150; y1 += 110;
  let w = Math.max(560, x1 - x0), h = Math.max(380, y1 - y0);
  const r = svg.clientWidth / Math.max(1, svg.clientHeight) || 1.6;
  if (w / h < r) w = h * r; else h = w / r;
  tgt.x = (x0 + x1) / 2 - w / 2; tgt.y = (y0 + y1) / 2 - h / 2; tgt.w = w; tgt.h = h;
}
let snap = true;

/* ── packets ── */
const pool = new Map();
function pkEl(e, idx) {
  let g = pool.get(idx);
  if (!g) {
    const c = COL[e.fam], w = e.k.length * 7.6 + 14;
    g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    g.setAttribute('class', 'pk');
    g.innerHTML = `<circle class="halo" r="20" fill="${c}"/><circle class="core" r="8" fill="${c}"/><rect x="${-w / 2}" y="-38" width="${w}" height="20" rx="6" fill="${c}"/><text y="-24" text-anchor="middle">${esc(e.k)}</text>`;
    $('pk').appendChild(g); pool.set(idx, g);
  }
  return g;
}
const ease = u => u < .5 ? 2 * u * u : 1 - ((-2 * u + 2) ** 2) / 2;

/* ── frame ── */
let last = 0;
function loop(now) {
  const dt = last ? Math.min(64, now - last) : 16; last = now;
  if (S.playing) {
    S.t += dt * S.speed;
    if (S.stopAt != null && S.t >= S.stopAt) { S.t = S.stopAt; S.stopAt = null; setPlay(false); }
    if (S.t >= S.tl.total) { S.t = S.tl.total; setPlay(false); }
  }
  frame(dt);
  requestAnimationFrame(loop);
}
function curStep() {
  const st = S.tl.st; let c = -1;
  if (S.t <= 0) return -1;
  for (let i = 0; i < st.length; i++) if (S.t >= st[i].a) c = i;
  return c;
}
function frame(dt, force) {
  const {ev, total} = S.tl;
  const c = curStep();
  if (c !== S.cur || force) { S.cur = c; focus(); stepMarks(); }
  // camera
  const k = snap ? 1 : Math.min(1, dt / 260); snap = false;
  for (const p of ['x', 'y', 'w', 'h']) vb[p] += (tgt[p] - vb[p]) * k;
  svg.setAttribute('viewBox', `${vb.x.toFixed(1)} ${vb.y.toFixed(1)} ${vb.w.toFixed(1)} ${vb.h.toFixed(1)}`);
  // packets in flight
  const fly = [];
  ev.forEach((e, i) => {
    if (S.t >= e.t0 && S.t < e.t1) {
      fly.push(i);
      const [x, y] = along(e.path, e.len, ease((S.t - e.t0) / (e.t1 - e.t0)));
      pkEl(e, i).setAttribute('transform', `translate(${x.toFixed(1)},${y.toFixed(1)})`);
    }
  });
  for (const [i, g] of pool) if (!fly.includes(i)) { g.remove(); pool.delete(i); }
  const fk = fly.join(',');
  if (fk !== S.flyKey) {
    S.flyKey = fk;
    document.querySelectorAll('.nd.hot').forEach(n => n.classList.remove('hot'));
    document.querySelectorAll('.lnk.hot').forEach(n => n.classList.remove('hot'));
    fly.forEach(i => {
      const e = ev[i]; $('n-' + e.f).classList.add('hot'); $('n-' + e.to).classList.add('hot');
      e.path.forEach((n, j) => { if (j) { const a = $(`l-${e.path[j - 1]}-${n}`) || $(`l-${n}-${e.path[j - 1]}`); a && a.classList.add('hot'); } });
    });
  }
  rows(); seqFrame(); info(); cap();
  const f = total ? S.t / total * 100 : 0;
  $('fill').style.width = f + '%'; $('knob').style.insetInlineStart = f + '%'; $('bar').setAttribute('aria-valuenow', Math.round(f));
  $('bBack').disabled = S.t <= 0;
}

/* ── table ── */
const ipOf = id => N[id].ip.startsWith('AS') || N[id].ip === 'L2' ? nm(id) : N[id].ip;
function rows() {
  const ev = S.tl.ev, shown = ev.map((e, i) => [e, i]).filter(([e]) => S.t >= e.t0);
  const key = shown.map(([e, i]) => i + (S.t < e.t1 ? 'f' : '')).join() + '|' + S.sel + lang;
  if (key === S.rowKey) return; S.rowKey = key;
  const tb = $('rows');
  if (!shown.length) { tb.innerHTML = `<tr class="empty"><td colspan="7">${esc(t$('empty'))}</td></tr>`; return; }
  tb.innerHTML = shown.map(([e, i]) => `<tr data-i="${i}" class="${S.t < e.t1 ? 'fly' : ''}${S.sel === i ? ' on' : ''}"><td><span class="num" style="--c:${COL[e.fam]}">${i + 1}</span></td><td>${(e.sim / 1000).toFixed(3)}s</td><td>${esc(ipOf(e.f))}</td><td>${esc(ipOf(e.to))}</td><td>${esc(e.k)}</td><td class="inf">${esc(e.info)}</td><td>${e.size >= 1000 ? (e.size / 1000).toFixed(1) + ' KB' : e.size + ' B'}</td></tr>`).join('');
  const tw = tb.closest('.tw'); if (S.playing) tw.scrollTop = tw.scrollHeight;
}

/* ── info panel ── */
function info() {
  const p = S.p, key = [p.id, S.cur, S.sel, lang].join();
  if (key === S.infoKey) return; S.infoKey = key;
  const el = $('info'), fam = famOf(p), L = lang;
  if (S.sel != null) {
    const e = S.tl.ev[S.sel], stack = STK[e.k] || ['Ethernet II', 'IPv4'];
    const enc = stack.reduceRight((inner, l, j) => `<div class="${j === stack.length - 1 ? 'inner' : ''}" style="--c:${COL[e.fam]}">${esc(l)}${j === stack.length - 1 ? `<div style="border-style:dashed">${esc(e.info)}</div>` : inner}</div>`, '');
    el.innerHTML = `<button class="back" id="toStep">← ${esc(t$('backStep'))}</button><div><span class="tag"><span class="dot" style="--c:${COL[e.fam]}"></span>${esc(t$('packet'))} #${S.sel + 1} · ${esc(FAMN[e.fam][L])}</span></div>
      <h3 dir="ltr" style="text-align:start">${esc(e.k)}</h3><p class="sub">${esc(nm(e.f))} → ${esc(nm(e.to))}</p>
      <dl class="kv"><dt>${esc(t$('from'))}</dt><dd dir="ltr">${esc(N[e.f].ip)}</dd><dt>${esc(t$('to'))}</dt><dd dir="ltr">${esc(N[e.to].ip)}</dd><dt>${esc(t$('size'))}</dt><dd>${e.size} B</dd><dt>${esc(t$('time'))}</dt><dd>${(e.sim / 1000).toFixed(3)}s</dd><dt>${esc(t$('info'))}</dt><dd dir="ltr">${esc(e.info)}</dd></dl>
      <h2 style="margin-top:16px">${esc(t$('enc'))}</h2><div class="enc" dir="ltr">${enc}</div>`;
    $('toStep').onclick = () => { S.sel = null; focus(); };
    return;
  }
  if (S.cur < 0) {
    el.innerHTML = `<span class="tag"><span class="dot" style="--c:${COL[fam]}"></span>${esc((CATS.find(c => c.id === p.cat) || {})[L] || '')}</span>
      <h3>${esc(p.n)}</h3><p class="sub">${esc(p.f[L])}</p><p>${esc(p.d[L])}</p>
      <dl class="kv"><dt>${esc(t$('layer'))}</dt><dd>${p.layer.map(n => n + ' · ' + OSI[L][n - 1]).join(', ')}</dd><dt>${esc(t$('port'))}</dt><dd>${esc(p.port)}</dd><dt>${esc(t$('transport'))}</dt><dd>${esc(p.tr)}</dd><dt>${esc(t$('rfc'))}</dt><dd>${esc(p.rfc)}</dd><dt>${esc(t$('steps'))}</dt><dd>${p.s.length}</dd></dl>
      <p class="note">${esc(t$('hint'))}</p>${libFor(p) ? `<p><button class="back" data-lib="${libFor(p).id}">${esc(t$('readLib'))} →</button></p>` : ''}`;
    return;
  }
  const s = p.s[S.cur], ev = S.tl.ev.map((e, i) => [e, i]).filter(([e]) => e.i === S.cur);
  el.innerHTML = `<span class="tag">${esc(t$('stepOf')(S.cur + 1, p.s.length))} · ${esc(p.n)}</span>
    <h3>${esc(L === 'ar' ? s[1] : s[0])}</h3><p>${esc(L === 'ar' ? s[3] : s[2])}</p>
    ${ev.length ? `<h2>${esc(t$('inStep'))}</h2><ul class="pkl">${ev.map(([e, i]) => `<li><button data-i="${i}" style="--c:${COL[e.fam]}"><b>${esc(e.k)}</b><span dir="ltr">${esc(e.info)}</span><small>${esc(nm(e.f))} → ${esc(nm(e.to))} · ${e.size} B</small></button></li>`).join('')}</ul>` : `<p class="note">${esc(t$('noPk'))}</p>`}
    <p style="margin-top:14px"><button class="back" id="toOv">${esc(t$('overview'))}</button></p>`;
  $('toOv').onclick = () => { setPlay(false); S.t = 0; S.sel = null; };
}
function cap() {
  const p = S.p, L = lang;
  let s, b;
  if (S.sel != null) { const e = S.tl.ev[S.sel]; s = `${t$('packet')} #${S.sel + 1}`; b = `${e.k} · ${nm(e.f)} → ${nm(e.to)}`; }
  else if (S.cur < 0) { s = p.f[L]; b = p.n; }
  else { s = t$('stepOf')(S.cur + 1, p.s.length); b = L === 'ar' ? p.s[S.cur][1] : p.s[S.cur][0]; }
  if ($('capT').textContent !== b) { $('capT').textContent = b; $('capS').textContent = s; }
}

/* ── sequence view ── */
let seqEls = [];
function seqBuild() {
  const p = S.p, ev = S.tl.ev, wrap = $('seqWrap'), el = $('seq');
  const actors = []; ev.forEach(e => { for (const n of [e.f, e.to]) if (!actors.includes(n)) actors.push(n); });
  if (!actors.length) p.nodes.forEach(n => actors.push(n));
  const W = Math.max(420, wrap.clientWidth - 16), pad = 70, gap = actors.length > 1 ? (W - pad * 2) / (actors.length - 1) : 0;
  const X = n => { const i = actors.indexOf(n); return lang === 'ar' ? W - pad - i * gap : pad + i * gap; };
  let y = 70, body = '', lines = '';
  const marks = Object.keys(COL).map(f => `<marker id="m-${f}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" fill="${COL[f]}"/></marker>`).join('');
  const meta = [];
  p.s.forEach((s, si) => {
    body += `<text class="stl" x="12" y="${y}">${esc(t$('stepOf')(si + 1, p.s.length))} · ${esc(lang === 'ar' ? s[1] : s[0])}</text><line class="row" x1="0" x2="${W}" y1="${y + 8}" y2="${y + 8}"/>`;
    y += 34;
    ev.forEach((e, i) => {
      if (e.i !== si) return;
      const x1 = X(e.f), x2 = X(e.to), c = COL[e.fam];
      lines += `<line class="ar" id="sa${i}" x1="${x1}" y1="${y}" x2="${x1}" y2="${y}" stroke="${c}" marker-end="url(#m-${e.fam})" style="display:none"/>` +
        `<text class="lb" id="sl${i}" x="${(x1 + x2) / 2}" y="${y - 7}" text-anchor="middle" fill="${c}" style="display:none">${esc(e.info.length > 46 ? e.info.slice(0, 44) + '…' : e.info)}</text>`;
      meta.push({i, x1, x2, y});
      y += 40;
    });
    y += 10;
  });
  const H = y + 20;
  const head = actors.map(n => `<text x="${X(n)}" y="18" text-anchor="middle">${esc(nm(n))}</text><text class="ip" x="${X(n)}" y="36" text-anchor="middle" direction="ltr">${esc(N[n].ip)}</text><line class="life" x1="${X(n)}" x2="${X(n)}" y1="46" y2="${H}"/>`).join('');
  el.setAttribute('width', W); el.setAttribute('height', H); el.setAttribute('viewBox', `0 0 ${W} ${H}`);
  el.innerHTML = `<defs>${marks}</defs>${head}${body}${lines}`;
  seqEls = meta.map(m => ({...m, a: $('sa' + m.i), l: $('sl' + m.i)}));
}
function seqFrame() {
  if (S.view !== 'seq') return;
  const ev = S.tl.ev; let lastY = null;
  seqEls.forEach(m => {
    const e = ev[m.i];
    if (S.t < e.t0) { m.a.style.display = m.l.style.display = 'none'; return; }
    const u = Math.min(1, (S.t - e.t0) / (e.t1 - e.t0));
    m.l.style.display = '';
    m.a.style.display = u < 0.08 ? 'none' : '';
    m.a.setAttribute('x2', m.x1 + (m.x2 - m.x1) * ease(u));
    if (u < 1) lastY = m.y;
  });
  if (lastY != null && S.playing) { const w = $('seqWrap'); if (lastY > w.scrollTop + w.clientHeight - 60 || lastY < w.scrollTop) w.scrollTop = lastY - w.clientHeight / 2; }
}

/* ── sidebar ── */
function list() {
  const q = S.q.trim().toLowerCase();
  const show = PR.filter(p => (S.cat === 'all' || p.cat === S.cat) && (!q || [p.n, p.f.en, p.f.ar, p.id, p.port].join(' ').toLowerCase().includes(q)));
  $('cats').innerHTML = CATS.map(c => `<button data-c="${c.id}" aria-pressed="${S.cat === c.id}">${esc(c[lang])}<i>${c.id === 'all' ? PR.length : PR.filter(p => p.cat === c.id).length}</i></button>`).join('');
  $('plist').innerHTML = show.length ? show.map(p => {
    const on = S.p && p.id === S.p.id;
    return `<li class="${on ? 'on' : ''}"><button data-id="${p.id}" aria-expanded="${on}"><span class="dot" style="--c:${COL[famOf(p)]}"></span><span class="pn"><b>${esc(p.n)}</b><span>${esc(p.f[lang])}</span></span><span class="lay">L${p.layer.join('/')}</span></button>
      ${on ? `<ol class="steps">${p.s.map((s, i) => `<li data-s="${i}"><button data-step="${i}"><i>${i + 1}</i><span>${esc(lang === 'ar' ? s[1] : s[0])}</span></button></li>`).join('')}</ol>` : ''}</li>`;
  }).join('') : `<li class="none">${esc(t$('none'))}</li>`;
  stepMarks();
}
function stepMarks() {
  document.querySelectorAll('.steps li').forEach(li => {
    const i = +li.dataset.s, st = S.tl.st[i];
    li.classList.toggle('done', S.t >= st.b && i !== S.cur);
    li.classList.toggle('cur', i === S.cur);
  });
}
function osi() {
  $('osi').innerHTML = [1, 2, 3, 4, 5, 6, 7].map(n => `<li class="${S.p.layer.includes(n) ? 'on' : ''}" title="${esc(OSI[lang][n - 1])}">${n}</li>`).join('');
  $('osiName').textContent = S.p.layer.map(n => OSI[lang][n - 1]).join(' + ');
}
function ticks() {
  const bar = $('bar'); bar.querySelectorAll('.tick').forEach(t => t.remove());
  S.tl.st.forEach(s => { const d = document.createElement('div'); d.className = 'tick'; d.style.insetInlineStart = (s.a / S.tl.total * 100) + '%'; bar.appendChild(d); });
}
function keyLegend() {
  $('key').innerHTML = Object.keys(COL).map(f => `<span class="tag"><span class="dot" style="--c:${COL[f]}"></span>${esc(FAMN[f][lang])}</span>`).join('');
}

/* ── controls ── */
function setPlay(on) {
  S.playing = on; if (on) S.sel = null;
  $('tPlay').textContent = t$(on ? 'pause' : 'play');
  $('icPlay').innerHTML = on ? '<path d="M6 4h4v16H6zM14 4h4v16h-4z"/>' : '<path d="M7 4v16l13-8z"/>';
}
function play() {
  if (S.playing) { setPlay(false); return; }
  if (S.t >= S.tl.total) S.t = 0;
  S.stopAt = null; setPlay(true);
}
function step() {
  const st = S.tl.st; const i = st.findIndex(s => s.b > S.t + 1);
  if (i < 0) return;
  S.t = Math.max(S.t, st[i].a); S.stopAt = st[i].b; setPlay(true);
}
function back() {
  const st = S.tl.st; let j = -1;
  st.forEach((s, i) => { if (s.b < S.t - 5) j = i; });
  setPlay(false); S.sel = null; S.stopAt = null;
  S.t = j < 0 ? 0 : st[j].b;
}
function reset() { setPlay(false); S.t = 0; S.sel = null; S.stopAt = null; }
function goStep(i) { const st = S.tl.st[i]; S.sel = null; S.t = st.a; S.stopAt = st.b; setPlay(true); }
function pick(i) { setPlay(false); S.stopAt = null; S.sel = i; S.t = Math.max(S.t, S.tl.ev[i].t1); focus(); }

$('bPlay').onclick = play; $('bStep').onclick = step; $('bBack').onclick = back; $('bReset').onclick = reset;
$('speed').onclick = () => { S.speed = SPEEDS[(SPEEDS.indexOf(S.speed) + 1) % SPEEDS.length]; $('speed').textContent = S.speed + '×'; };
$('vNet').onclick = () => view('net'); $('vSeq').onclick = () => view('seq');
function view(v) {
  S.view = v; $('stage').classList.toggle('seq', v === 'seq');
  $('vNet').setAttribute('aria-pressed', v === 'net'); $('vSeq').setAttribute('aria-pressed', v === 'seq');
  if (v === 'seq') seqBuild(); else snap = true;
}
$('plist').onclick = e => {
  const s = e.target.closest('[data-step]'); if (s) { goStep(+s.dataset.step); return; }
  const b = e.target.closest('[data-id]'); if (b) select(b.dataset.id);
};
$('cats').onclick = e => { const b = e.target.closest('[data-c]'); if (b) { S.cat = b.dataset.c; list(); } };
$('q').oninput = e => { S.q = e.target.value; list(); };
$('q').onkeydown = e => { if (e.key === 'Enter') { const b = $('plist').querySelector('[data-id]'); if (b) select(b.dataset.id); } };
$('rows').onclick = e => { const r = e.target.closest('tr[data-i]'); if (r) pick(+r.dataset.i); };
$('info').onclick = e => { const b = e.target.closest('.pkl [data-i]'); if (b) pick(+b.dataset.i); const l = e.target.closest('[data-lib]'); if (l) openLib(l.dataset.lib); };
$('toList').onclick = e => { e.preventDefault(); $('list').scrollIntoView({behavior: 'smooth'}); };
{
  const bar = $('bar'); let drag = false;
  const at = ev => { const r = bar.getBoundingClientRect(); let f = (ev.clientX - r.left) / r.width; if (lang === 'ar') f = 1 - f; S.t = Math.max(0, Math.min(1, f)) * S.tl.total; S.sel = null; S.stopAt = null; };
  bar.addEventListener('pointerdown', ev => { drag = true; bar.setPointerCapture(ev.pointerId); setPlay(false); at(ev); });
  bar.addEventListener('pointermove', ev => { if (drag) at(ev); });
  bar.addEventListener('pointerup', () => { drag = false; });
  bar.addEventListener('keydown', ev => { if (ev.key === 'ArrowRight') { ev.preventDefault(); ev.stopPropagation(); step(); } if (ev.key === 'ArrowLeft') { ev.preventDefault(); ev.stopPropagation(); back(); } });
}
document.addEventListener('keydown', e => {
  if (e.target.matches('input') || e.metaKey || e.altKey) { if (e.key === 'Escape') e.target.blur(); return; }
  if ((e.ctrlKey && e.key.toLowerCase() === 'k') || e.key === '/') { e.preventDefault(); $('q').focus(); return; }
  if (e.ctrlKey || S.page === 'os') return;
  const k = e.key;
  if (k === ' ' && !e.target.matches('button')) { e.preventDefault(); play(); }
  else if (k === 'ArrowRight' && !e.target.closest('.bar')) step();
  else if (k === 'ArrowLeft' && !e.target.closest('.bar')) back();
  else if (k === 'r' || k === 'R') reset();
  else if (k === 'v' || k === 'V') view(S.view === 'net' ? 'seq' : 'net');
  else if (k === ']' || k === '[') { const i = PR.indexOf(S.p) + (k === ']' ? 1 : -1); select(PR[(i + PR.length) % PR.length].id); }
});
addEventListener('hashchange', route2);
function route2() {
  const h = location.hash.slice(1);
  if (h === 'os' || h.startsWith('os/')) page('os', true);
  else if (h === 'library' || h.startsWith('lib-')) { page('library', true); if (h.startsWith('lib-')) openLib(h.slice(4), true); }
  else if (h === 'numbers') page('numbers', true);
  else if (PR.some(p => p.id === h)) { page('lessons', true); if (h !== S.p.id) select(h, true); }
}

/* ── language ── */
function setLang(l) {
  lang = l; try { localStorage.setItem('hkp-lang', l); } catch (e) {}
  document.documentElement.lang = l; document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-t]').forEach(el => { el.textContent = t$(el.dataset.t); });
  $('q').placeholder = t$('search'); $('lang').textContent = t$('lang');
  setPlay(S.playing);
  const keep = S.p && {t: S.t, cur: S.cur};
  board(); keyLegend();
  $('lq').placeholder = t$('libSearch'); $('nq').placeholder = t$('numSearch');
  if (S.p) { const id = S.p.id, t = keep.t; select(id, true); S.t = t; }
  libRender(); numRender();
}
$('lang').onclick = () => setLang(lang === 'en' ? 'ar' : 'en');


/* ── library ── */
const LIB = window.HK_LIB || [], LCATS = window.HK_LIBCATS || [];
const LS = {cat: 'all', q: '', hit: null}, NS = {tab: 'ports', q: ''};
const libFor = p => LIB.find(e => e.id === p.id) || LIB.find(e => e.les === p.id);
function libShow() {
  const q = LS.q.trim().toLowerCase();
  return LIB.filter(e => (LS.cat === 'all' || e.c === LS.cat) && (!q || [e.id, e.n, e.f, e.p, e.std, e.en, e.ar, ...e.v.map(v => v.join(' '))].join(' ').toLowerCase().includes(q)));
}
function card(e) {
  const L = lang, les = e.les && PR.some(p => p.id === e.les);
  return `<article class="card${LS.hit === e.id ? ' hit' : ''}" id="card-${e.id}"><header><h3>${esc(e.n)}</h3><span class="lay">L${e.L.join('/')}</span></header>
    <p class="sub">${esc(e.f)}</p><p>${esc(L === 'ar' ? e.ar : e.en)}</p>
    <dl class="kv"><dt>${esc(t$('ports'))}</dt><dd dir="ltr">${esc(e.p)}</dd><dt>${esc(t$('std'))}</dt><dd dir="ltr">${esc(e.std)}</dd></dl>
    ${e.v.length ? `<h4>${esc(t$('vars'))}</h4><ul class="vars">${e.v.map(v => `<li><b dir="ltr">${esc(v[0])}</b><span>${esc(L === 'ar' ? v[2] : v[1])}</span></li>`).join('')}</ul>` : ''}
    ${les ? `<button class="btn" data-les="${e.les}"><svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M7 4v16l13-8z"/></svg>${esc(t$('watch'))}</button>` : ''}</article>`;
}
function libRender() {
  if (!LIB.length) return;
  $('libSub').textContent = t$('libSub')(LIB.length, LIB.reduce((a, e) => a + e.v.length, 0), LCATS.length);
  $('lcats').innerHTML = [{id: 'all', en: T.en.allCats, ar: T.ar.allCats}, ...LCATS].map(c => `<button data-lc="${c.id}" aria-pressed="${LS.cat === c.id}"><span>${esc(c[lang])}</span><i>${c.id === 'all' ? LIB.length : LIB.filter(e => e.c === c.id).length}</i></button>`).join('');
  const show = libShow();
  if (!show.length) { $('lcards').innerHTML = `<p class="none">${esc(t$('noLib'))}</p>`; return; }
  $('lcards').innerHTML = LCATS.map(c => { const g = show.filter(e => e.c === c.id); return g.length ? `<h2 class="cath">${esc(c[lang])}</h2><div class="cards">${g.map(card).join('')}</div>` : ''; }).join('');
}
function openLib(id, fromHash) {
  const e = LIB.find(x => x.id === id); if (!e) return;
  LS.hit = id; LS.q = ''; $('lq').value = ''; LS.cat = 'all';
  if (S.page !== 'library') page('library', true); else libRender();
  if (!fromHash) { try { history.replaceState(null, '', '#lib-' + id); } catch (err) {} }
  const el = $('card-' + id); if (el) el.scrollIntoView({block: 'start'});
}
$('lcats').onclick = e => { const b = e.target.closest('[data-lc]'); if (b) { LS.cat = b.dataset.lc; LS.hit = null; libRender(); scrollTo(0, 0); } };
$('lq').oninput = e => { LS.q = e.target.value; LS.hit = null; libRender(); };
$('lcards').onclick = e => { const b = e.target.closest('[data-les]'); if (b) { page('lessons'); select(b.dataset.les); } };

/* ── numbers ── */
const NUM = window.HK_NUM || {ports: [], proto: [], eth: []};
function numRender() {
  const q = NS.q.trim().toLowerCase(), f = r => !q || r.join(' ').toLowerCase().includes(q);
  let head, rows;
  if (NS.tab === 'ports') { head = [t$('hPort'), t$('hTr'), t$('hSvc'), t$('hAlias'), t$('hDesc')]; rows = NUM.ports.filter(f); }
  else if (NS.tab === 'proto') { head = [t$('hNum'), t$('hName'), t$('hDesc')]; rows = NUM.proto.filter(f); }
  else { head = [t$('hVal'), t$('hName'), t$('hDesc')]; rows = NUM.eth.filter(f); }
  $('ntable').innerHTML = `<thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('') || `<tr class="empty"><td colspan="${head.length}">${esc(t$('noLib'))}</td></tr>`}</tbody>`;
  document.querySelectorAll('.ntabs button').forEach(b => b.setAttribute('aria-pressed', b.dataset.n === NS.tab));
}
document.querySelector('.ntabs').onclick = e => { const b = e.target.closest('[data-n]'); if (b) { NS.tab = b.dataset.n; numRender(); } };
$('nq').oninput = e => { NS.q = e.target.value; numRender(); };

/* ── operating systems: the self-contained app in os/, loaded on first open ── */
let osFrame = null;
function osOpen(at) {
  if (!osFrame) {
    osFrame = document.createElement('iframe');
    osFrame.title = 'Operating systems';
    osFrame.src = 'os/index.html' + (at ? '#/' + at : '');
    osFrame.onload = () => { osFrame.contentWindow.addEventListener('hashchange', osUrl); osUrl(); osFrame.contentWindow.focus(); };
    $('osView').append(osFrame);
  } else {
    if (at && osFrame.contentWindow.location.hash !== '#/' + at) osFrame.contentWindow.location.hash = '#/' + at;
    osFrame.contentWindow.focus();
  }
  osUrl();
}
function osUrl() {   // keep the address shareable: #os/<lesson>/<step>
  if (S.page !== 'os') return;
  let h = '';
  try { h = osFrame.contentWindow.location.hash.slice(2); } catch (e) {}
  if (!h && location.hash.startsWith('#os')) return;
  try { history.replaceState(null, '', h ? '#os/' + h : '#os'); } catch (e) {}
}

/* ── pages ── */
S.page = 'lessons';
function page(pg, fromHash) {
  S.page = pg; document.body.dataset.page = pg;
  $('libView').hidden = pg !== 'library'; $('numView').hidden = pg !== 'numbers'; $('osView').hidden = pg !== 'os';
  document.querySelectorAll('.tabs button').forEach(b => b.setAttribute('aria-pressed', b.dataset.page === pg));
  if (pg !== 'lessons') setPlay(false);
  if (pg === 'os') { osOpen(fromHash ? location.hash.slice(4) : ''); return; }
  if (pg === 'library') libRender(); else if (pg === 'numbers') numRender(); else { snap = true; focus(); }
  if (!fromHash) { const h = pg === 'lessons' ? S.p.id : pg; try { history.replaceState(null, '', '#' + h); } catch (err) { location.hash = h; } }
}
document.querySelector('.tabs').onclick = e => { const b = e.target.closest('[data-page]'); if (b) { page(b.dataset.page); scrollTo(0, 0); } };

/* ── resize, export, reload ── */
const ro = new ResizeObserver(() => { focus(); snap = true; if (S.view === 'seq') seqBuild(); });
ro.observe(svg); ro.observe($('seqWrap'));
addEventListener('claude:export', e => {
  e.detail.setRows('#plist', PR.map(p => ({Protocol: p.n, Name: p.f.en, Arabic: p.f.ar, Layer: p.layer.join('/'), Port: p.port, Transport: p.tr, 'Defined in': p.rfc, Steps: p.s.map(s => s[0]).join(' → ')})));
  e.detail.setRows('#lcards', LIB.map(x => ({Category: (LCATS.find(c => c.id === x.c) || {}).en, Protocol: x.n, Name: x.f, Layers: x.L.join('/'), 'Ports / numbers': x.p, Standard: x.std, English: x.en, Arabic: x.ar, Variants: x.v.map(v => v[0] + ': ' + v[1]).join(' | ')})));
});
window.claude?.hot?.snapshot?.(() => ({id: S.p && S.p.id, lang, view: S.view, page: S.page}));
function start(d) {
  d = d || {};
  if (d.lang) lang = d.lang;
  setLang(lang);
  const h = location.hash.slice(1);
  select(PR.some(p => p.id === h) ? h : (d.id || 'http'), !PR.some(p => p.id === h) && h !== '');
  if (d.view) view(d.view);
  page('lessons', true);
  if (h) route2(); else if (d.page && d.page !== 'lessons') page(d.page);
  requestAnimationFrame(loop);
}
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data ?? {});
}
