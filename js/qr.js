'use strict';
/* Códigos QR: conteúdo, geração, descarga e impressão */
function qrText(o){
  let base=(localStorage.getItem('artscan_base')||'').trim();
  if(!base && /^https?:/.test(location.protocol)) base=location.href.split('#')[0];
  return base ? base.replace(/#.*$/,'')+'#/obra/'+o.id : 'ARTSCAN:'+o.id;
}
function qrDataUrl(text,cell=8){
  if(typeof qrcode==='undefined') throw new Error('Biblioteca de QR indisponível (sem ligação à Internet).');
  const q=qrcode(0,'M'); q.addData(text); q.make(); return q.createDataURL(cell,4);
}
function parseCode(t){
  t=String(t||'').trim();
  const m=t.match(/#\/obra\/([A-Za-z0-9_-]+)/)||t.match(/^ARTSCAN:([A-Za-z0-9_-]+)$/i);
  return m?m[1]:null;
}

function showQR(id){
  const o=DB.get(id); if(!o)return;
  let url; try{url=qrDataUrl(qrText(o),8)}catch(e){toast(e.message);return}
  const m=document.createElement('div');m.className='modal';m.id='modal';
  m.innerHTML=`<div class="sheet"><img class="qr" src="${url}" alt="QR"><h3>${esc(o.nome)}</h3><code>${esc(qrText(o))}</code>
    <div class="row"><button class="btn primary small" data-act="dl-qr" data-id="${esc(o.id)}" style="flex:1">Descarregar</button>
    <button class="btn ghost small" data-act="print-one" data-id="${esc(o.id)}" style="flex:1">Imprimir</button></div>
    <button class="btn ghost small" data-act="close-modal" style="width:100%;margin-top:10px">Fechar</button></div>`;
  $('#app').appendChild(m);
}
function labelCanvas(o){return new Promise(ok=>{
  const img=new Image();img.onload=()=>{
    const c=document.createElement('canvas');c.width=640;c.height=760;const x=c.getContext('2d');
    x.fillStyle='#fff';x.fillRect(0,0,640,760);
    x.drawImage(img,40,40,560,560);x.imageSmoothingEnabled=false;
    x.fillStyle='#0A1224';x.textAlign='center';x.font='bold 34px Arial';
    x.fillText(o.nome.length>32?o.nome.slice(0,31)+'…':o.nome,320,655);
    x.fillStyle='#3a6ea5';x.font='24px Arial';x.fillText('ArtScan · '+(o.categoria||''),320,700);
    x.fillStyle='#777';x.font='18px Arial';x.fillText(o.id,320,735);ok(c)};
  img.src=qrDataUrl(qrText(o),12)})}
async function downloadQR(id){
  const o=DB.get(id);if(!o)return;const c=await labelCanvas(o);
  const a=document.createElement('a');a.href=c.toDataURL('image/png');a.download='QR-'+o.id+'.png';a.click();
}
function printQRs(list){
  let items;try{items=list.map(o=>({o,u:qrDataUrl(qrText(o),10)}))}catch(e){toast(e.message);return}
  const w=window.open('','_blank');if(!w){toast('Permite pop-ups para imprimir');return}
  w.document.write(`<!doctype html><title>QR ArtScan</title><style>body{font-family:Arial;margin:16px}.g{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
  .c{border:1px solid #999;border-radius:8px;padding:10px;text-align:center;break-inside:avoid}.c img{width:100%;image-rendering:pixelated}.c b{display:block;margin-top:6px}.c small{color:#666}</style>
  <div class="g">${items.map(({o,u})=>`<div class="c"><img src="${u}"><b>${esc(o.nome)}</b><small>ArtScan · ${esc(o.id)}</small></div>`).join('')}</div>
  <script>onload=()=>setTimeout(()=>print(),300)<\/script>`);w.document.close();
}
