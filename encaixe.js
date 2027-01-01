// A peça nova voa até o lugar. Serve para qualquer carro: compara o que aparecia antes com o que aparece depois.
import * as T from './lib/three.module.js';
const B=new T.Box3(),b1=new T.Box3(),c=new T.Vector3(),m=new T.Matrix3(),q=new T.Quaternion(),vol=t=>{t=Math.min(1,Math.max(0,t))-1;return 1+2.1*t*t*t+1.1*t*t};
let A=[],t0=0;
// termina na hora, com tudo exatamente no lugar
export function encerra(){for(const a of A){a.o.position.copy(a.p);if(a.g)a.o.rotation.x=a.r}A=[]}
export const voando=()=>A.length>0;
export function retrato(car){encerra();const V=new Map(),P=new Map(),anda=(o,ve)=>{ve=ve&&o.visible;if(o.isMesh){if(ve)V.set(o,o.geometry)}else if(o!==car)P.set(o,o.position.y);for(const f of o.children)anda(f,ve)};anda(car,true);return{V,P}}
const caixa=o=>{B.makeEmpty();o.traverseVisible(k=>{if(!k.isMesh||k.isSprite)return;k.geometry.boundingBox||k.geometry.computeBoundingBox();if(!k.geometry.boundingBox.isEmpty())B.union(b1.copy(k.geometry.boundingBox).applyMatrix4(k.matrixWorld))});return B};
export function solta(car,ant,{lento=1}={}){const dep=retrato(car),rodas=new Set(),novos=[];car.updateMatrixWorld(true);
 // o topo do que é novo: se o grupo inteiro é novo, ele vem junto
 const novo=o=>o.isMesh?!ant.V.has(o)||ant.V.get(o)!==o.geometry:false,olha=(o)=>{if(!o.visible)return;if(o.userData.roda){const w=o.userData.roda;let n=false;w.aro.traverse(k=>{n||=novo(k)});if(n||novo(w.pneu))rodas.add(w);return}
  let tem=0,nv=0;o.traverseVisible(k=>{if(k.isMesh){tem++;if(novo(k))nv++}});if(!nv)return;if(tem===nv&&o!==car){novos.push(o);return}for(const f of o.children)olha(f)};olha(car);
 const L=[];for(const o of novos){const X=caixa(o);if(X.isEmpty())continue;X.getCenter(c);const s=X.max.x-X.min.x,x=c.x/.85,y=(c.y-.55)/.75,z=c.z/1.9,meio=s>.9||Math.abs(c.x)<.5;let d;
   if(!meio&&Math.abs(c.x)<.76&&c.y<.85&&Math.abs(z)>.4)d=[0,-.3,0];else if(!meio&&Math.abs(c.x)>.55)d=[Math.sign(c.x)*.75,0,0];else if(c.y<.34&&Math.abs(z)<.85)d=[0,-.16,.5*Math.sign(z||1)];else if(Math.abs(z)>.82&&c.y<.95)d=[0,0,Math.sign(z)*.85];else d=[0,.62,0];
   L.push({o,d,k:0})}
 // muita peça junta vira bagunça: as menores pegam carona no mesmo tempo
 L.forEach((a,i)=>a.at=(rodas.size?.28:0)+Math.min(i,7)*.09);
 for(const w of rodas)for(const o of[w.aro,w.pneu,w.letra])if(o)L.push({o,d:[w.s*.95,0,0],at:(w.t?.12:0)+(w.s>0?.05:0),g:o===w.aro?w.s:0,w:1});
 for(const a of L){a.p=a.o.position.clone();a.r=a.o.rotation.x;a.dur=(a.w?.85:.62)*lento;a.at*=lento;c.set(...a.d);a.o.parent.matrixWorld.decompose(new T.Vector3(),q,new T.Vector3());c.applyQuaternion(q.invert());const e=new T.Vector3().setFromMatrixScale(a.o.parent.matrixWorld);a.v=c.clone().divide(e)}
 // a altura muda por último, como quem solta o carro do cavalete
 const pr=new Set(L.map(a=>a.o));for(const[o,y]of ant.P){const n=dep.P.get(o);if(n!==undefined&&Math.abs(n-y)>.004&&Math.abs(n-y)<.2&&!pr.has(o))L.push({o,p:o.position.clone(),v:new T.Vector3(0,y-n,0),r:0,at:(rodas.size?.75:.1)*lento,dur:.7*lento})}
 A=L;t0=0;passo(0);return L.length?Math.max(...L.map(a=>a.at+a.dur)):0}
// anda um pouco; devolve true enquanto houver peça voando
export function passo(dt){if(!A.length)return false;t0+=dt;let fim=true;for(const a of A){const k=(t0-a.at)/a.dur,e=1-vol(k);if(k<1)fim=false;a.o.position.copy(a.p).addScaledVector(a.v,e);if(a.g)a.o.rotation.x=a.r+e*5*a.g}if(fim)encerra();return true}
