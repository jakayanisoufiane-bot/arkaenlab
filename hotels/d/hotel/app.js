{
const nb=o=>{for(const k in o){const v=o[k];if(typeof v=='string')o[k]=v.replace(/ ([?!:;])/g,'\u00a0$1').replace(/(\d) (h|DH|min|m²|pm|am)\b/g,'$1\u00a0$2');else if(v&&typeof v=='object')nb(v)}};nb(T.fr);nb(T.en);
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)'),tall=matchMedia('(max-aspect-ratio:4/5)');
let g='fr';try{g=localStorage.dlLang||localStorage.arkLang||g}catch{}if(!T[g])g='fr';
const money=n=>String(n).replace(/\B(?=(\d{3})+$)/g,'\u202f')+'\u00a0DH',src=(k,m)=>`img/${k}${m?'-m':''}.webp`;

// les photos plein écran, fondues l'une dans l'autre
const bg=$('#bg');let shown='';
const show=k=>{if(k==shown)return;shown=k;const id=k+(tall.matches?'-m':'');let i=bg.querySelector(`[data-k="${id}"]`);if(!i){i=new Image;i.alt='';i.dataset.k=id;i.src=src(k,tall.matches);bg.append(i)}
 const on=()=>{if(shown!=k)return;$$('img',bg).forEach(x=>x.classList.toggle('on',x==i))};i.complete?requestAnimationFrame(()=>requestAnimationFrame(on)):i.onload=on};

// séjour en cours
const S={a:null,z:null,p:2,r:null,x:new Set(),name:'',step:0};let R=0,ph=0;
const T0=new Date();T0.setHours(12,0,0,0);const DAY=864e5,fmt=(d,o={day:'numeric',month:'long'})=>d.toLocaleDateString(T[g].loc,o),nights=()=>S.a&&S.z?Math.round((S.z-S.a)/DAY):0;
const busy=(k,d)=>(Math.floor(d/DAY)*7+k*13)%29<3,free=k=>{for(let d=+S.a;d<+S.z;d+=DAY)if(busy(k,d))return false;return true}; // disponibilités inventées
const total=()=>{const r=ROOMS.find(r=>r.id==S.r);let t=r?r.price*nights():0;EXTRAS.forEach(e=>{if(S.x.has(e.id))t+=e.price*(e.per=='guest'?S.p:1)});return t};
const count=()=>`<span class="pm"><button type="button" data-p="-1" aria-label="−">−</button><output data-o="p">${S.p}</output><button type="button" data-p="1" aria-label="+">+</button></span>`;

const page=()=>{const t=T[g];$('#main').innerHTML=`
<section id="top" data-bg="riad" data-v="a"><div class="say"><h1>${t.h1}</h1><p>${t.hp}</p></div>
 <div class="bb g"><button type="button" data-book="0"><small>${t.in}</small><b data-o="a"></b></button><button type="button" data-book="0"><small>${t.out}</small><b data-o="z"></b></button><div><small>${t.who}</small>${count()}</div><button type="button" class="w" data-book="1">${t.see}</button></div><p class="demo">${t.demo}</p></section>
<section id="maison" data-bg="riad2" data-v="b"><div class="g card"><h2>${t.houseH}</h2><p>${t.houseP}</p><dl>${t.facts.map(x=>`<div><dt>${x[0]}</dt><dd>${x[1]}</dd></div>`).join('')}</dl></div></section>
<section id="chambres" data-room data-v="a"><div class="stick"><div class="say" id="rs" aria-live="polite"></div><div class="g pane"><h3>${t.roomsN}</h3><div class="rl2">${ROOMS.map((r,i)=>`<button type="button" data-r="${i}"><img src="${src(r.img[0],1)}" alt=""><span><b>${t.R[r.id][0]}</b><i>${t.R[r.id][1]}</i></span></button>`).join('')}</div><div class="pr"><span id="rp"></span><button type="button" class="w" id="take">${t.book}</button></div></div></div></section>
<section id="places" data-bg="eau" data-v="c"><h2>${t.placesH}</h2><div class="pl">${PLACES.map(([k,id],i)=>`<article class="${i?'':'on'}" data-i="${i}"><img src="${src(k)}" alt="" loading="lazy"><button type="button" class="hit" aria-expanded="${!i}" aria-label="${t.P[id][0]}"></button><div class="g"><h3>${t.P[id][0]}</h3><div class="mo"><p>${t.P[id][1]}</p><p class="s">${t.P[id][2]}</p></div></div></article>`).join('')}</div></section>
<section id="table" data-bg="table" data-v="a"><div class="say"><h2>${t.dinH}</h2><p>${t.dinP}</p></div><div class="g pane menu"><h3>${t.menuN}</h3><ul>${t.menu.map(x=>`<li><b>${x[0]}</b>${x[1]}</li>`).join('')}</ul><div class="pr"><span class="dp">${t.dinPrice}</span><button type="button" class="w" data-add="dinner">${t.dinB}</button></div></div></section>
<section id="photos" data-bg="fin" data-v="c"><div class="gh"><h2>${t.galH}</h2><p>${t.galP}</p></div><div class="film" tabindex="0" role="group" aria-label="${t.galH}">${GALLERY.map(([k,r])=>`<button type="button" data-ph="${k}" style="--r:${r}" aria-label="${t.photo}"><img src="${src(k)}" alt="" loading="lazy" draggable="false"></button>`).join('')}</div></section>
<section id="mots" data-bg="lampe" data-v="d"><h2>${t.wordsH}</h2><div class="wd">${t.words.map(w=>`<blockquote class="g"><p>${w[0]}</p><cite><b>${w[1]}</b> ${w[2]}</cite></blockquote>`).join('')}</div><p class="tag">${t.nightTag}</p></section>
<section id="venir" data-bg="soir" data-v="c"><h2>${t.comeH}</h2><div class="cm"><div class="g mapb">${map(t)}</div><div class="g fq">${t.faq.map((f,i)=>`<details name="f"${i?'':' open'}><summary>${f[0]}</summary><p>${f[1]}</p></details>`).join('')}</div></div></section>
<section id="fin" data-bg="riad" data-v="e"><div class="end"><h2>${t.endH}</h2><p>${t.endP}</p><button type="button" class="w xl" data-book>${t.book}</button></div><footer class="g"><b class="lo">Dar Lmoja</b><span>${t.foot}</span><ul>${t.footL.map(x=>`<li>${x}</li>`).join('')}</ul></footer><p class="demo">${t.demo}</p></section>`;
 room(R,ph);sync();drag($('.film'))};
const map=t=>{const P=[[236,214,0,1],[186,274,1,1],[330,226,2,0],[196,356,3,1],[112,96,4,1]];return `<svg viewBox="0 0 440 430" role="img" aria-label="${t.mapL.join('. ')}"><path class="sea" d="M0 0H140C96 60 100 100 132 132 180 178 146 226 130 262 108 312 176 326 170 372 166 400 186 416 184 430H0Z"/><path class="sur" d="M112 34C76 84 82 116 112 148M98 246C74 304 146 322 142 370"/><path class="wk" d="M236 214C222 234 204 256 186 274M236 214C264 222 300 226 330 226M186 274C200 296 202 326 196 356M236 214C214 158 150 140 112 96"/><text x="18" y="408" class="oc">${t.ocean}</text>${P.map(([x,y,i,s])=>`<g transform="translate(${x} ${y})"><circle r="${i?6:12}" class="${i?'':'me'}"/><text x="${s?18:0}" y="${s?(i==1?6:i?6:-14):28}" text-anchor="${s?'start':'middle'}">${t.mapL[i]}</text></g>`).join('')}</svg>`};
const room=(i,p=0)=>{const t=T[g],r=ROOMS[i],x=t.R[r.id];R=i;ph=p;$('#rs').innerHTML=`<h2>${x[0]}</h2><p>${x[2]}</p><ul class="ft"><li>${r.m2}\u00a0m²</li><li>${t.upTo(r.max)}</li>${x[3].map(l=>`<li>${l}</li>`).join('')}</ul><div class="th">${r.img.map((k,j)=>`<button type="button" data-f="${j}" aria-pressed="${j==p}" aria-label="${t.photo} ${j+1}"><img src="${src(k,1)}" alt=""></button>`).join('')}</div>`;
 $$('[data-r]').forEach((b,j)=>b.setAttribute('aria-pressed',j==i));$('#rp').innerHTML=`<b>${money(r.price)}</b> ${t.perNight}<small>${t.inc}</small>`;if(cur=='chambres')show(r.img[p])};
const sync=()=>{const t=T[g],o={weekday:'short',day:'numeric',month:'short'};$$('[data-o=a]').forEach(e=>e.textContent=S.a?fmt(S.a,o):t.pick);$$('[data-o=z]').forEach(e=>e.textContent=S.z?fmt(S.z,o):t.pick);$$('[data-o=p]').forEach(e=>e.textContent=S.p)};

// pellicule que l'on tire
const drag=f=>{let x=0,s=0,on=0,mv=0;f.onpointerdown=e=>{if(e.pointerType!='mouse')return;on=1;mv=0;x=e.clientX;s=f.scrollLeft};addEventListener('pointermove',e=>{if(!on)return;const d=e.clientX-x;if(Math.abs(d)>5){mv=1;f.classList.add('dr')}f.scrollLeft=s-d});addEventListener('pointerup',()=>{on=0;setTimeout(()=>{f.classList.remove('dr');mv=0})});f.addEventListener('click',e=>{if(mv){e.stopPropagation();e.preventDefault()}},true)};
let gi=0;const photo=i=>{const t=T[g],d=$('#gal');gi=(i+GALLERY.length)%GALLERY.length;d.innerHTML=`<img src="${src(GALLERY[gi][0])}" alt=""><div class="g gb"><button type="button" data-g="-1" aria-label="←">←</button><span>${gi+1} / ${GALLERY.length}</span><button type="button" data-g="1" aria-label="→">→</button><button type="button" class="w" data-x>${t.close}</button></div>`;if(!d.open)d.showModal()};

// réservation
let M=new Date(T0.getFullYear(),T0.getMonth(),1);
const cal=()=>{const t=T[g],y=M.getFullYear(),m=M.getMonth(),off=(M.getDay()+6)%7,n=new Date(y,m+1,0).getDate(),nm=M.toLocaleDateString(t.loc,{month:'long',year:'numeric'});return `<div class="mh"><button type="button" data-m="-1" aria-label="${t.prev}" ${M<=T0?'disabled':''}>←</button><b>${nm[0].toUpperCase()+nm.slice(1)}</b><button type="button" data-m="1" aria-label="${t.nxt}">→</button></div><div class="cal">${t.days.map(d=>`<small>${d}</small>`).join('')}${'<i></i>'.repeat(off)}${Array.from({length:n},(_,i)=>{const d=new Date(y,m,i+1,12),v=+d,A=+S.a,Z=+S.z,c=v==A?(Z?'a':'a z'):v==Z&&Z?'z':S.a&&S.z&&v>A&&v<Z?'mid':'';return `<button type="button" data-d="${v}" class="${c}" ${d<T0?'disabled':''} aria-label="${fmt(d)}" aria-pressed="${!!c}">${i+1}</button>`}).join('')}</div>`};
const sum=()=>{const t=T[g],r=ROOMS.find(r=>r.id==S.r);return `<dl class="sm">${r?`<dt>${t.R[r.id][0]}, ${t.night(nights())}</dt><dd>${money(r.price*nights())}</dd>`:''}${EXTRAS.filter(e=>S.x.has(e.id)).map(e=>`<dt>${t.E[e.id][0]}</dt><dd>${money(e.price*(e.per=='guest'?S.p:1))}</dd>`).join('')}<dt class="tt">${t.total}</dt><dd class="tt">${money(total())}</dd></dl>`};
const book=keep=>{const t=T[g],d=$('#bk'),n=nights(),s=S.step;let b='',ok=true;const line=()=>`<p class="hint">${t.bkOk(fmt(S.a),fmt(S.z),t.night(n))} ${t.guests(S.p)}.</p>`;
 if(s==0){ok=n>0;b=`<h2 id="bkH">${t.bkDates}</h2><p class="hint">${n?t.bkOk(fmt(S.a),fmt(S.z),t.night(n)):S.a?t.bkOut:t.bkIn}</p>${cal()}<div class="who"><b>${t.who}</b>${count()}</div>`}
 if(s==1){const st=ROOMS.map((r,i)=>free(i)?S.p>r.max?t.small(r.max):'':t.taken);if(S.r&&st[ROOMS.findIndex(r=>r.id==S.r)])S.r=null;ok=!!S.r;b=`<h2 id="bkH">${t.bkRoom}</h2>${line()}<div class="rl">${ROOMS.map((r,i)=>`<button type="button" data-pick="${r.id}" ${st[i]?'disabled':''} aria-pressed="${S.r==r.id}"><img src="${src(r.img[0],1)}" alt=""><span><b>${t.R[r.id][0]}</b>${st[i]||t.R[r.id][3][0]}</span><strong>${st[i]?'':money(r.price*n)}</strong></button>`).join('')}</div>`}
 if(s==2)b=`<h2 id="bkH">${t.bkExtra}</h2><div class="el">${EXTRAS.map(e=>`<label><input type="checkbox" data-e="${e.id}" ${S.x.has(e.id)?'checked':''}><span><b>${t.E[e.id][0]}</b>${t.E[e.id][1]}</span><strong>${money(e.price)}<small>${e.per=='guest'?t.perG:t.perS}</small></strong></label>`).join('')}</div>${sum()}`;
 if(s==3)b=`<h2 id="bkH">${t.bkSend}</h2>${line()}${sum()}<label class="nmf">${t.name}<input id="who" autocomplete="off" maxlength="60"></label><p class="hint">${t.noPay}</p>`;
 if(s==4)b=`<h2 id="bkH">${t.sentH}</h2><p class="msg" id="msg"></p><p class="hint">${t.sentP}</p>`;
 const top=keep?($('.bm',d)||{}).scrollTop:0,k=s==4?'fin':S.r&&s?ROOMS.find(r=>r.id==S.r).img[0]:s==2?'bougies':'riad2',m=tall.matches;
 let im=$('.stage',d);if(!im){d.innerHTML='<div class="stage"></div><div class="g bp"></div>';im=$('.stage',d)}
 if(im.dataset.k!=k){im.dataset.k=k;const i=new Image;i.alt='';i.src=src(k,m);im.append(i);requestAnimationFrame(()=>requestAnimationFrame(()=>i.classList.add('on')));setTimeout(()=>{while(im.children.length>1)im.firstChild.remove()},900)}
 $('.bp',d).innerHTML=`<div class="bt"><ol>${t.steps.map((x,i)=>`<li class="${i<=s?'on':''}" ${i==s?'aria-current="step"':''}>${x}</li>`).join('')}</ol><button type="button" data-x>${t.close}</button></div><div class="bm">${b}</div><div class="bf">${s&&s<4?`<button type="button" data-s="-1">${t.back}</button>`:''}<button type="button" class="w" data-s="1" ${ok?'':'disabled'}>${s==3?t.send:s==4?t.again:t.next}</button></div>`;
 if(keep)$('.bm',d).scrollTop=top;
 if(s==3){$('#who').value=S.name;$('#who').oninput=e=>S.name=e.target.value}
 if(s==4)$('#msg').textContent=t.msg(S.name.trim(),t.R[S.r][0],fmt(S.a),fmt(S.z),t.night(n),t.guests(S.p),EXTRAS.filter(e=>S.x.has(e.id)).map(e=>t.X[e.id]).join(', '),money(total()));
 if(!d.open)d.showModal();sync()};
const start=n=>{S.step=n&&nights()?n:0;if(S.a)M=new Date(S.a.getFullYear(),S.a.getMonth(),1);book()};
const place=i=>$$('.pl article').forEach((a,j)=>{a.classList.toggle('on',i==j);$('.hit',a).setAttribute('aria-expanded',i==j)});

document.addEventListener('click',e=>{const b=e.target.closest('button,a[href^="#"]');if(!b)return;const D=b.dataset,ref=(q,k)=>{const x=$(`#bk [data-${q}="${k}"]`);x&&x.focus({preventScroll:true})};
 if(b.tagName=='A'){e.preventDefault();const s=$(b.getAttribute('href'));scrollTo({top:s.offsetTop,behavior:calm.matches?'instant':'smooth'});return}
 if('x'in D)b.closest('dialog').close();
 else if(D.r)room(+D.r);else if(D.f){room(R,+D.f);$(`[data-f="${D.f}"]`).focus({preventScroll:true})}
 else if(b.id=='take'){S.r=ROOMS[R].id;start(1)}
 else if(D.add){S.x.add(D.add);start(nights()?(S.r?2:1):0)}
 else if('book'in D)start(+D.book||0);
 else if(D.p){S.p=Math.min(4,Math.max(1,S.p+ +D.p));sync()}
 else if(D.m){M=new Date(M.getFullYear(),M.getMonth()+ +D.m,1);book(1);ref('m',D.m)}
 else if(D.d){const d=new Date(+D.d);if(!S.a||S.z||d<=S.a){S.a=d;S.z=null}else S.z=d;book(1);ref('d',D.d)}
 else if(D.pick){S.r=D.pick;book(1);ref('pick',D.pick)}
 else if(D.s){if(S.step==4){S.a=S.z=S.r=null;S.x.clear();S.step=0;sync();$('#bk').close();return}S.step+=+D.s;book()}
 else if(D.ph)photo(GALLERY.findIndex(x=>x[0]==D.ph));else if(D.g){photo(gi+ +D.g);$(`#gal [data-g="${D.g}"]`).focus()}
 else if(b.classList.contains('hit'))place(+b.parentNode.dataset.i);
 else if(b.id=='lang'){const s=$('#'+cur),k=(scrollY-s.offsetTop)/s.offsetHeight,id=cur;g=g=='fr'?'en':'fr';try{localStorage.dlLang=g}catch{}words();const n=$('#'+id);scrollTo({top:n.offsetTop+k*n.offsetHeight,behavior:'instant'})}});
document.addEventListener('change',e=>{const k=e.target.dataset.e;if(k){e.target.checked?S.x.add(k):S.x.delete(k);book(1);const x=$(`#bk [data-e="${k}"]`);x&&x.focus({preventScroll:true})}});
document.addEventListener('keydown',e=>{if($('#gal').open&&/Arrow(Left|Right)/.test(e.key))photo(gi+(e.key=='ArrowRight'?1:-1))});

// la photo du fond suit la scène au milieu de l'écran
let cur='',raf=0;const tick=()=>{raf=0;const y=scrollY+innerHeight*.52;let c=null;$$('main>section').forEach(s=>{if(s.offsetTop<=y)c=s});if(!c)return;if(c.id!=cur){cur=c.id;$('#veil').dataset.v=c.dataset.v;$$('main>section').forEach(s=>s.classList.toggle('in',s==c||s.classList.contains('in')));show('room'in c.dataset?ROOMS[R].img[ph]:c.dataset.bg);const n=c.nextElementSibling;if(n&&n.dataset.bg)new Image().src=src(n.dataset.bg,tall.matches)}};
addEventListener('scroll',()=>raf||(raf=requestAnimationFrame(tick)),{passive:true});addEventListener('resize',tick);tall.addEventListener('change',()=>{const k=shown;shown='';show(k)});
const words=()=>{const t=T[g];document.documentElement.lang=g;document.title=g=='fr'?'Dar Lmoja, riad au bord de l’océan':'Dar Lmoja, a riad by the ocean';$$('header [data-t]').forEach(e=>e.textContent=t[e.dataset.t]);$('#lang').textContent=g=='fr'?'EN':'FR';$('#lang').setAttribute('aria-label',g=='fr'?'English':'Français');page();cur='';tick()};
words();addEventListener('load',tick);
}
