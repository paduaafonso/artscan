'use strict';
/* Área de administração: login, lista e formulário de obras */
function vAdminLogin(){
  view().innerHTML=`<div class="page">${topbar(`<button class="icon-btn" data-act="goto" data-to="#/" aria-label="Voltar">${ICON.back}</button>`)}
    <div class="pad" style="margin:10px 0 20px"><h1 style="font-size:26px">Área de administração</h1><p style="color:var(--muted)">Acesso reservado a professores e responsáveis do museu.</p></div>
    <form data-form="login"><div class="field"><label>Palavra-passe</label><input type="password" id="pw" autocomplete="current-password" required></div>
    <div class="field"><button class="btn primary" type="submit">Entrar</button></div></form>
    <div class="hint">Palavra-passe inicial: <b>${DEFAULT_PW}</b>. Altera-a depois de entrares, em “Definições”.</div></div>`;
}
function vAdmin(){
  const n=DB.obras.length;
  view().innerHTML=`<div class="page">${topbar(`<button class="icon-btn" data-act="logout" aria-label="Sair">${ICON.lock}</button>`)}
    <div class="pad" style="margin-bottom:14px"><h1 style="font-size:26px">Gerir coleção</h1></div>
    <div class="stats"><div class="stat"><b>${n}</b><span>Obras</span></div><div class="stat"><b>${new Set(DB.obras.map(o=>o.categoria)).size}</b><span>Categorias</span></div></div>
    <div style="padding:0 20px 14px"><button class="btn primary" data-act="goto" data-to="#/admin/nova">+ Adicionar obra</button></div>
    <div class="tools">
      <button class="btn ghost small" data-act="print-all" style="margin:0">Imprimir todos os QR</button>
      <button class="btn ghost small" data-act="export" style="margin:0">Exportar cópia</button>
      <label class="btn ghost small" style="margin:0"><input type="file" id="importFile" accept="application/json" hidden>Importar</label>
      <button class="btn ghost small" data-act="settings" style="margin:0">Definições</button>
    </div>
    ${DB.obras.map((o,i)=>`<div class="panel-row" style="animation-delay:${i*40}ms">
      <img src="${o.foto}" alt=""><div class="i"><h3>${esc(o.nome)}</h3><p>${esc(o.categoria||'')} · ${esc(o.id)}</p></div>
      <div class="act"><button class="icon-btn" data-act="qr" data-id="${esc(o.id)}" aria-label="QR">${ICON.qr}</button>
      <button class="icon-btn" data-act="goto" data-to="#/admin/editar/${esc(o.id)}" aria-label="Editar">${ICON.edit}</button>
      <button class="icon-btn" data-act="delete" data-id="${esc(o.id)}" aria-label="Eliminar" style="color:var(--danger)">${ICON.trash}</button></div></div>`).join('')||'<div class="empty">Sem obras. Adiciona a primeira!</div>'}
  </div>`;
}
let pendingImg=null;
function vForm(id){
  const o=id?DB.get(id):null; pendingImg=o?o.foto:null;
  if(id&&!o){location.hash='#/admin';return}
  const cats=[...new Set(DB.obras.map(x=>x.categoria).filter(Boolean))];
  view().innerHTML=`<div class="page">${topbar(`<button class="icon-btn" data-act="goto" data-to="#/admin" aria-label="Voltar">${ICON.back}</button>`)}
    <div class="pad" style="margin-bottom:14px"><h1 style="font-size:26px">${o?'Editar obra':'Nova obra'}</h1></div>
    <form data-form="obra" data-id="${o?esc(o.id):''}">
      <div class="preview" id="prev" style="${o?`background-image:url('${o.foto}')`:''}">${o?'':ICON.image+'<span style="margin-top:6px">Toca para adicionar fotografia</span>'}</div>
      <input type="file" id="foto" accept="image/*" hidden>
      <div class="field"><label>Nome da obra *</label><input name="nome" required value="${esc(o?.nome)}"></div>
      <div class="field"><label>Artista / autor</label><input name="autor" value="${esc(o?.autor)}"></div>
      <div class="field"><label>Data ou período histórico</label><input name="data" value="${esc(o?.data)}"></div>
      <div class="field"><label>Categoria *</label><input name="categoria" list="cats" required value="${esc(o?.categoria)}"><datalist id="cats">${cats.map(c=>`<option value="${esc(c)}">`).join('')}</datalist></div>
      <div class="field"><label>Descrição detalhada</label><textarea name="descricao">${esc(o?.descricao)}</textarea></div>
      <div class="field"><label>História e curiosidades</label><textarea name="historia">${esc(o?.historia)}</textarea></div>
      <div class="field"><label>Materiais utilizados</label><input name="materiais" value="${esc(o?.materiais)}"></div>
      <div class="field"><label>Origem da peça</label><input name="origem" value="${esc(o?.origem)}"></div>
      <label class="check"><input type="checkbox" name="destaque" ${o?.destaque?'checked':''}> Mostrar em destaque na página inicial</label>
      <div class="field"><button class="btn primary" type="submit">${o?'Guardar alterações':'Criar obra e gerar QR'}</button></div>
    </form></div>`;
}
