// Jauge de batterie sociale flottant au-dessus de la tête.
import {T,tex,plane,grp,cl} from '../monde.js';
const coul=v=>v>100?'#c86aff':v>55?'#3ddc84':v>20?'#ffc21f':'#ff3b4a';
export function jauge(p,sc){const t=tex(420,220,()=>{}),m=new T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false,depthWrite:false}),o=plane(.95,.5,m);o.receiveShadow=false;o.renderOrder=5;sc.add(o);let last='';const v=new T.Vector3();p.jauge=o;p.bat=null;p.batK=1;
 p.majJauge=(cam,T_)=>{o.visible=p.g.visible&&p.bat!==null;if(!o.visible)return;const n=Math.max(0,Math.round(p.bat)),cl_=n<=5&&Math.floor(T_*5)%2,k=[n,cl_,p.charge?Math.floor(T_*4)%2:2].join();
  if(k!==last){last=k;const g=t.g;g.clearRect(0,0,420,220);const c=coul(n);g.fillStyle='rgba(16,10,30,.92)';g.beginPath();g.roundRect(10,20,360,180,46);g.fill();g.fillStyle='#fff';g.beginPath();g.roundRect(372,74,32,72,14);g.fill();g.lineWidth=16;g.strokeStyle='#fff';g.beginPath();g.roundRect(18,28,344,164,40);g.stroke();
   const w=316*cl(n/100);if(w>4&&!cl_){g.fillStyle=c;g.beginPath();g.roundRect(32,42,Math.max(w,26),136,26);g.fill()}
   g.font='800 104px Poppins';g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=22;g.strokeStyle='#160d24';const s=n===0?'0 %':n+' %';if(n>999)g.font='800 82px Poppins';g.strokeText(s,190,116);g.fillStyle=cl_?'#ff3b4a':'#fff';g.fillText(s,190,116);
   t.needsUpdate=true}
  p.tete.getWorldPosition(v);const h=(p.o.scale||1)*(p.batH||1.3);if(p.plat)o.position.copy(p.plat);else o.position.set(v.x,v.y+h,v.z);o.quaternion.copy(cam.quaternion);o.scale.setScalar(p.batK*(1+.0*n))};
 return p}
// tombe raide en avant ; renvoie l'avancement de la chute
export const eteint=(p,t,y0=0,sens=1)=>{const u=cl(t/.42),k=u*u;p.f.eye=.02;p.f.happy=0;p.f.mouth=0;p.f.talk=0;p.f.brow=0;if(t<=0)return 0;p.P={h:[0,0,0],hr:[0,0,0],s:[0,0,0],n:[0,0,0],L:[-.46,-.1,.02],R:[.46,-.1,.02],l:[-.17,0,0],r:[.17,0,0]};p.g.rotation.order='YXZ';const reb=(u>=1?.07*Math.exp(-(t-.42)*9)*Math.abs(Math.sin((t-.42)*22)):0);if(sens==='cote'||sens==='cote2'){const q=sens==='cote'?1:-1;p.g.rotation.z=q*(1.5*k-reb);p.g.position.y=y0+.42*k;return u}p.g.rotation.x=sens*(1.5*k-reb);p.g.position.y=y0+.24*k;return u};
