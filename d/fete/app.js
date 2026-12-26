{
const H=window.HALL,X=window.TEXTS,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const el=(t,x)=>{const n=document.createElement(t);if(x!=null)n.textContent=x;return n};
const fill=(s,o)=>s.replace(/\{(\w+)\}/g,(m,k)=>k in o?o[k]:m), nb=s=>s.replace(/ ([?!:;])/g,'\u00a0$1');
const iso=d=>new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10);
const soon=new Date();soon.setDate(soon.getDate()+120);while(soon.getDay()!==6)soon.setDate(soon.getDate()+1);
const pref=(navigator.language||'fr').slice(0,2);
const S={l:X[pref]?pref:'fr',ev:0,fo:1,ex:new Set([0]),n:Math.round(H.max*.75/10)*10,date:iso(soon)};
const t=()=>X[S.l], tables=()=>Math.ceil(S.n/H.perTable), base=()=>({name:H.name,city:S.l==='ar'&&H.city==='Agadir'?'أكادير':H.city,min:H.min,max:H.max,n:S.n,t:tables(),p:H.perTable});
const day=()=>S.date?new Date(S.date+'T12:00').toLocaleDateString(S.l==='ar'?'ar-MA':S.l,{weekday:'long',day:'numeric',month:'long',year:'numeric'}):'...';
const join=a=>a.length<2?a.join(''):a.slice(0,-1).join(S.l==='ar'?'، ':', ')+' '+t().and+(S.l==='ar'?'':' ')+a.at(-1);
const message=()=>{const x=t(),nm=$('#nm').value.trim();return nb(fill(x.msg,{...base(),ev:x.evs[S.ev],date:day(),fo:x.fos[S.fo],ex:S.ex.size?x.exl+[...S.ex].sort().map(i=>x.exs[i]).join(S.l==='ar'?'، ':', '):'',nm:nm?x.nml+nm:''}))};
const wa=m=>'https://wa.me/'+H.whatsapp+'?text='+encodeURIComponent(m);

/* ---- les 7 lustres de la photo : [x %, y %] ; ils s'allument l'un après l'autre avec les invités ---- */
const L=[[49.7,38.8],[37.7,41.8],[60.6,41.8],[32.5,36.8],[67.4,36.4],[15.8,20.5],[89.2,18.7]],glow=$('#glow');
L.forEach(([x,y],i)=>{const g=el('i');g.style.left=x+'%';g.style.top=y+'%';if(i>0&&i<3)g.style.width='22%',g.style.margin='-11% 0 0 -11%';glow.append(g)});
function light(k){ // k de 0 à 1
 const c=L.map((_,i)=>Math.min(1,Math.max(0,k*7.6-i)));[...glow.children].forEach((g,i)=>g.style.opacity=c[i]);
 $('.lit').style.setProperty('--m',L.map(([x,y],i)=>`radial-gradient(circle at ${x}% ${y+4}%,rgba(0,0,0,${c[i]}) ${4+c[i]*7}%,rgba(0,0,0,${c[i]*.55}) ${8+c[i]*17}%,transparent ${10+c[i]*36}%)`).join(','));
}
const bulbs=$('#bulbs');for(let i=0;i<24;i++)bulbs.append(el('i'));
const share=()=>(S.n-H.min)/(H.max-H.min);

const chips=(id,l,on,go)=>$(id).replaceChildren(...l.map((x,i)=>{const b=el('button',x);b.type='button';b.setAttribute('aria-pressed',on(i));b.onclick=()=>{go(i);render()};return b}));
function live(){const x=t(),k=share();$('#big').textContent=S.n;$('#tw').textContent=fill(x.tablesW,base());light(.045+k*.955);[...bulbs.children].forEach((b,i)=>b.className=i/23<=k+.001?'on':'');
 $('#i1').textContent=x.inv;$('#i2').textContent=x.evs[S.ev];$('#i3').textContent=x.on+' '+day();$('#i4').textContent=S.n+' '+x.guestsW;$('#i5').textContent=x.fos[S.fo];$('#i6').textContent=S.ex.size?x.with_+' '+join([...S.ex].sort().map(i=>x.exs[i].toLowerCase())):'';
 $('#bubble').textContent=message();$('#send').href=wa(message())}
function render(){const x=t(),o=base(),D=document.documentElement;D.lang=S.l;D.dir=S.l==='ar'?'rtl':'ltr';document.title=H.name+', '+fill(x.foot,o);
 $$('[data-t]').forEach(n=>n.textContent=nb(fill(x[n.dataset.t],o)));$$('[data-name]').forEach(n=>n.textContent=H.name);
 $('#demo').hidden=!H.demo;$('#demo').textContent=x[H.demo]||'';$('#rev').hidden=!H.reviews;$('#rev').textContent=fill(x.reviews,{n:H.reviews});
 $$('#langs button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===S.l));$('#guests').setAttribute('aria-label',x.guests);
 chips('#evs',x.evs,i=>S.ev===i,i=>S.ev=i);chips('#fos',x.fos,i=>S.fo===i,i=>S.fo=i);chips('#exs',x.exs,i=>S.ex.has(i),i=>S.ex.has(i)?S.ex.delete(i):S.ex.add(i));
 $('#gal').replaceChildren(...x.g.map(([h,p],i)=>{const f=el('article'),m=new Image();m.src='img/'+['entree','salle','table'][i]+'.webp';m.alt=h;m.loading='lazy';f.append(m,el('h3',h),el('p',p));return f}));
 $('#qa').replaceChildren(...x.k.map(([a,b])=>{const d=el('div');d.append(el('dt',nb(a)),el('dd',b));return d}));
 $('#hello').href=wa(fill(x.hello,o));$('#maps').href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(H.maps||H.city);live()}
const g=$('#guests');g.min=H.min;g.max=H.max;g.value=S.n;let intro=0;const set=n=>{S.n=n;g.value=n;live()};
g.addEventListener('input',()=>{cancelAnimationFrame(intro);S.n=+g.value;live()});
const d=$('#date');d.min=iso(new Date());d.value=S.date;d.addEventListener('change',()=>{S.date=d.value;live()});
$('#nm').addEventListener('input',live);$('#f').addEventListener('submit',e=>e.preventDefault());
$('#langs').addEventListener('click',e=>{if(e.target.dataset.l){S.l=e.target.dataset.l;render()}});
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const turn=()=>{const r=$('#ciel').getBoundingClientRect();$('#ciel').style.setProperty('--r',(r.top/innerHeight*-16).toFixed(2)+'deg')};
if(!calm)addEventListener('scroll',turn,{passive:true});
render();
if(!calm){const end=S.n,t0=performance.now()+500;set(H.min);const step=n=>{const k=Math.min(1,Math.max(0,(n-t0)/2100)),e=1-Math.pow(1-k,3);set(Math.round((H.min+(end-H.min)*e)/10)*10);if(k<1)intro=requestAnimationFrame(step)};intro=requestAnimationFrame(step)}
window.HALLX={set,light,turn};
}
