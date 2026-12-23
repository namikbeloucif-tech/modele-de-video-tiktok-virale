// Personnages articulés : hanches, dos, tête, et bras/jambes en cinématique inverse (mains et pieds visent un point).
import {T,M,E,box,cyl,ball,grp,tex,plane,cl,lerp,label,TM} from '../monde.js';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),X=V(),Y=V(),Z=V(),m4=new T.Matrix4(),K=V(),D=V();
const plast=(c,o={})=>M(c,{roughness:.42,...o});
// segment : place a (haut) et b (bas) pour relier p0 à p1 avec une articulation poussée vers pole
function membre(a,b,p0,p1,pole,l1,l2){D.subVectors(p1,p0);let d=D.length(),mx=(l1+l2)*.999;if(d>mx){p1.copy(p0).addScaledVector(D,mx/d);d=mx;D.subVectors(p1,p0)}d=Math.max(d,.02);const dir=D.divideScalar(D.length()||1).clone();
 const q=(l1*l1-l2*l2+d*d)/(2*d),h=Math.sqrt(Math.max(0,l1*l1-q*q));const pl=pole.clone().addScaledVector(dir,-pole.dot(dir)).normalize();K.copy(p0).addScaledVector(dir,q).addScaledVector(pl,h);
 const seg=(o,A,B,l)=>{Y.subVectors(A,B).normalize();X.crossVectors(Y,pl);if(X.lengthSq()<1e-6)X.set(1,0,0);X.normalize();Z.crossVectors(X,Y);m4.makeBasis(X,Y,Z);o.quaternion.setFromRotationMatrix(m4);o.position.copy(A);o.children[0].scale.y=l/o.l0;o.children[0].position.y=-l/2};
 seg(a,p0,K.clone(),l1);seg(b,K.clone(),p1,l2)}
export const POSE=()=>({h:[0,0,0],hr:[0,0,0],s:[0,0,0],n:[0,0,0],L:[-.52,-.08,.1],R:[.52,-.08,.1],l:[-.19,0,0],r:[.19,0,0]});
export const mir=p=>{const f=v=>v&&[-v[0],v[1],v[2]],r=v=>v&&[v[0],-v[1],-v[2]];return{h:f(p.h),hr:r(p.hr),s:r(p.s),n:r(p.n),L:f(p.R),R:f(p.L),l:f(p.r),r:f(p.l)}};
export const mix=(a,b,t)=>{const o={},d=POSE();for(const k in d){const A=a[k]||d[k],B=b[k]||d[k];o[k]=A.map((v,i)=>lerp(v,B[i],t))}return o};
function visage(g,f,o){const S=512;g.clearRect(0,0,S,S);const cx=[156,356],cy=236;
 for(const i of[0,1]){const x=cx[i],s=i?1:-1,op=f.eye*(f.wink&&i?0:1);
  g.fillStyle=`rgba(255,96,96,${.28+.4*f.blush})`;g.beginPath();g.ellipse(x+s*42,326,40,22,0,0,7);g.fill();
  g.lineCap='round';g.strokeStyle='#1c1210';
  if(f.happy>.5||op<.15){g.lineWidth=17;g.beginPath();f.happy>.5?g.arc(x,cy+22,36,Math.PI*1.1,Math.PI*1.9):g.arc(x,cy-12,36,.15*Math.PI,.85*Math.PI);g.stroke()}
  else{const w=f.wide,rx=36+w*14,ry=(50+w*14)*op;g.save();g.beginPath();g.ellipse(x,cy,rx,ry,0,0,7);
   if(w>.4){g.fillStyle='#fff';g.fill();g.lineWidth=9;g.stroke();g.fillStyle='#1c1210';g.beginPath();g.arc(x+f.gx*18,cy+f.gy*18,17,0,7);g.fill()}
   else{g.fillStyle='#1c1210';g.fill();g.clip();g.fillStyle=o.iris||'#5b3420';g.beginPath();g.ellipse(x+f.gx*10,cy+24+f.gy*10,26,22,0,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x+10+f.gx*12,cy-18+f.gy*12,14,0,7);g.arc(x-13+f.gx*12,cy+16+f.gy*12,7,0,7);g.fill()}g.restore();
   if(o.cils){g.lineWidth=9;for(const q of[0,1,2]){g.beginPath();g.moveTo(x+s*(26-q*9),cy-34-q*9);g.lineTo(x+s*(48-q*12),cy-52-q*14);g.stroke()}}}
  if(o.glasses){g.strokeStyle=o.glasses;g.lineWidth=13;g.beginPath();g.arc(x,cy,70,0,7);g.stroke()}
  if(f.tear){g.fillStyle='#6fd0ff';for(const q of[0,.5]){const u=(f.tear+q+i*.2)%1;g.beginPath();g.ellipse(x+s*22,300+u*190,15,24,0,0,7);g.fill()}}}
 if(o.glasses){g.beginPath();g.moveTo(226,cy);g.lineTo(286,cy);g.stroke()}
 if(o.masque){g.globalCompositeOperation='destination-over';g.fillStyle='#17171f';g.beginPath();g.roundRect(20,150,472,165,50);g.fill();g.fillStyle='#f4e4d4';for(const x of cx){g.beginPath();g.ellipse(x,cy,62,66,0,0,7);g.fill()}g.globalCompositeOperation='destination-out';g.globalCompositeOperation='source-over'}
 if(o.canard)return;
 const m=f.mouth,y=392;g.lineCap='round';g.strokeStyle='#3a1512';g.lineWidth=15;g.fillStyle='#5c1518';
 if(f.talk>.12){g.beginPath();g.ellipse(256,y,40,12+44*f.talk,0,0,7);g.fill();g.fillStyle='#f27272';g.beginPath();g.ellipse(256,y+22*f.talk+6,24,10*f.talk+4,0,0,7);g.fill()}
 else if(m>.75){g.beginPath();g.arc(256,y-26,62,.05*Math.PI,.95*Math.PI);g.closePath();g.fill();g.fillStyle='#fff';g.beginPath();g.roundRect(208,y-18,96,18,6);g.fill()}
 else if(f.dents){g.fillStyle='#fff';g.beginPath();g.roundRect(190,y-22,132,40,14);g.fill();g.lineWidth=8;g.stroke();for(let i=1;i<5;i++){g.beginPath();g.moveTo(190+i*26,y-22);g.lineTo(190+i*26,y+18);g.stroke()}}
 else{g.beginPath();g.moveTo(208,y-m*16);g.quadraticCurveTo(256,y+m*54,304,y-m*16);g.stroke()}
 if(o.stache){g.fillStyle=o.stache;g.beginPath();g.ellipse(210,350,58,23,-.2,0,7);g.ellipse(302,350,58,23,.2,0,7);g.fill()}
}
export function perso(o){const g=grp(),b=grp();g.add(b);const c=o.canard,bw=o.large||1;
 const bas=grp(box(.6*bw,.24,.38*(c?1.15:1),plast(o.pants),0,0,0,.09)),dos=grp(),tete=grp();b.add(bas);bas.add(dos);dos.position.y=.06;
 if(c){dos.add(box(.7,.6,.56,plast(o.shirt),0,.26,-.02,.2));const q=box(.3,.16,.3,plast(o.shirt),0,.05,-.36,.07);q.rotation.x=.7;dos.add(q);bas.children[0].visible=false}else dos.add(box(.68*bw,.6,.4,plast(o.shirt),0,.3,0,.1));
 if(o.torse)dos.add(...o.torse());dos.add(tete);tete.position.y=c?.56:.6;
 tete.add(c?box(.7,.62,.6,plast(o.skin),0,.33,0,.2):box(.78,.72,.66,plast(o.skin),0,.37,0,.16));
 const t=tex(512,512,()=>{}),fm=new T.MeshStandardMaterial({map:t,transparent:true,roughness:.4,emissiveMap:t,emissive:'#fff',emissiveIntensity:.25,polygonOffset:true,polygonOffsetFactor:-2});const face=plane(.68,.68,fm,0,c?.39:.36,c?.303:.334);tete.add(face);if(o.hair)tete.add(...o.hair());
 const sourc=(col,dy=0,big=1)=>[-1,1].map(s=>{const q=box(.2*big,.065*big,.06,plast(col),s*.133,(c?.555:.57)+dy,c?.31:.345,.025);tete.add(q);q.s=s;q.y0=q.position.y;return q});
 const brow=c?[]:sourc(o.brow||'#2b1a14',o.bonus?-.055:0,o.grosSourcils?1.25:1),bonus=(o.bonus?sourc('#6b3217',c?-.02:.055,1.25):[]);bonus.forEach(q=>q.visible=false);
 let becB;if(c){tete.add(box(.42,.11,.32,plast('#ff9a1f'),0,.25,.4,.05));becB=grp(box(.36,.07,.26,plast('#f07f10'),0,-.03,.13,.03));becB.position.set(0,.2,.27);tete.add(becB)}
 const seg=(w,h,d,mat,r=.07)=>{const q=grp(box(w,h+.1,d,mat,0,0,0,r));q.l0=h;return q};
 const mk=(s,jambe)=>{const w=c?(jambe?.13:.13):(jambe?.27*bw:.2*Math.sqrt(bw)),a=seg(w,.3,c&&!jambe?.34:w,plast(jambe?o.pants:o.sleeve||o.shirt)),bb=seg(w*.95,.3,c&&!jambe?.3:w*.95,plast(jambe?(o.short?o.skin:o.pants):(o.nu?o.skin:o.sleeve||o.shirt)));
  const e=jambe?(c?grp(box(.36,.07,.44,plast('#ff9a1f'),0,-.05,.12,.03)):grp(box(.3*bw,.17,.44,plast(o.shoes),0,-.02,.06,.07),box(.31*bw,.05,.45,plast(o.semelle||'#fff'),0,-.085,.06,.02))):(c?grp():grp(box(.2,.19,.2,plast(o.skin),0,0,0,.07)));
  (jambe?b:dos).add(a,bb,e);return{a,b:bb,e,s}};
 const jl=mk(-1,1),jr=mk(1,1),bl=mk(-1,0),br=mk(1,0);const f={};let last='';
 const p={jambes:[jl,jr],g,b,bas,dos,tete,f,o,brow,bonus,jambe:1,sansSourcils:false,seed:o.seed||0,mains:[bl.e,br.e],tenir:[],
  rest(){g.visible=false;g.position.set(0,0,0);g.rotation.set(0,0,0);g.scale.setScalar(o.scale||1);p.jambe=c?0:1;p.P=POSE();p.sansSourcils=false;p.vole=0;bonus.forEach(q=>q.visible=false);Object.assign(f,{eye:1,gx:0,gy:0,brow:0,mouth:.45,talk:0,wide:0,blush:0,tear:0,wink:0,happy:0,bec:0,haut:0,dents:0})},
  idle(t,k=1){const P=p.P={...POSE(),...p.P};P.h[1]+=(Math.sin(t*4.2+p.seed*9)-1)*.012*k;P.n[2]+=Math.sin(t*2.1+p.seed*5)*.05*k;P.s[1]+=Math.sin(t*1.7+p.seed)*.04*k;if((t+p.seed*3)%2.6<.12&&f.wide<.5)f.eye=.05},
  marche(t,k=1){const P=p.P,a=t*9;P.l=[-.17,Math.max(0,Math.sin(a))*.16*k,Math.cos(a)*.26*k];P.r=[.17,Math.max(0,-Math.sin(a))*.16*k,-Math.cos(a)*.26*k];P.L=[-.5,0,-Math.cos(a)*.3*k];P.R=[.5,0,Math.cos(a)*.3*k];P.h[1]=-.03+Math.abs(Math.sin(a))*.05*k;P.hr[1]=Math.cos(a)*.12*k},
  draw(){const P=p.P={...POSE(),...p.P},L=c?lerp(.09,.33,p.jambe):.31,hy=(c?lerp(.27,.72,p.jambe):.67);bas.position.set(P.h[0],hy+P.h[1],P.h[2]);bas.rotation.set(...P.hr);dos.rotation.set(...P.s);tete.rotation.set(...P.n);bas.updateMatrix();
   for(const[j,q]of[[jl,P.l],[jr,P.r]]){const p0=V(j.s*(c?.14:.165)*bw,c?-.08:0,0).applyMatrix4(bas.matrix),p1=V(q[0]*bw,q[1]+.11,q[2]);const yaw=P.hr[1]*.5+j.s*.18;membre(j.a,j.b,p0,p1,V(j.s*.25+Math.sin(yaw)*.7,0,1),L,L);j.e.position.copy(p1);j.e.rotation.set(cl(q[1]*2.2,0,.8),yaw,0);j.a.visible=j.b.visible=!c||p.jambe>.05}
   for(const[j,q]of[[bl,P.L],[br,P.R]]){const p0=V(j.s*(c?.36:.43*bw),c?.42:.5,0),p1=V(q[0]*(q[0]*j.s>0?bw:1),q[1],q[2]);membre(j.a,j.b,p0,p1,V(j.s*.7,-.75,-.55),.27,.27);j.e.position.copy(p1);j.e.quaternion.copy(j.b.quaternion)}
   for(const q of[...brow,...bonus]){q.position.y=q.y0+f.wide*.05+f.haut*.05*(q.s>0?1:.2)*1;q.rotation.z=q.s*(f.brow*.38)}for(const q of brow)q.visible=!p.sansSourcils;if(becB)becB.rotation.x=.55*Math.max(f.bec,f.talk);
   const k=['eye','gx','gy','mouth','talk','wide','blush','tear','wink','happy','dents'].map(z=>(+f[z]).toFixed(2)).join();if(k!==last){last=k;visage(t.g,f,o);t.needsUpdate=true}}};
 p.rest();return p}
// ---------- distribution ----------
const B=(...a)=>{const q=a.slice();q[3]=plast(q[3]);return box(...q)};
const cap=(c,c2)=>()=>[B(.84,.3,.72,c,0,.72,-.01,.12),B(.8,.4,.22,c2||c,0,.5,-.27,.1)];
export const leoHair=()=>[B(.86,.24,.74,'#8a431f',0,.74,-.01,.1),B(.84,.46,.24,'#7a3b1d',0,.52,-.26,.1),B(.24,.22,.22,'#9c5027',-.26,.82,.25,.08),B(.26,.28,.24,'#8a431f',.0,.86,.27,.08),B(.24,.2,.22,'#9c5027',.27,.8,.25,.08),B(.22,.2,.26,'#7a3b1d',.12,.9,-.08,.08),B(.1,.26,.3,'#7a3b1d',-.4,.54,.03,.04),B(.1,.26,.3,'#7a3b1d',.4,.54,.03,.04)];
const eclair=()=>{const t=tex(128,128,g=>{g.fillStyle='#fff';g.beginPath();g.moveTo(74,8);g.lineTo(28,70);g.lineTo(60,70);g.lineTo(50,120);g.lineTo(100,50);g.lineTo(66,50);g.closePath();g.fill()});return plane(.26,.26,new T.MeshStandardMaterial({map:t,transparent:true,polygonOffset:true,polygonOffsetFactor:-2}),0,.34,.203)};
export const cast={
 leo:()=>perso({scale:.92,skin:'#f3b98f',shirt:'#ff7a1a',pants:'#2f55a8',shoes:'#f6f6f6',semelle:'#ff4a4a',brow:'#6b3217',grosSourcils:1,hair:leoHair,seed:.3,torse:()=>[eclair(),B(.42,.13,.34,'#e8640c',0,.6,-.04,.05),B(.36,.12,.05,'#e8640c',0,.1,.19,.03)]}),
 mamie:()=>perso({scale:.86,cils:1,skin:'#f6cfb4',shirt:'#8d5bd6',pants:'#5b4a9a',shoes:'#ff5a8a',brow:'#d8d6e2',iris:'#4a7fb5',glasses:'#e0a93b',seed:1.1,hair:()=>[...cap('#eceaf4','#e0deea')(),ball(.23,plast('#eceaf4'),0,1.02,-.1),B(.12,.34,.36,'#eceaf4',-.41,.52,.02,.06),B(.12,.34,.36,'#eceaf4',.41,.52,.02,.06)],torse:()=>[B(.74,.16,.46,'#ffcf4a',0,.55,0,.07),B(.08,.08,.04,'#fff',0,.36,.2,.02),B(.08,.08,.04,'#fff',0,.2,.2,.02)]}),
 lopez:()=>perso({cils:1,skin:'#cf9164',shirt:'#e6295a',pants:'#3b2440',shoes:'#ffd24a',seed:.8,hair:()=>[...cap('#2a1712')(),B(.88,.9,.26,'#2a1712',0,.3,-.27,.11),B(.14,.66,.3,'#2a1712',-.42,.38,.05,.06),B(.14,.66,.3,'#2a1712',.42,.38,.05,.06),ball(.07,E('#ffd24a',.3),-.45,.06,.18),ball(.07,E('#ffd24a',.3),.45,.06,.18)],torse:()=>[B(.7,.09,.42,'#ffd24a',0,.05,0,.03)]}),
 facteur:()=>perso({skin:'#8f5a3a',shirt:'#ffcb1f',pants:'#26408a',shoes:'#1a1a22',seed:1.7,hair:()=>[B(.84,.24,.72,'#26408a',0,.78,-.01,.08),B(.74,.06,.34,'#1a2c66',0,.68,.43,.02),B(.22,.13,.03,'#ffcb1f',0,.8,.36,.01)],torse:()=>[B(.12,.62,.43,'#6b3d1d',.16,.3,.0,.03)]}),
 paul:()=>perso({skin:'#f0c3a2',shirt:'#6fb7ff',pants:'#5aa3f0',shoes:'#ff9ac0',semelle:'#ffd0e0',stache:'#8c8c94',brow:'#8c8c94',seed:.5,hair:()=>{const n=new T.Mesh(new T.ConeGeometry(.4,.75,4),plast('#4a86d8'));n.rotation.set(0,Math.PI/4,-.22);n.position.set(.06,1.02,-.03);n.castShadow=true;return[B(.82,.16,.7,'#ffffff',0,.72,0,.07),n,ball(.11,plast('#fff'),.15,1.42,-.03),B(.1,.24,.3,'#9a9aa2',-.4,.5,-.05,.05),B(.1,.24,.3,'#9a9aa2',.4,.5,-.05,.05)]},torse:()=>[0,1,2].map(i=>B(.07,.07,.04,'#fff',0,.46-i*.16,.2,.02))}),
 voleur:()=>perso({masque:1,skin:'#eab38c',shirt:'#f4f4f4',pants:'#22222c',shoes:'#16161c',seed:.2,hair:()=>[B(.84,.3,.72,'#22222c',0,.76,0,.12),B(.86,.1,.74,'#3a3a48',0,.64,0,.04)],torse:()=>[0,1,2].map(i=>B(.7,.1,.42,'#22222c',0,.1+i*.19,0,.03))}),
 brutus:()=>perso({scale:1.24,large:1.22,bonus:1,nu:1,skin:'#d8935f',shirt:'#1d1d28',pants:'#c81e3a',shoes:'#ffd21f',semelle:'#fff',brow:'#14100e',grosSourcils:1,seed:.6,hair:()=>[B(.82,.13,.7,'#ff2d55',0,.8,0,.04),B(.62,.2,.56,'#14100e',0,.92,-.02,.09),B(.22,.34,.62,'#14100e',0,1.05,-.02,.08)],torse:()=>{const c=[];for(let i=-3;i<4;i++)c.push(ball(.05,M('#ffc93a',{metalness:.7,roughness:.25}),i*.075,.42+i*i*.014,.215));c.push(cyl(.12,.12,.05,M('#ffc93a',{metalness:.7,roughness:.25}),0,.3,.23));c.at(-1).rotation.x=Math.PI/2;return c}}),
 gerard:()=>perso({canard:1,scale:.95,bonus:1,skin:'#ffffff',shirt:'#ffffff',pants:'#ff9a1f',seed:.9,iris:'#2a5fb0',hair:()=>{const a=[-.1,0,.1].map((x,i)=>{const q=B(.09,.24,.09,'#ffffff',x,.72+(i==1?.05:0),-.05,.04);q.rotation.z=-x*4;q.rotation.x=-.3;return q});return a},torse:()=>[B(.2,.17,.1,'#ff2d55',-.13,.5,.3,.05),B(.2,.17,.1,'#ff2d55',.13,.5,.3,.05),B(.1,.1,.12,'#c8143a',0,.5,.31,.03)]})};
const SK=['#f3b98f','#cf9164','#8f5a3a','#f6cfb4','#6b4028'],SH=['#3fb6c9','#43b06a','#ff5a7a','#ffcb1f','#8d5bd6','#ff8a3d','#4a86ff','#f4f4f4'],HR=['#2a1712','#8a431f','#e0b04a','#14100e','#c2502a'],PA=['#2f55a8','#3b2440','#4a4a58','#6b4a2a'];
export const figurant=i=>perso({scale:.86+((i*37)%10)/60,seed:(i*.37)%2,skin:SK[(i*3)%5],shirt:SH[(i*5+1)%8],pants:PA[i%4],shoes:['#fff','#222','#c33'][i%3],cils:i%2,brow:HR[(i*2)%5],hair:i%2?()=>[...cap(HR[(i*2)%5])(),B(.86,.7,.22,HR[(i*2)%5],0,.36,-.29,.1)]:cap(HR[(i*2)%5])});
