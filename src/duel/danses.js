// Danses originales. Chaque danse : b (temps musical, réel) -> pose. Une pose clé par demi-temps, reliées avec un arrêt net.
import {mir,mix,POSE} from './perso.js';
import {cl} from '../monde.js';
const net=f=>{f=cl(f/.72);const c=1.1;return 1+(c+1)*Math.pow(f-1,3)+c*Math.pow(f-1,2)};
export const seq=(P,{pas=.5,reb=.07}={})=>b=>{const n=P.length,q=b/pas,i=Math.floor(q),f=q-i,A=P[((i-1)%n+n)%n],C=P[(i%n+n)%n],o=mix(A,C,net(f));const q2=q-.22,j=Math.floor(q2),h=mix(P[((j-1)%n+n)%n],P[(j%n+n)%n],net(q2-j));o.n=h.n;o.h[1]-=reb*(.5+.5*Math.cos(b*2*Math.PI));o.n[0]+=.07*Math.cos(b*2*Math.PI);return o};
const am=(...P)=>[...P,...P.map(mir)];
// doigt vers le ciel, hanche cassée
const d1={h:[.12,-.05,0],hr:[0,.15,.16],s:[-.05,.12,-.2],n:[-.2,.35,.12],R:[.72,1.02,.12],L:[-.42,.02,.18],l:[-.34,0,.05],r:[.2,0,0]},
 d2={h:[-.06,-.12,0],hr:[0,-.2,-.12],s:[.16,-.3,.12],n:[.15,-.35,0],R:[-.28,-.02,.42],L:[-.44,.02,.18],l:[-.34,0,.05],r:[.22,0,0]};
export const disco=seq([d1,d2,d1,d2,...[d1,d2,d1,d2].map(mir)]);
// pas chassé, bras qui balayent
export const chasse=seq(am({h:[.16,-.08,0],hr:[0,.3,.1],s:[.08,.25,-.14],n:[0,-.3,.14],R:[.72,.5,.15],L:[.1,.35,.44],l:[-.3,.16,.05],r:[.34,0,0]},{h:[.02,-.02,0],hr:[0,-.1,0],s:[0,-.1,.05],R:[.35,.15,.4],L:[-.35,.15,.4],l:[-.14,0,0],r:[.2,0,0]}));
// moulinet : genoux hauts + poings qui tournent
export const genoux=b=>{const a=b*Math.PI,s=Math.sin(a),u=b*Math.PI*4;return{h:[s*.05,-.03+.07*Math.abs(s),0],hr:[0,s*.28,s*.06],s:[.12,-s*.35,-s*.08],n:[-.05,s*.2,-s*.12],L:[-.14+.02,.32+Math.sin(u)*.13,.42+Math.cos(u)*.1],R:[.14,.32-Math.sin(u)*.13,.42-Math.cos(u)*.1],l:[-.2,Math.max(0,s)*.42,Math.max(0,s)*.3-.04],r:[.2,Math.max(0,-s)*.42,Math.max(0,-s)*.3-.04]}};
// robot
export const robot=seq(am({hr:[0,.35,0],s:[0,.25,0],n:[0,-.6,0],R:[.52,.78,.3],L:[-.5,.12,.38]},{hr:[0,.1,0],s:[.3,.1,.1],n:[.1,.5,.2],R:[.55,.12,.36],L:[-.52,.8,.28],h:[0,-.08,0]},{h:[0,-.14,0],s:[.1,-.35,-.18],n:[0,.4,-.2],R:[.75,.5,.05],L:[-.75,.5,.05],l:[-.32,0,0],r:[.32,0,0]}),{reb:.03});
// frappe : grande puissance, pour le champion
const f1={h:[0,-.2,.05],hr:[.1,.25,0],s:[.2,.25,0],n:[-.1,-.4,0],R:[.3,.42,.5],L:[-.72,.75,.0],l:[-.42,0,.05],r:[.42,0,-.05]},f2={h:[.18,-.1,0],hr:[0,-.35,.14],s:[-.1,-.35,-.22],n:[-.1,.5,.15],R:[.62,1.05,.05],L:[-.12,.1,.45],l:[-.46,0,.05],r:[.34,0,0]},f3={h:[0,-.26,0],s:[.35,0,0],n:[-.35,0,0],R:[.2,.12,.5],L:[-.2,.12,.5],l:[-.44,0,0],r:[.44,0,0]},f4={h:[0,.02,0],s:[-.22,0,0],n:[-.1,0,0],R:[.78,.85,-.1],L:[-.78,.85,-.1],l:[-.4,0,0],r:[.4,0,0]};
export const frappe=seq([f1,f2,mir(f1),mir(f2),f3,f4,f3,f4],{reb:.05});
// vague de bras + ondulation
export const vague=b=>{const a=b*Math.PI,w=k=>Math.sin(a-k);return{h:[w(0)*.12,-.08-.04*Math.cos(a*2),0],hr:[0,0,w(0)*.12],s:[.1*Math.cos(a*2),0,-w(.6)*.24],n:[0,0,w(1.4)*.22],R:[.74,.52+w(.4)*.36,.12],L:[-.74,.52+w(2.4)*.36,.12],l:[-.32,0,0],r:[.32,0,0]}};
// ----- Gérard -----
// la « Coin-coin » : ailes en battement, fesses à gauche / à droite, bec en avant
const c1={h:[.17,-.2,-.06],hr:[.22,.2,.26],s:[.1,-.1,-.3],n:[-.25,.15,.2],R:[.62,.62,0],L:[-.62,.62,0],l:[-.32,0,.05],r:[.32,0,.05]},c2={h:[.17,-.14,-.06],hr:[.22,.2,.2],s:[.1,-.1,-.24],n:[-.05,.15,.1],R:[.42,.16,.1],L:[-.42,.16,.1],l:[-.32,0,.05],r:[.32,0,.05]};
export const coincoin=seq([c1,c2,mir(c1),mir(c2)],{reb:.04});
// grand écart de genoux + tour complet (rotation gérée dans le film)
export const patineur=b=>{const a=b*Math.PI,s=Math.sin(a),k=Math.cos(a);return{h:[s*.2,-.1+.05*Math.abs(k),0],hr:[0,-s*.3,-s*.16],s:[.15,s*.4,s*.2],n:[-.1,-s*.3,-s*.25],R:[.6,.45+s*.45,.2],L:[-.6,.45-s*.45,.2],l:[-.24-Math.max(0,s)*.05,Math.max(0,s)*.2,-.1+k*.1],r:[.24+Math.max(0,-s)*.05,Math.max(0,-s)*.2,-.1-k*.1]}};
const g1={h:[0,-.24,0],hr:[0,.3,0],s:[.2,.3,0],n:[-.2,-.5,0],R:[.14,.46,.42],L:[-.7,.95,.05],l:[-.44,0,.1],r:[.36,0,-.05]},g2={h:[0,.06,0],hr:[0,-.2,.1],s:[-.2,-.2,-.1],n:[-.2,.3,0],R:[.68,1.0,.05],L:[-.68,1.0,.05],l:[-.2,.38,.25],r:[.2,0,0]};
export const triomphe=seq([g1,g2,mir(g1),mir(g2)],{reb:.03});
export const coup=(b)=>{const a=b*Math.PI,s=Math.sin(a);return{h:[0,-.06,-.02],hr:[-.1,0,0],s:[-.12,s*.2,0],n:[-.1,-s*.25,0],R:[.5,.5,.3+s*.25],L:[-.5,.5,.3-s*.25],l:[-.24,Math.max(0,s)*.62,Math.max(0,s)*.62],r:[.24,Math.max(0,-s)*.62,Math.max(0,-s)*.62]}};
// Léo : à contretemps, raide, perdu
export const nul=b=>{const t=b*.5,s=Math.sin(t*7.3),q=Math.sin(t*4.1+1);return{h:[q*.07,-.04-.05*Math.max(0,s),0],hr:[0,q*.5,s*.1],s:[.25+.15*s,-q*.3,q*.24],n:[.2,s*.4,-q*.35],R:[.62+.1*s,.15+.45*Math.max(0,Math.sin(t*9)),.2],L:[-.55,.55*Math.max(0,Math.sin(t*6+2)),-.1],l:[-.12,Math.max(0,s)*.12,.1*q],r:[.15,0,-.12*s]}};
// public
export const public_=(i)=>b=>{const s=Math.sin(b*Math.PI+(i%2)*Math.PI),u=.5+.5*Math.cos(b*2*Math.PI);return i%3===0?{h:[s*.06,-.05*u,0],s:[0,0,s*.1],n:[0,0,-s*.1],R:[.6,1.0,.1+.1*s],L:[-.6,1.0,.1-.1*s]}:i%3===1?{h:[s*.08,-.05*u,0],hr:[0,s*.15,0],R:[.08+.12*u,.45,.42],L:[-.08-.12*u,.45,.42]}:{h:[s*.1,-.07*u,0],s:[0,0,s*.14],R:[.62,.95+.1*s,.1],L:[-.5,.1,.15]}};
export {mix};
// poses fixes
export const POSEtoupie=()=>({h:[0,.02,0],s:[-.08,0,0],n:[-.1,0,0],R:[.3,1.12,0],L:[-.3,1.12,0],l:[-.08,0,0],r:[.1,.25,.12]});
export const POSEfier=()=>({h:[0,-.04,0],hr:[0,.1,0],s:[-.16,-.1,0],n:[-.12,0,.1],R:[.62,1.02,.05],L:[-.62,1.02,.05],l:[-.32,0,0],r:[.32,0,0]});
