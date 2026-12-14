'use strict';
/* Leitor de códigos QR através da câmara */
const Scan={stream:null,raf:0,active:false,last:'',lastT:0,cv:document.createElement('canvas'),
  async start(){
    const v=$('#video'); if(!v)return;
    if(typeof jsQR==='undefined'){this.err('A biblioteca de leitura de QR não foi carregada. Verifica a ligação à Internet.');return}
    if(!navigator.mediaDevices?.getUserMedia){this.err('Este navegador não permite aceder à câmara. Abre a app por HTTPS (ligação segura).');return}
    try{
      this.stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'},width:{ideal:1280},height:{ideal:720}},audio:false});
      if(!$('#video')){this.stop();return}
      v.srcObject=this.stream; v.setAttribute('playsinline',''); await v.play();
      this.active=true; this.loop();
    }catch(e){
      const m=e.name==='NotAllowedError'?'Permissão da câmara negada. Autoriza o acesso à câmara nas definições do navegador e tenta de novo.'
        :e.name==='NotFoundError'?'Não foi encontrada nenhuma câmara neste dispositivo.':'Não foi possível abrir a câmara ('+(e.message||e.name)+').';
      this.err(m);
    }
  },
  stop(){this.active=false;cancelAnimationFrame(this.raf);if(this.stream){this.stream.getTracks().forEach(t=>t.stop());this.stream=null}},
  loop(){
    if(!this.active)return;
    const v=$('#video');
    if(v&&v.readyState>=2&&v.videoWidth){
      const sc=Math.min(1,720/v.videoWidth), w=Math.round(v.videoWidth*sc), h=Math.round(v.videoHeight*sc);
      this.cv.width=w;this.cv.height=h;
      const x=this.cv.getContext('2d',{willReadFrequently:true});x.drawImage(v,0,0,w,h);
      const d=x.getImageData(0,0,w,h), r=jsQR(d.data,w,h,{inversionAttempts:'attemptBoth'});
      if(r&&r.data)this.found(r.data);
    }
    this.raf=requestAnimationFrame(()=>this.loop());
  },
  found(text){
    const now=Date.now(); if(text===this.last&&now-this.lastT<2500)return;
    this.last=text;this.lastT=now;
    const id=parseCode(text), o=id&&DB.get(id);
    if(o){navigator.vibrate&&navigator.vibrate(70);this.stop();location.hash='#/obra/'+o.id}
    else this.msg('Código QR não reconhecido. Este código não pertence a nenhuma obra do museu.');
  },
  msg(t){const el=$('#scanMsg');if(!el)return;el.textContent=t;el.hidden=false;clearTimeout(this._m);this._m=setTimeout(()=>{el.hidden=true},3500)},
  err(t){const b=$('#camErr');if(!b)return;b.hidden=false;$('#camErrTxt').textContent=t},
  async fromFile(file){
    if(!file)return;
    const url=URL.createObjectURL(file), img=new Image();
    img.onload=()=>{const c=document.createElement('canvas');const sc=Math.min(1,1400/Math.max(img.width,img.height));
      c.width=Math.round(img.width*sc);c.height=Math.round(img.height*sc);const x=c.getContext('2d');x.drawImage(img,0,0,c.width,c.height);
      URL.revokeObjectURL(url);
      const r=typeof jsQR!=='undefined'&&jsQR(x.getImageData(0,0,c.width,c.height).data,c.width,c.height,{inversionAttempts:'attemptBoth'});
      if(r&&r.data){this.last='';this.found(r.data)}else this.msg('Não foi detetado nenhum código QR na imagem.');};
    img.src=url;
  }
};
function vScan(){
  view().innerHTML=`<div class="page scan">
    <video id="video" muted playsinline></video>
    <div class="shade"></div>
    <div class="scan-top">Ler código QR<small>Aponta a câmara para o código junto à obra</small></div>
    <div class="frame"><i></i><i></i><i></i><i></i><div class="line"></div></div>
    <div class="scan-msg" id="scanMsg" hidden></div>
    <div class="scan-bottom">
      <label class="btn ghost" style="margin:0"><input id="qrFile" type="file" accept="image/*" hidden>${ICON.image} Ler QR a partir de uma imagem</label>
    </div>
    <div class="cam-err" id="camErr" hidden>${ICON.cam}<h3>Câmara indisponível</h3><p id="camErrTxt"></p>
      <button class="btn primary small" data-act="retry-cam">Tentar novamente</button>
      <label class="btn ghost small" style="margin-top:10px"><input id="qrFile2" type="file" accept="image/*" capture="environment" hidden>${ICON.image} Tirar foto / escolher imagem</label></div>
  </div>`;
  Scan.start();
}
