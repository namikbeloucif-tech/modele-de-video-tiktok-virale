import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
export {T};
export const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)), lerp=(a,b,t)=>a+(b-a)*t, ease=x=>{x=cl(x);return x*x*(3-2*x)}, out=x=>1-Math.pow(1-cl(x),3), back=x=>{x=cl(x);const c=1.9;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
export function rng(s){s=(s*48271+11)%2147483647;for(let i=0;i<5;i++)s=(s*16807)%2147483647;return()=>{s=(s*16807)%2147483647;return s/2147483647}}
const mats={};
export const M=(c,o={})=>{const k=c+JSON.stringify(o);return mats[k]??=new T.MeshStandardMaterial({color:c,roughness:.62,...o})};
export const E=(c,i=1)=>M(c,{emissive:c,emissiveIntensity:i});
const geo={};
export function box(w,h,d,m,x=0,y=0,z=0,r=.04){const k=[w,h,d,r].join();geo[k]??=r?new RoundedBoxGeometry(w,h,d,3,Math.min(r,w/2.01,h/2.01,d/2.01)):new T.BoxGeometry(w,h,d);
 const b=new T.Mesh(geo[k],typeof m==='string'?M(m):m);b.position.set(x,y,z);b.castShadow=b.receiveShadow=true;return b}
export function cyl(a,b,h,m,x=0,y=0,z=0,n=20){const c=new T.Mesh(new T.CylinderGeometry(a,b,h,n),typeof m==='string'?M(m):m);c.position.set(x,y,z);c.castShadow=c.receiveShadow=true;return c}
export function ball(r,m,x=0,y=0,z=0){const c=new T.Mesh(new T.SphereGeometry(r,20,14),typeof m==='string'?M(m):m);c.position.set(x,y,z);c.castShadow=true;return c}
export function tex(w,h,f,rx,ry){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');f(g,w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;if(rx){t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry)}t.g=g;return t}
export const TM=(t,o={})=>new T.MeshStandardMaterial({map:t,roughness:.75,...o});
export const plane=(w,h,m,x=0,y=0,z=0)=>{const p=new T.Mesh(new T.PlaneGeometry(w,h),m);p.position.set(x,y,z);p.receiveShadow=true;return p};
export const grp=(...a)=>{const g=new T.Group();if(a.length)g.add(...a);return g};
const glowT=tex(128,128,(g)=>{const r=g.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.25,'rgba(255,255,255,.45)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,128,128)});
export function glow(c,s,x=0,y=0,z=0,o=.7){const p=new T.Sprite(new T.SpriteMaterial({map:glowT,color:c,transparent:true,opacity:o,blending:T.AdditiveBlending,depthWrite:false}));p.scale.set(s,s,1);p.position.set(x,y,z);return p}
export const tiles=(a,b,n=2,line)=>tex(256,256,(g)=>{const s=256/n;for(let i=0;i<n;i++)for(let j=0;j<n;j++){g.fillStyle=(i+j)%2?a:b;g.fillRect(i*s,j*s,s,s);if(line){g.strokeStyle=line;g.lineWidth=4;g.strokeRect(i*s,j*s,s,s)}}});
export const rep=(t,x,y)=>{t=t.clone();t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(x,y);t.needsUpdate=true;return t};
export const brick=(a,b)=>tex(256,256,(g)=>{g.fillStyle=b;g.fillRect(0,0,256,256);const r=rng(7);for(let j=0;j<8;j++)for(let i=-1;i<4;i++){g.fillStyle=a;g.globalAlpha=.75+.25*r();g.beginPath();g.roundRect(i*64+(j%2)*32+3,j*32+3,58,26,5);g.fill()}});
export const label=(txt,o={})=>{const {w=512,h=256,bg='#b88a2a',fg='#2a1a06',size=60,font='Poppins',bd}=o;return tex(w,h,g=>{g.fillStyle=bg;g.fillRect(0,0,w,h);if(bd){g.strokeStyle=bd;g.lineWidth=12;g.strokeRect(12,12,w-24,h-24)}g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';g.font=`800 ${size}px ${font}`;const L=txt.split('\n');L.forEach((l,i)=>g.fillText(l,w/2,h/2+(i-(L.length-1)/2)*size*1.15))})};

// ---------- personnages ----------
function drawFace(g,f,o){const S=256;g.clearRect(0,0,S,S);const cx=[78,178],cy=112;
 for(const i of[0,1]){const x=cx[i],op=(f.wink&&i)?0:f.eye;
  if(f.blush){g.fillStyle=`rgba(255,90,90,${.35*f.blush})`;g.beginPath();g.ellipse(x+(i?14:-14),160,22,13,0,0,7);g.fill()}
  if(op<.15){g.strokeStyle='#2b1a14';g.lineWidth=8;g.lineCap='round';g.beginPath();f.happy?g.arc(x,cy+10,17,Math.PI*1.1,Math.PI*1.9):g.arc(x,cy-6,18,.15*Math.PI,.85*Math.PI);g.stroke()}
  else{const R=24*(1+.22*(f.wide||0));g.save();g.beginPath();g.ellipse(x,cy,R*.92,R*1.12*op,0,0,7);g.fillStyle='#fff';g.fill();g.clip();g.fillStyle=o.iris||'#5a3520';g.beginPath();g.arc(x+f.gx*9,cy+f.gy*9,15-(f.wide||0)*3,0,7);g.fill();g.fillStyle='#120b08';g.beginPath();g.arc(x+f.gx*9,cy+f.gy*9,9-(f.wide||0)*2,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x+f.gx*9+5,cy+f.gy*9-6,4.5,0,7);g.fill();g.restore()}
  g.strokeStyle=o.brow||'#2b1a14';g.lineWidth=9;g.lineCap='round';g.beginPath();const s=i?1:-1,b=f.brow,yy=68-(f.wide||0)*10;g.moveTo(x-s*18,yy+b*11);g.lineTo(x+s*18,yy-b*9);g.stroke();
  if(o.glasses){g.strokeStyle=o.glasses;g.lineWidth=7;g.beginPath();g.arc(x,cy,34,0,7);g.stroke()}
  if(f.tear){g.fillStyle='rgba(120,200,255,.95)';const ty=145+((f.tear*70+i*30)%70);g.beginPath();g.ellipse(x+(i?10:-10),ty,7,11,0,0,7);g.fill()}}
 if(o.glasses){g.beginPath();g.moveTo(112,cy);g.lineTo(144,cy);g.stroke()}
 const m=f.mouth,y=192;g.lineCap='round';g.strokeStyle='#3a1712';g.lineWidth=8;g.fillStyle='#5c1518';
 if(f.talk>.12){g.beginPath();g.ellipse(128,y,20+6*m,5+20*f.talk,0,0,7);g.fill();g.fillStyle='#ee6b6b';g.beginPath();g.ellipse(128,y+10*f.talk+3,11,5*f.talk+2,0,0,7);g.fill()}
 else if(m>.75){g.beginPath();g.arc(128,y-14,30,.08*Math.PI,.92*Math.PI);g.closePath();g.fill();g.fillStyle='#fff';g.fillRect(106,y-9,44,8)}
 else{g.beginPath();g.moveTo(104,y-m*8);g.quadraticCurveTo(128,y+m*26,152,y-m*8);g.stroke()}
 if(o.stache){g.fillStyle=o.stache;g.beginPath();g.ellipse(106,172,28,11,-.2,0,7);g.ellipse(150,172,28,11,.2,0,7);g.fill()}
 if(o.wrinkle){g.strokeStyle='rgba(120,60,40,.4)';g.lineWidth=4;for(const s of[-1,1]){g.beginPath();g.moveTo(128+s*82,128);g.lineTo(128+s*96,122);g.moveTo(128+s*82,138);g.lineTo(128+s*96,140);g.stroke()}}
}
export function perso(o){const g=grp(),b=grp();g.add(b);
 const leg=s=>{const p=grp(box(.27,.5,.3,o.pants,0,-.27,0,.07),box(.3,.17,.42,o.shoes,0,-.55,.05,.07));p.children[1].name='shoe';if(o.sneak)p.add(box(.31,.05,.43,'#ffffff',0,-.62,.05,.02),box(.312,.05,.12,'#ffffff',0,-.52,.08,.02));p.position.set(s*.16,.64,0);b.add(p);return p};
 const legL=leg(-1),legR=leg(1);const torso=box(.66,.62,.38,o.shirt,0,.92,0,.1);b.add(torso);if(o.torso)b.add(...o.torso());
 const arm=s=>{const p=grp(box(.21,.4,.24,o.sleeve||o.shirt,0,-.17,0,.08),box(.18,.2,.2,o.skin,0,-.42,0,.07));p.position.set(s*.44,1.17,0);b.add(p);return p};
 const chaussons=v=>{for(const l of[legL,legR]){l.children[1].material=M(v?'#b9a6d9':o.shoes);l.children.slice(2).forEach(c=>c.visible=!v)}};const armL=arm(-1),armR=arm(1);
 const head=grp(box(.74,.68,.62,o.skin,0,.34,0,.17));head.position.y=1.24;b.add(head);
 const t=tex(256,256,()=>{});const face=plane(.66,.62,new T.MeshStandardMaterial({map:t,transparent:true,roughness:.6,emissiveMap:t,emissive:'#ffffff',emissiveIntensity:.32}),0,.33,.314);face.receiveShadow=true;head.add(face);if(o.hair)head.add(...o.hair());
 const f={};let last='';
 const p={chaussons,g,b,head,armL,armR,legL,legR,torso,f,o,
  rest(){if(o.sneak)chaussons(false);g.position.set(0,0,0);g.rotation.set(0,0,0);g.scale.setScalar(o.scale||1);b.position.set(0,0,0);b.rotation.set(0,0,0);head.rotation.set(0,0,0);head.position.y=1.24;for(const a of[armL,armR,legL,legR])a.rotation.set(0,0,0);armL.rotation.z=-.12;armR.rotation.z=.12;Object.assign(f,{eye:1,gx:0,gy:0,brow:0,mouth:.4,talk:0,wide:0,blush:0,tear:0,wink:0,happy:0})},
  idle(t,k=1){b.position.y+=Math.sin(t*4.2)*.012*k;head.rotation.z+=Math.sin(t*2.1)*.03*k;armL.rotation.x+=Math.sin(t*2.6)*.06*k;armR.rotation.x-=Math.sin(t*2.6)*.06*k;const bl=(t+(o.seed||0))%2.3;if(bl<.12&&f.wide<.5)f.eye*=.05},
  walk(t,k=1){const a=Math.sin(t*10)*.75*k;legL.rotation.x=a;legR.rotation.x=-a;armL.rotation.x=-a*.9;armR.rotation.x=a*.9;b.position.y=Math.abs(Math.cos(t*10))*.06*k},
  sit(){legL.rotation.x=legR.rotation.x=-1.45},
  whisper(k=1){armR.rotation.set(-2.15*k,0,lerp(.12,-.42,k))},
  draw(){const q=['eye','gx','gy','brow','mouth','talk','wide','blush','tear','wink','happy'].map(z=>(+f[z]).toFixed(2)).join();if(q!==last){last=q;drawFace(t.g,f,o);t.needsUpdate=true}}};
 p.rest();return p}
const hero=()=>[box(.8,.24,.68,'#7a3b1d',0,.68,-.01,.1),box(.8,.42,.24,'#7a3b1d',0,.5,-.24,.1),box(.22,.2,.2,'#8a4522',-.2,.75,.24,.08),box(.24,.24,.22,'#7a3b1d',.04,.77,.24,.08),box(.2,.18,.2,'#8a4522',.26,.73,.23,.08),box(.12,.26,.3,'#7a3b1d',-.37,.5,.02,.05),box(.12,.26,.3,'#7a3b1d',.37,.5,.02,.05)];
const boucles=()=>{const a=[box(.8,.26,.68,'#1c1210',0,.68,-.01,.1),box(.8,.42,.24,'#1c1210',0,.5,-.24,.1)];const q=rng(6);for(let i=0;i<16;i++)a.push(ball(.11+q()*.05,'#241614',(i%4-1.5)*.21,.78+q()*.08,(Math.floor(i/4)-1.5)*.17));return a};
export const cast={
 papa:()=>perso({scale:1.1,skin:'#efb48e',shirt:'#f4f6fa',pants:'#4a4f5c',shoes:'#1c1a1e',glasses:'#1c1a22',brow:'#4a2a18',seed:1.4,hair:()=>[box(.8,.2,.68,'#5a3220',0,.7,-.01,.09),box(.8,.42,.24,'#5a3220',0,.5,-.24,.1),box(.5,.12,.2,'#643a26',-.12,.78,.24,.05),box(.12,.26,.3,'#5a3220',-.37,.5,.02,.05),box(.12,.26,.3,'#5a3220',.37,.5,.02,.05)],torso:()=>[box(.1,.44,.03,'#3a62b8',0,.93,.2,.01),box(.13,.09,.05,'#2f54a4',0,1.16,.2,.02),box(.6,.1,.4,'#2a2430',0,.63,0,.03),box(.17,.15,.02,'#e6eaf2',.2,1.02,.195,.01),box(.02,.13,.02,'#c23348',.17,1.07,.205,.005),box(.02,.13,.02,'#2a62d8',.22,1.07,.205,.005)]}),
 sami:()=>perso({skin:'#a86f4a',shirt:'#22b07d',pants:'#3a3f55',shoes:'#ffd53d',hair:boucles,seed:.9,torso:()=>[box(.68,.13,.4,'#eafff4',0,.93,0,.05),box(.4,.12,.3,'#1a8f65',0,1.24,-.05,.05)]}),
 leo:()=>perso({skin:'#f0b48c',shirt:'#ff8a1f',pants:'#2b4a8f',shoes:'#f4f4f4',hair:hero,seed:.3,torso:()=>[box(.68,.13,.4,'#fff4dc',0,.93,0,.05),box(.4,.12,.3,'#e87410',0,1.24,-.05,.05)]}),
 odette:()=>perso({scale:.94,skin:'#f3c9ae',shirt:'#8d5bc9',pants:'#5b4a8a',shoes:'#ff2d6f',sneak:1,brow:'#cfcfd8',iris:'#4a7fb5',glasses:'#e0a93b',wrinkle:1,seed:1.1,hair:()=>[box(.82,.26,.7,'#eceaf2',0,.68,-.02,.12),box(.82,.5,.24,'#e2e0ea',0,.46,-.25,.11),ball(.21,'#eceaf2',0,.95,-.1),box(.12,.3,.34,'#eceaf2',-.38,.5,.02,.06),box(.12,.3,.34,'#eceaf2',.38,.5,.02,.06)],torso:()=>[box(.72,.16,.44,'#f2c14e',0,1.18,0,.07),box(.1,.4,.03,'#f7e6ff',0,.9,.19,.01)]}),
 ruiz:()=>perso({skin:'#c98a5e',shirt:'#d5264f',pants:'#3a2030',shoes:'#201018',seed:.8,hair:()=>[box(.82,.26,.7,'#1f1412',0,.68,-.02,.12),box(.86,.86,.26,'#1f1412',0,.3,-.25,.11),box(.14,.62,.3,'#1f1412',-.39,.34,.05,.06),box(.14,.62,.3,'#1f1412',.39,.34,.05,.06),ball(.07,E('#ffd24a',.3),-.42,.08,.18),ball(.07,E('#ffd24a',.3),.42,.08,.18)]}),
 facteur:()=>perso({skin:'#8a5636',shirt:'#ffcf24',pants:'#22356b',shoes:'#1a1a22',seed:1.7,hair:()=>[box(.8,.2,.68,'#22356b',0,.72,-.01,.08),box(.7,.05,.3,'#17244c',0,.64,.4,.02),box(.2,.12,.03,'#ffcf24',0,.74,.335,.01)],torso:()=>[box(.12,.7,.4,'#5a3318',0,.93,.01,.04)]}),
 paul:()=>perso({skin:'#efbd9c',shirt:'#3d4658',pants:'#2a303e',shoes:'#15171d',stache:'#8c8c94',brow:'#8c8c94',seed:.5,hair:()=>[box(.8,.34,.24,'#9a9aa2',0,.4,-.25,.1),box(.12,.22,.3,'#9a9aa2',-.37,.42,-.05,.05),box(.12,.22,.3,'#9a9aa2',.37,.42,-.05,.05),cyl(.3,.32,.32,'#23262f',0,.84,0),cyl(.52,.52,.05,'#23262f',0,.69,0),cyl(.325,.325,.08,'#c03a3a',0,.75,0)],torso:()=>[box(.2,.56,.03,'#ffffff',0,.94,.19,.01),box(.09,.4,.03,'#c03a3a',0,.95,.205,.01)]})};
export const baguette=()=>{const g=grp(),b=new T.Mesh(new T.CapsuleGeometry(.085,.72,6,14),M('#d9923b'));b.castShadow=true;g.add(b);for(let i=-3;i<4;i++){const s=box(.09,.025,.03,'#f6d79a',0,i*.11,.082,.01);s.rotation.z=.6;g.add(s)}g.add(box(.2,.34,.2,'#f5efe2',0,-.2,0,.03));return g};
export const rat=()=>{const g=grp(ball(.16,'#6b6470',0,.14,0),ball(.1,'#7a7280',0,.2,.16),ball(.05,'#d99aa5',-.07,.3,.14),ball(.05,'#d99aa5',.07,.3,.14),ball(.022,'#e88',0,.2,.265),ball(.024,E('#fff27a',2),-.045,.235,.245),ball(.024,E('#fff27a',2),.045,.235,.245));g.children[0].scale.z=1.4;const t=cyl(.012,.02,.4,'#d99aa5',0,.12,-.38);t.rotation.x=1.3;g.add(t);return g};
// ---------- écran-visage de l'ascenseur ----------
export function ecran(w,h){const t=tex(512,256,()=>{});const m=new T.MeshBasicMaterial({map:t,toneMapped:false});const g=grp(box(w+.12,h+.12,.1,M('#c9973a',{metalness:.5,roughness:.35}),0,0,-.055,.04),plane(w,h,m,0,0,.001));let last='';
 g.set=(mode,n='',tt=0,gx=0)=>{const bl=mode==='ok'&&(tt%2.6)<.13;const k=[mode,n,bl,gx.toFixed(1),mode==='wow'||mode==='mad'?Math.floor(tt*12)%2:0].join();if(k===last)return;last=k;const c=t.g,col={ok:'#56e6ff',sleep:'#3a7f99',happy:'#5dff9b',mad:'#ff3b3b',wow:'#ffd53d',bored:'#a9b4c4',love:'#ff6fb0',num:'#ffb52e',soft:'#9fdcff'}[mode];
  c.fillStyle=mode==='mad'?'#2a0508':'#07131d';c.fillRect(0,0,512,256);c.fillStyle='rgba(255,255,255,.035)';for(let y=0;y<256;y+=8)c.fillRect(0,y,512,3);c.shadowColor=col;c.shadowBlur=26;c.fillStyle=c.strokeStyle=col;c.lineCap='round';c.lineWidth=20;
  const X=n!==''?[90,215]:[160,352],Y=112;
  if(mode==='num'){c.font=`800 ${String(n).length>3?160:190}px Poppins`;c.textAlign='center';c.textBaseline='middle';c.fillText(n,256,140);t.needsUpdate=true;return}
  X.forEach((x,i)=>{const s=i?1:-1;c.beginPath();if(mode==='sleep'||bl){c.moveTo(x-34,Y);c.lineTo(x+34,Y);c.stroke()}
   else if(mode==='happy'){c.arc(x,Y+16,34,Math.PI*1.08,Math.PI*1.92);c.stroke()}
   else if(mode==='mad'){c.moveTo(x-s*-36,Y-34);c.moveTo(x-s*34,Y-8);c.lineTo(x+s*36,Y-46);c.stroke();c.beginPath();c.arc(x,Y+14,24,0,7);c.fill()}
   else if(mode==='bored'){c.moveTo(x-36,Y-12);c.lineTo(x+36,Y-12);c.stroke();c.beginPath();c.arc(x+gx*10,Y+6,18,0,Math.PI);c.fill()}
   else if(mode==='love'){c.moveTo(x,Y+36);c.bezierCurveTo(x-64,Y-8,x-34,Y-52,x,Y-20);c.bezierCurveTo(x+34,Y-52,x+64,Y-8,x,Y+36);c.fill()}
   else{const r=mode==='wow'?46:32;c.roundRect(x-r*.75,Y-r,r*1.5,r*2,r*.7);c.fill();c.shadowBlur=0;c.fillStyle='#07131d';c.beginPath();c.arc(x+gx*14,Y+(mode==='soft'?8:0),mode==='wow'?13:12,0,7);c.fill();c.shadowBlur=26;c.fillStyle=col}});
  const mx=(X[0]+X[1])/2;c.lineWidth=13;c.beginPath();if(mode==='wow'){c.ellipse(mx,206,17,23,0,0,7);c.fill()}else if(mode==='mad'){c.arc(mx,228,30,Math.PI*1.15,Math.PI*1.85);c.stroke()}else if(mode==='bored'||mode==='sleep'){c.moveTo(mx-20,196);c.lineTo(mx+20,196);c.stroke()}else{c.arc(mx,176,mode==='ok'?22:34,.12*Math.PI,.88*Math.PI);c.stroke()}
  if(n!==''){c.fillStyle='#ffb52e';c.shadowColor='#ffb52e';c.font=`800 ${String(n).length>1?150:190}px Poppins`;c.textAlign='center';c.textBaseline='middle';c.fillText(n,390,140)}c.shadowBlur=0;t.needsUpdate=true};
 return g}

// ---------- visage du mur : yeux, paupières, moulures en sourcils, interrupteur en guise de nez ----------
export function murVivant(col){const g=grp(),Y=[],li=M(col,{roughness:.8});
 for(const s of[-1,1]){const e=grp(),b=ball(.27,M('#ffffff',{roughness:.25,emissive:'#ffffff',emissiveIntensity:.25})),ir=grp(ball(.135,M('#2f9e8f',{roughness:.3})),ball(.08,M('#0c0a10',{roughness:.2}),0,0,.075),ball(.03,E('#ffffff',1),.05,.05,.14));
  const lid=new T.Mesh(new T.SphereGeometry(.292,24,12,0,Math.PI*2,0,Math.PI/2),li);lid.castShadow=true;const cad=new T.Mesh(new T.TorusGeometry(.3,.035,10,36),M('#d9a53f',{metalness:.45,roughness:.35}));cad.castShadow=true;
  e.add(b,ir,lid,cad);e.scale.z=.75;e.position.set(s*.38,.32,0);const br=box(.5,.1,.12,'#7b4425',s*.38,.76,.1,.04);g.add(e,br);Y.push({ir,lid,br,s})}
 g.add(box(.17,.25,.07,'#fff4dc',0,.0,.03,.03),box(.07,.11,.07,'#e8d8b4',0,.01,.07,.02));
 const bo=grp(),tr=ball(1,'#3a0d18'),la=ball(1,'#ee6b7b'),de=box(1,.09,.05,'#ffffff',0,0,0,.02),le=new T.Mesh(new T.TorusGeometry(1,.13,12,40),M('#c2455a',{roughness:.45}));le.castShadow=true;tr.castShadow=la.castShadow=false;bo.add(tr,la,de,le);bo.position.set(0,-.48,.02);g.add(bo);
 g.set=(o={})=>{const{ouv=1,gx=0,gy=0,talk=0,brow=0,large=1,sourire=0}=o;Y.forEach(({ir,lid,br,s})=>{ir.position.set(gx*.1,gy*.09,.175);lid.rotation.x=lerp(Math.PI/2+.05,-.75,cl(ouv));br.rotation.z=s*brow*.35;br.position.y=.74+(ouv>1?.1:0)-Math.abs(brow)*.02-(ouv<.5?.06:0)});
  const w=.3*large,h=.045+.27*talk;le.scale.set(w,h,.5);tr.scale.set(w*.98,h*.98,.05);la.scale.set(w*.55,h*.4,.07);la.position.set(0,-h*.5,.01);la.visible=talk>.15;de.scale.x=w*1.2;de.position.set(0,h*.72,.05);de.visible=talk>.2;bo.rotation.z=sourire*.12};
 return g}

export const ballon=()=>{const g=grp(ball(.24,M('#ffffff',{roughness:.4})));for(const[x,y,z]of[[0,0,1],[.8,.35,.45],[-.8,.35,.45],[0,.9,.35],[.5,-.7,.5],[-.5,-.7,.5],[0,-.2,-1],[.9,-.2,-.4],[-.9,-.2,-.4]]){const n=Math.hypot(x,y,z),b=ball(.085,'#1a1a26');b.position.set(x/n*.18,y/n*.18,z/n*.18);g.add(b)}return g};
export const enveT=(txt='',c='#fff6e2')=>tex(420,280,g=>{g.fillStyle=c;g.fillRect(0,0,420,280);g.strokeStyle='rgba(120,80,40,.45)';g.lineWidth=7;g.strokeRect(4,4,412,272);if(!txt){g.beginPath();g.moveTo(6,6);g.lineTo(210,160);g.lineTo(414,6);g.stroke();g.fillStyle='#e8364f';g.beginPath();g.arc(210,150,30,0,7);g.fill()}else{g.fillStyle='#e8364f';g.fillRect(340,22,56,66);g.fillStyle='#fff';g.font='800 40px Poppins';g.textAlign='center';g.textBaseline='middle';g.fillText('♥',368,57);g.fillStyle='#2a1a3a';g.font=`800 ${txt.length>6?66:84}px Poppins`;g.fillText(txt,205,165)}});
export const enveloppe=(txt,c,w=.42)=>{const t=enveT(txt,c),mm=new T.MeshStandardMaterial({map:t,roughness:.7,emissiveMap:t,emissive:'#fff',emissiveIntensity:.18}),s=M(c||'#fff6e2');const e=new T.Mesh(new T.BoxGeometry(w,w*.667,.02),[s,s,s,s,mm,mm]);e.castShadow=true;return e};
