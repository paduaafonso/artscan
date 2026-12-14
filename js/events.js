'use strict';
/* Eventos da interface (cliques, pesquisa, formulários) */
document.addEventListener('click',async e=>{
  const el=e.target.closest('[data-act],#prev');if(!el)return;
  if(el.id==='prev'){$('#foto').click();return}
  const {act,id,to,c}=el.dataset;
  switch(act){
    case 'goto': location.hash=to; break;
    case 'back': history.length>1?history.back():location.hash='#/'; break;
    case 'open': location.hash='#/obra/'+id; break;
    case 'fav': {e.stopPropagation();const on=Fav.toggle(id);
      $$(`[data-act="fav"][data-id="${id}"]`).forEach(b=>b.classList.toggle('on',on));
      toast(on?'Adicionada aos favoritos':'Removida dos favoritos');
      if(location.hash==='#/favoritos')vFav(); break;}
    case 'cat': exploreState.cat=c;$$('#chips .chip').forEach(x=>x.classList.toggle('on',x.dataset.c===c));renderGrid(); break;
    case 'retry-cam': $('#camErr').hidden=true;Scan.start(); break;
    case 'logout': sessionStorage.removeItem('artscan_admin');location.hash='#/';toast('Sessão terminada'); break;
    case 'qr': showQR(id); break;
    case 'close-modal': $('#modal')?.remove(); break;
    case 'dl-qr': downloadQR(id); break;
    case 'print-one': printQRs([DB.get(id)]); break;
    case 'print-all': printQRs(DB.obras); break;
    case 'delete': {const o=DB.get(id);if(o&&confirm(`Eliminar "${o.nome}"?\nO respetivo QR Code deixará de funcionar.`)){await DB.del(id);toast('Obra eliminada');vAdmin()}break;}
    case 'export': {const b=new Blob([JSON.stringify(DB.obras)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='artscan-colecao.json';a.click();break;}
    case 'settings': {
      const base=prompt('Endereço público da app (usado nos QR Codes).\nExemplo: https://o-teu-site.pt/ArtScan.html\nDeixa vazio para usar o endereço atual.',localStorage.getItem('artscan_base')||'');
      if(base!==null){localStorage.setItem('artscan_base',base.trim());toast('Endereço guardado')}
      const np=prompt('Nova palavra-passe de administrador (deixa vazio para manter):','');
      if(np){localStorage.setItem('artscan_pw',await sha(np));toast('Palavra-passe alterada')}
      break;}
  }
});
document.addEventListener('input',e=>{
  if(e.target.id==='q'){exploreState.q=e.target.value;renderGrid()}
});
document.addEventListener('change',async e=>{
  const t=e.target;
  if(t.id==='qrFile'||t.id==='qrFile2'){Scan.fromFile(t.files[0]);t.value=''}
  else if(t.id==='foto'&&t.files[0]){
    try{pendingImg=await fileToDataUrl(t.files[0]);const p=$('#prev');p.style.backgroundImage=`url('${pendingImg}')`;p.innerHTML=''}catch{toast('Imagem inválida')}
  } else if(t.id==='importFile'&&t.files[0]){
    try{const arr=JSON.parse(await t.files[0].text());if(!Array.isArray(arr))throw 0;
      for(const o of arr){if(o&&o.id&&o.nome)await DB.put(o)} toast('Coleção importada');vAdmin()}catch{toast('Ficheiro inválido')}
  }
});
document.addEventListener('submit',async e=>{
  const f=e.target.closest('[data-form]');if(!f)return;e.preventDefault();
  if(f.dataset.form==='login'){
    if(await checkPw($('#pw').value)){sessionStorage.setItem('artscan_admin','1');vAdmin();toast('Sessão iniciada')}
    else{toast('Palavra-passe incorreta');$('#pw').value=''}
  } else if(f.dataset.form==='obra'){
    if(!pendingImg){toast('Adiciona uma fotografia');return}
    const fd=Object.fromEntries(new FormData(f)), old=f.dataset.id?DB.get(f.dataset.id):null;
    const o={...(old||{}),id:old?old.id:newId(),nome:fd.nome.trim(),autor:fd.autor.trim(),data:fd.data.trim(),categoria:fd.categoria.trim(),
      descricao:fd.descricao.trim(),historia:fd.historia.trim(),materiais:fd.materiais.trim(),origem:fd.origem.trim(),
      destaque:!!fd.destaque,foto:pendingImg,criado:old?old.criado:Date.now()};
    o.qr=qrText(o);
    try{await DB.put(o)}catch{toast('Erro ao guardar (armazenamento cheio?)');return}
    toast(old?'Obra atualizada':'Obra criada');
    location.hash='#/admin'; if(!old)setTimeout(()=>showQR(o.id),350);
  }
});
