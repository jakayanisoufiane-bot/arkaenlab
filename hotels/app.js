{
const MAIN='https://www.arkanelab.com';
const T={
fr:{tag:'pour les hôtels',n1:'La démonstration',n2:'Contact',out:'Sortir',
 say:[['Des sites d’hôtel où l’on réserve chez vous.','Hôtels, riads, maisons d’hôtes. Prenez la place du voyageur : trois gestes, et sa demande arrive chez vous.'],['Il choisit sa chambre.','Il la voit en grand avant de la demander. Touchez une chambre, tout l’écran y va.'],['Il pose ses dates.','Arrivée, départ, nombre de personnes. Vous n’avez plus à les demander un par un.'],['Vous recevez sa demande.','Complète, sur votre téléphone, avec son contact. C’est vous qui répondez, et c’est votre client.']],
 start:['Faites la visite','Dar Lmoja, maison fictive. Rien n’est envoyé.','Commencer'],rooms:{ocean:['Lbhar','L’arche ouverte sur la mer'],bassin:['Zerbia','Le kilim rouge du Haut Atlas'],patio:['Qbou','Toute la famille sous la voûte']},pick:'Quelle chambre ?',next:'Continuer',days:['L','M','M','J','V','S','D'],loc:'fr-FR',pers:'Personnes',send:'Envoyer la demande',got:'Dar Lmoja, à l’instant',
 msg:(r,a,z,n,p)=>`Bonjour, la chambre ${r} est-elle libre du ${a} au ${z} ? ${n} nuit${n>1?'s':''}, ${p} personne${p>1?'s':''}.`,rep:'Répondre',re:r=>`Bonjour, la chambre ${r} est à vous. À quelle heure arrivez-vous ?`,again:'Recommencer',
 dp:'Chaque chambre prend tout l’écran, et la réservation tient en quatre gestes. Démonstration, maison et tarifs fictifs.',do:'Ouvrir le site',
 th:'Ce qu’un site d’hôtel doit régler avant d’être beau.',t3:[['Chaque chambre telle qu’elle est','Une chambre, ses vraies photos, sa vue, son lit. Le voyageur sait laquelle il demande.'],['Une demande complète','Dates, chambre, nombre de personnes, dans un seul message. Vous répondez par oui ou par une autre date.'],['La langue du voyageur','Français et anglais écrits, pas traduits à la machine. D’autres langues selon vos clients.']],
 kh:'Sur vos dix derniers clients, combien ont réservé chez vous ?',r0:'Touchez une clé. Comptez seulement ceux qui vous ont écrit ou appelé directement.',r:n=>n==10?'Les dix. Votre maison se vend déjà seule. Le site doit être à sa hauteur.':`${10-n} sur 10 ${10-n>1?'sont passés':'est passé'} par quelqu’un d’autre pour arriver chez vous. C’est pour ${10-n>1?'ceux-là':'celui-là'} que nous dessinons le site.`,
 wb:'En parler sur WhatsApp',wa:n=>`Bonjour Arkane Lab, j’ai un hôtel. ${n?`Sur mes dix derniers clients, ${n} ${n>1?'ont':'a'} réservé en direct.`:''}`,ft:`Arkane Lab, studio web. Une même équipe, un site par métier : <a href="${MAIN}" target="_blank" rel="noopener"><u>arkanelab.com</u></a>`},
en:{tag:'for hotels',n1:'The demonstration',n2:'Contact',out:'Leave',
 say:[['Hotel websites where guests book with you.','Hotels, riads, guest houses. Take the traveller’s place: three steps, and the request lands with you.'],['They choose a room.','They see it full size before asking for it. Tap a room and the whole screen goes there.'],['They pick their dates.','Arrival, departure, number of guests. You no longer have to ask one by one.'],['You receive the request.','Complete, on your phone, with their contact. You answer, and the guest is yours.']],
 start:['Take the tour','Dar Lmoja, a fictional house. Nothing is sent.','Start'],rooms:{ocean:['Lbhar','The arch open to the sea'],bassin:['Zerbia','The red kilim from the High Atlas'],patio:['Qbou','The whole family under the vault']},pick:'Which room?',next:'Continue',days:['M','T','W','T','F','S','S'],loc:'en-GB',pers:'Guests',send:'Send the request',got:'Dar Lmoja, just now',
 msg:(r,a,z,n,p)=>`Hello, is the ${r} room free from ${a} to ${z}? ${n} night${n>1?'s':''}, ${p} guest${p>1?'s':''}.`,rep:'Reply',re:r=>`Hello, the ${r} room is yours. What time do you arrive?`,again:'Start again',
 dp:'Each room takes the whole screen, and booking takes four steps. Demonstration, fictional house and rates.',do:'Open the site',
 th:'What a hotel website must solve before it looks good.',t3:[['Each room as it is','One room, its real photos, its view, its bed. Guests know which one they are asking for.'],['A complete request','Dates, room and number of guests in one message. You answer yes, or offer another date.'],['The guest’s language','French and English that are written, not machine translated. Other languages to suit your guests.']],
 kh:'Of your last ten guests, how many booked with you?',r0:'Tap a key. Count only those who wrote or called you directly.',r:n=>n==10?'All ten. Your house already sells itself. The website should live up to it.':`${10-n} in 10 went through someone else to reach you. ${10-n>1?'Those are the guests':'That is the guest'} we design the site for.`,
 wb:'Talk on WhatsApp',wa:n=>`Hello Arkane Lab, I run a hotel. ${n?`Of my last ten guests, ${n} booked directly.`:''}`,ft:`Arkane Lab, web studio. One team, one site per trade: <a href="${MAIN}" target="_blank" rel="noopener"><u>arkanelab.com</u></a>`}};
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)');
let g='fr';try{g=localStorage.arkLang||g}catch{}if(!T[g])g='fr';
// état de la visite : chambre, arrivée, départ, personnes
const now=new Date(),mo=new Date(now.getFullYear(),now.getMonth()+1,1),len=new Date(mo.getFullYear(),mo.getMonth()+1,0).getDate();
let step=-1,room='ocean',a=12,z=15,pers=2,replied=false,keys=0;
const pane=$('#pane'),inn=$('#in'),say=$('#say');
const view=()=>{const t=T[g];if(step==0)return `<h3>${t.start[0]}</h3><p>${t.start[1]}</p><button type="button" class="w" data-n>${t.start[2]}</button>`;
 if(step==1)return `<h3>${t.pick}</h3><div class="v">${Object.keys(t.rooms).map(k=>`<button type="button" data-r="${k}" aria-pressed="${k==room}"><img src="i/${k}.webp" alt=""><span><b>${t.rooms[k][0]}</b>${t.rooms[k][1]}</span></button>`).join('')}</div><button type="button" class="w" data-n>${t.next}</button>`;
 if(step==2){const off=(mo.getDay()+6)%7,name=mo.toLocaleDateString(t.loc,{month:'long',year:'numeric'});return `<h3>${name[0].toUpperCase()+name.slice(1)}</h3><div class="cal">${t.days.map(d=>`<small>${d}</small>`).join('')}${'<i></i>'.repeat(off)}${Array.from({length:len},(_,i)=>i+1).map(d=>`<button type="button" data-d="${d}" class="${d==a?'a ':''}${d==(z||a)?'z ':''}${z&&d>a&&d<z?'mid':''}">${d}</button>`).join('')}</div><div class="pp"><span>${t.pers}</span><div><button type="button" data-p="-1" aria-label="−">−</button><output>${pers}</output><button type="button" data-p="1" aria-label="+">+</button></div></div><button type="button" class="w" data-n ${z?'':'disabled style="opacity:.5"'}>${t.send}</button>`}
 const f=d=>new Date(mo.getFullYear(),mo.getMonth(),d).toLocaleDateString(t.loc,{day:'numeric',month:'long'}),Z=z||a+1;return `<h3>${t.got}</h3><p class="msg">${t.msg(t.rooms[room][0],f(a),f(Z),Z-a,pers)}</p>${replied?`<p class="msg me">${t.re(t.rooms[room][0])}</p>`:''}<button type="button" class="w" ${replied?'data-again':'data-rep'}>${replied?t.again:t.rep}</button>`};
const back=()=>{const b=step==0?'soir':step==3?'patio':room;$$('#bgs img').forEach(i=>i.classList.toggle('on',i.dataset.b==b))};
const fit=()=>{pane.style.height=inn.offsetHeight+'px'};
const paint=()=>{inn.innerHTML=view();fit();back()};
const words=()=>{const s=T[g].say[step],h=step?'h2':'h1';say.innerHTML=`<${h}>${s[0]}</${h}><p>${s[1]}</p>`};
let tm;const go=n=>{if(n==step)return;const first=step<0;step=n;$$('#dots i').forEach((d,i)=>d.classList.toggle('on',i<=n));if(first||calm.matches){words();paint();return}back();say.classList.add('sw');inn.classList.add('sw');clearTimeout(tm);tm=setTimeout(()=>{words();paint();say.classList.remove('sw');inn.classList.remove('sw')},200)};
const seg=()=>($('#visite').offsetHeight-innerHeight)/4,read=()=>go(Math.min(3,Math.max(0,Math.floor(scrollY/seg()+.12))));
const jump=n=>scrollTo({top:n*seg()+seg()*.3*(n>0),behavior:calm.matches?'instant':'smooth'});
let raf=0;addEventListener('scroll',()=>{raf||(raf=requestAnimationFrame(()=>{raf=0;read()}))},{passive:true});addEventListener('resize',()=>{fit()});
pane.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset,foc=s=>{const x=inn.querySelector(s);x&&x.focus({preventScroll:true})};
 if('n'in d)jump(step+1);else if(d.r){room=d.r;$$('[data-r]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.r==room));back()}
 else if(d.d){const n=+d.d;if(z||n<=a){a=n;z=0}else z=n;if(!z&&a==len){a=len-1;z=len}paint();foc(`[data-d="${n}"]`)}
 else if(d.p){pers=Math.min(8,Math.max(1,pers+ +d.p));inn.querySelector('output').textContent=pers}
 else if('rep'in d){replied=true;paint();foc('.w')}else if('again'in d){replied=false;jump(0)}});
const count=()=>{const t=T[g];$$('#keys button').forEach((b,i)=>{b.classList.toggle('on',i<keys);b.setAttribute('aria-pressed',i<keys)});$('#res').textContent=keys===0&&!count.t?t.r0:t.r(keys);$('#wa').href='https://wa.me/212669700460?text='+encodeURIComponent(t.wa(keys))};
$('#keys').innerHTML=Array.from({length:10},(_,i)=>`<button type="button" class="g">${i+1}</button>`).join('');$$('#keys button').forEach((b,i)=>b.onclick=()=>{count.t=1;keys=keys==i+1?i:i+1;count()});
const text=()=>{const t=T[g];document.documentElement.lang=g;$$('[data-t]').forEach(e=>e.dataset.t=='ft'?e.innerHTML=t.ft:e.textContent=t[e.dataset.t]);$('#t3').innerHTML=t.t3.map(x=>`<li><b>${x[0]}</b>${x[1]}</li>`).join('');$('#lang').textContent=g=='fr'?'EN':'FR';$('#lang').setAttribute('aria-label',g=='fr'?'English':'Français');count();if(step>=0){words();paint()}};
$('#lang').onclick=()=>{g=g=='fr'?'en':'fr';try{localStorage.arkLang=g}catch{}text()};
$$('a[href^="#"]').forEach(l=>l.onclick=e=>{e.preventDefault();const s=$(l.getAttribute('href'));scrollTo({top:s.getBoundingClientRect().top+scrollY,behavior:calm.matches?'instant':'smooth'})});
$('#open').onclick=()=>{$('#rf').src='d/hotel/index.html';$('#room').showModal()};$('#x').onclick=()=>$('#room').close();$('#room').addEventListener('close',()=>$('#rf').src='about:blank');
text();read();document.fonts.ready.then(fit);
}
