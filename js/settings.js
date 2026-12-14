'use strict';
/* Favoritos, palavra-passe e definições */
const Fav = {
  list(){try{return JSON.parse(localStorage.getItem('artscan_fav')||'[]')}catch{return[]}},
  has(id){return this.list().includes(id)},
  toggle(id){let l=this.list();const on=!l.includes(id);l=on?[...l,id]:l.filter(x=>x!==id);localStorage.setItem('artscan_fav',JSON.stringify(l));return on}
};
async function sha(s){
  try{const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('artscan:'+s));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}
  catch{return 'p:'+btoa(unescape(encodeURIComponent(s)))}
}
const DEFAULT_PW='artscan2026';
async function checkPw(p){const st=localStorage.getItem('artscan_pw'); return (await sha(p))===(st||await sha(DEFAULT_PW))}
const isAdmin=()=>sessionStorage.getItem('artscan_admin')==='1';
