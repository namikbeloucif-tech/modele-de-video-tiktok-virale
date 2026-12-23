// Moteur commun aux épisodes : rendu, lumières, confettis, textes, sous-titres. Voir pantalon/film.js pour un exemple d'utilisation.
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {T,cl,lerp,ease,out,back,tex,ball,M,rng} from './monde.js';
export const W=1080,H=1920;
export async function moteur(dossier){const DATA=await(await fetch(dossier+'/timeline.json')).json(),TL=DATA.plans,BT=60/DATA.bpm;
await Promise.all([700,800].map(async w=>{const f=new FontFace('Poppins',`url(fonts/poppins-latin-${w}-normal.woff2)`,{weight:String(w)});document.fonts.add(await f.load())}));
const S=+(new URLSearchParams(location.search).get('s')||1);
const R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(W*S,H*S,false);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=.9;
const sc=new T.Scene(),cam=new T.PerspectiveCamera(40,W/H,.1,220);sc.environment=new T.PMREMGenerator(R).fromScene(new RoomEnvironment(),.04).texture;
const hemi=new T.HemisphereLight('#fff','#887',1),key=new T.DirectionalLight('#fff',2),rim=new T.DirectionalLight('#fff',0),pt=new T.PointLight('#ff4fa8',0,14,1.4);key.castShadow=true;key.shadow.mapSize.set(2048,2048);key.shadow.bias=-.0005;key.shadow.normalBias=.025;key.shadow.radius=4;sc.add(hemi,key,key.target,rim,rim.target,pt);
const ciel=(a,b,c,st)=>tex(256,512,g=>{const q=g.createLinearGradient(0,0,0,512);q.addColorStop(0,a);q.addColorStop(.6,b);q.addColorStop(1,c);g.fillStyle=q;g.fillRect(0,0,256,512);if(st){const r=rng(3);g.fillStyle='#fff';for(let i=0;i<120;i++){g.globalAlpha=.3+r()*.7;g.fillRect(r()*256,r()*330,1.4,1.4)}}});
const SK={jour:ciel('#2f86ea','#86cdf8','#fff0c8'),soir:ciel('#4a3aa8','#f0708a','#ffd08a'),nuit:ciel('#0c0a34','#35246e','#8a4a9a',1)};
// hemi ciel, hemi sol, force, clé couleur, force, position clé, env, contre-jour couleur, force
const LI={jour:['#dff0ff','#c89a70',.42,'#fff1d2',2.15,[-5,10,8],.27,'#bfe0ff',.5],soir:['#ffc4d4','#8a5a70',.42,'#ffa868',2.1,[-7,7,8],.22,'#ff80b0',1.1],nuit:['#8f86ff','#4a2f70',.42,'#c4c4ff',1.15,[-4,9,8],.12,'#ff4fa8',2.2],int:['#fff0dc','#9a6a50',.4,'#ffe4bd',1.7,[-2.4,6,6],.24,'#ffd0a0',.4],intnuit:['#a8a4ff','#5a4068',.42,'#ffd8b0',1.35,[-2,6,6],.14,'#7c8cff',1.3]};
// confettis
const cg=new T.PlaneGeometry(.09,.14),CF=new T.InstancedMesh(cg,new T.MeshStandardMaterial({side:T.DoubleSide,roughness:.5,emissive:'#fff',emissiveIntensity:.05}),240),co=new T.Object3D();{const r=rng(12),c=new T.Color();CF.d=[...Array(240)].map((_,i)=>{CF.setColorAt(i,c.set(['#ff2d78','#ffb300','#21d4fd','#7c4dff','#3ddc84','#fff'][i%6]));return[r(),r(),r(),r(),r()]})}CF.frustumCulled=false;sc.add(CF);
const confettis=(t,y0=4.6,z=0,w=6)=>{CF.visible=t>0;CF.d.forEach(([a,b,c,d,e],i)=>{const y=y0+b*4-t*(1.5+d);co.position.set((a-.5)*w+Math.sin(t*2+e*9)*.25,Math.max(y,.03),z+(c-.5)*3.4);co.rotation.set(t*(3+d*4)*(y>.03),t*(2+e*5),e*6);co.updateMatrix();CF.setMatrixAt(i,co.matrix)});CF.instanceMatrix.needsUpdate=true};
const poufs=[...Array(20)].map((_,i)=>{const r=rng(50+i),s=ball(.2,M('#ffffff',{roughness:1,transparent:true,opacity:.95}),0,0,0);s.r=[r(),r(),r()];sc.add(s);return s});const pouf=(t,x,y,z,k=1)=>poufs.forEach((s,i)=>{const a=i/20*6.28,[p,q]=s.r;s.visible=t>0&&t<.55;const u=out(t/.5);s.position.set(x+Math.cos(a)*u*(.7+p*.6)*k,y+q*.5*u*k,z+Math.sin(a)*u*.6*k);s.scale.setScalar(Math.max(.01,(1-t/.55)*(.6+p)*k))});
const cv=document.createElement('canvas');cv.width=W*S;cv.height=H*S;document.body.append(cv);const g=cv.getContext('2d');const halo=document.createElement('canvas');halo.width=135;halo.height=240;const hg=halo.getContext('2d');
let ov=[],lueur=.16;const pop=(txt,t,x,y,rot=0,sz=110,c='#fff',life=1.1)=>ov.push(()=>{if(t<0||t>life)return;const k=back(t/.2);g.save();g.translate(x,y);g.rotate(rot);g.scale(k,k);g.globalAlpha=cl((life-t)/.15);g.font=`800 ${sz}px Poppins`;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=sz*.26;g.strokeStyle='#170d22';g.strokeText(txt,0,0);g.fillStyle=c;g.fillText(txt,0,0);g.restore()});
const flash=(a,c='#fff')=>ov.push(()=>{if(a>.01){g.globalAlpha=Math.min(1,a);g.fillStyle=c;g.fillRect(0,0,W,H);g.globalAlpha=1}});
const L={};TL.forEach(l=>L[l.id]=l);const w=(id,i)=>L[id].words.at(i)[1],s0=id=>L[id].start;let shake=0,Tn=0;const bt=()=>Tn/BT;
const C=(p0,p1,l0,l1,k,fov=40,z=1.14)=>{const f=(a,b)=>a.map((v,i)=>lerp(v,b[i],k)),l=f(l0,l1);cam.position.set(...f(p0,p1).map((v,i)=>l[i]+(v-l[i])*z));cam.fov=fov;cam.userData.l=l};
const punch=(k=1.3)=>{cam.fov-=k*Math.exp(-((bt()%1+1)%1)*5)};
const lumiere=(li,sk)=>{const[a,b,c,e,f,q,en,rc,rf]=LI[li];hemi.color.set(a);hemi.groundColor.set(b);hemi.intensity=c;key.color.set(e);key.intensity=f;key.userData.o=q;key.userData.q=5.2;sc.environmentIntensity=en;rim.color.set(rc);rim.intensity=rf;sc.background=SK[sk||'jour'];lueur=li==='nuit'?.3:.12};
const F=[];const plan=(a,f)=>F.push([a,f]);
// ---------- sous-titres ----------
const CH=[];TL.forEach(l=>{let c=null;l.words.forEach(([x,a],i)=>{const n=l.words[i+1]?.[1]??l.voice_end;const u=x.replace(/[.,!:]+$/,'').toUpperCase();if(!/[A-ZÀ-Ÿ]/.test(u))return;if(c&&c.len+u.length<=12&&c.w.length<3&&!c.stop){c.w.push([u,a]);c.len+=u.length+1;c.end=n}else CH.push(c={w:[[u,a]],len:u.length,end:n,start:a,v:l.voix});c.stop=/[.,!?:]$/.test(x)})});CH.forEach((c,i)=>c.end=Math.min(c.end+.2,CH[i+1]?.start??1e9));
function sub(t){const c=CH.find(c=>t>=c.start&&t<c.end);if(!c)return;const k=.8+.2*back((t-c.start)/.13);g.save();g.translate(W/2,1385);g.scale(k,k);g.font='800 92px Poppins';g.textBaseline='middle';g.lineJoin='round';const sp=24,ws=c.w.map(x=>g.measureText(x[0]).width);let x=-(ws.reduce((a,b)=>a+b)+sp*(ws.length-1))/2;c.w.forEach(([u,a],i)=>{const act=t>=a&&(i===c.w.length-1||t<c.w[i+1][1]);g.lineWidth=26;g.strokeStyle='#120a1e';g.shadowColor='rgba(0,0,0,.45)';g.shadowOffsetY=6*S;g.strokeText(u,x,0);g.shadowColor='transparent';g.fillStyle=act?(c.v?'#5ce1ff':'#ffe03d'):'#fff';g.fillText(u,x,0);x+=ws[i]+sp});g.restore()}
const vg=(()=>{const c=document.createElement('canvas');c.width=108;c.height=192;const q=c.getContext('2d'),r=q.createRadialGradient(54,92,60,54,96,135);r.addColorStop(0,'rgba(10,4,24,0)');r.addColorStop(1,'rgba(10,4,24,.38)');q.fillStyle=r;q.fillRect(0,0,108,192);return c})();
const lancer=(avant,apres)=>{F.sort((a,b)=>a[0]-b[0]);window.CUTS=F.map(f=>f[0]);
window.DUR=TL.at(-1).end;
window.frame=t=>{Tn=t;ov=[];shake=0;pt.intensity=0;pt.color.set('#ff4fa8');CF.visible=false;for(const s of poufs)s.visible=false;avant();
 let i=F.length-1;while(F[i][0]>t+1e-6)i--;F[i][1](t-F[i][0]);apres();
 const l=cam.userData.l,sx=Math.sin(t*71)*shake+Math.sin(t*.9)*.012,sy=Math.cos(t*83)*shake+Math.cos(t*1.1)*.01;cam.position.x+=sx;cam.position.y+=sy;cam.lookAt(l[0]+sx*.6,l[1]+sy*.6,l[2]);cam.updateProjectionMatrix();
 const o=key.userData.o;key.target.position.set(...l);key.position.set(l[0]+o[0],l[1]+o[1],l[2]+o[2]);rim.target.position.set(...l);rim.position.set(l[0]+3,l[1]+5,l[2]-7);const q=key.userData.q,sh=key.shadow.camera;sh.left=-q;sh.right=q;sh.top=q;sh.bottom=-q;sh.near=.5;sh.far=70;sh.updateProjectionMatrix();
 R.render(sc,cam);g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.globalAlpha=1;g.drawImage(R.domElement,0,0);
 hg.filter='brightness(.62) contrast(3) blur(6px)';hg.drawImage(cv,0,0,135,240);hg.filter='none';g.globalCompositeOperation='screen';g.globalAlpha=lueur*1.6;g.drawImage(halo,0,0,W*S,H*S);g.globalCompositeOperation='source-over';g.globalAlpha=1;
 g.setTransform(S,0,0,S,0,0);g.drawImage(vg,0,0,W,H);ov.forEach(f=>f());sub(t)};
window.shot=(t,q=.94)=>{frame(t);return cv.toDataURL('image/jpeg',q).slice(23)};
window.READY=1;
};
return{TL,BT,L,sc,cam,hemi,key,rim,pt,LI,SK,CF,confettis,pouf,ov,pop,flash,w,s0,C,lumiere,plan,lancer,texte2D:f=>ov.push(()=>f(g)),T:()=>Tn,bt,secoue:v=>{shake=v}}}
