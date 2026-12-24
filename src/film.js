import {T,cl,lerp,ease,out,back,cast,baguette,rat,glow,tex,box,ball,E as Em,M,grp,rng} from './monde.js';
import {rigolo,cuisine,courrier,chambre,couloir,douche,hall,dixieme,cabine,immeuble,escalier,salon,cave,ciel,FH} from './decors.js';
const EP=new URLSearchParams(location.search).get('ep')||'ep01';
const W=1080,H=1920,TL=await(await fetch(`episodes/${EP}/timeline.json`)).json();
await Promise.all([700,800].map(async w=>{const f=new FontFace('Poppins',`url(fonts/poppins-latin-${w}-normal.woff2)`,{weight:String(w)});document.fonts.add(await f.load())}));
const S=+(new URLSearchParams(location.search).get('s')||1);
const R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(W*S,H*S,false);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.toneMapping=T.ACESFilmicToneMapping;
const sc=new T.Scene(),cam=new T.PerspectiveCamera(40,W/H,.1,120);
const hemi=new T.HemisphereLight('#fff','#887','1'),key=new T.DirectionalLight('#fff',2),pt=new T.PointLight('#ffb866',0,12,1.6);key.castShadow=true;key.shadow.mapSize.set(1024,1024);key.shadow.bias=-.0006;key.shadow.normalBias=.03;sc.add(hemi,key,key.target,pt);
const sky=(a,b,c,st)=>tex(256,512,g=>{const q=g.createLinearGradient(0,0,0,512);q.addColorStop(0,a);q.addColorStop(.6,b);q.addColorStop(1,c);g.fillStyle=q;g.fillRect(0,0,256,512);if(st){const r=rng(3);g.fillStyle='#fff';for(let i=0;i<110;i++){g.globalAlpha=.3+r()*.7;g.fillRect(r()*256,r()*340,1.4,1.4)}}});
const SK={jour:sky('#2f7fe0','#7cc4f5','#ffe3b0'),soir:sky('#3b2a7a','#d9628a','#ffc27a'),nuit:sky('#0a0d30','#2a2a6a','#7a4a8a',1),rose:sky('#5a7fe8','#ff9ac0','#ffe0a8')};
const D={hall:hall(),dix:dixieme(),cabine:cabine(),imm:immeuble(),esc:escalier(),salon:salon(),cave:cave(),ciel:ciel(),couloir:couloir({wall:['#d97a5a','#cf6f50','#ffd98a'],face:0,portes:[[-1.95,'1'],[1.95,'2']]}),odette:couloir({wall:['#6a4fa0','#5f4694','#ffd27a'],face:-.62,portes:[[1.02,'ODETTE']]}),douche:douche(),courrier:courrier(),chambre:chambre(),rigolo:rigolo(),cuisine:cuisine(),sami:couloir({wall:['#e9b04a','#e2a63e','#fff3c8'],face:0,portes:[[0,'SAMI']],lampes:[-1.05]})};
for(const k in D)sc.add(D[k].g);
const P={};for(const k in cast){P[k]=cast[k]();sc.add(P[k].g)}
const pain=baguette(),pain2=baguette(),lun=grp(box(.3,.2,.05,'#0c0c12',-.17,.38,.345,.05),box(.3,.2,.05,'#0c0c12',.17,.38,.345,.05),box(.74,.04,.05,'#0c0c12',0,.44,.345,.01));P.leo.head.add(lun);
const cartes=grp();for(let i=0;i<5;i++){const c=box(.2,.28,.012,['#fff','#7cc4f5','#ff9ac0','#ffe08a','#9fe0a8'][i],(i-2)*.09,0,i*.012,.01);c.rotation.z=-(i-2)*.2;cartes.add(c)}sc.add(cartes);
const cad=grp();[['#3f9fd9','#ffd53d'],['#43b06a','#ff5a7a'],['#ffd53d','#c23348']].forEach(([a,b],i)=>{const s=.5-i*.08,y=[.25,.71,1.09][i];cad.add(box(s,s*.9,s,a,0,y,0,.03),box(s*.2,s*.91,s+.01,b,0,y,0,.01),box(s+.01,s*.91,s*.2,b,0,y,0,.01))});cad.add(ball(.07,'#c23348',-.06,1.3,0),ball(.07,'#c23348',.06,1.3,0));sc.add(cad);
const rats=[0,1,2].map(()=>{const r=rat();sc.add(r);return r});
const megaphone=(()=>{const c=new T.Mesh(new T.ConeGeometry(.24,.5,20,1,true),M('#e8362f',{side:2}));c.rotation.x=-Math.PI/2;return grp(c)})();sc.add(megaphone);sc.add(pain,pain2);
// particules
const PS=[...Array(46)].map((_,i)=>{const r=rng(100+i*7);const s=glow(['#ffd53d','#ff8ac0','#8ae6ff'][i%3],.16,0,0,0,1);s.r=[r(),r(),r(),r()];sc.add(s);return s});
function burst(t,x,y,z,k=1){PS.forEach(p=>{p.visible=t>0&&t<1.6;const[a,b,c,d]=p.r;const v=(1-Math.exp(-3*t))*k;p.position.set(x+(a-.5)*3.2*v,y+(b-.3)*2.6*v-t*t*.5,z+(c-.2)*1.5*v);p.material.opacity=cl(1.5-t);p.scale.setScalar(.1+.16*d)})}
const snow=t=>PS.forEach((p,i)=>{p.visible=true;const[a,b,c,d]=p.r;p.position.set((a-.5)*3,((b*3.6+t*(.1+.2*d))%3.6),(c-.5)*1.6);p.material.opacity=.45;p.scale.setScalar(.05+.05*d)});
// ---------- 2D ----------
const cv=document.createElement('canvas');cv.width=W*S;cv.height=H*S;document.body.append(cv);const g=cv.getContext('2d');
let ov=[];const pill=(txt,t,c='#ffd53d',y=300)=>ov.push(()=>{if(t<0)return;const k=back(t/.28);g.save();g.translate(W/2,y);g.scale(k,k);g.font='800 62px Poppins';const w=g.measureText(txt).width+90;g.fillStyle='rgba(14,10,26,.9)';g.beginPath();g.roundRect(-w/2,-56,w,112,56);g.fill();g.strokeStyle=c;g.lineWidth=7;g.stroke();g.fillStyle=c;g.textAlign='center';g.textBaseline='middle';g.fillText(txt,0,5);g.restore()});
const pop=(txt,t,x,y,rot=0,sz=110,c='#fff',life=1.1)=>ov.push(()=>{if(y>1300&&y<1500)y=1200;if(t<0||t>life)return;const k=back(t/.22);g.save();g.translate(x,y);g.rotate(rot);g.scale(k,k);g.globalAlpha=cl((life-t)/.2);g.font=`800 ${sz}px Poppins`;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=sz*.24;g.strokeStyle='#170d22';g.strokeText(txt,0,0);g.fillStyle=c;g.fillText(txt,0,0);g.restore()});
const bulle=(txt,t,x,y,c='#fff')=>ov.push(()=>{if(t<0)return;const k=back(t/.25);g.save();g.translate(x,y);g.scale(k,k);g.font='800 50px Poppins';const L=txt.split('\n'),w=Math.max(...L.map(l=>g.measureText(l).width))+80,h=L.length*62+56;g.fillStyle=c;g.beginPath();g.roundRect(-w/2,-h/2,w,h,46);g.moveTo(-24,h/2-4);g.lineTo(6,h/2+50);g.lineTo(44,h/2-4);g.fill();g.fillStyle='#1a1226';g.textAlign='center';g.textBaseline='middle';L.forEach((l,i)=>g.fillText(l,0,(i-(L.length-1)/2)*62+4));g.restore()});
const flash=(a,c='#fff')=>ov.push(()=>{if(a>0){g.globalAlpha=a;g.fillStyle=c;g.fillRect(0,0,W,H);g.globalAlpha=1}});
// ---------- plans ----------
const L={};TL.forEach(l=>L[l.id]=l);const w=(id,i)=>L[id].words.at(i)[1],s0=id=>L[id].start,e0=id=>L[id].end;
const LI={cab:['#fff0dc','#7a4050',1.25,'#ffe2b8',2,[1.6,5,4.5]],hall:['#eaf6ff','#8a6a50',1.25,'#ffe6bf',2.1,[2.5,6,6]],jour:['#cfe6ff','#c9a27a',1.3,'#fff0cf',2.7,[-6,14,10]],nuit:['#8f97ff','#4a3560',1.1,'#b9b4ff',1.3,[-6,16,12]],soir:['#ffc9d8','#7a4a6a',1.2,'#ffb27a',2.2,[-8,14,12]],salon:['#ffe2c0','#7a4a3a',1.05,'#ffd09a',1.8,[-2.5,5,5]],cave:['#8f94d9','#3a3048',1.15,'#ffd9a0',1.3,[.6,5,2.5]],froid:['#b4bcff','#54406a',.95,'#ffdcc8',1.35,[1.6,5,4.5]],or:['#ffe6b0','#8a4a30',1.35,'#ffc45a',2.8,[1.6,5,4.5]],ciel:['#fff','#ffb0c8',1.5,'#fff0d0',2.4,[-4,8,7]]};
const G={shake:0,props:[]};
const C=(p0,p1,l0,l1,k,fov=40)=>{const f=(a,b)=>a.map((v,i)=>lerp(v,b[i],k));cam.position.set(...f(p0,p1));cam.fov=fov;cam.userData.l=f(l0,l1)};
const set=(d,li,sk)=>{for(const k in D)D[k].g.visible=k===d;const[a,b,c,e,f,q]=LI[li];hemi.color.set(a);hemi.groundColor.set(b);hemi.intensity=c;key.color.set(e);key.intensity=f;key.userData.o=q;sc.background=SK[sk||'nuit'];sc.fog=null};
const on=(k,x=0,y=0,z=0,ry=0)=>{const p=P[k];p.g.visible=true;p.g.position.set(x,y,z);p.g.rotation.y=ry;return p};
const tient=(o,p,x=.1,y=.98,z=.42,rz=1.2)=>{o.visible=true;p.g.updateMatrixWorld();o.position.copy(p.b.localToWorld(new T.Vector3(x,y,z)));o.rotation.set(0,p.g.rotation.y,rz)};
const bras=(p,a=-1.25)=>{p.armL.rotation.set(a,0,.35);p.armR.rotation.set(a,0,-.35)};
const chut=(k,t,o={})=>{set('cabine','cab');const p=on(k,.18,0,.05,.62);p.idle(t);p.whisper(ease(t/.3));p.head.rotation.z=.08;p.f.gx=.8;p.f.talk=.3+.3*Math.abs(Math.sin(t*13));return p};
const F=[];const plan=(a,f)=>F.push([a,f]);
const ctx={T,cl,lerp,ease,out,back,cast,glow,tex,box,ball,Em,M,grp,rng,FH,sc,cam,hemi,key,pt,SK,D,P,pain,pain2,lun,cartes,cad,rats,megaphone,burst,snow,pill,pop,bulle,flash,L,w,s0,e0,LI,G,C,set,on,tient,bras,chut,plan,dessin:q=>ov.push(()=>q(g)),CTXW:W,CTXH:H};
(await import(`./episodes/${EP}/plans.js`)).default(ctx);
F.sort((a,b)=>a[0]-b[0]);window.CUTS=F.map(f=>f[0]);
// ---------- sous-titres ----------
const CH=[];TL.forEach(l=>{let c=null;l.words.forEach(([x,a],i)=>{const n=l.words[i+1]?.[1]??l.voice_end;const u=x.replace(/[.,!?:]+$/,'').toUpperCase();if(c&&c.len+u.length<=13&&c.w.length<3&&!c.stop){c.w.push([u,a]);c.len+=u.length+1;c.end=n}else CH.push(c={w:[[u,a]],len:u.length,end:n,start:a,who:l.who});c.stop=/[.,!?:]$/.test(x)})});CH.forEach((c,i)=>c.end=Math.min(c.end+.25,CH[i+1]?.start??1e9));
function sub(t){const c=CH.find(c=>t>=c.start&&t<c.end);if(!c)return;const k=.82+.18*back((t-c.start)/.14);g.save();g.translate(W/2,1385);g.scale(k,k);g.font='800 88px Poppins';g.textBaseline='middle';g.lineJoin='round';const sp=24,ws=c.w.map(x=>g.measureText(x[0]).width);let x=-(ws.reduce((a,b)=>a+b)+sp*(ws.length-1))/2;c.w.forEach(([u,a],i)=>{const act=t>=a&&(i===c.w.length-1||t<c.w[i+1][1]);g.lineWidth=24;g.strokeStyle='#120a1e';g.shadowColor='rgba(0,0,0,.45)';g.shadowOffsetY=6*S;g.strokeText(u,x,0);g.shadowColor='transparent';g.fillStyle=act?(({o:'#ff9ad0',w:'#ff9ad0',m:'#8ae6ff',s:'#7dffb8',d:'#8ab8ff',c:'#ff9a4a',l:'#ff8ac0',h:'#7dffb8',t:'#7dd8ff',j:'#ff9ad0',u:'#7dffb8',g:'#ff5a4a',q:'#ff9ad0',x:'#ff7a5a',p:'#8affb0'})[c.who]||'#ffe03d'):'#fff';g.fillText(u,x,0);x+=ws[i]+sp});g.restore()}
const vg=(()=>{const c=document.createElement('canvas');c.width=108;c.height=192;const q=c.getContext('2d'),r=q.createRadialGradient(54,92,50,54,96,130);r.addColorStop(0,'rgba(10,4,24,0)');r.addColorStop(1,'rgba(10,4,24,.5)');q.fillStyle=r;q.fillRect(0,0,108,192);return c})();
window.DUR=TL.at(-1).end;
window.frame=t=>{ov=[];G.shake=0;G.large=0;pt.intensity=0;for(const k in P){P[k].rest();P[k].g.visible=false}for(const o of[...G.props,pain,pain2,cartes,cad,megaphone,lun,...rats,...PS])o.visible=false;D.cabine.e.scale.setScalar(1);D.hall.e.scale.setScalar(1);
 let i=F.length-1;while(F[i][0]>t+1e-6)i--;F[i][1](t-F[i][0]);for(const k in P)if(P[k].g.visible)P[k].draw();
 const l=cam.userData.l,sx=Math.sin(t*71)*G.shake+Math.sin(t*.9)*.012,sy=Math.cos(t*83)*G.shake+Math.cos(t*1.1)*.01;cam.position.x+=sx;cam.position.y+=sy;cam.lookAt(l[0]+sx*.6,l[1]+sy*.6,l[2]);cam.updateProjectionMatrix();
 const o=key.userData.o;key.target.position.set(...l);key.position.set(l[0]+o[0],l[1]+o[1],l[2]+o[2]);const q=D.imm.g.visible||G.large?11:4.2,sh=key.shadow.camera;sh.left=-q;sh.right=q;sh.top=q;sh.bottom=-q;sh.near=.5;sh.far=45;sh.updateProjectionMatrix();
 R.render(sc,cam);g.setTransform(1,0,0,1,0,0);g.drawImage(R.domElement,0,0);g.setTransform(S,0,0,S,0,0);g.drawImage(vg,0,0,W,H);ov.forEach(f=>f());sub(t)};
window.shot=(t,q=.94)=>{frame(t);return cv.toDataURL('image/jpeg',q).slice(23)};
window.READY=1;
