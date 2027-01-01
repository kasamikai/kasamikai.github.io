/* 作品區與上傳頁共用的程式 */
const API=(window.STUDENT_API||'').trim();
const $=i=>document.getElementById(i);
const el=(t,c,s)=>{const e=document.createElement(t);if(c)e.className=c;if(s!=null)e.textContent=s;return e};

async function api(data){
  // 用純文字送出，GAS 才不會被瀏覽器的跨網域檢查擋下
  const r=await fetch(API,{method:'POST',body:JSON.stringify(data)});
  const j=await r.json();
  if(!j.ok)throw new Error(j.error||'後台沒有回應');
  return j;
}

/* 安全執行:作品關在隔離的框裡，碰不到本站、不能連外傳資料、不能跳去別的網站 */
const CDN='https://cdnjs.cloudflare.com https://cdn.jsdelivr.net https://unpkg.com https://cdn.tailwindcss.com';
const CSP=`default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval' blob: data: ${CDN}; style-src 'unsafe-inline' https://fonts.googleapis.com ${CDN}; font-src data: https://fonts.gstatic.com ${CDN}; img-src data: blob: ${CDN}; media-src data: blob:; connect-src data: blob:; worker-src blob:; form-action 'none'; base-uri 'none'`;
function shim(){
  const box=()=>{const m=new Map();return{getItem:k=>m.has(String(k))?m.get(String(k)):null,setItem:(k,v)=>{m.set(String(k),String(v))},removeItem:k=>{m.delete(String(k))},clear:()=>m.clear(),key:i=>[...m.keys()][i]??null,get length(){return m.size}}};
  for(const n of['localStorage','sessionStorage'])try{Object.defineProperty(window,n,{value:box(),configurable:true})}catch{}
  const tell=(k,t)=>parent.postMessage({mrk:k,text:String(t).slice(0,200)},'*');
  addEventListener('error',e=>{if(e.message)tell('error',e.message)});
  addEventListener('unhandledrejection',e=>tell('error',e.reason&&e.reason.message||e.reason));
  document.addEventListener('securitypolicyviolation',e=>tell('blocked',e.blockedURI));
}
const wrap=html=>`<!DOCTYPE html><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="${CSP}"><script>(${shim})()<\/script>`+html;
function play(holder,html){
  holder.textContent='';
  const f=document.createElement('iframe');
  f.setAttribute('sandbox','allow-scripts allow-modals allow-forms allow-pointer-lock');
  f.setAttribute('allow','fullscreen; autoplay');f.referrerPolicy='no-referrer';f.title='作品執行畫面';
  f.onload=()=>f.focus();f.srcdoc=wrap(html);holder.append(f);return f;
}

/* 還沒接上後台時給人試玩的示範作品 */
const DEMO={id:'demo',title:'反應力測試',kind:'遊戲',cls:'示範',nick:'MR.K',desc:'畫面變成藍色的瞬間點下去，看你有多快。',html:`<html lang="zh-Hant"><meta name="viewport" content="width=device-width"><style>body{margin:0}button{width:100%;height:100vh;border:0;font:700 28px sans-serif;background:#e9f1ff;color:#0c1a33;padding:20px;touch-action:manipulation}</style><button id="b">點一下開始</button><script>const b=document.getElementById('b');let s=0,t,a;b.onpointerdown=()=>{if(s==1){clearTimeout(t);s=0;b.textContent='太早了，再點一次重來'}else if(s==2){const r=Math.round(performance.now()-a),k=Math.min(r,+localStorage.getItem('best')||9999);localStorage.setItem('best',k);s=0;b.style.cssText='';b.textContent=r+' 毫秒，最快 '+k+' 毫秒。點一下再玩'}else{s=1;b.textContent='等畫面變藍…';t=setTimeout(()=>{s=2;a=performance.now();b.style.cssText='background:#1f62f2;color:#fff';b.textContent='點！'},1000+Math.random()*2500)}}<\/script></html>`};
