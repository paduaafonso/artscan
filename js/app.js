'use strict';
/* Arranque da aplicação */
(async function init(){
  try{
    await DB.open(); await DB.load();
    if(!localStorage.getItem('artscan_seeded')&&DB.obras.length===0){
      for(const o of DEMO()){o.qr=qrText(o);await DB.put(o)}
      localStorage.setItem('artscan_seeded','1');
    }
  }catch(e){view().innerHTML=`<div class="empty" style="padding-top:120px">Não foi possível iniciar a base de dados.<br><small>${esc(e.message||e)}</small></div>`;return}
  route();
})();
