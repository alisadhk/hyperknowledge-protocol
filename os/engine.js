/* OS Visualized engine for the HyperKnowledge Protocol site. */
(() => {
const LESSONS = window.HK_OS_LESSONS || [];

/* ============ ENGINE: Ali Thamer's isometric drawing code, unchanged ============ */
const IX=.866,IY=.5,NS="http://www.w3.org/2000/svg";
const P=(x,y,z=0)=>[(x-y)*IX,(x+y)*IY-z];
const N=(t,a={})=>{const n=document.createElementNS(NS,t);for(const k in a)n.setAttribute(k,a[k]);return n;};
const PL=(pts,at={})=>N("polyline",{points:pts.map(p=>p.join(" ")).join(" "),fill:"none","stroke-linejoin":"round","stroke-linecap":"round",...at});
function face(w,d,h,t){const g=N("g"),[x0,x1,y0,y1]=[-w/2,w/2,-d/2,d/2],q=(x,y,z)=>P(x,y,z);
 const top=[q(x0,y0,h),q(x1,y0,h),q(x1,y1,h),q(x0,y1,h)],L=[q(x0,y1,h),q(x1,y1,h),q(x1,y1,0),q(x0,y1,0)],R=[q(x1,y0,h),q(x1,y1,h),q(x1,y1,0),q(x1,y0,0)];
 const mk=(p,f)=>g.append(N("polygon",{points:p.map(a=>a.join(" ")).join(" "),fill:f,stroke:t.e,"stroke-width":.6,"stroke-linejoin":"round"}));
 mk(L,t.s);mk(R,t.s2);mk(top,t.t);return g;}
const lbl=(s,z=15)=>{const t=N("text",{"text-anchor":"middle","dominant-baseline":"central","font-size":z,"font-weight":650,fill:"currentColor",transform:`matrix(${IX} ${IY} 0 1 0 0)`});t.textContent=s;return t;};
const T={clay:{t:"#f0e0d3",s:"#dcc6b4",s2:"#e8d5c6",e:"#c9b3a2"},steel:{t:"#e9e6e3",s:"#cfc9c3",s2:"#dcd7d2",e:"#bdb6af"},warm:{t:"#fae3cf",s:"#e9c4a5",s2:"#f2d3b9",e:"#d3ac8c"},red:{t:"#f7d6d0",s:"#e0b0a8",s2:"#eec2ba",e:"#c99a92"},green:{t:"#d9ecdf",s:"#b3cdbc",s2:"#c3dccb",e:"#9dbaa6"},blue:{t:"#dbe7f2",s:"#b6c9da",s2:"#c8d8e6",e:"#a3b7c9"}};
const ell=(rx,ry,y,f,extra={})=>N("ellipse",{rx,ry,cx:0,cy:0,y,fill:f,transform:`matrix(${IX} ${IY} ${-IX} ${IY} 0 ${y})`,...extra});
const E={
 pad:()=>{const g=N("g",{class:"ent-body"});g.append(ell(96,46,0,"var(--pad)",{stroke:"var(--line)","stroke-width":2}));return g;},
 plabel:e=>{const g=N("g",{class:"ent-body"}),t=lbl(e.lb||"",17);t.setAttribute("fill","var(--fg)");g.append(t);return g;},
 os:()=>{const g=N("g",{class:"ent-body"});g.append(face(190,130,26,T.clay));g.append(ell(34,16,-27,"none",{stroke:"var(--clay)","stroke-width":2}));return g;},
 cpu:()=>{const g=N("g",{class:"ent-body"});g.append(face(120,120,12,T.steel));g.append(ell(40,18,-13,"var(--clay)",{class:"core"}));
  for(let i=-2;i<=2;i++){g.append(PL([P(i*24,-60,12),P(i*24,-74,12)],{stroke:"#bdb6af","stroke-width":2}));g.append(PL([P(i*24,60,12),P(i*24,74,12)],{stroke:"#bdb6af","stroke-width":2}));}return g;},
 proc:e=>{const g=N("g",{class:"ent-body"});g.append(face(54,54,34,T.warm));g.append(lbl(e.lb||"",13));return g;},
 sched:e=>{const g=N("g",{class:"ent-body"});g.append(face(120,84,40,T.steel));g.append(lbl(e.lb||"Sched",12));return g;},
 ram:e=>{const g=N("g",{class:"ent-body"});for(let i=0;i<4;i++){const b=face(96,16,22,T.green);b.setAttribute("transform",`translate(${P(0,i*24-36).join(" ")})`);g.append(b);}g.append(lbl(e.lb||"RAM",12));return g;},
 disk:()=>{const g=N("g",{class:"ent-body"});g.append(face(110,110,30,T.clay));g.append(ell(40,18,-31,"var(--cream)",{stroke:"var(--clay)","stroke-width":1.6,class:"spin"}));return g;},
 monitor:()=>{const g=N("g",{class:"ent-body"});g.append(face(150,24,96,T.steel));g.append(ell(62,34,-50,"url(#scr)"));return g;},
 alert:e=>{const g=N("g",{class:"ent-body"});g.append(face(70,70,60,T.red));g.append(lbl(e.lb||"!",22));return g;},
 lock:e=>{const g=N("g",{class:"ent-body"});g.append(face(48,48,30,T.green));g.append(lbl(e.lb||"",12));return g;},
 file:e=>{const g=N("g",{class:"ent-body"});g.append(face(60,80,6,T.clay));g.append(lbl(e.lb||"",11));return g;},
 net:e=>{const g=N("g",{class:"ent-body"});g.append(face(110,110,16,T.blue));g.append(lbl(e.lb||"NET",12));return g;},
 vm:e=>{const g=N("g",{class:"ent-body"});g.append(face(150,110,90,T.blue,{}));g.append(lbl(e.lb||"VM",14));return g;},
 cont:e=>{const g=N("g",{class:"ent-body"});g.append(face(90,90,90,T.green));g.append(lbl(e.lb||"CTR",12));return g;},
 kern:e=>{const g=N("g",{class:"ent-body"});g.append(face(170,120,20,T.red));g.append(lbl(e.lb||"Kernel",13));return g;},
 user:e=>{const g=N("g",{class:"ent-body"});g.append(face(80,80,44,T.blue));g.append(lbl(e.lb||"User",12));return g;},
 stack:e=>{const g=N("g",{class:"ent-body"});for(let i=0;i<4;i++){const b=face(120,70,10,T.steel);b.setAttribute("transform",`translate(${P(0,0,i*16).join(" ")})`);g.append(b);}g.append(lbl(e.lb||"",11));return g;},
 ring:e=>{const g=N("g",{class:"ent-body"});for(let i=3;i>0;i--)g.append(ell(30+i*24,16+i*12,0,"none",{stroke:"var(--clay)","stroke-width":1.6,opacity:.4+i*.15}));g.append(lbl(e.lb||"",12));return g;},
 box:e=>{const g=N("g",{class:"ent-body"}),[w,d,h]=e.sz||[60,60,40];g.append(face(w,d,h,T[e.tn]||T.warm));if(e.lb)g.append(lbl(e.lb,12));return g;}};
E.padbox=E.pad;
const KIND=new Set(["wire","cable","trace","irq","flow","map","gate","reach","tie","hot","hold","want"]);
const lpath=(a,b)=>{const[x1,y1]=a,[x2,y2]=b,mx=(x1+x2)/2,my=(y1+y2)/2-Math.abs(x2-x1)*.12-26;return `M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}`;};

/* ============ PLAYER ============
   Ali's Player, wired into the HyperKnowledge Protocol site. Changes from the original file:
   - A missing } closing the E drawing table is added (the file would not run without it).
   - E entries are read as [type, x, y, label, size, tone] (the original passed the wrong fields, so nothing drew).
   - The view fits itself to each lesson's devices, so nothing sits outside the frame.
   - Play only fires the beats it reaches; dragging or stepping rebuilds the scene without re-sending packets.
   - Keys work only while this tab is open, and the address is #os/<lesson>/<beat>.
   - Class names are prefixed (os-app, os-stage, os-panel, os-bar, os-rail, os-num) so they do not clash with the protocol pages. */
const CH={1:"Foundations",2:"Processes & Threads",3:"CPU Scheduling",4:"Concurrency",5:"Memory",6:"I/O & Storage",7:"File Systems",8:"Security",9:"Virtualization",10:"End to End"};
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
class Player{
 constructor(root){this.root=root;this.ent=new Map();this.lk=new Map();this.flows=new Map();this.t=0;this.idx=-1;this.playing=false;this.active=false;this.build();}
 build(){
  const app=document.createElement("div");app.className="os-app";
  this.toc=document.createElement("nav");this.toc.className="toc";this.toc.setAttribute("aria-label","OS lessons");
  this.stage=document.createElement("div");this.stage.className="os-stage";
  this.panel=document.createElement("div");this.panel.className="os-panel";
  this.panel.innerHTML='<div class="os-top"><small class="os-pos"></small><select class="os-pick" aria-label="Lesson"></select></div><h1></h1><div class="say" aria-live="polite"></div><div class="blocks"></div>';
  app.append(this.toc,this.stage,this.panel);this.root.append(app);
  this.svg=N("svg",{class:"os-svg",viewBox:"-500 -320 1000 640",role:"img","aria-label":"Lesson diagram"});
  const d=N("defs");d.innerHTML='<filter id="os-blur" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="5"/></filter><linearGradient id="scr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8a9ca3"/><stop offset="1" stop-color="#6d7f86"/></linearGradient>';
  this.svg.append(d);
  this.lF=N("g");this.lR=N("g");this.lL=N("g");this.lS=N("g");this.lP=N("g");
  this.svg.append(this.lF,this.lR,this.lL,this.lS,this.lP);this.stage.append(this.svg);
  const bar=document.createElement("div");bar.className="os-bar";
  const mk=(t,f,a)=>{const b=document.createElement("button");b.textContent=t;b.onclick=f;if(a)b.setAttribute("aria-label",a);return b;};
  this.bPlay=mk("▶ play",()=>this.playing?this.pause():this.play(),"Play");
  bar.append(this.bPlay,mk("◀",()=>this.step(-1),"Previous beat"),mk("▶",()=>this.step(1),"Next beat"),mk("↺",()=>{this.pause();this.seek(0);},"Restart"),mk("◐",()=>this.theme(),"Light or dark"));
  this.rail=document.createElement("div");this.rail.className="os-rail";this.rail.innerHTML="<i></i>";
  this.stage.append(bar,this.rail);
  this.rail.onclick=e=>{const r=this.rail.getBoundingClientRect();this.seek((e.clientX-r.left)/r.width*this.dur());};
  addEventListener("keydown",e=>{
   if(!this.active||e.target.closest("input,select,textarea")||e.metaKey||e.ctrlKey||e.altKey)return;
   if(e.code==="Space"&&!e.target.closest("button")){e.preventDefault();this.playing?this.pause():this.play();}
   if(e.code==="ArrowRight")this.step(1);if(e.code==="ArrowLeft")this.step(-1);
   if(e.code==="KeyT")this.theme();
  });
  this.pick=this.panel.querySelector(".os-pick");this.pick.onchange=()=>this.load(this.pick.value,0);
  this.buildToc();
 }
 theme(){const r=this.root;r.dataset.theme=r.dataset.theme==="dark"?"light":"dark";}
 buildToc(){
  const chs=[...new Set(LESSONS.map(l=>l.ch))].sort((a,b)=>a-b);
  for(const c of chs){
   const ls=LESSONS.filter(x=>x.ch===c);
   const h=document.createElement("h2");h.innerHTML=`<span class="os-ch">${String(c).padStart(2,"0")}</span>${esc(CH[c]||"Chapter "+c)}<span class="os-n">${ls.length}</span>`;this.toc.append(h);
   const og=document.createElement("optgroup");og.label=`${String(c).padStart(2,"0")}. ${CH[c]||"Chapter "+c}`;
   for(const l of ls){
    const a=document.createElement("a");a.href=`#os/${l.id}`;a.textContent=l.title;a.dataset.id=l.id;
    a.onclick=e=>{e.preventDefault();this.load(l.id,0);};this.toc.append(a);
    const o=document.createElement("option");o.value=l.id;o.textContent=l.title;og.append(o);
   }
   this.pick.append(og);
  }
 }
 load(id,beat){
  this.pause();
  const L=LESSONS.find(x=>x.id===id)||LESSONS[0];this.L=L;this.beats=L.B;
  this.toc.querySelectorAll("a").forEach(a=>{const on=a.dataset.id===L.id;a.classList.toggle("on",on);
   const t=this.toc;if(on&&(a.offsetTop<t.scrollTop||a.offsetTop+a.offsetHeight>t.scrollTop+t.clientHeight))t.scrollTop=a.offsetTop-t.clientHeight/3;});
  this.pick.value=L.id;
  const n=LESSONS.indexOf(L)+1;this.panel.querySelector(".os-pos").textContent=`${String(L.ch).padStart(2,"0")}. ${CH[L.ch]||""} · lesson ${n} of ${LESSONS.length}`;
  this.lF.innerHTML="";this.lR.innerHTML="";this.lL.innerHTML="";this.lS.innerHTML="";this.lP.innerHTML="";
  this.ent.clear();this.lk.clear();
  this.flows.forEach(f=>clearInterval(f.timer));this.flows.clear();
  this.svg.setAttribute("viewBox",L.vb||"-500 -320 1000 640");
  for(const id in L.E){const[e,x,y,lb,sz,tn]=L.E[id];this.spawn(id,e,x,y,lb,sz,tn);}
  for(const[lid,from,to,k]of L.K||[])this.wire(lid,from,to,k);
  this.fit();
  this.ent.forEach(v=>v.n.classList.add("off"));
  this.panel.querySelector("h1").textContent=L.title;
  const b=this.panel.querySelector(".blocks");b.innerHTML="";
  for(const bl of L.D||[])b.append(block(bl));
  this.seek(beat?(L.B[beat]?L.B[beat][0]:0):0);
 }
 fit(){
  /* frame every device and link of the lesson, with room for labels and the controls */
  let bb;try{const a=this.lS.getBBox(),c=this.lL.getBBox();
   const x0=Math.min(a.x,c.width?c.x:a.x),y0=Math.min(a.y,c.height?c.y:a.y),x1=Math.max(a.x+a.width,c.width?c.x+c.width:-1e9),y1=Math.max(a.y+a.height,c.height?c.y+c.height:-1e9);
   bb={x:x0,y:y0,w:x1-x0,h:y1-y0};}catch(e){return;}
  if(!bb||!isFinite(bb.w)||bb.w<=0||bb.h<=0)return;
  const px=70,top=60,bot=110,w=Math.max(bb.w+px*2,560),h=Math.max(bb.h+top+bot,360);
  const cx=bb.x+bb.w/2,cy=bb.y+bb.h/2+(bot-top)/2;
  this.svg.setAttribute("viewBox",`${(cx-w/2).toFixed(1)} ${(cy-h/2).toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)}`);
 }
 spawn(id,e,x,y,lb,sz,tn){
  const g=N("g",{class:`ent e-${e} off`,"data-id":id,transform:`translate(${P(x,y).join(" ")})`});
  g.append((E[e]||E.box)({lb,sz,tn}));this.lS.append(g);this.ent.set(id,{n:g,d:[e,x,y]});
 }
 wire(id,a,b,k){
  const A=this.ent.get(a),B=this.ent.get(b);if(!A||!B)return;
  const kk=KIND.has(k)?k:"wire",d=lpath(P(A.d[1],A.d[2]),P(B.d[1],B.d[2]));
  const g=N("g",{class:`lk lk-${kk} off`,"data-id":id});
  g.innerHTML=(kk==="wire"||kk==="cable")?`<path class="w1" d="${d}"/><path class="w2" d="${d}"/><path class="w3" d="${d}"/>`:`<path class="ln" d="${d}"/>`;
  this.lL.append(g);this.lk.set(id,{n:g});
 }
 show(n,on,anim){n.classList.toggle("off",!on);n.classList.remove("in");if(on&&anim){void n.getBBox?.();n.classList.add("in");}}
 /* live: play the beat as it happens (pop-in, shake, packets). Quiet: only set what is on screen. */
 apply(b,live){
  const o=b[2]||{};
  (o.on||[]).forEach(i=>{const v=this.ent.get(i);if(v)this.show(v.n,true,live);});
  (o.off||[]).forEach(i=>{const v=this.ent.get(i);if(v)this.show(v.n,false);});
  (o.lk||[]).forEach(i=>{const v=this.lk.get(i);if(v)this.show(v.n,true,live);});
  (o.ul||[]).forEach(i=>{const v=this.lk.get(i);if(v)this.show(v.n,false);});
  if(live)(o.hit||[]).forEach(i=>{const v=this.ent.get(i);if(!v)return;v.n.classList.remove("hit");void v.n.getBBox?.();v.n.classList.add("hit");});
  (o.sp||[]).forEach(i=>this.ent.get(i)?.n.classList.add("sp"));
  if(o.fl)this.flow(o.fl,live);
  if(live&&o.pk)this.send(o.pk);
  this.panel.querySelector(".say").textContent=b[1]||"";
 }
 send(p){
  const l=this.lk.get(p[0]);if(!l)return;
  const pth=l.n.querySelector("path"),len=pth.getTotalLength(),g=N("g",{class:"pkt"});
  g.append(N("rect",{x:-7,y:-5,width:14,height:10,rx:3,class:"pkt--"+(p[1]||"data")}));
  if(p[2]){const t=N("text",{y:-12,"font-size":10,"text-anchor":"middle",fill:"var(--fg)"});t.textContent=p[2];g.append(t);}
  this.lP.append(g);
  const back=p[3],t0=performance.now(),dur=p[4]||1100;
  const tick=nw=>{if(!g.isConnected)return;const k=Math.min(1,(nw-t0)/dur),pt=pth.getPointAtLength((back?1-k:k)*len);
   g.setAttribute("transform",`translate(${pt.x} ${pt.y})`);
   if(k<1)requestAnimationFrame(tick);else{g.classList.add("out");setTimeout(()=>g.remove(),320);}};
  requestAnimationFrame(tick);
 }
 flow(f,live){if(this.flows.has(f[0]))clearInterval(this.flows.get(f[0]).timer);
  const timer=setInterval(()=>this.send(f),f[2]||1200);this.flows.set(f[0],{timer});if(live)this.send(f);}
 dur(){return this.beats.length?this.beats[this.beats.length-1][0]+1600:0;}
 rail$(){this.rail.querySelector("i").style.width=(this.dur()?this.t/this.dur()*100:0)+"%";}
 url(){if(!this.active)return;try{history.replaceState(null,"",`#os/${this.L.id}/${Math.max(0,this.idx)}`);}catch(e){}}
 seek(t){
  this.t=Math.max(0,Math.min(this.dur(),t));this.idx=-1;
  this.flows.forEach(f=>clearInterval(f.timer));this.flows.clear();this.lP.innerHTML="";
  this.ent.forEach(v=>{v.n.classList.add("off");v.n.classList.remove("sp","hit","in");});
  this.lk.forEach(v=>{v.n.classList.add("off");v.n.classList.remove("in");});
  let last=-1;for(let i=0;i<this.beats.length;i++){if(this.beats[i][0]>this.t)break;last=i;}
  for(let i=0;i<=last;i++)this.apply(this.beats[i],i===last);
  this.idx=last;this.rail$();this.url();
 }
 step(d){this.pause();const n=Math.max(0,Math.min(this.beats.length-1,(this.idx<0?0:this.idx)+d));this.seek(this.beats[n][0]);}
 play(){if(this.playing)return;if(this.t>=this.dur())this.seek(0);this.playing=true;this.bPlay.textContent="⏸ pause";this.last=performance.now();
  const loop=nw=>{if(!this.playing)return;
   this.t=Math.min(this.dur(),this.t+(nw-this.last));this.last=nw;
   while(this.idx+1<this.beats.length&&this.beats[this.idx+1][0]<=this.t){this.idx++;this.apply(this.beats[this.idx],true);this.url();}
   this.rail$();
   if(this.t>=this.dur()){this.pause();return;}requestAnimationFrame(loop);};
  requestAnimationFrame(loop);}
 pause(){this.playing=false;if(this.bPlay)this.bPlay.textContent="▶ play";}
 open(id,beat){this.active=true;if(!this.L||(id&&id!==this.L.id))this.load(id||LESSONS[0].id,beat||0);else{this.fit();this.url();}}
 close(){this.active=false;this.pause();this.flows.forEach(f=>clearInterval(f.timer));this.flows.clear();}
}
function block(b){
 const d=document.createElement("div");
 if(b[0]==="callout"){d.className="callout";d.textContent=b[1];}
 else if(b[0]==="num")d.innerHTML=`<div class="os-num">${esc(b[1])}</div><div>${esc(b[2]||"")}</div>`;
 else if(b[0]==="code")d.innerHTML=`<pre><code>${esc(b[1])}</code></pre>`;
 else if(b[0]==="table")d.innerHTML=`<table><tr>${b[1].map(h=>`<th>${esc(h)}</th>`).join("")}</tr>${b[2].map(r=>`<tr>${r.map(c=>`<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</table>`;
 else if(b[0]==="check")d.innerHTML=`<ul>${b[1].map(i=>`<li>${esc(i)}</li>`).join("")}</ul>`;
 else if(b[0]==="cmp")d.innerHTML=`<table><tr><th>${esc(b[1][0])}</th><th>${esc(b[2][0])}</th></tr>${b[1].slice(1).map((x,i)=>`<tr><td>${esc(x)}</td><td>${esc(b[2][i+1]||"")}</td></tr>`).join("")}</table>`;
 return d;
}
window.HK_OS={Player,LESSONS:()=>LESSONS,count:()=>LESSONS.length};

})();
