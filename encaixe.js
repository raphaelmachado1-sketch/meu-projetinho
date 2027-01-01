// Montagem: a peça velha sai, a nova chega, alinha e encaixa, e o carro assenta na mola.
// Serve para qualquer carro: compara o que aparecia antes com o que aparece depois.
import * as T from './lib/three.module.js';
const B=new T.Box3(),b1=new T.Box3(),c=new T.Vector3(),q=new T.Quaternion(),lim=x=>Math.min(1,Math.max(0,x)),suave=x=>(x=lim(x))*x*(3-2*x);
// chega rápido, para quase no lugar e encaixa
const chega=k=>k<.66?.13+.87*(1-k/.66)**3:.13*(1-((k-.66)/.34)**2);
// solta um pouco, depois vai embora
const sai=k=>k<.3?.1*suave(k/.3):.1+.9*((k-.3)/.7)**2;
let A=[],batidas=[],corpo=null,corpoY=0,t0=0,fimT=0;
// termina na hora, com tudo exatamente no lugar
export function encerra(){for(const a of A){if(a.fora){a.o.removeFromParent();continue}a.o.position.copy(a.p);if(a.e)a.o.scale.copy(a.e);if(a.g)a.o.rotation.x=a.r}if(corpo)corpo.position.y=corpoY;corpo=null;A=[];batidas=[]}
export const voando=()=>A.length>0;
// a tinta da roda é a mesma nos dois jogos: guarda como ela era, para a velha sair com a cor velha
const jeito=m=>m.color?{c:m.color.clone(),r:m.roughness,t:m.metalness}:null,era=e=>{const m=e.m,a=e.a;if(!a||m.color.equals(a.c)&&m.roughness===a.r&&m.metalness===a.t)return m;const k=e.a.k||=m.clone();k.color.copy(a.c);k.roughness=a.r;k.metalness=a.t;return k};
export function retrato(car){encerra();car.updateMatrixWorld(true);const V=new Map(),P=new Map(),anda=(o,ve,w)=>{ve=ve&&o.visible;w=o.userData.roda||w;if(o.isMesh){if(ve)V.set(o,{g:o.geometry,m:o.material,w:o.matrixWorld.clone(),r:w,a:w&&jeito(o.material)})}else if(o!==car)P.set(o,o.position.y);for(const f of o.children)anda(f,ve,w)};anda(car,true,null);return{V,P}}
const soma=(k,g,w)=>{if(k.isSprite)return;let b;if(k.isInstancedMesh){k.boundingBox||k.computeBoundingBox();b=k.boundingBox}else{g.boundingBox||g.computeBoundingBox();b=g.boundingBox}if(!b.isEmpty())B.union(b1.copy(b).applyMatrix4(w))};
const caixa=o=>{B.makeEmpty();o.traverseVisible(k=>{if(k.isMesh)soma(k,k.geometry,k.matrixWorld)});return B};
// de que lado a peça entra ou sai, pelo lugar dela no carro; null: dentro da cabine, não atravessa o teto
function lado(X){X.getCenter(c);const s=X.max.x-X.min.x,z=c.z/1.9,meio=s>.9||Math.abs(c.x)<.5;
 if(c.z>-.6&&c.z<.95&&X.min.y>.16&&X.max.y<1.4&&X.max.x<.74&&X.min.x>-.74&&c.y>.34)return null;
 if(!meio&&Math.abs(c.x)<.76&&c.y<.85&&Math.abs(z)>.4)return[0,-.3,0];if(!meio&&Math.abs(c.x)>.55)return[Math.sign(c.x)*.75,0,0];if(c.y<.34&&Math.abs(z)<.85)return[0,-.16,.5*Math.sign(z||1)];if(Math.abs(z)>.82&&c.y<.95)return[0,0,Math.sign(z)*.85];return[0,.55,0]}
export function solta(car,ant,{lento=1}={}){const dep=retrato(car),rodas=new Set(),novos=[],L=[];
 const novo=o=>o.isMesh?ant.V.get(o)?.g!==o.geometry:false,olha=o=>{if(!o.visible)return;if(o.userData.roda){const w=o.userData.roda;let n=false;w.aro.traverse(k=>{n||=novo(k)});if(n||novo(w.pneu))rodas.add(w);return}
  let tem=0,nv=0;o.traverseVisible(k=>{if(k.isMesh){tem++;if(novo(k))nv++}});if(!nv)return;if(tem===nv&&o!==car){novos.push(o);return}for(const f of o.children)olha(f)};olha(car);
 // ---- o que saiu: cópias soltas, agrupadas pela peça a que pertenciam
 const foi=[...ant.V].filter(([o,e])=>{const d=dep.V.get(o);return!d||e.r&&rodas.has(e.r)&&d.g!==e.g}),inv=car.matrixWorld.clone().invert(),temMotor=[...dep.V.keys()].some(o=>o.userData.motor);
 const solto=(L2,centro)=>{const G=new T.Group();G.position.copy(centro).applyMatrix4(inv);for(const[o,e]of L2){const k=o.clone(false);k.geometry=e.g;k.material=era(e);k.userData={};k.visible=true;k.matrixAutoUpdate=true;k.matrix.copy(inv).multiply(e.w).decompose(k.position,k.quaternion,k.scale);k.position.sub(G.position);k.castShadow=false;G.add(k)}car.add(G);return G};
 for(const w of rodas){const M=foi.filter(([,e])=>e.r===w);if(!M.length)continue;w.g.getWorldPosition(c);const o=solto(M,c.clone());L.push({o,fora:1,d:[w.s*1.05,0,0],at:w.t?.12:0,dur:.55,g:w.s})}
 {const tot=new Map(),out=new Map(),sobe=(o,m)=>{for(let p=o;p&&p!==car;p=p.parent)m.set(p,(m.get(p)||0)+1)};for(const o of ant.V.keys())sobe(o,tot);const F=foi.filter(([o,e])=>!e.r&&!dep.V.has(o)&&(temMotor||!o.userData.motor));for(const[o]of F)sobe(o,out);
  const gr=new Map();for(const x of F){let r=x[0];while(r.parent&&r.parent!==car&&out.get(r.parent)===tot.get(r.parent))r=r.parent;gr.has(r)||gr.set(r,[]);gr.get(r).push(x)}
  const V=[];for(const M of gr.values()){B.makeEmpty();for(const[o,e]of M)soma(o,e.g,e.w);if(B.isEmpty())continue;const d=lado(B);if(d&&M.length<60)V.push({M,d,c:c.clone(),v:B.getSize(new T.Vector3()).length()})}
  V.sort((a,b)=>b.v-a.v).slice(0,8).forEach((a,i)=>L.push({o:solto(a.M,a.c),fora:1,d:a.d,at:i*.05,dur:.5}))}
 const sobra=L.some(a=>a.fora);
 // ---- o que chega
 let i=0;for(const o of novos){const X=caixa(o);if(X.isEmpty())continue;const d=lado(X)||[0,.05,0],tam=X.getSize(new T.Vector3()).length();L.push({o,d,dentro:d[1]===.05,cc:c.clone(),at:(rodas.size?.85:sobra?.34:0)+Math.min(i++,7)*.1,dur:.7,ba:Math.min(.0035,tam*.002)})}
 for(const w of rodas)for(const o of[w.aro,w.pneu,w.letra])if(o)L.push({o,d:[w.s*1.05,0,0],at:(sobra?.42:0)+(w.t?.12:0)+(w.s>0?.04:0),dur:.9,g:o===w.aro?w.s:0,w:1,ba:o===w.aro?.005:0});
 const pq=new T.Vector3(),ps=new T.Vector3();
 for(const a of L){a.p=a.o.position.clone();a.r=a.o.rotation.x;a.e=a.o.scale.clone();a.dur*=lento;a.at*=lento;c.set(...a.d);a.o.parent.matrixWorld.decompose(pq,q,ps);c.applyQuaternion(q.invert());a.v=c.clone().divide(ps);if(a.cc)a.cc.applyMatrix4(a.o.parent.matrixWorld.clone().invert()).sub(a.p)}
 // a altura muda por último, como quem solta o carro do macaco: desce e balança na mola
 const pr=new Set(L.map(a=>a.o)),ch=Math.max(0,...L.map(a=>a.at+a.dur));corpo=car.userData.cp?.B||null;if(corpo)corpoY=corpo.position.y;
 for(const[o,y]of ant.P){const n=dep.P.get(o);if(n!==undefined&&Math.abs(n-y)>.004&&Math.abs(n-y)<.2&&!pr.has(o)){L.push({o,mola:1,p:o.position.clone(),v:new T.Vector3(0,y-n,0),at:rodas.size?ch*.82:.18*lento,dur:1.15*lento});if(o===corpo)corpo=null}}
 A=L;t0=0;for(const a of L)if(a.ba)batidas.push([a.at+a.dur,a.ba*(a.w?1:.8)]);
 const fim=L.length?Math.max(...L.map(a=>a.at+a.dur)):0;fimT=fim+(corpo&&batidas.length?.45:0);passo(0);return fim}
// anda um pouco; devolve true enquanto houver peça se mexendo
export function passo(dt){if(!A.length)return false;t0+=dt;
 for(const a of A){const t=t0-a.at,k=lim(t/a.dur);
  if(a.mola){const s=Math.max(0,t)/(a.dur/1.15),w=Math.exp(-5.4*s)*(Math.cos(11*s)+.49*Math.sin(11*s));a.o.position.copy(a.p).addScaledVector(a.v,k<1?w:0);continue}
  let e,s;if(a.fora){e=sai(k);s=k>.74?1-suave((k-.74)/.26):1}else{e=chega(k);s=t<0?0:a.dentro?suave(k/.55)*(1+.06*Math.sin(lim(k/.9)*Math.PI)):suave(k/.24)}
  s=Math.max(s,.001);a.o.position.copy(a.p).addScaledVector(a.v,e);a.o.scale.copy(a.e).multiplyScalar(s);if(a.cc)a.o.position.addScaledVector(a.cc,1-s);if(a.g)a.o.rotation.x=a.r+(a.fora?-4:5)*e*a.g}
 if(corpo){let y=0;for(const[t,f]of batidas){const s=t0-t;if(s>0)y-=f*Math.exp(-9*s)*Math.sin(24*s)}corpo.position.y=corpoY+y}
 if(t0>=fimT)encerra();return true}
