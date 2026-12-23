// Pantalons superposés qui tombent (et remontent) + caleçons à motifs.
import {T,M,box,grp,tex,cl,lerp} from '../monde.js';
const motif=(bg,f)=>new T.MeshStandardMaterial({roughness:.6,map:tex(256,256,g=>{g.fillStyle=bg;g.fillRect(0,0,256,256);for(let i=0;i<3;i++)for(let j=0;j<3;j++){g.save();g.translate(44+i*84,44+j*84);f(g,(i+j)%2);g.restore()}})});
const coeur=c=>g=>{g.fillStyle=c;g.beginPath();g.moveTo(0,26);g.bezierCurveTo(-46,-8,-22,-38,0,-14);g.bezierCurveTo(22,-38,46,-8,0,26);g.fill()};
export const MOTIFS={coeurs:motif('#fff',coeur('#ff2d55')),canards:motif('#5cc8ff',g=>{g.fillStyle='#ffd21f';g.beginPath();g.ellipse(4,10,27,17,0,0,7);g.arc(-14,-12,15,0,7);g.fill();g.fillStyle='#ff7a1a';g.fillRect(-42,-13,16,8);g.fillStyle='#111';g.beginPath();g.arc(-18,-15,3.4,0,7);g.fill()}),pois:motif('#7c4dff',(g,k)=>{g.fillStyle=k?'#ffd53d':'#fff';g.beginPath();g.arc(0,0,20,0,7);g.fill()}),bananes:motif('#3ddc84',g=>{g.strokeStyle='#ffe03d';g.lineWidth=16;g.lineCap='round';g.beginPath();g.arc(0,-16,28,.2,2.4);g.stroke()}),pizza:motif('#ff8a3d',g=>{g.fillStyle='#ffe08a';g.beginPath();g.moveTo(-26,-22);g.lineTo(26,-22);g.lineTo(0,30);g.fill();g.fillStyle='#d8262a';for(const[x,y]of[[-9,-10],[9,-8],[0,8]]){g.beginPath();g.arc(x,y,6,0,7);g.fill()}})};
const peau=c=>M(c,{roughness:.42});
export function habille(p,couches,mot='coeurs'){const bw=p.o.large||1,cal=MOTIFS[mot],sk=peau(p.o.skin),N=couches.length,seg=[p.jambes[0].a,p.jambes[0].b,p.jambes[1].a,p.jambes[1].b].map(q=>q.children[0]),bassin=p.bas.children[0];
 const court=[p.jambes[0].a,p.jambes[1].a].map(q=>{const b=box(.31*bw,.26,.34,cal,0,-.1,0,.05);q.add(b);return b});
 const tas=couches.map((c,i)=>{const m=peau(c),e=1+i*.05,g=grp(box(.66*bw*e,.3,.44*e,m,0,0,0,.09)),j=[-1,1].map(s=>{const l=box(.31*bw*e,.6,.36*e,m,0,0,0,.08);l.s=s;g.add(l);return l});g.j=j;p.b.add(g);g.visible=false;return g});
 p.pant=couches.map(()=>0);const r0=p.rest,d0=p.draw;
 p.rest=()=>{r0();p.pant.fill(0)};
 // pant[i] : 0 = porté, 1 = aux chevilles. La couche 0 est celle du dessus.
 p.draw=()=>{const k=p.pant.findIndex(v=>v<=0),reste=k<0?0:N-k,m=k<0?null:peau(couches[k]);bassin.material=m||cal;bassin.scale.set(1+.08*Math.max(0,reste-1),1,1+.1*Math.max(0,reste-1));seg.forEach(s=>{s.material=m||sk;s.scale.x=s.scale.z=(m?1:.86)+.13*Math.max(0,reste-1)});court.forEach(c=>c.visible=!m);d0();const P=p.P;
  let rang=0;for(let i=N-1;i>=0;i--)if(p.pant[i]>0)rang++;tas.forEach((g,i)=>{const v=p.pant[i];g.visible=v>0;if(!g.visible)return;const u=cl(v,0,1.15),y0=.67+P.h[1],bas=.16+(p.pant.filter((q,z)=>z<i&&q>0).length?0:0)+(rang-1-i)*.0+i*.02;const y=lerp(y0,bas+.05,u),cx=lerp(P.h[0],(P.l[0]+P.r[0])/2*bw,u),cz=lerp(P.h[2],(P.l[2]+P.r[2])/2,u);const gr=1+i*.09*u;
   g.children[0].position.set(cx,y,cz+.02*u);g.children[0].scale.set(lerp(1,1.12,u)*gr,lerp(1,.42,u),lerp(1,1.12,u)*gr);g.children[0].rotation.set(0,P.hr[1]*(1-u),lerp(P.hr[2],.05*(i%2?1:-1),u));
   g.j.forEach((l,q)=>{const f=q?P.r:P.l;l.position.set(lerp(P.h[0]+l.s*.165*bw,f[0]*bw,u),lerp(.36,.12+f[1],u),lerp(P.h[2],f[2]+.03,u));l.scale.set(lerp(1,1.22,u)*gr,lerp(1,.27,u),lerp(1,1.3,u)*gr)})})};
 return p}
// chute : accélération puis petit rebond · remontée : douce puis claquement
export const chute=(t,d=.26)=>{if(t<=0)return 0;const u=t/d;return u<1?Math.max(.001,u*u):1-.09*Math.sin(Math.min(1,(t-d)/.16)*Math.PI)};
export const remonte=(t,d=.4)=>{const u=cl(t/d);return u>=1?0:1-u*u*(3-2*u)};
