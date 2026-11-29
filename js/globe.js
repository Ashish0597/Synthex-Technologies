/* Interactive globe — Synthex footprint (canvas, no libraries) */
(function(){
const LOC=[{r:'ASEAN',c:'Singapore',t:'HQ',lat:1.35,lon:103.82},{r:'South Asia',c:'Bangalore',t:'',lat:12.97,lon:77.59},{r:'East Asia',c:'Hong Kong',t:'',lat:22.32,lon:114.17},{r:'Europe',c:'Munich',t:'',lat:48.14,lon:11.58},{r:'US',c:'Phoenix',t:'',lat:33.45,lon:-112.07}];
const cv=document.getElementById('globe');if(!cv||!window.LAND)return;
const ctx=cv.getContext('2d'),D=Math.PI/180,btns=[...document.querySelectorAll('.loc')],card=document.getElementById('globeCard');
let S=600,dpr=Math.min(devicePixelRatio||1,2),lon0=103,lat0=10,tLon=103,tLat=10,active=0,drag=false,lx=0,ly=0,moved=0,idle=0,vis=true,hover=-1;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
function size(){S=Math.min(cv.parentElement.clientWidth,720);cv.style.width=cv.style.height=S+'px';cv.width=cv.height=S*dpr}
size();addEventListener('resize',size);
const proj=(lat,lon,r)=>{const p=lat*D,l=(lon-lon0)*D,p0=lat0*D,k=Math.cos(p);return{x:k*Math.sin(l)*r,y:(Math.cos(p0)*Math.sin(p)-Math.sin(p0)*k*Math.cos(l))*r,z:(Math.sin(p0)*Math.sin(p)+Math.cos(p0)*k*Math.cos(l))*r}};
function pick(i,fly){active=i;btns.forEach((b,j)=>b.classList.toggle('active',j===i));const L=LOC[i];
 if(card)card.innerHTML=`<span>${L.r}</span><strong>${L.c}</strong><em>${L.t}</em>`;
 if(fly!==false){tLon=L.lon;tLat=Math.max(-35,Math.min(45,L.lat*.7))}}
btns.forEach((b,i)=>b.addEventListener('click',()=>{idle=0;pick(i)}));
const arc=(a,b,t)=>{const v=(l,o)=>[Math.cos(l.lat*D)*Math.cos(l.lon*D),Math.cos(l.lat*D)*Math.sin(l.lon*D),Math.sin(l.lat*D)],A=v(a),B=v(b),dt=Math.max(-1,Math.min(1,A[0]*B[0]+A[1]*B[1]+A[2]*B[2])),w=Math.acos(dt),s=Math.sin(w)||1,x=Math.sin((1-t)*w)/s,y=Math.sin(t*w)/s,p=[x*A[0]+y*B[0],x*A[1]+y*B[1],x*A[2]+y*B[2]];return{lat:Math.asin(p[2])/D,lon:Math.atan2(p[1],p[0])/D,lift:1+.16*Math.sin(Math.PI*t)*(w/Math.PI+.3)}};
function frame(now){requestAnimationFrame(frame);if(!vis)return;
 if(!drag){if(active<0&&!reduce){lon0+=.12}else{let d=((tLon-lon0+540)%360)-180;lon0+=d*.06;lat0+=(tLat-lat0)*.06}}
 const c=S*dpr/2,R=S*dpr*.4;ctx.clearRect(0,0,S*dpr,S*dpr);
 const g=ctx.createRadialGradient(c-R*.3,c-R*.3,R*.1,c,c,R*1.05);g.addColorStop(0,'#111829');g.addColorStop(1,'#090d15');
 ctx.save();ctx.shadowColor='rgba(21, 174, 212,.35)';ctx.shadowBlur=60*dpr;ctx.beginPath();ctx.arc(c,c,R,0,7);ctx.fillStyle=g;ctx.fill();ctx.restore();
 ctx.strokeStyle='rgba(255, 255, 255,.16)';ctx.lineWidth=dpr;ctx.beginPath();ctx.arc(c,c,R,0,7);ctx.stroke();
 ctx.lineWidth=.6*dpr;ctx.strokeStyle='rgba(255, 255, 255,.06)';
 for(let m=-150;m<=180;m+=30){ctx.beginPath();let on=false;for(let la=-90;la<=90;la+=5){const p=proj(la,m,1);if(p.z>0){const X=c+p.x*R,Y=c-p.y*R;on?ctx.lineTo(X,Y):ctx.moveTo(X,Y);on=true}else on=false}ctx.stroke()}
 for(let la=-60;la<=60;la+=30){ctx.beginPath();let on=false;for(let m=-180;m<=180;m+=5){const p=proj(la,m,1);if(p.z>0){const X=c+p.x*R,Y=c-p.y*R;on?ctx.lineTo(X,Y):ctx.moveTo(X,Y);on=true}else on=false}ctx.stroke()}
 const L=window.LAND;for(let i=0;i<L.length;i+=2){const p=proj(L[i],L[i+1],1);if(p.z<=0)continue;ctx.globalAlpha=.18+.7*p.z;ctx.fillStyle='#d6e2eb';ctx.beginPath();ctx.arc(c+p.x*R,c-p.y*R,(.8+.9*p.z)*dpr,0,7);ctx.fill()}
 ctx.globalAlpha=1;const t=now/1000;
 for(let i=1;i<LOC.length;i++){ctx.beginPath();let on=false;for(let k=0;k<=48;k++){const a=arc(LOC[0],LOC[i],k/48),p=proj(a.lat,a.lon,a.lift);if(p.z>0){const X=c+p.x*R,Y=c-p.y*R;on?ctx.lineTo(X,Y):ctx.moveTo(X,Y);on=true}else on=false}
  ctx.strokeStyle=active===i||active===0?'rgba(21, 174, 212,.75)':'rgba(21, 174, 212,.28)';ctx.lineWidth=1.2*dpr;ctx.stroke();
  const a=arc(LOC[0],LOC[i],(t*.18+i*.23)%1),p=proj(a.lat,a.lon,a.lift);if(p.z>0){ctx.fillStyle='#ffffff';ctx.beginPath();ctx.arc(c+p.x*R,c-p.y*R,2.2*dpr,0,7);ctx.fill()}}
 ctx.font=`600 ${12*dpr}px "Plus Jakarta Sans",sans-serif`;ctx.textBaseline='middle';
 LOC.forEach((q,i)=>{const p=proj(q.lat,q.lon,1);q.p=p;if(p.z<=.02)return;const X=c+p.x*R,Y=c-p.y*R,on=i===active,rr=((t*1.2+i*.3)%1);
  ctx.strokeStyle=`rgba(21, 174, 212,${.7*(1-rr)})`;ctx.lineWidth=1.5*dpr;ctx.beginPath();ctx.arc(X,Y,(5+rr*(on?26:16))*dpr,0,7);ctx.stroke();
  ctx.fillStyle=on?'#ffffff':'#15aed4';ctx.beginPath();ctx.arc(X,Y,(i===0?6:4.5)*dpr+(on?2*dpr:0),0,7);ctx.fill();
  ctx.fillStyle=on||hover===i?'#ffffff':'rgba(255, 255, 255,.7)';ctx.fillText(q.c,X+12*dpr,Y-12*dpr)});
}
cv.addEventListener('pointerdown',e=>{drag=true;moved=0;lx=e.clientX;ly=e.clientY;cv.setPointerCapture(e.pointerId);cv.style.cursor='grabbing'});
cv.addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect(),mx=(e.clientX-r.left)*dpr,my=(e.clientY-r.top)*dpr,c=S*dpr/2,R=S*dpr*.4;
 if(drag){const dx=e.clientX-lx,dy=e.clientY-ly;moved+=Math.abs(dx)+Math.abs(dy);lx=e.clientX;ly=e.clientY;lon0-=dx/(R/dpr)*57;lat0=Math.max(-60,Math.min(60,lat0+dy/(R/dpr)*57));tLon=lon0;tLat=lat0;active=-1;btns.forEach(b=>b.classList.remove('active'))}
 else{hover=-1;LOC.forEach((q,i)=>{if(q.p&&q.p.z>.02&&Math.hypot(c+q.p.x*R-mx,c-q.p.y*R-my)<18*dpr)hover=i});cv.style.cursor=hover>=0?'pointer':'grab'}});
cv.addEventListener('pointerup',()=>{drag=false;cv.style.cursor='grab';if(moved<5&&hover>=0)pick(hover)});
new IntersectionObserver(es=>vis=es[0].isIntersecting).observe(cv);
pick(0);requestAnimationFrame(frame);
})();
