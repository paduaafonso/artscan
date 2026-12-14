'use strict';
/* Navegação entre páginas (router por hash) */
const navMap={home:'home',explore:'explore',scan:'scan',fav:'fav'};
function setNav(k){$$('#nav a').forEach(a=>a.classList.toggle('on',a.dataset.r===k))}
async function route(){
  Scan.stop(); $('#modal')?.remove();
  const [,a,b,c]=(location.hash||'#/').split('/');
  const nav=$('#nav');nav.style.display='flex';
  if(a==='obra'){setNav('');vDetail(b)}
  else if(a==='explorar'){setNav('explore');vExplore()}
  else if(a==='ler'){setNav('scan');vScan()}
  else if(a==='favoritos'){setNav('fav');vFav()}
  else if(a==='admin'){setNav('');
    if(!isAdmin())vAdminLogin();
    else if(b==='nova')vForm(null);
    else if(b==='editar')vForm(c);
    else vAdmin();}
  else{setNav('home');vHome()}
  if(a!=='obra')view().scrollTop=0;
}
window.addEventListener('hashchange',route);
