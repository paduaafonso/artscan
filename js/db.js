'use strict';
/* Base de dados local (IndexedDB) */
const DB = {
  db:null, obras:[],
  open(){return new Promise((ok,ko)=>{const r=indexedDB.open('artscan_db',1);
    r.onupgradeneeded=()=>r.result.createObjectStore('obras',{keyPath:'id'});
    r.onsuccess=()=>{this.db=r.result;ok()};r.onerror=()=>ko(r.error)})},
  _s(m){return this.db.transaction('obras',m).objectStore('obras')},
  _p(req){return new Promise((ok,ko)=>{req.onsuccess=()=>ok(req.result);req.onerror=()=>ko(req.error)})},
  async load(){this.obras=(await this._p(this._s('readonly').getAll())).sort((a,b)=>(b.criado||0)-(a.criado||0)); return this.obras},
  async put(o){await this._p(this._s('readwrite').put(o)); await this.load()},
  async del(id){await this._p(this._s('readwrite').delete(id)); await this.load()},
  async clear(){await this._p(this._s('readwrite').clear()); await this.load()},
  get(id){return this.obras.find(o=>o.id===id)}
};
const newId = () => 'obra-' + Math.random().toString(36).slice(2,8) + Date.now().toString(36).slice(-3);
