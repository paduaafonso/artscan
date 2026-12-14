'use strict';
/* Vistas públicas: início, explorar, favoritos e detalhe da obra */
function vHome(){
  const feat=DB.obras.filter(o=>o.destaque); const list=(feat.length?feat:DB.obras).slice(0,8);
  view().innerHTML=`<div class="page">
    ${topbar(`<button class="icon-btn" data-act="goto" data-to="#/admin" aria-label="Administração">${ICON.lock}</button>`)}
    <section class="hero">
      ${logo(72)}
      <small>Museu Escolar</small>
      <h1>Bem-vindo ao ArtScan</h1>
      <p class="tag"><b>Aponta.</b> <b>Lê.</b> <b>Descobre.</b></p>
      <button class="btn primary" data-act="goto" data-to="#/ler">${ICON.qr} Ler código QR</button>
      <button class="btn ghost" data-act="goto" data-to="#/explorar">${ICON.grid} Explorar obras</button>
    </section>
    <div class="sec-head"><h2>Obras em destaque</h2><a data-act="goto" data-to="#/explorar">Ver todas</a></div>
    ${list.length?`<div class="hscroll">${list.map((o,i)=>`
      <div class="feat" style="animation-delay:${i*70}ms" data-act="open" data-id="${esc(o.id)}">
        <img loading="lazy" src="${o.foto}" alt="${esc(o.nome)}">
        <div class="t"><h3>${esc(o.nome)}</h3><p>${esc(o.autor||'')}${o.data?' · '+esc(o.data):''}</p></div></div>`).join('')}</div>`
      :`<div class="empty">Ainda não há obras na coleção.</div>`}
  </div>`;
}

let exploreState={q:'',cat:'Todas'};
function vExplore(){
  const cats=['Todas',...new Set(DB.obras.map(o=>o.categoria).filter(Boolean))];
  view().innerHTML=`<div class="page">
    ${topbar()}
    <div class="pad" style="margin-bottom:10px"><h1 style="font-size:26px">Explorar obras</h1></div>
    <div class="search">${ICON.search}<input id="q" type="search" placeholder="Pesquisar obra, autor, material…" value="${esc(exploreState.q)}" autocomplete="off"></div>
    <div class="hscroll" id="chips" style="margin-bottom:16px">${cats.map(c=>`<button class="chip ${c===exploreState.cat?'on':''}" data-act="cat" data-c="${esc(c)}">${esc(c)}</button>`).join('')}</div>
    <div id="grid"></div></div>`;
  renderGrid();
}
function renderGrid(){
  const q=norm(exploreState.q);
  const res=DB.obras.filter(o=>(exploreState.cat==='Todas'||o.categoria===exploreState.cat)&&
    (!q||norm([o.nome,o.autor,o.categoria,o.materiais,o.descricao,o.data,o.origem].join(' ')).includes(q)));
  $('#grid').innerHTML=res.length?`<div class="grid">${res.map(card).join('')}</div>`
    :`<div class="empty">${ICON.search}<div>Nenhuma obra encontrada.</div></div>`;
}

function vFav(){
  const l=DB.obras.filter(o=>Fav.has(o.id));
  view().innerHTML=`<div class="page">${topbar()}
    <div class="pad" style="margin-bottom:14px"><h1 style="font-size:26px">Favoritos</h1></div>
    ${l.length?`<div class="grid">${l.map(card).join('')}</div>`
    :`<div class="empty">${ICON.heart.replace('<svg','<svg fill="none" stroke="currentColor" stroke-width="1.6"')}<div>Ainda não guardaste nenhuma obra.<br>Toca no coração para a adicionar aqui.</div></div>`}</div>`;
}

function vDetail(id){
  const o=DB.get(id);
  if(!o){view().innerHTML=`<div class="page">${topbar()}<div class="empty">Obra não encontrada.<br><br><button class="btn primary small" data-act="goto" data-to="#/explorar">Explorar obras</button></div></div>`;return}
  const f=(l,v,w)=>v?`<div class="fact ${w?'wide':''}"><label>${l}</label><span>${esc(v)}</span></div>`:'';
  const blk=(t,v)=>v?`<div class="block"><h3>${t}</h3><p>${esc(v)}</p></div>`:'';
  view().innerHTML=`<div class="page">
    <div class="d-hero"><img src="${o.foto}" alt="${esc(o.nome)}">
      <div class="d-bar"><button class="icon-btn" data-act="back" aria-label="Voltar">${ICON.back}</button>
      <button class="icon-btn ${Fav.has(o.id)?'on':''}" data-act="fav" data-id="${esc(o.id)}" aria-label="Favorito">${ICON.heart}</button></div></div>
    <div class="d-body">
      <span class="badge">${esc(o.categoria||'Obra')}</span>
      <h1>${esc(o.nome)}</h1><div class="author">${esc(o.autor||'Autor desconhecido')}</div>
      <div class="facts">${f('Data / Período',o.data)}${f('Origem',o.origem)}${f('Materiais',o.materiais,1)}</div>
      ${blk('Descrição',o.descricao)}${blk('História e curiosidades',o.historia)}
    </div></div>`;
  view().scrollTop=0;
}
