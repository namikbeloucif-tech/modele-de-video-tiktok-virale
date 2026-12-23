// « Dans cette ville, quand tu mens, ton pantalon tombe. »
import {moteur} from '../moteur.js';
import {T,cl,lerp,ease,out,back,box,ball,cyl,grp,M,E,label,TM,plane} from '../monde.js';
import {perso,cast,figurant,leoHair,POSE} from '../duel/perso.js';
import {rue,chambre,velo} from '../duel/decors.js';
import {habille,chute,remonte} from './tenue.js';
import {bureau,bureauTable,ordi,studio,telephone,pupitre,rouleau} from './decors.js';
const m=await moteur('pantalon'),{L,w,s0,C,plan,pop,sc,pt,key,hemi,BT}=m;
const D={rue:rue(),chambre:chambre(),bureau:bureau(),studio:studio()};for(const k in D)sc.add(D[k].g);
const set=(d,li,sk)=>{for(const k in D)D[k].g.visible=k===d;m.lumiere(li,sk)};
// ---------- distribution ----------
const B=(a,b,c,k,x,y,z,r)=>box(a,b,c,M(k,{roughness:.42}),x,y,z,r);
const cravate=(c='#c8102e')=>()=>[B(.2,.5,.04,'#fff',0,.34,.19,.01),B(.1,.42,.05,c,0,.32,.2,.02),B(.15,.09,.07,c,0,.55,.2,.02)];
const P={
 leo:habille(perso({scale:.92,skin:'#f3b98f',shirt:'#33415e',pants:'#2f55a8',shoes:'#3a2418',semelle:'#1c1210',brow:'#6b3217',grosSourcils:1,hair:leoHair,seed:.3,torse:cravate()}),['#2b3550','#b98a4a','#3f7fd8'],'coeurs'),
 facteur:habille(cast.facteur(),['#26408a'],'pizza'),lopez:habille(cast.lopez(),['#3b2440'],'pois'),paul:habille(cast.paul(),['#5aa3f0'],'canards'),mamie:habille(cast.mamie(),['#5b4a9a'],'bananes'),
 bus:habille(perso({skin:'#e8a878',shirt:'#ff5a7a',pants:'#3a4a7a',shoes:'#fff',seed:.7,hair:()=>[B(.86,.34,.74,'#14100e',0,.76,0,.14),B(.84,.4,.22,'#14100e',0,.5,-.27,.1)]}),['#3a4a7a'],'bananes'),
 cgu:habille(perso({cils:1,skin:'#f6cfb4',shirt:'#ffcb1f',pants:'#43607a',shoes:'#fff',brow:'#b5522a',seed:1.2,hair:()=>[B(.86,.3,.74,'#d8622a',0,.74,-.01,.12),B(.9,.86,.26,'#d8622a',0,.3,-.27,.11),B(.13,.6,.3,'#d8622a',-.42,.4,.05,.06),B(.13,.6,.3,'#d8622a',.42,.4,.05,.06)]}),['#43607a'],'coeurs'),
 jeu:habille(perso({skin:'#8f5a3a',shirt:'#22223a',pants:'#6a6a7c',shoes:'#ffd21f',seed:.4,hair:()=>[B(.86,.3,.74,'#14100e',0,.76,0,.14),B(.94,.08,.2,'#ff2d78',0,.86,.0,.03),B(.14,.34,.3,'#ff2d78',-.45,.42,0,.06),B(.14,.34,.3,'#ff2d78',.45,.42,0,.06)],torse:()=>[B(.4,.1,.03,'#21d4fd',0,.34,.2,.02)]}),['#6a6a7c'],'pizza'),
 chef:habille(perso({cils:1,skin:'#f3c3a0',shirt:'#e6295a',pants:'#2a2438',shoes:'#1a1420',brow:'#3a2418',glasses:'#2a2438',seed:.9,hair:()=>[B(.86,.3,.74,'#5a3218',0,.74,-.01,.12),B(.86,.5,.26,'#5a3218',0,.46,-.27,.11),ball(.24,M('#5a3218',{roughness:.42}),0,1.02,-.16),B(.12,.4,.3,'#5a3218',-.41,.5,.02,.05),B(.12,.4,.3,'#5a3218',.41,.5,.02,.05)],torse:()=>[B(.22,.42,.03,'#fff',0,.4,.19,.01),B(.24,.15,.03,'#fff',.16,.2,.21,.01)]}),['#2a2438'],'canards'),
 paulo:habille(perso({skin:'#f0c3a2',shirt:'#3ddc84',pants:'#7a5a3a',shoes:'#222',seed:.55,brow:'#c9973a',hair:()=>[B(.86,.26,.74,'#e0b04a',0,.74,0,.12),B(.6,.2,.4,'#e0b04a',.08,.9,.12,.08),B(.84,.4,.22,'#e0b04a',0,.5,-.27,.1)]}),['#7a5a3a'],'pois'),gerard:cast.gerard()};
const MOT=['pois','coeurs','pizza','bananes','canards'],CP=['#3a3f58','#6b4a2a','#2f55a8','#4a4a58'];
const PU=[...Array(8)].map((_,i)=>habille(figurant(i+1),[CP[i%4]],MOT[i%5]));const TOUS=[...Object.values(P),...PU];for(const p of TOUS)sc.add(p.g);
// ---------- accessoires ----------
const TEL=telephone(),PUP=pupitre(),ROU=rouleau(),TB=bureauTable(1.7),OR=ordi(),VE=velo(),CEINT=grp(B(.74,.1,.52,'#5a3218',0,0,0,.03),box(.17,.14,.05,M('#ffc93a',{metalness:.7,roughness:.25}),0,0,.27,.02));
const manette=grp(B(.36,.13,.17,'#f4f4f8',0,0,0,.06),ball(.035,'#ff2d55',.1,.06,.03),ball(.035,'#21d4fd',-.1,.06,.03));
const plateau=grp(B(.8,.05,.5,'#8a4a2a',0,0,0,.02));for(let i=0;i<6;i++){const c=cyl(.085,.06,.18,'#fff',-.27+(i%3)*.27,.11,i<3?-.11:.12,14);plateau.add(c,cyl(.075,.075,.01,'#4a2814',c.position.x,.2,c.position.z,14))}
const badge=grp(B(.5,.24,.03,'#ffe03d',0,0,0,.03),plane(.46,.2,TM(label('STAGIAIRE',{w:512,h:220,size:86,bg:'#ffe03d',fg:'#22203a'})),0,0,.018));
const echarpe=grp(B(.14,.86,.05,'#2058e0',0,0,0,.02),B(.05,.86,.055,'#fff',0,0,0,.01),B(.05,.86,.056,'#e6295a',.05,0,0,.01));
const PROPS=[TEL,PUP,ROU,TB,OR,VE,CEINT,manette,plateau,badge,echarpe];for(const o of PROPS)sc.add(o);
const EQ=[-1,1].map(s=>{const t=bureauTable(1.5),o=ordi(s>0?'#3ddc84':'#ff8a3d'),g=grp(t,o);o.position.set(0,.91,0);sc.add(g);return g});PROPS.push(...EQ);
// ---------- outils ----------
const Tn=m.T;
const on=(k,x=0,y=0,z=0,ry=0)=>{const p=typeof k==='string'?P[k]:k;p.g.visible=true;p.g.position.set(x,y,z);p.g.rotation.y=ry;return p};
const tient=(o,p,x,y,z,rx=0,rz=0,ry=0)=>{o.visible=true;p.draw();p.g.updateMatrixWorld(true);o.position.copy(p.dos.localToWorld(new T.Vector3(x,y,z)));o.quaternion.copy(p.dos.getWorldQuaternion(new T.Quaternion())).multiply(new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)))};
const parle=(p,id,k=.6)=>{const l=L[id];if(Tn()>=l.start&&Tn()<l.voice_end-.05)p.f.talk=k*Math.abs(Math.sin(Tn()*13))};
const honte=(p,t)=>{p.f.wide=1;p.f.mouth=-.3;p.f.blush=1;p.P.L=[-.13,-.1,.38];p.P.R=[.13,-.1,.38];p.P.hr=[0,0,0];p.P.l=[-.17,0,.03];p.P.r=[.17,0,.03];p.P.h=[0,-.05-.03*Math.exp(-t*4)*Math.cos(t*30),0];p.f.gx=t>.55?Math.sin(t*6)*.7:0;p.f.gy=t<.55?.9:0;p.P.n[0]=t<.5?.25:0};
const tel=(p)=>{p.P.R=[.46,.72,.16];tient(TEL,p,.47,.8,.12,0,-.2,1.2)};
const tremble=(t,k=.09)=>m.secoue(k*Math.exp(-6*Math.max(0,t))*(t>0));
const stamp=(txt,t,y=290,c='#ff4a5a',sz=150)=>{pop(txt,t,540,y,-.07,sz,c,1.2)};
const ZOOM=(t,a,b)=>t<0?a:lerp(a,b,out(t/.18));
const nuit=()=>{set('chambre','intnuit','nuit');pt.intensity=8+Math.sin(Tn()*17)*2;pt.color.set('#4fd0ff');pt.position.set(0,1.4,3)};
// ---------- 1. la règle ----------
plan(0,t=>{set('rue','jour');const u=t-(w('regle',-1)-.02);const a=on('facteur',0,0,1.5,.12);
 const GR=[['lopez',-1.35,.35,.3],['paul',1.35,.3,-.3],['mamie',-2.05,-.8,.4],[PU[0],2.05,-.8,-.4],[PU[1],-.75,-1.2,.1],[PU[2],.8,-1.25,-.1]];
 GR.forEach(([k,x,z,r],i)=>{const p=on(k,x,0,z,r),v=u-.1-i*.075;p.idle(t);p.f.talk=v<0?.45*Math.abs(Math.sin(t*12+i)):0;p.P.R=[.4,.35+.12*Math.sin(t*7+i),.35];if(v>0)honte(p,v);p.pant[0]=chute(v)});
 if(u<0){a.idle(t,1.5);a.f.happy=t<.9?1:0;a.f.mouth=1;a.f.talk=.5*Math.abs(Math.sin(t*12));a.f.gx=t>.9?-.8:0;a.P.L=[-.62,.45+.1*Math.sin(t*8),.3];a.P.R=[.62,.45-.1*Math.sin(t*8),.3];a.P.h[1]-=.02}else{honte(a,u);a.pant[0]=chute(u)}
 const k=ease(t/2);C([.5,1.0,5.2],[0,1.3,4.7],[0,1.35,1],[0,1.35,1],k,42);if(u>0){const q=out(u/.35);C([0,1.3,4.7],[0,1.5,7.4],[0,1.35,1],[0,1.2,.3],q,42)}tremble(u);stamp('OUPS !',u,330,'#ffe03d',180)});
// ---------- 2. « j'arrive » ----------
plan(s0('bus'),t=>{set('studio','jour');const p=on('bus',-.1,.62,-.35,.1);p.P={...POSE(),h:[0,-.3,0],hr:[-1.2,0,0],s:[.35,0,0],n:[.45,0,0],l:[-.17,.02,.75],r:[.17,.1,.75],L:[-.5,.5,-.05]};p.f.eye=.55;p.f.mouth=.8;parle(p,'bus');tel(p);p.f.gx=.4;C([.5,1.9,6.4],[.2,1.75,5.4],[0,1.05,-.2],[0,1.1,-.2],ease(t/1.8),42);pop('« J’SUIS DANS LE BUS »',t-.35,540,320,-.04,76,'#5ce1ff',2)});
const tombe=(id,k,sc_,x,z,ry,extra)=>plan(s0(id)-.06,t=>{sc_();const p=on(k,x,0,z,ry);extra&&extra(p,t);honte(p,t);p.pant[0]=chute(t-.03);C([0,1.35,ZOOM(t,5.4,4.6)],[0,1.3,4.4],[0,1.1,z],[0,1.05,z],t,42);tremble(t-.25);stamp(k==='lopez'||k==='cgu'?'MENTEUSE !':'MENTEUR !',t-.28)});
tombe('bus2','bus',()=>set('studio','jour'),0,.9,0,p=>{TEL.visible=true;TEL.position.set(.62,.03,1.3);TEL.rotation.set(-1.57,0,.5)});
// ---------- l'ex ----------
plan(s0('ex'),t=>{nuit();pt.position.set(.3,1.7,2.2);pt.intensity=5;const p=on('lopez',0,0,.8,.05);p.idle(t);p.P.R=[.14,.5,.42];tient(TEL,p,.12,.6,.5,0,0,3.1);p.f.gy=t%1.2<.75?.5:0;p.f.gx=t%1.2<.75?0:.9;p.f.mouth=.5;parle(p,'ex');p.P.L=[-.5,.35+.1*Math.sin(t*9),.3];C([.4,1.6,4.6],[0,1.6,3.8],[0,1.4,0],[0,1.45,0],ease(t/2.2),42);pop('VU 47 FOIS',t-1,540,320,-.04,125,'#5ce1ff',1.7)});
tombe('ex2','lopez',nuit,0,.9,0,p=>{TEL.visible=true;TEL.position.set(.6,.03,1.3);TEL.rotation.set(-1.57,0,.5)});
// ---------- l'argent ----------
plan(s0('remb'),t=>{set('rue','jour');const p=on('paulo',-.62,0,.6,.35),q=on('facteur',.72,0,.4,-.45);p.idle(t);q.idle(t);p.f.mouth=1;p.f.happy=t>.7?1:0;p.f.gx=.6;parle(p,'remb');p.P.R=[.14,.4,.4];p.P.L=[-.6,.4,.25];q.f.eye=.5;q.f.mouth=-.4;q.f.gx=-.6;q.P.L=[-.12,.34,.42];q.P.R=[.12,.28,.44];C([.3,1.6,6.4],[0,1.55,5.8],[0,1.35,0],[0,1.35,0],ease(t/1.7),42);pop('« DEMAIN » DEPUIS 2023',t-.6,540,320,-.03,74,'#5ce1ff',1.6)});
tombe('remb2','paulo',()=>set('rue','jour'),0,.9,0);
// ---------- 3. les conditions d'utilisation ----------
plan(s0('cgu'),t=>{set('rue','jour');const p=on('cgu',.25,0,.6,-.15);p.idle(t);p.f.happy=t<1.2?1:0;p.f.mouth=1;p.f.gx=.7;parle(p,'cgu');p.P.L=[-.32,.55,.5];p.P.R=[.4,.35+.1*Math.sin(t*7),.4];tient(TEL,p,-.33,.68,.56,-.2);const u=ease((t-.3)/.8);ROU.visible=true;ROU.position.set(-.62,2.5,.75);ROU.scale.set(1,.98*Math.max(.02,u),1);C([.1,1.7,6.2],[0,1.55,5.6],[0,1.35,0],[-.05,1.25,0],t/2.4,42);pop('PAGE 1 / 214',t-1,540,320,.03,92,'#5ce1ff',1.6)});
tombe('cgu2','cgu',()=>{set('rue','jour');ROU.visible=true;ROU.position.set(-1.1,2.5,.2);ROU.scale.set(1,.98,1)},0,.9,0);
// ---------- 4. une dernière partie ----------
plan(s0('jeu'),t=>{nuit();const p=on('jeu',0,0,.7,0);p.P.h[1]=-.1+.02*Math.sin(t*9);p.P.s=[.18,0,.08*Math.sin(t*5)];p.P.n=[-.05,0,.1*Math.sin(t*4)];p.P.L=[-.16,.12,.44];p.P.R=[.16,.12,.44];p.P.l=[-.26,0,.05];p.P.r=[.26,0,0];p.f.wide=.6;p.f.dents=t<.5?1:0;p.f.gy=.1;parle(p,'jeu');tient(manette,p,0,.14,.52,.5);C([-.4,1.4,5.2],[0,1.5,4.5],[0,1.3,0],[0,1.3,0],ease(t/2),42);pop('04:12',t-.2,540,380,0,190,'#ff4a5a',2.4)});
tombe('jeu2','jeu',nuit,0,.9,0,p=>{manette.visible=true;manette.position.set(.65,.08,1.3);manette.rotation.set(0,.6,0)});
// ---------- 5. le maire ----------
plan(s0('maire'),t=>{set('rue','jour');const g=on('gerard',0,.0,.0,0);g.jambe=1;g.idle(t);g.bonus.forEach(q=>q.visible=true);g.f.haut=Math.max(0,Math.sin(t*8))*.8;const c=w('maire',-3)-s0('maire');g.f.bec=t<c?Math.abs(Math.sin(t*12)):0;g.f.eye=.75;g.P.L=[-.6,.5+.12*Math.sin(t*9),.25];g.P.R=[.6,.5-.12*Math.sin(t*9),.25];tient(echarpe,g,.02,.24,.29,0,.75);PUP.visible=true;const u=t-c;PUP.position.set(u>0?-out(u/.4)*2.2:0,u>0?Math.sin(cl(u/.4)*3.1)*.3:0,.75);PUP.rotation.z=u>0?out(u/.4)*.5:0;
 if(u>0){g.P.L=[-.4,.08,.14];g.P.R=[.4,.08,.14];g.P.hr[2]=Math.sin(t*8)*.12;g.f.brow=.6}
 [[0,-1.55,-.6,.4],[3,1.55,-.6,-.4],[4,-.95,-1.6,.2],[5,1,-1.6,-.2]].forEach(([i,x,z,r])=>{const p=on(PU[i],x,0,z,r);p.idle(t,1.5);p.f.happy=1;p.f.mouth=1;p.P.L=[-.08-.1*Math.abs(Math.sin(t*12)),.45,.42];p.P.R=[.08+.1*Math.abs(Math.sin(t*12)),.45,.42]});
 if(u<0)C([0,1.5,4.2],[0,1.5,3.8],[0,1.3,0],[0,1.3,0],t/c,42);else C([0,1.5,3.8],[0,.95,5.2],[0,1.3,0],[0,1.0,0],out(u/.4),42);pop('COIN.',t-L.maire.voice_end+s0('maire')-.05,540,420,-.05,170,'#ffe03d',.7)});
// ---------- 6. Léo se prépare ----------
plan(s0('moi'),t=>{set('chambre','int','jour');const c=w('moi',5)-s0('moi');const p=on('leo',0,0,1,0);p.idle(t);parle(p,'moi',.45);if(t<c){p.P.R=[.12,.42,.4];p.f.mouth=1;C([0,1.55,4.4],[0,1.55,3.9],[0,1.4,0],[0,1.4,0],t/c,42)}else{p.P.L=[-.05,.5,.36];p.P.R=[.07,.56,.36];p.P.n[2]=.08*Math.sin(t*10);p.f.brow=-.7;p.f.mouth=-.3;p.f.gx=.3;C([-.5,1.6,3.8],[.1,1.6,3.3],[0,1.5,0],[0,1.5,0],ease((t-c)/2),42)}pop('22 ANS',t-(w('moi',3)-s0('moi')),540,320,-.05,130,'#ffe03d',1)});
plan(s0('trois'),t=>{set('chambre','int','jour');const c=w('trois',-1)-s0('trois'),n=w('trois',3)-s0('trois');const p=on('leo',0,0,1,0);p.idle(t,.6);p.P.L=[-.62,.08,.1];p.P.R=[.62,.08,.1];p.P.l=[-.27,0,0];p.P.r=[.27,0,0];p.f.brow=.5;p.f.mouth=.3;
 // les trois pantalons montent l'un après l'autre
 [2,1,0].forEach((i,k)=>p.pant[i]=remonte(t-n*(k/3)-.02,.22));p.P.h[1]+=.05*Math.max(0,Math.sin(cl((t%(n/3))/.25)*3.1))*(t<n);
 if(t>c-.1){p.f.mouth=1;p.f.happy=1;tient(CEINT,p,0,.02,0);CEINT.position.y+=.35*(1-out((t-c+.1)/.15));p.P.s=[-.12,0,0];p.P.L=[-.5,.02,.14];p.P.R=[.5,.02,.14]}
 C([0,1.0,5],[0,1.15,4.4],[0,.95,0],[0,1.1,0],ease(t/2.5),42);const q=Math.min(3,1+Math.floor(t/(n/3)));if(t<c)pop('x'+q,t%(n/3)+(q===3&&t>=n?n/3:0)+.12,820,560,.1,190,'#ffe03d',9);pop('SÉCURITÉ MAX',t-c-.05,540,320,-.05,118,'#7dffb0',1.4)});
// ---------- 7. l'entretien ----------
const entretien=(li='jour')=>{set('bureau',li);key.userData.o=[-3,8,7]};
const duo=(t)=>{entretien();TB.visible=OR.visible=true;TB.position.set(1.05,0,-.35);TB.rotation.y=-.35;OR.position.set(1.38,.91,-.45);OR.rotation.y=2.6;const c=on('chef',.98,.0,-1.1,-.4);c.idle(t);c.P.L=[-.16,.2,.44];c.P.R=[.16,.2,.44];const l=on('leo',-.8,0,.35,.3);l.idle(t);return[l,c]};
const question=(id,z=0)=>plan(s0(id),t=>{const[l,c]=duo(t);parle(c,id);c.f.brow=.5;c.f.mouth=.5;c.f.gx=-.4;c.P.R=[.3,.4+.05*Math.sin(t*9),.45];l.g.visible=false;C([.2,1.65,3.2-z],[.35,1.65,2.9-z],[.9,1.5,-1],[.9,1.5,-1],ease(t/1.4),42)});
question('q1');question('q2',.15);question('q3',.35);
const reponse=(id,n)=>plan(s0(id),t=>{const u=t-(L[id].voice_end-s0(id));const[l,c]=duo(t);for(let i=0;i<n-1;i++)l.pant[i]=1;l.f.gx=.5;
 if(u<0){parle(l,id);l.f.mouth=.9;l.f.eye=n<3?.75:1;l.f.happy=n===2?1:0;l.f.brow=n===3?-.8:.4;l.P.R=n===3?[.14,.42,.4]:[.45,.3,.35];if(n===3)l.P.n=[-.15,0,.1];c.f.gx=-.6;if(n===1){tient(CEINT,l,0,.02,0)}C([-.4,1.55,4.2],[-.45,1.5,3.8],[-.5,1.4,0],[-.55,1.35,0],ease(t/1.6),42)}
 else{honte(l,u);l.pant[n-1]=chute(u);c.f.wide=1;c.f.gy=.8;c.f.gx=-.6;c.f.mouth=-.1;if(n===1){CEINT.visible=true;CEINT.position.set(-.8-u*2.2,.75+u*3.4-u*u*4.4,.6+u*1.3);CEINT.rotation.set(u*9,u*5,u*7)}C([0,1.4,5.2],[-.1,1.35,4.9],[-.05,1.15,0],[-.1,1.1,0],out(u/.2),42);tremble(u-.2,.05+.04*n);stamp(['PANTALON 1','PANTALON 2','PLUS RIEN !'][n-1],u-.12,290,['#ffe03d','#ff9a3d','#ff4a5a'][n-1],n===3?170:130)}});
reponse('r1',1);reponse('r2',2);reponse('r3',3);
plan(s0('silence'),t=>{const[l,c]=duo(t);l.pant.fill(1);honte(l,t+1);c.idle(t,.2);c.f.eye=t%.9<.1?.05:.7;c.f.mouth=0;c.f.gx=-.7;c.f.gy=.3;l.f.gx=Math.sin(t*3)>0?.9:-.9;C([0,1.4,5.6],[0,1.4,5.3],[-.05,1.15,0],[-.05,1.15,0],t/1.5,42);pop('…',t-.2,540,420,0,220,'#fff',2)});
// ---------- 8. la vérité ----------
plan(s0('verite'),t=>{const c=w('verite',5)-s0('verite');const[l]=duo(t);l.pant.fill(1);l.P.L=[-.13,-.1,.38];l.P.R=[.13,-.1,.38];l.P.l=[-.17,0,.03];l.P.r=[.17,0,.03];l.f.brow=-1;l.f.mouth=-.5;parle(l,'verite',.4);l.f.gy=t<c?.6:0;l.f.blush=.7;l.P.n=[t<c?.22:0,0,0];l.f.gx=.5;C([-.5,1.5,4],[-.6,1.55,3],[-.7,1.3,0],[-.75,1.45,0],ease(t/3),42);pop('4,00 €',t-(w('verite',7)-s0('verite')),540,320,-.03,200,'#ff4a5a',1.25);pop('PÂTES ×21',t-(w('verite',-4)-s0('verite')),540,320,.03,150,'#ffe03d',1.6)});
plan(s0('remonte'),t=>{const c=w('remonte',-1)-s0('remonte')-.35;const[l,h]=duo(t);[2,1,0].forEach((i,k)=>l.pant[i]=remonte(t-c-k*.24,.28));const u=t-c;l.f.wide=1;l.f.mouth=u>0?1:0;l.f.gy=u<.9?.8:0;l.P.L=[-.55,.25*cl(u*3),.2];l.P.R=[.55,.25*cl(u*3),.2];l.P.l=[-.2,0,0];l.P.r=[.2,0,0];l.P.h[1]=u>0?.04*Math.abs(Math.sin(u*13)):0;if(u>.95){l.f.wide=0;l.f.happy=1;l.P.L=[-.5,.02,.14];l.P.R=[.5,.02,.14]}pt.color.set('#ffe28a');pt.intensity=16*cl(u*3);pt.position.set(-.8,2.8,1.8);h.f.wide=.7;h.f.mouth=.4;h.f.gx=-.6;C([-.3,.9,5],[-.35,1.2,4.5],[-.4,1.0,0],[-.4,1.15,0],ease(t/2),42);pop('VRAI !',u-.55,540,320,-.05,170,'#7dffb0',1.1)});
// ---------- 9. la recruteuse ment aussi ----------
plan(s0('famille'),t=>{entretien();const u=t-(L.famille.voice_end-s0('famille'))-.12;const c=on('chef',.35,0,.6,-.1),l=on('leo',-1.05,0,-.25,.5);l.idle(t);l.f.gx=.8;c.idle(t);parle(c,'famille');if(u<0){c.f.happy=t<1.1?1:0;c.f.mouth=1;c.P.L=[-.62,.42+.05*Math.sin(t*6),.3];c.P.R=[.62,.42-.05*Math.sin(t*6),.3];C([.2,1.65,4.2],[.25,1.6,3.6],[.1,1.45,.4],[.2,1.45,.4],ease(t/2.2),42)}else{honte(c,u);c.pant[0]=chute(u);l.f.wide=u>.2?1:0;l.f.gy=.7;l.f.mouth=u>.6?.9:0;C([.1,1.35,5],[0,1.3,4.7],[0,1.15,.3],[-.05,1.1,.3],out(u/.2),42);tremble(u-.2,.14);stamp('OH NON.',u-.3,290,'#ffe03d',170)}});
plan(s0('aussi'),t=>{entretien();const l=on('leo',0,0,.8,.15);l.idle(t);l.f.wide=1;l.f.gx=.7;l.f.mouth=t>.6?.9:.1;const v=t-(w('aussi',1)-s0('aussi'));if(v>0)l.f.gx=0;C([0,1.6,3.6],[0,1.6,3],[0,1.45,0],[0,1.5,0],v>0?out(v/.15):0,42)});
plan(s0('salaire'),t=>{entretien();const u=t-(L.salaire.voice_end-s0('salaire'))+.12;const c=on('chef',.0,0,1.2,0);parle(c,'salaire');c.pant[0]=1;honte(c,t+1);c.f.talk=u<0?.6*Math.abs(Math.sin(t*13)):0;c.f.gx=0;c.f.dents=u>0?1:0;EQ.forEach((g,i)=>{g.visible=true;g.position.set(i?1.75:-1.75,0,-.9);g.rotation.y=i?-.3:.3});
 [[-1.25,.1],[1.25,.1],[-1.95,-1.8],[1.95,-1.8],[-.7,-1.7],[.75,-1.75],[-.1,-2.4]].forEach(([x,z],i)=>{const p=on(PU[i],x,0,z,-x*.22),v=u-.1-i*.09;p.idle(t);p.f.gx=-Math.sign(x)*.6;if(v>0)honte(p,v);p.pant[0]=chute(v)});C([0,1.6,4.6],[0,1.55,4.6],[0,1.4,0],[0,1.4,0],t,42);if(u>-.1)C([0,1.6,4.6],[0,1.75,6.7],[0,1.4,0],[0,1.2,0],out((u+.1)/.4),42);tremble(u-.3,.12);stamp('TOUT L’ÉTAGE !',u-.2,330,'#ff4a5a',130)});
// ---------- 10. embauché ----------
plan(s0('stage'),t=>{entretien();const a=w('stage',3)-s0('stage')-.05,b=w('stage',5)-s0('stage')-.05;const p=on('leo',0,0,.8,0);p.idle(t,.6);if(t<a){p.f.happy=1;p.f.mouth=1;p.P.L=[-.6,1.02,.05];p.P.R=[.6,1.02,.05];p.P.h[1]=.1*Math.abs(Math.sin(t*10));p.P.l[1]=p.P.r[1]=p.P.h[1];m.confettis(t+.8,3.8,.4,4)}else{p.P.L=[-.3,.12,.42];p.P.R=[.3,.12,.42];p.f.mouth=t<b?.1:-.4;p.f.eye=t<b?1:.55;p.f.wide=t<b?.5:0;tient(plateau,p,0,.16,.62);tient(badge,p,0,.42,.235);if(t>b)m.confettis(2.6+t*.3,3,.4,4)}C([0,1.5,4.6],[0,1.5,3.7],[0,1.3,0],[0,1.4,0],t<a?0:t<b?.5:1,42);pop('EMBAUCHÉ !',t-.1,540,320,-.05,140,'#7dffb0',a-.1);pop('EN STAGE',t-a,540,320,.04,140,'#ffe03d',b-a);pop('0,00 €',t-b,540,320,-.03,190,'#ff4a5a',1.3)});
// ---------- 11. maman ----------
const soir=()=>{set('rue','soir','soir')};
plan(s0('appel'),t=>{soir();const p=on('leo',0,0,.6,.15);p.marche(t,.5);p.f.eye=.6;p.f.mouth=-.2;p.f.gy=t>.8?.8:.2;p.P.n=[.15,0,0];if(t>.7){p.P.R=[.2,.4,.45];tient(TEL,p,.2,.5,.52,0,0,3.1)}C([-.6,1.5,6.2],[.2,1.5,5.4],[0,1.2,0],[0,1.25,0],ease(t/1.6),42)});
plan(s0('mere'),t=>{soir();const p=on('leo',0,0,.9,.1);p.idle(t);p.f.eye=.8;p.f.gx=.6;p.f.mouth=t>.5?.6:0;tel(p);C([.6,1.5,4.6],[.2,1.55,4],[0,1.35,0],[0,1.4,0],ease(t/2),42);pop('MAMAN ❤',t-.05,540,320,0,130,'#ff9ad0',2)});
plan(s0('oui'),t=>{soir();const v=L.oui.voice_end-s0('oui'),u=t-v-.3;const p=on('leo',0,0,.9,.1);p.idle(t,.5);parle(p,'oui',.4);tel(p);p.f.mouth=t<v?.8:.1;p.f.brow=t<v?-.3:-.9;const g=on('gerard',.95,0,.75,-.35);g.idle(t);g.bonus.forEach(q=>q.visible=true);g.f.gx=-.7;
 if(u<0)C([0,1.55,3.6],[0,1.55,2.9],[0,1.45,0],[0,1.5,0],ease(t/1.7),42);else{[0,1,2].forEach(i=>p.pant[i]=chute(u-i*.24,.24));p.f.mouth=-.5;p.f.gy=u>.7?.0:.6;p.f.tear=u>.55?(u*.7)%1+.01:0;C([0,1.4,5.1],[0,1.35,4.8],[.12,1.1,0],[.15,1.1,0],u,42);tremble(u-.7,.05)}});
plan(s0('fin'),t=>{soir();const v=L.fin.voice_end-s0('fin');const p=on('leo',-.42,0,.8,.12);p.idle(t);p.pant.fill(1);p.f.mouth=.5;parle(p,'fin',.5);p.f.brow=.3;p.P.R=t<v?[.1,.38,.55]:[.52,-.05,.1];const g=on('gerard',.62,0,.95,-.12);g.jambe=1;g.idle(t);g.bonus.forEach(q=>q.visible=true);g.f.haut=Math.max(0,Math.sin(t*9))*.9;g.P.L=[-.4,.08,.14];g.P.R=[.4,.08,.14];C([.1,1.45,5.2],[.1,1.45,4.6],[.08,1.12,0],[.08,1.15,0],ease(t/2),42);if(t>v+.1&&t<v+.45)g.f.bec=1;pop('SOIS HONNÊTE…',t-.5,540,390,-.04,115,'#ffe03d',3)});
m.lancer(()=>{for(const p of TOUS)p.rest();for(const o of PROPS){o.visible=false;o.rotation.set(0,0,0);o.scale.setScalar(1)}},()=>{for(const p of TOUS)if(p.g.visible)p.draw()});
