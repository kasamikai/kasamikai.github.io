/* 點陣轉輪廓:方格行進法 → 平滑 → 簡化 → 曲線。座標單位是像素 */
export function blur(f,w,h,n=1){ // 1-2-1 平滑
  for(;n>0;n--){const t=new Float32Array(f.length);
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x;t[i]=(f[x?i-1:i]+2*f[i]+f[x<w-1?i+1:i])/4}
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x;f[i]=(t[y?i-w:i]+2*t[i]+t[y<h-1?i+w:i])/4}}
  return f}
export function contours(f,w,h,iso=.5){
  const W=w+2,H=h+2,N=W*H,g=new Float32Array(N);for(let y=0;y<h;y++)g.set(f.subarray(y*w,y*w+w),(y+1)*W+1);
  const next=new Int32Array(2*N).fill(-1); // 水平邊 y*W+x，垂直邊 N+y*W+x
  for(let y=0;y<H-1;y++)for(let x=0;x<W-1;x++){const i=y*W+x,a=g[i]>iso,b=g[i+1]>iso,c=g[i+W+1]>iso,d=g[i+W]>iso;if(a===b&&b===c&&c===d)continue;
    const E=[i,N+i+1,i+W,N+i],C=[a,b,c,d,a];for(let k=0;k<4;k++)if(!C[k]&&C[k+1])for(let j=1;j<4;j++){const m=(k+j)%4;if(C[m]&&!C[m+1]){next[E[k]]=E[m];break}}}
  const pt=e=>{const v=e>=N,i=v?e-N:e,x=i%W,y=(i/W)|0,p=g[i],q=g[v?i+W:i+1],t=(iso-p)/(q-p);return v?[x-.5,y-.5+t]:[x-.5+t,y-.5]};
  const out=[];for(let s=0;s<2*N;s++){if(next[s]<0)continue;const L=[];let e=s;while(next[e]>=0){L.push(pt(e));const n=next[e];next[e]=-1;e=n}if(L.length>2)out.push(L)}
  return out}
export const area=L=>{let s=0;for(let i=0,j=L.length-1;i<L.length;j=i++)s+=L[j][0]*L[i][1]-L[i][0]*L[j][1];return s/2};
function rdp(P,a,b,t2,keep){const st=[[a,b]];while(st.length){const[i,j]=st.pop();const[x1,y1]=P[i],[x2,y2]=P[j],dx=x2-x1,dy=y2-y1,l=dx*dx+dy*dy;let m=0,k=-1;
  for(let q=i+1;q<j;q++){let t=l?((P[q][0]-x1)*dx+(P[q][1]-y1)*dy)/l:0;t=t<0?0:t>1?1:t;const ex=P[q][0]-x1-t*dx,ey=P[q][1]-y1-t*dy,d=ex*ex+ey*ey;if(d>m){m=d;k=q}}if(m>t2){keep[k]=1;st.push([i,k],[k,j])}}}
export function simplify(L,tol,closed=true){let P=L;
  if(closed){let k=0,m=0;for(let i=1;i<L.length;i++){const d=(L[i][0]-L[0][0])**2+(L[i][1]-L[0][1])**2;if(d>m){m=d;k=i}}P=[...L,L[0]];const keep=new Uint8Array(P.length);keep[0]=keep[k]=1;rdp(P,0,k,tol*tol,keep);rdp(P,k,P.length-1,tol*tol,keep);return P.filter((_,i)=>keep[i]&&i<L.length)}
  const keep=new Uint8Array(P.length);keep[0]=keep[P.length-1]=1;rdp(P,0,P.length-1,tol*tol,keep);return P.filter((_,i)=>keep[i])}
export function relax(L,n,closed=true){const N=L.length;for(;n>0;n--)L=L.map((p,i)=>{if(!closed&&(i===0||i===N-1))return p;const a=L[(i+N-1)%N],b=L[(i+1)%N];return[(a[0]+2*p[0]+b[0])/4,(a[1]+2*p[1]+b[1])/4]});return L}
/* 節點 → 三次貝茲線段 [p0,c1,c2,p1]；轉角大於 corner 度的點維持尖角，c1 為 null 代表直線 */
export function curves(P,corner=50,closed=true){const n=P.length,cs=Math.cos(corner*Math.PI/180),T=[];
  const u=(a,b)=>{const x=b[0]-a[0],y=b[1]-a[1],l=Math.hypot(x,y)||1e-9;return[x/l,y/l,l]};
  for(let i=0;i<n;i++){if(!closed&&(i===0||i===n-1)){T.push(null);continue}const a=u(P[(i+n-1)%n],P[i]),b=u(P[i],P[(i+1)%n]);if(n<4||a[0]*b[0]+a[1]*b[1]<cs){T.push(null);continue}const x=a[0]*b[2]+b[0]*a[2],y=a[1]*b[2]+b[1]*a[2],l=Math.hypot(x,y)||1;T.push([x/l,y/l])}
  const S=[];for(let i=0;i<(closed?n:n-1);i++){const p=P[i],q=P[(i+1)%n],s=T[i],e=T[(i+1)%n],l=Math.hypot(q[0]-p[0],q[1]-p[1])/3;S.push(s||e?[p,s?[p[0]+s[0]*l,p[1]+s[1]*l]:[p[0]+(q[0]-p[0])/3,p[1]+(q[1]-p[1])/3],e?[q[0]-e[0]*l,q[1]-e[1]*l]:[q[0]-(q[0]-p[0])/3,q[1]-(q[1]-p[1])/3],q]:[p,null,null,q])}
  return S}
export function flatten(S,tol=.1){const o=[S[0][0]];for(const[p,a,b,q]of S){if(a){const l=Math.hypot(a[0]-p[0],a[1]-p[1])+Math.hypot(b[0]-a[0],b[1]-a[1])+Math.hypot(q[0]-b[0],q[1]-b[1]),n=Math.min(24,Math.max(2,Math.ceil(Math.sqrt(l/tol)/1.6)));for(let k=1;k<n;k++){const t=k/n,m=1-t,w=m*m*m,x=3*m*m*t,y=3*m*t*t,z=t*t*t;o.push([w*p[0]+x*a[0]+y*b[0]+z*q[0],w*p[1]+x*a[1]+y*b[1]+z*q[1]])}}o.push(q)}return o}
/* DXF R12:各家雷切軟體、AutoCAD、Inkscape 都讀得到。paths:[{pts,closed,layer}]，layers:[{name,color}]，單位 mm、Y 向上 */
export function dxf(paths,layers,box){const o=[],w=(c,v)=>o.push(c,v),n=x=>(Math.round(x*1e4)/1e4).toString();
  w(0,'SECTION');w(2,'HEADER');w(9,'$ACADVER');w(1,'AC1009');w(9,'$EXTMIN');w(10,0);w(20,0);w(30,0);w(9,'$EXTMAX');w(10,n(box[0]));w(20,n(box[1]));w(30,0);w(0,'ENDSEC');
  w(0,'SECTION');w(2,'TABLES');w(0,'TABLE');w(2,'LTYPE');w(70,1);w(0,'LTYPE');w(2,'CONTINUOUS');w(70,0);w(3,'Solid line');w(72,65);w(73,0);w(40,0);w(0,'ENDTAB');w(0,'TABLE');w(2,'LAYER');w(70,layers.length+1);for(const l of[{name:'0',color:7},...layers]){w(0,'LAYER');w(2,l.name);w(70,0);w(62,l.color);w(6,'CONTINUOUS')}w(0,'ENDTAB');w(0,'ENDSEC');
  w(0,'SECTION');w(2,'ENTITIES');for(const p of paths){if(p.circle){w(0,'CIRCLE');w(8,p.layer);w(10,n(p.circle[0]));w(20,n(p.circle[1]));w(30,0);w(40,n(p.circle[2]));continue}w(0,'POLYLINE');w(8,p.layer);w(66,1);w(10,0);w(20,0);w(30,0);w(70,p.closed?1:0);for(const[x,y]of p.pts){w(0,'VERTEX');w(8,p.layer);w(10,n(x));w(20,n(y));w(30,0)}w(0,'SEQEND');w(8,p.layer)}
  w(0,'ENDSEC');w(0,'EOF');return o.join('\r\n')+'\r\n'}
/* 文字轉輪廓，回傳高度約 1 的迴圈，Y 向上、置中 */
export function textLoops(s,bold=true){const px=160,c=document.createElement('canvas'),g=c.getContext('2d',{willReadFrequently:true}),f=`${bold?900:500} ${px}px "Noto Sans TC","Microsoft JhengHei","PingFang TC",sans-serif`;g.font=f;const w=Math.min(4000,Math.ceil(g.measureText(s).width)+40),h=230;c.width=w;c.height=h;g.font=f;g.textAlign='center';g.textBaseline='middle';g.fillText(s,w/2,h/2);const d=g.getImageData(0,0,w,h).data,a=new Float32Array(w*h);for(let i=0;i<a.length;i++)a[i]=d[i*4+3]/255;
  return contours(a,w,h).filter(L=>Math.abs(area(L))>12).map(L=>simplify(L,.4).map(([x,y])=>[(x-w/2)/px,(h/2-y)/px]))}
