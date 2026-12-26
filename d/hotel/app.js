{
const R=[['Océan','1 200 DH','Au réveil, la baie et les barques. Lit double, terrasse, petit déjeuner servi dehors.'],['Palmeraie','950 DH','Le matin côté jardin, à l\'ombre jusqu\'à midi. Lit double, douche en tadelakt.'],['Terrasse','1 050 DH','Le soir, les tables s\'allument sous vos fenêtres. Deux lits, idéale en famille.']];
const $=i=>document.getElementById(i),w=$('w'),im=w.querySelectorAll('img');let n=0,x0;
$('r').innerHTML=R.map((r,i)=>`<button type="button" id="r${i}">${r[0]}<span>${r[1]} la nuit</span></button>`).join('');
const set=()=>{$('t').textContent=R[n][2];document.body.dataset.r=n;R.forEach((_,i)=>$('r'+i).setAttribute('aria-pressed',i==n));$('go').href='https://wa.me/?text='+encodeURIComponent('Bonjour Dar Lmoja, la chambre '+R[n][0]+' est-elle libre ? Mes dates : ')};
const go=k=>{k=(k+3)%3;if(k==n)return;n=k;w.classList.add('shut');set();setTimeout(()=>im.forEach((e,i)=>e.classList.toggle('on',i==n)),60);setTimeout(()=>w.classList.remove('shut'),620)};
R.forEach((_,i)=>$('r'+i).onclick=()=>go(i));w.onpointerdown=e=>x0=e.clientX;w.onpointerup=e=>{const d=e.clientX-x0;go(d>40?n-1:n+1)};set();
}
