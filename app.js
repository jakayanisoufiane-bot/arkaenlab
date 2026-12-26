{
// Adresse du site des hôtels. Vide : le lien n'est pas affiché.
const HOTELS='https://hotels.arkanelab.com/';
// d : porte sur l'image (centre x, haut, largeur, pied) en ordinateur, m : en téléphone. Fractions de l'image.
const R=[
 {id:'cour',sky:.2,c:'#2b2fa0',k:'#fff',img:'blue2',d:[.475,.424,.115,.742],m:[.44,.535,.12,.71],km:'#0a1244'},
 {id:'hotel',img:'hotel2',c:'#cfc4b6',k:'#0a1244',b:'#0a1244',d:[.32,.50,.08,.76],m:[.86,.50,.12,.72],n:'Dar Lmoja'},
 {id:'car',c:'#d98a1c',k:'#2a1002',d:[.735,.40,.09,.74],m:[.12,.50,.12,.72],n:'Nationale 1'},
 {id:'fete',sky:.085,c:'#8a1c30',k:'#fff',km:'#0a1244',d:[.67,.30,.09,.76],m:[.11,.468,.18,.72],n:'Dar Lwarda'},
 {id:'spa',sky:.09,c:'#3c4a2d',k:'#f3f2e2',km:'#0a1244',d:[.34,.45,.08,.78],m:[.86,.48,.14,.72],n:'Dar Bokhar'},
 {id:'quad',c:'#f47e59',k:'#3a0d10',d:[.69,.40,.09,.80],m:[.13,.50,.14,.72],n:'Piste Rouge'},
 {id:'moto',sky:.115,c:'#c81f12',k:'#fff',km:'#0a1244',d:[.34,.42,.09,.80],m:[.86,.50,.14,.72],n:'Virage Sud'}];
const T={
fr:{plan:'Le plan',methode:'Méthode',contact:'Contact',close:'Fermer',out:'Sortir',ph:'Où voulez-vous aller ?',
 h1:'Des sites <br class="mo">bâtis <br class="dk">comme <br class="mo">des lieux.',intro:'Arkane Lab dessine et construit des sites web sur mesure. Entrez, chaque pièce est un site.',enter:'Entrer',see:'Visiter le site',fic:'Démonstration. Établissement, tarifs et disponibilités fictifs.',sector:'Arkane pour les hôtels',
 cour:['La cour','Entrée'],vide:['Votre pièce','Contact'],
 hotel:['Hôtels et riads','Chaque chambre prend tout l’écran, et on réserve en quatre gestes.'],car:['Location de voitures','Chaque modèle arrive avec sa route et son ciel.'],fete:['Salles des fêtes','On compte ses invités, et la salle s’allume.'],spa:['Hammams et spas','La vitre est couverte de vapeur. On l’essuie du doigt pour voir la salle.'],quad:['Quads et excursions','On déplace le soleil pour choisir son heure de départ.'],moto:['Motos et scooters','On règle l’angle, la page penche et la bonne moto arrive.'],
 mh:'On ne pose pas un modèle. On bâtit.',yh:'Ce qui vous appartient',nh:'Ce que nous refusons',
 ch:'Cette pièce est vide. C’est la vôtre.',cp:'Dites-nous en trois lignes ce que fait votre entreprise. Soufiane vous répond lui-même.',
 ft:'Arkane Lab. Les six sites visités plus haut sont des démonstrations.',wa:'Bonjour Arkane Lab, mon entreprise : ',
 steps:[['Visiter','Vous nous montrez votre établissement, sur place ou en vidéo. Nous notons ce que vos clients demandent et ce qui les fait hésiter.'],['Dessiner','Une idée tirée de votre métier, avec sa première page. Vous dites oui avant que le reste commence.'],['Bâtir','Le site avance sur un lien privé. Vous l’ouvrez sur votre téléphone quand vous voulez et vous corrigez.'],['Remettre les clés','Mise en ligne à votre nom, fiche Google reliée, et une heure pour apprendre à changer vos textes et vos photos.']],
 yes:['Le nom de domaine, enregistré à votre nom.','Les textes, les photos et le code du site.','L’idée. Elle ne sera pas revendue à un concurrent.'],no:['Poser votre logo sur un modèle déjà vendu ailleurs.','Écrire de faux avis ou de faux chiffres.','Vous promettre un nombre de clients.']},
en:{plan:'Floor plan',methode:'Method',contact:'Contact',close:'Close',out:'Leave',ph:'Where would you like to go?',
 h1:'Websites <br class="mo">built <br class="dk">like places.',intro:'Arkane Lab designs and builds custom websites. Come in, every room is a website.',enter:'Come in',see:'Visit the site',fic:'Demonstration. The business, its rates and availability are fictional.',sector:'Arkane for hotels',
 cour:['The courtyard','Entrance'],vide:['Your room','Contact'],
 hotel:['Hotels and riads','Each room fills the screen, and booking takes four steps.'],car:['Car rental','Every model arrives with its own road and sky.'],fete:['Event halls','Count your guests and the hall lights up.'],spa:['Hammams and spas','The glass is covered in steam. Wipe it with a finger to see the room.'],quad:['Quads and day trips','Move the sun to choose when you set off.'],moto:['Motorbikes and scooters','Set the angle, the page leans and the right bike rolls in.'],
 mh:'We don’t install a template. We build.',yh:'What belongs to you',nh:'What we turn down',
 ch:'This room is empty. It is yours.',cp:'Tell us in three lines what your business does. Soufiane answers you himself.',
 ft:'Arkane Lab. The six sites you walked through are demonstrations.',wa:'Hello Arkane Lab, my business: ',
 steps:[['Visit','You show us your place, on site or on video. We note what your customers ask and what makes them hesitate.'],['Draw','One idea taken from your trade, with its first page. You say yes before the rest begins.'],['Build','The site grows on a private link. Open it on your phone whenever you like and send corrections.'],['Hand over the keys','It goes live in your name, linked to your Google listing, with an hour to learn how to change texts and photos.']],
 yes:['The domain name, registered to you.','The texts, the photos and the code.','The idea. It will not be resold to a competitor.'],no:['Putting your logo on a template already sold elsewhere.','Writing fake reviews or fake figures.','Promising you a number of customers.']}};
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)'),small=matchMedia('(max-width:700px)');
let g='fr';try{g=localStorage.arkLang||g}catch{}if(!T[g])g='fr';
const pic=(r,i)=>{const f=r.img||r.id;return `<picture><source media="(max-width:700px)" srcset="i/${f}-m.webp"><img src="i/${f}-d.webp" alt="" ${i>1?'loading="lazy"':''} decoding="async"></picture>`};
$('#view').innerHTML=R.map((r,i)=>(i?`<div class="jamb" style="background:color-mix(in oklab,${R[i-1].c},#000 38%)"></div>`:'')+`<section class="r ${r.id}" style="--k:${r.k};--km:${r.km||r.k};--s:${r.s||r.c};--b:${r.b||'#fff'}" aria-label="${r.n||'Arkane Lab'}"><div class="im">${pic(r,i)}</div><div class="tx">${i?`<div class="hd"><h2>${r.n}</h2><p></p></div><div class="bt"><small data-t="fic"></small><div>${r.id=='hotel'&&HOTELS?`<a class="lk" href="${HOTELS}" target="_blank" rel="noopener" data-t="sector"></a>`:''}<button type="button" class="btn" data-go="${i}" data-t="see"></button></div></div>`:`<h1></h1><div class="bt"><p data-t="intro"></p><button type="button" class="btn" id="enter" data-t="enter"></button></div>`}</div></section>`).join('');
const rooms=$$('.r'),jambs=[null,...$$('.jamb')],house=$('#house'),bar=$('#bar'),N=R.length,STEP=1.5;let W,H,doors,oy0=0,ih0=1;
// place la porte de l'image sur l'écran, malgré le recadrage
const size=()=>{W=$('#view').clientWidth;H=$('#view').clientHeight;house.style.height=((N-1)*STEP+1.25)*H+'px';const iw=small.matches?1170:2400,ih=small.matches?2532:1500,s=Math.max(W/iw,H/ih),ox=(W-iw*s)*.5,oy=(H-ih*s)*.6;
 oy0=oy;ih0=ih*s;doors=R.map(r=>{const d=small.matches?r.m:r.d;return{x:Math.min(W*.93,Math.max(W*.07,ox+d[0]*iw*s)),t:oy+d[1]*ih*s,w:d[2]*iw*s,b:oy+d[3]*ih*s}});
 // la dalle vide reçoit le texte
 const c=$('#contact'),cw=c.clientWidth,ch=c.clientHeight,k=Math.max(cw/iw,ch/ih),a=small.matches?[.13,.272,.75,.515]:[.366,.302,.578,.545],q=$('.slab').style;q.setProperty('--l',(cw-iw*k)*.5+a[0]*iw*k+'px');q.setProperty('--t',(ch-ih*k)*.6+a[1]*ih*k+'px');q.setProperty('--w',a[2]*iw*k+'px');q.setProperty('--h',a[3]*ih*k+'px');
 draw()};
const mix=(a,b,t)=>a+(b-a)*t,cl=x=>Math.min(1,Math.max(0,x));
// l'arche part de la porte et grandit jusqu'à sortir de l'écran
const arch=(d,t,e=0)=>{const w=mix(d.w,W*2.9,t)*Math.min(1,t*14)+e*2,x=mix(d.x,W/2,t),top=mix(d.t,-W*1.45,t)-e,b=mix(d.b,H+4,Math.min(1,t*4.5));return `inset(${top}px ${W-x-w/2}px ${H-b}px ${x-w/2}px round ${w/2}px ${w/2}px 0 0)`};
let cur=-1;
const draw=()=>{const y=scrollY-house.offsetTop,p=y/H/STEP,i=Math.min(N-1,Math.max(0,Math.floor(p))),f=cl(p-i),t0=i<N-1?cl((f-.3)/.7):0,t=t0*t0*(3-2*t0)*t0**.35;
 const past=y>house.offsetHeight-H*.12;
 rooms.forEach((r,n)=>{const on=n==i||(n==i+1&&t>0),j=jambs[n];r.classList.toggle('on',on);if(j)j.classList.toggle('on',n==i+1&&t>0&&t<1&&!calm.matches);
  if(!on)return;const im=r.firstChild,tx=r.lastChild,d=doors[i];
  if(n==i){r.style.clipPath='none';r.style.opacity=1;im.style.setProperty('--ox',d.x+'px');im.style.setProperty('--oy',d.b+'px');im.style.transform=calm.matches?'none':`scale(${1+t*.55})`;tx.style.opacity=cl(1-t0*3.4);tx.inert=t0>.2}
  else{if(calm.matches){r.style.opacity=cl((t0-.4)*5);r.style.clipPath='none';im.style.transform='none'}else{r.style.clipPath=t>=1?'none':arch(d,t);j.style.clipPath=arch(d,t,Math.min(26,W*.012)*Math.min(1,t*8)+t*40);im.style.setProperty('--ox','50%');im.style.setProperty('--oy','70%');im.style.transform=`scale(${1.12-.12*t})`}tx.style.opacity=cl((t0-.72)*3.6);tx.inert=t0<.8}});
 const cy=$('#contact').getBoundingClientRect().top,my=$('#methode').getBoundingClientRect().top;
 const k=R[t0>.55?i+1:i],off=v=>oy0+v*ih0<62;bar.classList.toggle('lt',cy<40?off(.085):!small.matches&&!!k.sky&&off(k.sky));bar.style.opacity=my<40&&cy>40?0:1;bar.style.visibility=my<40&&cy>40?'hidden':'visible'};
const to=(id,smooth=true)=>{const n=R.findIndex(r=>r.id==id),e=n<0?$('#'+id):null;const y=n<0?e.getBoundingClientRect().top+scrollY:house.offsetTop+n*STEP*H+(n?H*.02:0),far=Math.abs(y-scrollY)>H*2.2;scrollTo({top:y,behavior:smooth&&!far&&!calm.matches?'smooth':'instant'})};
let raf=0;addEventListener('scroll',()=>{raf||(raf=requestAnimationFrame(()=>{raf=0;draw()}))},{passive:true});
let lw=innerWidth,lh=innerHeight;addEventListener('resize',()=>{if(innerWidth==lw&&small.matches&&Math.abs(innerHeight-lh)<130)return;lw=innerWidth;lh=innerHeight;size()});
const text=()=>{const t=T[g];document.documentElement.lang=g;$$('[data-t]').forEach(e=>e.textContent=t[e.dataset.t]);$('.cour h1').innerHTML=t.h1;R.forEach((r,i)=>{if(i)rooms[i].querySelector('.hd p').textContent=t[r.id][0]+'. '+t[r.id][1]});
 const L=[['#dfcab8','#0a1244','30vw'],['#e39a2c','#2a1002','34vw'],['#8a1c30','#fff','38vw'],['#f0754e','#3a0d10','42vw']];
 $('#steps').innerHTML=t.steps.map((s,i)=>`<li style="--c:${L[i][0]};--k:${L[i][1]};--h:${L[i][2]}"><b>${s[0]}</b><p>${s[1]}</p></li>`).join('');for(const k of['yes','no'])$('#'+k).innerHTML=t[k].map(x=>`<li>${x}</li>`).join('');
 $('#floor').innerHTML=[...R,{id:'vide',c:'#0b1048',k:'#fff',n:t.vide[0]}].map(r=>`<a href="#${r.id=='vide'?'contact':r.id}" style="--a:${r.id};--c:${r.c};--k:${r.k}">${r.n||t[r.id][0]}<small>${r.n&&r.id!='vide'?t[r.id][0]:t[r.id][1]}</small></a>`).join('');
 $('#lang').textContent=g=='fr'?'EN':'FR';$('#lang').setAttribute('aria-label',g=='fr'?'English':'Français');$('#wa').href='https://wa.me/212669700460?text='+encodeURIComponent(t.wa)};
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a){e.preventDefault();$('#plan').close();to(a.getAttribute('href').slice(1))}});
$('#enter').onclick=()=>scrollTo({top:house.offsetTop+STEP*H+H*.02,behavior:calm.matches?'instant':'smooth'});
$$('[data-go]').forEach(b=>b.onclick=()=>{const r=R[b.dataset.go];$('#rn').textContent=r.n;$('#rf').src='d/'+r.id+'/index.html';$('#room').showModal()});
$('#plan-b').onclick=()=>$('#plan').showModal();$$('[data-x]').forEach(b=>b.onclick=()=>b.closest('dialog').close());$('#room').addEventListener('close',()=>$('#rf').src='about:blank');
$('#lang').onclick=()=>{g=g=='fr'?'en':'fr';try{localStorage.arkLang=g}catch{}text()};
text();size();const h=location.hash.slice(1);if(h&&(R.some(r=>r.id==h)||['methode','contact'].includes(h)))to(h,false);
}
