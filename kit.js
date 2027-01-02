/* 工具共用小程式 */
export const $=i=>document.getElementById(i);
export const el=(t,c,s)=>{const e=document.createElement(t);if(c)e.className=c;if(s!=null)e.textContent=s;return e};
let tt;export function toast(s){let t=$('toast');if(!t){t=el('div');t.id='toast';t.setAttribute('role','status');document.body.append(t)}t.textContent=s;t.hidden=false;clearTimeout(tt);tt=setTimeout(()=>t.hidden=true,4200)}
export function save(data,name,type='application/octet-stream'){const a=el('a');a.href=URL.createObjectURL(data instanceof Blob?data:new Blob([data],{type}));a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),8000)}
const db=()=>new Promise((y,n)=>{const r=indexedDB.open('mrk-tools',1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onsuccess=()=>y(r.result);r.onerror=()=>n(r.error)});
const op=async(m,f)=>{const d=await db();return new Promise((y,n)=>{const t=d.transaction('kv',m),q=f(t.objectStore('kv'));t.oncomplete=()=>{y(q.result);d.close()};t.onerror=t.onabort=()=>n(t.error)})};
export const store={get:k=>op('readonly',s=>s.get(k)).catch(()=>null),set:(k,v)=>op('readwrite',s=>s.put(v,k)),del:k=>op('readwrite',s=>s.delete(k)).catch(()=>{})};
export const fileName=s=>(String(s||'作品').replace(/[\\/:*?"<>|\s]+/g,'_').slice(0,40)||'作品');
document.addEventListener('click',e=>{const c=e.target.closest?.('[data-close]');if(c)c.closest('dialog').close()});
/* 電腦沒有 3D 繪圖功能時，說清楚原因，不要只留空白 */
addEventListener('error',e=>{if(!/WebGL/i.test(e.message||''))return;document.getElementById('load')?.remove();const p=el('div');p.setAttribute('role','alert');p.style.cssText='position:absolute;inset:0;display:grid;place-content:center;gap:8px;padding:24px;text-align:center;background:#eaf1fd;z-index:5';p.append(el('h2','','這台電腦無法顯示 3D 畫面'),el('p','','請在瀏覽器設定開啟「硬體加速」後重新整理，或換用 Chrome、Edge，或改用手機開啟。'));($('view')||$('v3')||document.body).append(p)});
