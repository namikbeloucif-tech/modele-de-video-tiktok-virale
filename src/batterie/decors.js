import {T,M,E,box,cyl,ball,tex,TM,plane,grp,glow,tiles,rep,label,rng} from '../monde.js';
import {dalle} from '../duel/decors.js';
const or=M('#ffc23a',{metalness:.6,roughness:.25}),COL=['#ff2d78','#ffb300','#21d4fd','#7c4dff','#3ddc84'];
export function fete(){const g=grp();g.add(plane(14,6,M('#4a2f8a'),0,3,-3),dalle(14,12,TM(rep(tiles('#6a4a9a','#5a3d88',2,'#432c6c'),6,5),{roughness:.3}),0,2));
 g.add(plane(4.4,.95,TM(label('C’EST LA FÊTE',{w:1024,h:220,size:125,bg:'#4a2f8a',fg:'#ffe03d'}),{emissive:'#ffe03d',emissiveIntensity:.12}),0,4.3,-2.96));
 const bou=ball(.55,M('#dfe6ff',{metalness:.9,roughness:.15,flatShading:true}),0,4.75,-.8);g.add(bou,cyl(.02,.02,1.2,'#999',0,5.6,-.8));
 for(let i=0;i<22;i++){const x=-5+i*.48,y=3.55+Math.sin(i*.9)*.16;g.add(ball(.075,E(COL[i%5],1.6),x,y,-2.8),glow(COL[i%5],.55,x,y,-2.7,.6))}
 const r=rng(31);for(let i=0;i<12;i++){const x=(i%2?1:-1)*(2+r()*1.2),y=3+r()*1.6,b=ball(.27,M(COL[i%5],{roughness:.2}),x,y,-2.3+r()*.8);b.scale.y=1.18;g.add(b,cyl(.008,.008,1.2,'#fff',x,y-.9,b.position.z,5))}
 for(const s of[-1,1]){g.add(box(.9,1.7,.7,'#1c1626',s*3,.85,-2.3,.06));for(const[y,q]of[[.55,.3],[1.2,.2]]){const c=cyl(q,q,.06,'#3a3150',s*3,y,-1.94);c.rotation.x=Math.PI/2;g.add(c)}}
 return{g,bou}}
export function cuisine(){const g=grp();g.add(plane(12,6,M('#a8e0d4'),0,3,-1.6),dalle(12,10,TM(rep(tiles('#fff6e6','#f0a878',2),6,5),{roughness:.35}),0,2),plane(12,1.5,TM(rep(tiles('#ffffff','#e2f4f0',2,'#b8dcd4'),12,1.5)),0,2,-1.58));
 for(let i=-3;i<4;i++){g.add(box(.98,1.12,.7,'#ff8a6a',i,.62,-1.2,.04),box(.8,.88,.04,'#ff9d80',i,.62,-.84,.03),box(.3,.05,.06,or,i,.95,-.8,.02))}g.add(box(7.2,.1,.85,'#fff',0,1.22,-1.17,.03));
 for(const x of[-1.55,1.6])g.add(box(1.5,1,.45,'#ff8a6a',x,3.5,-1.35,.04),box(.68,.84,.04,'#ff9d80',x-.36,3.5,-1.12,.03),box(.68,.84,.04,'#ff9d80',x+.36,3.5,-1.12,.03));
 g.add(plane(1.2,1,E('#26307a',.8),0,3.4,-1.57),box(1.34,.08,.08,'#fff',0,3.92,-1.55,.01),box(1.34,.08,.08,'#fff',0,2.88,-1.55,.01),box(.08,1.1,.08,'#fff',-.63,3.4,-1.55,.01),box(.08,1.1,.08,'#fff',.63,3.4,-1.55,.01),ball(.13,E('#fff3c0',1),.25,3.6,-1.55));
 const r=rng(4);for(let i=0;i<8;i++){const x=-1.7+i*.5;if(Math.abs(x)<.35)continue;g.add(cyl(.085,.06,.2,COL[i%5],x,1.37,-1.05+r()*.2,14))}g.add(box(.62,.1,.62,'#e8c08a',1.35,1.32,-1.1,.01),box(.62,.1,.62,'#e8c08a',1.38,1.42,-1.1,.01));
 g.add(cyl(.02,.02,1.3,'#444',0,5.2,.2),cyl(.12,.34,.26,E('#ffe2a0',.8),0,4.5,.2),glow('#ffc866',2,0,4.35,.3,.4));return{g}}
export const chips=()=>grp(box(.36,.5,.16,'#ffd21f',0,.25,0,.06),box(.37,.16,.165,'#e6295a',0,.27,0,.03));
export const table=()=>{const g=grp(box(3.2,.1,1.1,'#fff',0,.98,0,.05),box(3.24,.4,1.14,'#e6295a',0,.84,0,.03),box(.14,.8,.14,'#8a4a2a',-1.3,.4,0,.02),box(.14,.8,.14,'#8a4a2a',1.3,.4,0,.02));for(const x of[-.95,0,.95])g.add(cyl(.24,.2,.04,'#fff',x,1.05,.2,24),cyl(.15,.15,.03,'#e8c08a',x,1.08,.2,18));const d=ball(.24,M('#b86a2a',{roughness:.35}),.45,1.2,-.2);d.scale.set(1.3,.85,1);g.add(d,cyl(.4,.36,.05,'#dfe3ee',.45,1.05,-.2,24),cyl(.07,.08,.36,'#2f8f5a',-.5,1.2,-.25));return g};
