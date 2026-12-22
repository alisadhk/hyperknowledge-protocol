/*!
 * Hyper Knowledge Protocol
 * © 2026 HK · Hyper Knowledge. All rights reserved except as granted by the MIT License (see LICENSE).
 * https://hyperknowledge.info/ · https://github.com/alisadhk
 */
// Protocol lessons, library, numbers, and everything the tabs share (search, theme, language, about).
{
const H = window.HK, {esc, store, layout: LY} = H, OS = H.os;
const N = window.HK_NODES, LINKS = window.HK_LINKS, PR = window.HK_PROTOCOLS, CATS = window.HK_CATS, STK = window.HK_STACK, FAM = window.HK_FAM;
const $ = id => document.getElementById(id);
const COL = {name:'var(--name)', link:'var(--link)', app:'var(--app)', sec:'var(--sec)', ctl:'var(--ctl)'};
const FAMN = {name:{en:'Naming & time',ar:'الأسماء والوقت'}, link:{en:'Link & transport',ar:'الربط والنقل'}, app:{en:'Application',ar:'التطبيقات'}, sec:{en:'Security',ar:'الأمان'}, ctl:{en:'Control',ar:'التحكم'}};
const CATC = {core:'link', lan:'ctl', ha:'ctl', route:'ctl', app:'app', sec:'sec', ops:'name'};
const OSI = {en:['Physical','Data link','Network','Transport','Session','Presentation','Application'], ar:['الفيزيائية','ربط البيانات','الشبكة','النقل','الجلسة','العرض','التطبيقات']};
const T = {
 en:{tag:'See how the network talks, packet by packet', osi:'OSI layer', protocols:'Protocols', network:'Network', sequence:'Sequence', step:'Step', reset:'Reset', flow:'Packet flow',
   foot:'Official MikroTik Training Center · Baghdad', keys:'Keys: Space play · → step · ← back · R reset · V view · / search', docip:'Addresses use documentation ranges (RFC 5737)',
   play:'Play', pause:'Pause', search:'Search protocols', layer:'Layer', port:'Port', transport:'Transport', rfc:'Defined in', steps:'Steps', stepOf:(a,b)=>`Step ${a} of ${b}`,
   inStep:'Packets in this step', packet:'Packet', backStep:'Back to the step', overview:'Overview', enc:'Encapsulation, outermost first', from:'From', to:'To', size:'Size', time:'Time', info:'Info',
   hint:'Press Play to watch every step, or Step to go one stage at a time. Click any packet to open its layers.', none:'No protocols match that search.', ready:'Ready', noPk:'No packets in this step: read the note, then continue.', lang:'عربي', prev:'Back', next:'Next', lesson:'Lesson', keyPts:'Key points', bytes:'Byte by byte', bytesN:n=>`${n} bytes on the wire`, more:n=>`+ ${n} bytes of data`, noteenc:'Encrypted: only the two ends can read this part.', notelen:'Carried as data. The lesson does not list its bytes.', notetag:'Tag added by the switch; the lesson does not set a VLAN ID here.', bytesNote:'Built from this lesson\'s addresses, lengths and flags. Values marked “sample” differ on a real network.', searchO:'Search OS lessons', theme:'Light or dark', about:'About', doneN:'completed', close:'Close', browse:'Browse', osT:'Operating systems', tables:'Tables', empty:'Press Play or Step to send the first packet.',
   pgL:'Animated lessons', pgO:'Operating systems', pgB:'Protocol library', pgN:'Ports & numbers', libT:'Protocol library', numT:'Ports & numbers', numSub:'Well-known TCP/UDP ports, IP protocol numbers and EtherTypes.',
   nPorts:'TCP / UDP ports', nProto:'IP protocol numbers', nEth:'EtherTypes', numSrc:'Sources: IANA Service Name and Port Number registry and Protocol Numbers registry (via the Debian netbase copy), IEEE EtherType registry. Only well-known entries are listed; the full registries are at iana.org.',
   libSub:(a,b,c)=>`${a} protocols and ${b} variants and sub-protocols in ${c} categories, each explained in English and Arabic.`, allCats:'All categories', watch:'Watch it animated', vars:'Variants and sub-protocols', std:'Standard', ports:'Ports / numbers', readLib:'Read more in the library', libSearch:'Search the library', numSearch:'Filter by number or name', noLib:'Nothing matches that search.',
   hPort:'Port', hTr:'Transport', hSvc:'Service', hAlias:'Also known as', hDesc:'Description', hNum:'Number', hName:'Name', hVal:'Value'},
 ar:{tag:'شاهد كيف تتكلم الشبكة، حزمة بعد حزمة', osi:'طبقة OSI', protocols:'البروتوكولات', network:'الشبكة', sequence:'التسلسل', step:'خطوة', reset:'إعادة', flow:'تدفق الحزم',
   foot:'مركز تدريب MikroTik الرسمي · بغداد', keys:'الاختصارات: Space تشغيل · → خطوة · ← رجوع · R إعادة · V العرض · / بحث', docip:'العناوين من نطاقات التوثيق (RFC 5737)',
   play:'تشغيل', pause:'إيقاف', search:'ابحث عن بروتوكول', layer:'الطبقة', port:'المنفذ', transport:'النقل', rfc:'المرجع', steps:'الخطوات', stepOf:(a,b)=>`الخطوة ${a} من ${b}`,
   inStep:'حزم هذه الخطوة', packet:'حزمة', backStep:'رجوع للخطوة', overview:'نظرة عامة', enc:'التغليف، من الخارج للداخل', from:'من', to:'إلى', size:'الحجم', time:'الوقت', info:'التفاصيل',
   hint:'اضغط تشغيل لمشاهدة كل الخطوات، أو خطوة للتقدم مرحلة واحدة. اضغط على أي حزمة لترى طبقاتها.', none:'لا يوجد بروتوكول بهذا الاسم.', ready:'جاهز', noPk:'لا توجد حزم في هذه الخطوة: اقرأ الشرح ثم تابع.', lang:'English', prev:'رجوع', next:'التالي', lesson:'الدرس', keyPts:'أهم النقاط', bytes:'بايت بايت', bytesN:n=>`${n} بايت على السلك`, more:n=>`+ ${n} بايت من البيانات`, noteenc:'مشفّر: لا يقرأ هذا الجزء إلا الطرفان.', notelen:'محمول كبيانات، والدرس لا يذكر بايتاته.', notetag:'علامة يضيفها السويج، والدرس لا يحدد رقم VLAN هنا.', bytesNote:'مبنية من عناوين هذا الدرس وأطواله وأعلامه. القيم المعلّمة sample تختلف في الشبكة الحقيقية.', searchO:'ابحث في دروس الأنظمة', theme:'فاتح أو داكن', about:'حول الموقع', doneN:'مكتمل', close:'إغلاق', browse:'تصفّح', osT:'أنظمة التشغيل', tables:'الجداول', empty:'اضغط تشغيل أو خطوة لإرسال أول حزمة.',
   pgL:'الدروس المتحركة', pgO:'أنظمة التشغيل', pgB:'مكتبة البروتوكولات', pgN:'المنافذ والأرقام', libT:'مكتبة البروتوكولات', numT:'المنافذ والأرقام', numSub:'منافذ TCP و UDP المعروفة وأرقام بروتوكولات IP وأنواع الإيثرنت.',
   nPorts:'منافذ TCP / UDP', nProto:'أرقام بروتوكولات IP', nEth:'أنواع EtherType', numSrc:'المصادر: سجل أسماء الخدمات والمنافذ وسجل أرقام البروتوكولات من IANA (عبر نسخة Debian netbase)، وسجل EtherType من IEEE. القائمة تضم المعروف فقط، والسجلات الكاملة في iana.org.',
   libSub:(a,b,c)=>`${a} بروتوكول و${b} نوعاً فرعياً في ${c} تصنيفاً، كلها مشروحة بالعربي والإنجليزي.`, allCats:'كل التصنيفات', watch:'شاهده متحركاً', vars:'الأنواع والبروتوكولات الفرعية', std:'المعيار', ports:'المنافذ / الأرقام', readLib:'اقرأ المزيد في المكتبة', libSearch:'ابحث في المكتبة', numSearch:'صفّ حسب الرقم أو الاسم', noLib:'لا توجد نتائج لهذا البحث.',
   hPort:'المنفذ', hTr:'النقل', hSvc:'الخدمة', hAlias:'أسماء أخرى', hDesc:'الوصف', hNum:'الرقم', hName:'الاسم', hVal:'القيمة'}
};

let lang = store.get('hkp-lang', 'en');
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
/* ── the stage: only this lesson's devices, placed close together ── */
const svg = $('net');
const isIp = s => /^\d+\./.test(s);
let place = {}, wires = {};
const wireOf = (a, b) => wires[a + '>' + b];
function board() {
  const act = pNodes(S.p), edges = new Map();
  S.tl.ev.forEach(e => e.path.forEach((n, i) => { if (i) { const p = [e.path[i - 1], n].sort(); edges.set(p.join('-'), p); } }));
  LINKS.forEach(([a, b]) => { if (act.has(a) && act.has(b)) { const p = [a, b].sort(); if (![...edges.values()].some(x => x.includes(a)) || ![...edges.values()].some(x => x.includes(b))) edges.set(p.join('-'), p); } });
  place = {};
  for (const id of act) { const n = N[id], [u, v] = LY.toUV(n.x, n.y), [w, d] = H.FOOT[n.t]; place[id] = {u, v, w: H.slabW(nm(id), w - 34), d: Math.max(d, isIp(N[id].ip) ? 132 : 104), tall: H.TALL[n.t]}; }
  LY.settle(place, [...edges.values()], 150, 84);
  wires = {};
  let cables = '';
  for (const [key, [a, b]] of edges) { const c = LY.cable(place, a, b); wires[a + '>' + b] = {id: key, pts: c}; wires[b + '>' + a] = {id: key, pts: [...c].reverse()}; cables += `<g class="lnk solid" id="l-${key}">${H.cableArt(c)}</g>`; }
  S.tl.ev.forEach(e => { e.pts = e.path.slice(1).flatMap((n, i) => { const w = wireOf(e.path[i], n); return w ? (i ? w.pts.slice(1) : w.pts) : []; }); e.len = LY.length(e.pts); });
  const ids = Object.keys(place).sort((a, b) => place[a].u + place[a].v - place[b].u - place[b].v);
  svg.innerHTML = H.grid(-900, 2500, -700, 1700) + cables + ids.map(id => { const p = place[id], [x, y] = LY.toXY(p.u, p.v); const holo = H.HOLO[id] || []; return `<g class="nd" id="n-${id}" style="--a:var(--n-${holo[1] || H.NEON[N[id].t]})">${H.slab(x, y, p.w, p.d, nm(id), N[id].ip)}<g class="body">${H.DEV[N[id].t](x, y, {ic: holo[0]})}</g></g>`; }).join('') + '<g id="pk"></g>';
}

/* ── state ── */
const S = {p: null, tl: null, t: 0, playing: false, stopAt: null, speed: 1, view: 'net', sel: null, cat: 'all', q: '', cur: -2, flyKey: '', rowKey: '', infoKey: ''};
const SPEEDS = [0.5, 1, 2, 4];
const vb = {x: 0, y: 0, w: 1600, h: 1000}, tgt = {x: 0, y: 0, w: 1600, h: 1000};

function timeline(p) {
  const ev = [], st = []; let t = 300, sim = 0;
  p.s.forEach((s, i) => {
    const a = t, pk = s.slice(4);
    pk.forEach(str => {
      const [ft, k, info, size] = str.split('|'), [f, to] = ft.split('>');
      const path = route(f, to), dur = Math.min(2600, 650 + (path.length - 1) * 480);
      sim += (path.length - 1) * 2.9 + 0.4;
      ev.push({i, f, to, k, info, size: +size, path, t0: t, t1: t + dur, sim, fam: FAM(k)});
      t += dur + 170;
    });
    t = Math.max(t, a + H.readMs(lang === 'ar' ? s[3] : s[2]));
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
  pool.clear(); board();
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
  if (Object.keys(place).length <= 7) ids = Object.keys(place);   // small network: keep every device in view
  const cur = S.sel != null ? [S.tl.ev[S.sel]] : S.tl.ev.filter(e => e.i === S.cur);
  Object.assign(tgt, LY.view(LY.bounds(ids.map(i => place[i]), cur.flatMap(e => e.pts)), svg));
}
let snap = true;

/* ── packets ── */
const pool = new Map();
function pkEl(e, idx) {
  let g = pool.get(idx);
  if (!g) {
    g = H.packet(e.k, COL[e.fam]); $('pk').appendChild(g); pool.set(idx, g);
  }
  return g;
}
const ease = H.ease;

/* ── frame ── */
let last = 0;
function loop(now) {
  const dt = last ? Math.min(64, now - last) : 16; last = now;
  if (S.playing) {
    S.t += dt * S.speed;
    if (S.stopAt != null && S.t >= S.stopAt) { S.t = S.stopAt; S.stopAt = null; setPlay(false); }
    if (S.t >= S.tl.total) { S.t = S.tl.total; setPlay(false); }
  }
  if (S.page === 'lessons') frame(dt); else OS.frame(dt);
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
      const u = ease((S.t - e.t0) / (e.t1 - e.t0));
      H.movePacket(pkEl(e, i), e.pts, e.len, u, 1.6);
    }
  });
  for (const [i, g] of pool) if (!fly.includes(i)) { g.remove(); pool.delete(i); }
  const fk = fly.join(',');
  if (fk !== S.flyKey) {
    S.flyKey = fk;
    svg.querySelectorAll('.nd.hot').forEach(n => n.classList.remove('hot'));
    svg.querySelectorAll('.lnk.hot').forEach(n => n.classList.remove('hot'));
    fly.forEach(i => {
      const e = ev[i]; $('n-' + e.f).classList.add('hot'); $('n-' + e.to).classList.add('hot');
      e.path.forEach((n, j) => { if (j) { const w = wireOf(e.path[j - 1], n); if (w) $('l-' + w.id).classList.add('hot'); } });
    });
  }
  rows(); seqFrame(); info(); cap();
  const f = total ? S.t / total * 100 : 0;
  $('fill').style.width = f + '%'; $('knob').style.insetInlineStart = f + '%'; $('bar').setAttribute('aria-valuenow', Math.round(f));
  $('bBack').disabled = S.t <= 0;
  if (S.t >= total && total) markDone(S.p.id);
}

/* ── table ── */
const ipOf = id => N[id].ip.startsWith('AS') || N[id].ip === 'L2' ? nm(id) : N[id].ip;
function rows() {
  const ev = S.tl.ev, shown = ev.map((e, i) => [e, i]).filter(([e]) => S.t >= e.t0);
  const key = shown.map(([e, i]) => i + (S.t < e.t1 ? 'f' : '')).join() + '|' + S.sel + lang;
  if (key === S.rowKey) return; S.rowKey = key;
  const tb = $('rows');
  if (!shown.length) { tb.innerHTML = `<tr class="empty"><td colspan="7" dir="auto">${esc(t$('empty'))}</td></tr>`; return; }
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
      ${bytesHtml(e, stack)}<h2>${esc(t$('enc'))}</h2><div class="enc" dir="ltr">${enc}</div>`;
    bytesBind(el);
      $('toStep').onclick = () => { S.sel = null; focus(); };
    return;
  }
  const nav = `<div class="nav2"><button class="btn" data-nav="-1" ${S.cur < 0 ? 'disabled' : ''}>${esc(t$('prev'))}</button><button class="btn" data-nav="1" ${S.cur >= p.s.length - 1 ? 'disabled' : ''}>${esc(t$('next'))}</button></div>`;
  if (S.cur < 0) {
    el.innerHTML = `<span class="tag"><span class="dot" style="--c:${COL[fam]}"></span>${esc((CATS.find(c => c.id === p.cat) || {})[L] || '')}</span>
      <h3>${esc(p.n)}</h3><p class="sub">${esc(p.f[L])}</p><p class="say">${esc(p.d[L])}</p>${nav}
      <dl class="kv"><dt>${esc(t$('layer'))}</dt><dd>${p.layer.map(n => n + ' · ' + OSI[L][n - 1]).join(', ')}</dd><dt>${esc(t$('port'))}</dt><dd>${esc(p.port)}</dd><dt>${esc(t$('transport'))}</dt><dd>${esc(p.tr)}</dd><dt>${esc(t$('rfc'))}</dt><dd>${esc(p.rfc)}</dd><dt>${esc(t$('steps'))}</dt><dd>${p.s.length}</dd></dl>
      <p class="note">${esc(t$('hint'))}</p>${libFor(p) ? `<p><button class="back" data-lib="${libFor(p).id}">${esc(t$('readLib'))} →</button></p>` : ''}`;
    return;
  }
  const s = p.s[S.cur], ev = S.tl.ev.map((e, i) => [e, i]).filter(([e]) => e.i === S.cur);
  el.innerHTML = `<span class="tag">${esc(t$('stepOf')(S.cur + 1, p.s.length))} · ${esc(p.n)}</span>
    <h3>${esc(L === 'ar' ? s[1] : s[0])}</h3><p class="say">${esc(L === 'ar' ? s[3] : s[2])}</p>${nav}
    ${ev.length ? `<h2>${esc(t$('inStep'))}</h2><ul class="pkl">${ev.map(([e, i]) => `<li><button data-i="${i}" style="--c:${COL[e.fam]}"><b>${esc(e.k)}</b><span dir="ltr">${esc(e.info)}</span><small>${esc(nm(e.f))} → ${esc(nm(e.to))} · ${e.size} B</small></button></li>`).join('')}</ul>` : `<p class="note">${esc(t$('noPk'))}</p>`}
    <p style="margin-top:14px"><button class="back" id="toOv">${esc(t$('overview'))}</button></p>`;
  $('toOv').onclick = () => { setPlay(false); S.t = 0; S.sel = null; };
}
/* the packet's headers as bytes, with every field explained */
function bytesHtml(e, stack) {
  const first = S.tl.ev.find(x => x.k === e.k && (x.f === e.f && x.to === e.to || x.f === e.to && x.to === e.f)), w = H.wire(e, stack, first && first.f, N);
  let n = 0, hex = '', fields = '';
  w.layers.forEach((l, i) => {
    l.fields.forEach((f, j) => { for (let k = 0; k < f.len; k++) hex += `<i class="b${i % 5}" data-f="${i}-${j}">${l.bytes[f.at + k].toString(16).padStart(2, '0')}</i>`; });
    fields += `<details class="lyr b${i % 5}"${i === w.layers.length - 1 || l.fields.length && !w.layers.slice(i + 1).some(x => x.fields.length) ? ' open' : ''}><summary><b>${esc(l.name)}</b><span>${l.bytes.length ? `${n}–${n + l.bytes.length - 1}` : ''}</span></summary>${l.note ? `<p dir="auto">${esc(t$('note' + l.note))}</p>` : ''}${l.fields.map((f, j) => `<button data-f="${i}-${j}"><span>${esc(f.n)}</span><b>${esc(f.v)}</b></button>`).join('')}</details>`;
    n += l.bytes.length;
  });
  return `<h2>${esc(t$('bytes'))} · <span>${esc(t$('bytesN')(w.size))}</span></h2><div class="hex" dir="ltr">${hex}${w.rest ? `<em>${esc(t$('more')(w.rest))}</em>` : ''}</div><div class="flds" dir="ltr">${fields}</div><p class="note">${esc(t$('bytesNote'))}</p>`;
}
function bytesBind(el) {
  const mark = ev => { const t = ev.target.closest('[data-f]'); el.querySelectorAll('[data-f].on').forEach(n => n.classList.remove('on')); if (t) el.querySelectorAll(`[data-f="${t.dataset.f}"]`).forEach(n => n.classList.add('on')); return t; };
  el.querySelector('.hex').onpointerover = mark; el.querySelector('.flds').onpointerover = mark;
  el.querySelector('.hex').onclick = ev => { const t = mark(ev); if (t) { const b = el.querySelector(`.flds [data-f="${t.dataset.f}"]`); b.closest('details').open = true; b.scrollIntoView({block: 'nearest'}); } };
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
    return `<li class="${on ? 'on' : ''}"><button data-id="${p.id}" aria-expanded="${on}"><span class="dot" style="--c:${COL[famOf(p)]}"></span><span class="pn"><b>${esc(p.n)}</b><span>${esc(p.f[lang])}</span></span><span class="lay">${isDone(p.id) ? '<span class="tick2">✓</span> ' : ''}L${p.layer.join('/')}</span></button>
      ${on ? `<ol class="steps">${p.s.map((s, i) => `<li data-s="${i}"><button data-step="${i}"><i>${i + 1}</i><span>${esc(lang === 'ar' ? s[1] : s[0])}</span></button></li>`).join('')}</ol>` : ''}</li>`;
  }).join('') : `<li class="none">${esc(t$('none'))}</li>`;
  const dn = PR.filter(p => isDone(p.id)).length; $('lCount').textContent = `${dn} / ${PR.length}`; $('lProg').style.width = dn / PR.length * 100 + '%';
  stepMarks();
}
function stepMarks() {
  document.querySelectorAll('#plist .steps li').forEach(li => {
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
const playIcon = on => `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">${on ? '<path d="M6 4h4v16H6zM14 4h4v16h-4z"/>' : '<path d="M7 4v16l13-8z"/>'}</svg><span>${esc(t$(on ? 'pause' : 'play'))}</span>`;
function setPlay(on) { S.playing = on; if (on) S.sel = null; $('bPlay').innerHTML = playIcon(on); }
const done = new Set(JSON.parse(store.get('hkp-done', '[]')));
const isDone = id => done.has(id);
function markDone(id) { if (done.has(id)) return; done.add(id); store.set('hkp-done', JSON.stringify([...done])); if (!id.startsWith('os:')) list(); }
const nextSpeed = s => SPEEDS[(SPEEDS.indexOf(s) + 1) % SPEEDS.length];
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
$('speed').onclick = () => { S.speed = nextSpeed(S.speed); $('speed').textContent = S.speed + '×'; };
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
/* one search box: it searches whatever tab is open */
const PH = {lessons: 'search', os: 'searchO', library: 'libSearch', numbers: 'numSearch'};
const query = {lessons: '', os: '', library: '', numbers: ''};
$('q').oninput = e => { const q = query[S.page] = e.target.value; if (S.page === 'lessons') { S.q = q; list(); } else if (S.page === 'os') OS.search(q); else if (S.page === 'library') { LS.q = q; LS.hit = null; libRender(); } else { NS.q = q; numRender(); } };
$('q').onkeydown = e => { if (e.key !== 'Enter') return; if (S.page === 'os') OS.first(); else if (S.page === 'lessons') { const b = $('plist').querySelector('[data-id]'); if (b) select(b.dataset.id); } };
$('rows').onclick = e => { const r = e.target.closest('tr[data-i]'); if (r) pick(+r.dataset.i); };
$('info').onclick = e => { const b = e.target.closest('.pkl [data-i]'); if (b) pick(+b.dataset.i); const l = e.target.closest('[data-lib]'); if (l) openLib(l.dataset.lib); const v = e.target.closest('[data-nav]'); if (v) { if (+v.dataset.nav > 0) goStep(S.cur + 1); else if (S.cur > 0) goStep(S.cur - 1); else reset(); } };
$('toList').onclick = () => { const l = document.querySelector('.view:not([hidden]) .side'); if (l) l.scrollIntoView({behavior: 'smooth'}); };
function scrub(bar, set, fwd, bwd) {
  let drag = false;
  const at = ev => { const r = bar.getBoundingClientRect(); let f = (ev.clientX - r.left) / r.width; if (lang === 'ar') f = 1 - f; set(Math.max(0, Math.min(1, f))); };
  bar.addEventListener('pointerdown', ev => { drag = true; bar.setPointerCapture(ev.pointerId); at(ev); });
  bar.addEventListener('pointermove', ev => { if (drag) at(ev); });
  bar.addEventListener('pointerup', () => { drag = false; });
  bar.addEventListener('keydown', ev => { if (ev.key === 'ArrowRight') { ev.preventDefault(); ev.stopPropagation(); fwd(); } if (ev.key === 'ArrowLeft') { ev.preventDefault(); ev.stopPropagation(); bwd(); } });
}
scrub($('bar'), f => { setPlay(false); S.t = f * S.tl.total; S.sel = null; S.stopAt = null; }, step, back);
document.addEventListener('keydown', e => {
  if (e.target.matches('input') || e.metaKey || e.altKey) { if (e.key === 'Escape') e.target.blur(); return; }
  if ((e.ctrlKey && e.key.toLowerCase() === 'k') || e.key === '/') { e.preventDefault(); $('q').focus(); return; }
  if (e.ctrlKey || $('aboutBox').open) return;
  const k = e.key;
  if (S.page === 'os') { if (k === ' ' && !e.target.matches('button')) { e.preventDefault(); OS.play(); } else if (k === 'ArrowRight') OS.go(1); else if (k === 'ArrowLeft') OS.go(-1); else if (k === 'r' || k === 'R') OS.reset(); else if (k === ']') OS.jump(1); else if (k === '[') OS.jump(-1); return; }
  if (S.page !== 'lessons') return;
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
  if (h === 'os' || h.startsWith('os/')) { const [, id, b] = h.split('/'); page('os', true, id, +b || 0); }
  else if (h === 'library' || h.startsWith('lib-')) { page('library', true); if (h.startsWith('lib-')) openLib(h.slice(4), true); }
  else if (h === 'numbers') page('numbers', true);
  else if (PR.some(p => p.id === h)) { page('lessons', true); if (h !== S.p.id) select(h, true); }
}

/* ── language ── */
function setLang(l) {
  lang = l; store.set('hkp-lang', l);
  document.documentElement.lang = l; document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-t]').forEach(el => { el.textContent = t$(el.dataset.t); });
  $('lang').textContent = t$('lang'); document.querySelectorAll('[data-tl]').forEach(el => { el.title = t$(el.dataset.tl); el.setAttribute('aria-label', t$(el.dataset.tl)); });
  document.querySelectorAll('[data-lang]').forEach(el => { el.hidden = el.dataset.lang !== l; });
  setPlay(S.playing);
  const keep = S.p && {t: S.t, cur: S.cur};
  keyLegend(); $('q').placeholder = t$(PH[S.page] || 'search');
  if (S.p) { const id = S.p.id, cur = keep.cur; select(id, true); S.t = cur < 0 ? 0 : S.tl.st[cur].b; }
  libRender(); numRender(); OS.relang();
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
  LS.hit = id; LS.q = query.library = ''; LS.cat = 'all';
  if (S.page !== 'library') page('library', true); else libRender();
  if (!fromHash) { try { history.replaceState(null, '', '#lib-' + id); } catch (err) {} }
  const el = $('card-' + id); if (el) el.scrollIntoView({block: 'start'});
}
$('lcats').onclick = e => { const b = e.target.closest('[data-lc]'); if (b) { LS.cat = b.dataset.lc; LS.hit = null; libRender(); $('lcards').scrollTop = 0; } };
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
  const c = {ports: NUM.ports, proto: NUM.proto, eth: NUM.eth}, nk = {ports: 'nPorts', proto: 'nProto', eth: 'nEth'};
  $('ntabs').innerHTML = Object.keys(c).map(k => `<button data-n="${k}" aria-pressed="${NS.tab === k}"><span>${esc(t$(nk[k]))}</span><i>${c[k].filter(f).length}</i></button>`).join('');
  $('numHead').textContent = t$(nk[NS.tab]);
}
$('ntabs').onclick = e => { const b = e.target.closest('[data-n]'); if (b) { NS.tab = b.dataset.n; numRender(); } };

/* ── theme and about ── */
function theme(m) { document.documentElement.dataset.theme = m; store.set('hkp-theme', m); }
$('theme').onclick = () => theme(document.documentElement.dataset.theme === 'light' ? 'dark' : 'light');
$('about').onclick = () => $('aboutBox').showModal();
$('aboutBox').onclick = e => { if (e.target === $('aboutBox') || e.target.closest('[data-close]')) $('aboutBox').close(); };

/* ── pages ── */
S.page = 'lessons';
OS.init({lang: () => lang, t: t$, done: markDone, isDone, playIcon, nextSpeed, scrub});
function page(pg, fromHash, osId, osBeat) {
  S.page = pg; document.body.dataset.page = pg;
  document.querySelectorAll('.view').forEach(v => { v.hidden = v.dataset.view !== pg; });
  $('q').value = query[pg]; $('q').placeholder = t$(PH[pg]);
  if (pg !== 'os') OS.close();
  document.querySelectorAll('.tabs button').forEach(b => b.setAttribute('aria-pressed', b.dataset.page === pg));
  if (pg !== 'lessons') setPlay(false);
  if (pg === 'os') { OS.open(osId, osBeat); return; }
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
