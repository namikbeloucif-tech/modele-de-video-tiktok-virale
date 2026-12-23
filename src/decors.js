import {T,M,E,box,cyl,ball,tex,TM,plane,grp,glow,tiles,rep,brick,label,ecran,rng,cl,lerp,baguette,murVivant} from './monde.js';
const or=M('#d9a53f',{metalness:.45,roughness:.35}),wood='#7b4425';
export const wallpaper=(a,b,c)=>tex(256,256,g=>{g.fillStyle=a;g.fillRect(0,0,256,256);g.fillStyle=b;for(let i=0;i<4;i++)g.fillRect(i*64,0,32,256);g.fillStyle=c;for(let i=0;i<4;i++)for(let j=0;j<4;j++){g.beginPath();g.arc(i*64+48,j*64+(i%2)*32+16,6,0,7);g.fill()}});
const lampe=(x,y,z)=>grp(box(.1,.3,.08,or,x,y,z),ball(.13,E('#ffe2a0',1.4),x,y+.2,z+.1),glow('#ffc866',1.5,x,y+.2,z+.3,.5));
// palier : façade de l'ascenseur, sert au hall et au 10e
export function palier(o){const g=grp();g.add(plane(9,6,TM(rep(wallpaper(...o.wall),5,3.4)),0,3,0));const f=plane(9,9,TM(rep(tiles(...o.floor),5,5),{roughness:.3}),0,0,4.4);f.rotation.x=-Math.PI/2;g.add(f);
 g.add(box(9,.75,.08,wood,0,.38,.03,.02),box(9,.08,.14,or,0,.78,.05,.02),box(9,.22,.3,'#f3e6cc',0,4.35,.1,.05));
 // trou + cabine derrière
 g.add(plane(2.1,2.9,M('#1a1016'),0,1.45,.005));const inn=grp(plane(1.9,2.7,TM(rep(wallpaper('#b02c3c','#9c2433','#e8b04a'),2,3),{emissive:'#7a1c28',emissiveIntensity:.35}),0,1.4,.02),box(1.9,.08,.05,or,0,1,.04,.01));g.add(inn);
 g.add(box(.28,3.05,.35,or,-1.12,1.52,.1,.06),box(.28,3.05,.35,or,1.12,1.52,.1,.06),box(2.75,.3,.4,or,0,3.02,.1,.06));
 const mk=s=>{const d=grp(box(1,2.8,.1,M('#c23348',{roughness:.4}),0,1.4,0,.03),box(.72,1.05,.04,M('#d84a5c',{roughness:.4}),0,.75,.05,.04),box(.72,.95,.04,M('#d84a5c',{roughness:.4}),0,2.05,.05,.04),cyl(.05,.05,.5,or,-s*.36,1.4,.1));d.position.z=.14;g.add(d);return d};const L=mk(-1),R=mk(1);
 const e=ecran(1.7,.85);e.position.set(0,3.65,.2);g.add(e);
 g.add(box(.26,.5,.08,or,1.62,1.35,.06),ball(.07,E('#ffb52e',1.2),1.62,1.42,.11));g.add(lampe(-1.75,2.5,.1),lampe(1.85,2.5,.1));if(o.deco)g.add(...o.deco());
 return{g,e,inn,porte(k){L.position.x=-.5-.93*k;R.position.x=.5+.93*k}}}
const plante=(x,z,s=1)=>{const g=grp(cyl(.28,.2,.45,'#d8693a',0,.22,0));for(let i=0;i<7;i++){const l=box(.12,.9,.05,i%2?'#3da35a':'#2f8a4a',0,.45,0,.05);const p=grp(l);p.position.y=.4;p.rotation.set(.35*Math.cos(i*.9),i*.9,.45*Math.sin(i*2));g.add(p)}g.position.set(x,0,z);g.scale.setScalar(s);return g};
export const hall=()=>palier({wall:['#2f8f8a','#2a827e','#f0c25a'],floor:['#f2e7d0','#d9573f'],deco:()=>{const a=[];for(let i=0;i<3;i++)for(let j=0;j<4;j++)a.push(box(.34,.24,.12,'#e9c46a',-2.95+i*.38,1.25+j*.28,.08,.03),box(.2,.025,.03,'#5a3a14',-2.95+i*.38,1.3+j*.28,.14,.005));a.push(plante(-2,.7,1.1),plante(2.35,.7,1.2));
 const p=tex(384,512,g=>{g.fillStyle='#f3e3bd';g.fillRect(0,0,384,512);g.strokeStyle='#8a2a22';g.lineWidth=10;g.strokeRect(12,12,360,488);g.fillStyle='#8a2a22';g.textAlign='center';g.font='800 58px Poppins';g.fillText('DISPARU',192,80);g.fillStyle='#efbd9c';g.beginPath();g.roundRect(112,190,160,150,36);g.fill();g.fillStyle='#23262f';g.fillRect(132,115,120,72);g.fillRect(90,182,204,16);g.fillStyle='#c03a3a';g.fillRect(132,166,120,16);g.fillStyle='#fff';for(const x of[160,224]){g.beginPath();g.arc(x,245,17,0,7);g.fill()}g.fillStyle='#222';for(const x of[160,224]){g.beginPath();g.arc(x,245,8,0,7);g.fill()}g.fillStyle='#8c8c94';g.beginPath();g.ellipse(172,292,26,10,-.2,0,7);g.ellipse(212,292,26,10,.2,0,7);g.fill();g.fillStyle='#4a2a12';g.font='800 40px Poppins';g.fillText('M. PAUL',192,400);g.font='700 27px Poppins';g.fillText('Vu : à travers le toit',192,452)});a.push(plane(.78,1.04,TM(p),2.35,2.1,.05));return a}});
export const dixieme=()=>palier({wall:['#6a4fa0','#5f4694','#ffd27a'],floor:['#e8d6b8','#8a5b3a'],deco:()=>[plante(-2.2,.7,1.1),plane(.7,.5,TM(label('10e',{bg:'#d9a53f',size:140})),2.3,2.2,.05)]});
// cabine
export function cabine(){const g=grp();const w=TM(rep(wallpaper('#b02c3c','#9c2433','#e8b04a'),3,3));const bk=plane(3,3.8,w,0,1.9,-1.1),l=plane(2.6,3.8,w,-1.4,1.9,.1),r=plane(2.6,3.8,w,1.4,1.9,.1);l.rotation.y=Math.PI/2;r.rotation.y=-Math.PI/2;g.add(bk,l,r);
 const f=plane(3,3,TM(rep(tiles('#2b2233','#e9d9b8'),3,3),{roughness:.3}),0,0,.1);f.rotation.x=-Math.PI/2;g.add(f);
 g.add(box(2.8,.9,.06,wood,0,.45,-1.07,.02),box(.06,.9,2.5,wood,-1.37,.45,.1,.02),box(.06,.9,2.5,wood,1.37,.45,.1,.02));const rail=cyl(.035,.035,2.7,or,0,1.08,-.98);rail.rotation.z=Math.PI/2;g.add(rail);
 const c=plane(3,3,E('#ffe9bd',.55),0,3.8,.1);c.rotation.x=Math.PI/2;g.add(c);for(const x of[-1.36,1.36])g.add(box(.08,3.8,.08,or,x,1.9,-1.05,.02));
 const e=ecran(1.75,.875);e.position.set(0,2.75,-1);g.add(e);
 const p=grp(box(.06,1.1,.55,or,0,0,0,.04));for(let i=0;i<10;i++)p.add(ball(.05,E(i===9?'#ff5a4a':'#fff0c0',.8),-.04,-.38+Math.floor(i/2)*.13,(i%2?-.11:.11)));for(let i=0;i<4;i++)p.add(box(.02,.02,.34,'#3a2a10',-.04,.32+i*.045,0,.005));p.position.set(1.34,1.5,-.15);g.add(p);
 return{g,e}}
// immeuble vu de dehors
export const FH=1.25;
export function immeuble(){const g=grp(),r=rng(42);const W=5.6,H=FH*11;const br=TM(rep(brick('#e39a72','#c97e5a'),5,11));
 for(const s of[-1,1]){const b=new T.Mesh(new T.BoxGeometry(2.15,H,2.4),br);b.position.set(s*1.72,H/2,-1.2);b.receiveShadow=b.castShadow=true;g.add(b)}
 g.add(plane(1.4,H,M('#2a2038'),0,H/2,-1.3));for(const s of[-1,1])g.add(box(.12,H,.16,or,s*.66,H/2,.02,.02));
 for(let i=0;i<=10;i++){const y=i*FH;g.add(box(W+.1,.09,.18,'#fff0d6',0,y+FH,0.02,.02));const n=plane(.3,.3,TM(label(i?String(i):'0',{w:128,h:128,size:90,bg:'#3a2038',fg:'#ffd53d'}),{emissive:'#ffffff',emissiveIntensity:.0}),-.88,y+.95,.03);g.add(n);
  for(const s of[-1,1])for(const k of[0,1]){if(k===0&&s===-1&&0)continue;const x=s*(1.35+k*.85),lit=r()>.42;const col=['#ffd98a','#ffc46b','#ffe9b8'][Math.floor(r()*3)];g.add(box(.56,.78,.06,'#fff6e6',x,y+.62,.02,.02),plane(.44,.64,lit?E(col,.85):M('#4c6a94',{roughness:.15}),x,y+.62,.056),box(.03,.64,.02,'#fff6e6',x,y+.62,.062,0),box(.18,.74,.04,['#2f8f8a','#c23348','#e9a53f'][i%3],x-.38,y+.62,.04,.01),box(.18,.74,.04,['#2f8f8a','#c23348','#e9a53f'][i%3],x+.38,y+.62,.04,.01));
   if(r()>.5&&i){g.add(box(.62,.12,.2,'#8a4a2a',x,y+.2,.12,.03));for(let q=0;q<4;q++)g.add(ball(.07,['#ff5a7a','#ffd53d','#ffffff'][Math.floor(r()*3)],x-.22+q*.15,y+.3,.14))}}}
 const top=grp(box(2.35,.35,2.6,'#54607a',-1.72,H+.2,-1.15,.05),box(2.35,.35,2.6,'#54607a',1.72,H+.2,-1.15,.05),box(.4,.9,.4,'#b0603f',-2,H+.7,-1.4,.03),box(.4,.7,.4,'#b0603f',2.1,H+.6,-1.4,.03));g.add(top);const cap=box(1.4,.3,2.4,'#7a3b4a',0,H+.2,-1.1,.05);g.add(cap);
 const cab=grp(box(1.16,1.12,.9,'#c23348',0,.56,-.62,.06),box(1.22,.08,.96,or,0,1.14,-.62,.03),box(1.22,.08,.96,or,0,0,-.62,.03),glow('#ffcf6a',2.6,0,.6,.1,.4));const e=ecran(.92,.46);e.position.set(0,.68,-.1);cab.add(e);g.add(cab);
 const deb=[];for(let i=0;i<26;i++){const d=box(.1+r()*.2,.08+r()*.14,.12,['#7a3b4a','#54607a','#e39a72'][i%3],0,0,0,.02);d.v=[(r()-.5)*4.5,2.5+r()*4.5,(r()-.2)*3,r()*9];g.add(d);deb.push(d)}
 // rue
 const road=plane(60,30,M('#4a4c5e'),0,-.01,12);road.rotation.x=-Math.PI/2;const tr=plane(60,2.4,M('#cfc4b4'),0,.005,1.2);tr.rotation.x=-Math.PI/2;g.add(road,tr);for(const x of[-4,4])g.add(cyl(.05,.07,3,'#2a2f3a',x,1.5,1.8),ball(.2,E('#ffe2a0',1.6),x,3.1,1.8),glow('#ffc866',2.6,x,3.1,1.9,.6));
 for(let i=0;i<22;i++){const h=5+r()*13,x=-26+i*2.5+(r()-.5);if(Math.abs(x)<4)continue;const b=box(2.3,h,2,['#8f7fb5','#7f8fc0','#a88ab0','#6f86ad'][i%4],x,h/2,-5-r()*6,.03);b.castShadow=false;g.add(b);for(let q=0;q<h*1.2;q++)if(r()>.45)g.add(plane(.3,.4,E('#ffdc8f',.9),x-.7+Math.floor(r()*3)*.7,1+q*.8>h-.5?1:1+q*.8,b.position.z+1.02))}
 return{g,cab,e,H,cap,deb,etage(n){cab.position.y=n*FH+.05},boom(t){cap.visible=t<0;deb.forEach(d=>{d.visible=t>=0&&t<2.2;const[a,b,c,s]=d.v;d.position.set(a*t,H+.3+b*t-4.6*t*t,.1+c*t);d.rotation.set(s*t,s*t*.7,s)})}}}
// escalier
export function escalier(){const g=grp();const w=plane(12,14,TM(rep(wallpaper('#e8b56a','#e0aa5c','#c9803a'),6,7)),0,3,-1.4);g.add(w);for(let i=-6;i<16;i++){g.add(box(.62,.34,2.4,i%2?'#a65f36':'#b56c40',i*.6,i*.32-.17,-.1,.03),box(.62,.05,1.2,'#c23348',i*.6,i*.32+.02,-.1,.02),cyl(.025,.025,.9,or,i*.6,i*.32+.45,1.02))}const ra=box(14,.09,.12,wood,3,1.6+.95,1.02,.04);ra.rotation.z=Math.atan2(.32,.6);g.add(ra);
 const bar=grp(box(2.6,.34,.08,TM(tex(512,64,c=>{for(let i=0;i<9;i++){c.fillStyle=i%2?'#ffffff':'#e8362f';c.beginPath();c.moveTo(i*64-32,0);c.lineTo(i*64+32,0);c.lineTo(i*64,64);c.lineTo(i*64-64,64);c.fill()}})),0,1.05,0,.02),box(.12,1.3,.12,'#e8362f',-1.1,.65,0,.03),box(.12,1.3,.12,'#e8362f',1.1,.65,0,.03),plane(1.7,.95,TM(label('ESCALIER FERMÉ\n1 MOIS',{w:640,h:356,size:72,bg:'#ffd021',fg:'#1a1408',bd:'#1a1408'})),0,1.85,.05),ball(.12,E('#ff8a1f',2),-1.1,1.4,0),ball(.12,E('#ff8a1f',2),1.1,1.4,0));g.add(bar);
 return{g,bar}}
// salon d'Odette
export function salon(){const g=grp();g.add(plane(9,5,TM(rep(wallpaper('#7f9f6a','#769661','#f3e1a0'),5,3)),0,2.5,-1.6));const f=plane(9,8,TM(rep(tiles('#a8683c','#98592f',4),3,3)),0,0,1.5);f.rotation.x=-Math.PI/2;const t=cyl(1.7,1.7,.03,'#d2566a',0,.02,.5,96),t2=cyl(1.35,1.35,.035,'#f4d9a8',0,.022,.5,96);g.add(f,t,t2);
 const fa=(c)=>grp(box(1.15,.5,.95,c,0,.32,0,.12),box(1.15,1.25,.3,c,0,.85,-.42,.13),box(.25,.75,.95,c,-.55,.5,.02,.1),box(.25,.75,.95,c,.55,.5,.02,.1));const a=fa('#c9973a');a.position.set(-.75,0,-.35);a.rotation.y=.25;const b=fa('#3f7f9f');b.position.set(1.05,0,-.35);b.rotation.y=-.35;g.add(a,b);
 g.add(box(1.4,1.5,.06,'#fff6e6',.15,2.75,-1.57,.02),plane(1.2,1.3,new T.MeshBasicMaterial({map:tex(256,256,c=>{const q=c.createLinearGradient(0,0,0,256);q.addColorStop(0,'#141a4a');q.addColorStop(1,'#5a4a9a');c.fillStyle=q;c.fillRect(0,0,256,256);c.fillStyle='#fff';const r=rng(5);for(let i=0;i<40;i++)c.fillRect(r()*256,r()*180,2.5,2.5);c.fillStyle='#fff3c0';c.beginPath();c.arc(190,60,24,0,7);c.fill()})}),.15,2.75,-1.53),box(1.3,.05,.05,'#fff6e6',.15,2.75,-1.5,0),box(.05,1.3,.05,'#fff6e6',.15,2.75,-1.5,0),box(.4,1.9,.12,'#d2566a',-.75,2.65,-1.45,.05),box(.4,1.9,.12,'#d2566a',1.05,2.65,-1.45,.05));
 g.add(cyl(.04,.04,1.7,or,-1.9,.85,-.9),cyl(.22,.4,.42,E('#ffd98a',.9),-1.9,1.85,-.9),glow('#ffc866',2.8,-1.9,1.8,-.6,.55));
 // baskets cachées sous le fauteuil : indice !
 const bk=grp();for(const s of[0,1])bk.add(box(.2,.15,.38,'#ff2d6f',s*.24,.09,0,.06),box(.21,.05,.39,'#ffffff',s*.24,.03,0,.02));bk.position.set(.02,.03,.25);bk.rotation.y=.35;g.add(bk);
 const ho=grp(cyl(.34,.34,.08,or,0,0,0,30),cyl(.29,.29,.09,'#fffaf0',0,.003,0,30));ho.rotation.x=Math.PI/2;const h1=grp(box(.035,.2,.02,'#222',0,.09,0,0)),h2=grp(box(.025,.26,.02,'#c23348',0,.12,0,0));const H=grp(ho,h1,h2);h1.position.z=h2.position.z=.06;H.position.set(2,2.9,-1.55);g.add(H);
 return{g,h1,h2,a,b}}
export function cave(){const g=grp();g.add(plane(9,5,TM(rep(brick('#5a5570','#3a364c'),4,2.4)),0,2.5,-1.7));const f=plane(9,8,M('#3d3a4c',{roughness:.4}),0,0,1.5);f.rotation.x=-Math.PI/2;g.add(f);for(const[y,c]of[[3.3,'#a8552f'],[3.6,'#4f7a72']]){const p=cyl(.09,.09,9,M(c,{metalness:.4}),0,y,-1.5);p.rotation.z=Math.PI/2;g.add(p)}g.add(box(.8,.8,.7,'#7b5a35',-1.7,.4,-1.1),box(.6,.6,.6,'#8b6a40',-1.6,1.1,-1.1),cyl(.42,.42,1.1,'#5b6a52',1.75,.55,-1.1));
 const am=grp(cyl(.012,.012,1.4,'#111',0,.7,0),ball(.1,E('#ffe2a0',2),0,-.05,0),glow('#ffd27a',2.6,0,-.05,.1,.6));am.position.set(.35,3.05,.2);g.add(am);return{g,am}}
export function ciel(){const g=grp(),r=rng(9);const m=M('#ffffff',{roughness:1,emissive:'#ffd9ea',emissiveIntensity:.22});const nu=(x,y,z,s)=>{const c=grp();for(let i=0;i<8;i++){const b=ball(.5+r()*.45,m,(i-3.5)*.45,r()*.3,(r()-.5)*.6);b.receiveShadow=true;c.add(b)}c.position.set(x,y,z);c.scale.setScalar(s);g.add(c);return c};
 nu(1.1,-.65,-.5,1);nu(-1.2,-.75,-.6,.9);nu(0,-.95,.6,1.1);const far=[];for(let i=0;i<12;i++)far.push(nu((r()-.5)*18,-2+r()*8,-7-r()*7,.8+r()));
 const ch=grp(box(.8,.08,.7,'#ff5a7a',0,.42,.1,.03));const d=box(.8,.08,1,'#ffd53d',0,.78,-.45,.03);d.rotation.x=1;ch.add(d,box(.06,.45,.06,wood,-.36,.2,.35,.01),box(.06,.45,.06,wood,.36,.2,.35,.01),box(.06,.45,.06,wood,-.36,.2,-.2,.01),box(.06,.45,.06,wood,.36,.2,-.2,.01));ch.position.set(1.05,0,0);g.add(ch);
 const co=grp(cyl(.12,.07,.22,M('#ff9a3d',{transparent:true,opacity:.85}),0,0,0),box(.02,.3,.02,'#ffffff',.04,.15,0,0),cyl(.13,.01,.08,'#ff5a7a',-.03,.22,0));g.add(co);
 const pa=grp(cyl(.03,.03,2.3,'#ffffff',0,1.1,0));const cone=new T.Mesh(new T.ConeGeometry(1,.5,10),M('#3fb6c9',{flatShading:true}));cone.position.y=2.35;cone.castShadow=true;pa.add(cone);pa.position.set(1.75,0,-.5);g.add(pa);
 const cab=grp(box(1.9,2.7,.1,'#8e2230',0,1.35,-.75),box(.1,2.7,1.5,'#c23348',-.95,1.35,0),box(.1,2.7,1.5,'#c23348',.95,1.35,0),box(2.1,.15,1.7,or,0,2.75,0),box(2.1,.15,1.7,or,0,0,0),glow('#ffb84a',3.4,0,-.4,.4,.8));const e=ecran(1.3,.65);e.position.set(0,3.2,.5);cab.add(e);g.add(cab);
 return{g,co,cab,e,far}}

export function couloir(o){const g=grp();g.add(plane(10,6,TM(rep(wallpaper(...o.wall),6,3.6)),0,3,0));const f=plane(10,9,TM(rep(tiles('#e8d6b8','#8a5b3a'),5,4.5),{roughness:.35}),0,0,4.4);f.rotation.x=-Math.PI/2;g.add(f,box(10,.5,.08,wood,0,.25,.03,.02),box(10,.06,.12,or,0,.52,.05,.02),box(10,.2,.28,'#f3e6cc',0,4.2,.1,.05));
 const tp=plane(1.9,7,M('#a52f45',{roughness:.95}),0,.01,3.6);tp.rotation.x=-Math.PI/2;g.add(tp);const pt={};
 for(const[x,n]of o.portes){const d=grp(box(1,2.15,.08,'#2f8f8a',.5,1.08,0,.02),box(.66,.7,.04,'#3aa39d',.5,1.55,.04,.03),box(.66,.8,.04,'#3aa39d',.5,.62,.04,.03),ball(.06,or,.88,1.05,.09));d.add(plane(n.length>2?.5:.24,.2,TM(label(n,{w:n.length>2?400:200,h:160,size:n.length>2?90:120,bg:'#d9a53f'})),.5,1.98,.07));d.position.set(x-.5,0,.07);g.add(plane(1,2.15,E('#ffcf8a',.75),x,1.08,.01),box(.12,2.3,.18,or,x-.57,1.15,.05,.03),box(.12,2.3,.18,or,x+.57,1.15,.05,.03),box(1.26,.14,.2,or,x,2.28,.05,.03),d);pt[n]=d}
 const m=murVivant(o.wall[0]);m.position.set(o.face,o.portes.length>1?2.42:2.05,.02);g.add(m);for(const x of o.lampes||[o.face-1.05])g.add(lampe(x,2.75,.08));
 const h=ecran(.62,.31);h.position.set(o.portes.length>1?0:1.02,o.portes.length>1?3.72:2.72,.1);g.add(h);
 return{g,m,pt,h}}
export function douche(){const g=grp();g.add(plane(7,6,TM(rep(tiles('#8fd3e0','#7cc6d6',2,'#e9fbff'),7,6),{roughness:.25}),0,3,-1));const f=plane(7,6,TM(rep(tiles('#ffffff','#5aa9bd'),5,4)),0,0,1.5);f.rotation.x=-Math.PI/2;g.add(f);
 g.add(box(2.5,.95,1.3,M('#ffffff',{roughness:.2}),0,.52,.1,.2),box(2.62,.12,1.42,M('#ffffff',{roughness:.2}),0,.98,.1,.06));for(const x of[-.95,.95])g.add(ball(.13,or,x,.08,.65));
 const p=cyl(.04,.04,2.4,or,.95,2.1,-.9);const b=cyl(.04,.04,.75,or,.62,3.28,-.6);b.rotation.set(Math.PI/2,0,.75);g.add(p,b,cyl(.3,.12,.16,or,.36,3.18,-.3));
 const r=rng(12),mo=grp(),mm=M('#ffffff',{roughness:.9,emissive:'#cfeeff',emissiveIntensity:.25});for(let i=0;i<46;i++)mo.add(ball(.11+r()*.14,mm,(r()-.5)*2,1.02+r()*.22,.05+(r()-.35)*.75));g.add(mo);
 const c=grp();for(let i=0;i<6;i++)c.add(cyl(.1,.12,2.9,i%2?'#ffd53d':'#ff8a5c',-1.28+i*.1-.15,1.9,.55+(i%2)*.06,12));g.add(c);return{g,mo}}
