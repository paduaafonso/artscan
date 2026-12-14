'use strict';
/* Componentes reutilizáveis (cartões, barra superior) */
function favBtn(id,cls='heart'){return `<button class="${cls} ${Fav.has(id)?'on':''}" data-act="fav" data-id="${esc(id)}" aria-label="Favorito">${ICON.heart}</button>`}
function card(o,i=0){
  return `<div class="card" style="animation-delay:${i*50}ms" data-act="open" data-id="${esc(o.id)}">
    <img loading="lazy" src="${o.foto}" alt="${esc(o.nome)}">${favBtn(o.id)}
    <div class="t"><h3>${esc(o.nome)}</h3><p>${esc(o.categoria||'')}</p></div></div>`;
}
function topbar(extra=''){return `<div class="top"><div class="brand">${logo(34)}<span>Art<b>Scan</b></span></div>${extra}</div>`}
