// Canos, emendas e turbina montada pela flange. Todo cano começa e termina em uma boca medida.
import * as T from './lib/three.module.js';
import {std} from './garagem.js';
import {DS,ph,V3,mesh,cy,v2} from './base.js';
const luvaM=ph({color:0x14161a,roughness:.55,clearcoat:.25}),aco=std(0xc9cdd0,.18,.95,DS);
// trajeto de trechos retos com curvas de raio fixo, como tubo dobrado
export function trajeto(pts,raio=.05){const P=pts.map(p=>V3(...p)),c=new T.CurvePath();let a=P[0];for(let i=1;i<P.length-1;i++){const e=P[i].clone().sub(P[i-1]),s=P[i+1].clone().sub(P[i]),k=Math.min(raio,(i===1?.98:.49)*e.length(),(i===P.length-2?.98:.49)*s.length()),p=P[i].clone().addScaledVector(e.normalize(),-k),q=P[i].clone().addScaledVector(s.normalize(),k);if(a.distanceTo(p)>1e-4)c.add(new T.LineCurve3(a,p));
  // quarto de volta quase circular
  const w=.5523;c.add(new T.CubicBezierCurve3(p,p.clone().lerp(P[i],w),q.clone().lerp(P[i],w),q));a=q}if(a.distanceTo(P.at(-1))>1e-4)c.add(new T.LineCurve3(a,P.at(-1)));return c}
export function cano(pts,r,m,p,{raio=.05,n}={}){const c=trajeto(pts,raio);c.arcLengthDivisions=400;mesh(new T.TubeGeometry(c,n||Math.max(24,Math.round(c.getLength()*150)),r,20),m,p);return c}
// luva de silicone com duas abraçadeiras; d é a direção do cano
export function luva(p,[x,y,z],d,r,len=.046,m=luvaM){const g=new T.Group();g.position.set(x,y,z);g.quaternion.setFromUnitVectors(V3(0,1,0),V3(...d).normalize());p.add(g);mesh(cy(r+.0035,r+.0035,len,32),m,g);for(const s of[-1,1]){mesh(cy(r+.0055,r+.0055,.006,32),aco,g,0,s*len*.32,0);mesh(cy(.0035,.0035,.012,8),aco,g,r+.008,s*len*.32,0,[Math.PI/2,0,0])}return g}
export const anel=(p,at,d,r,m=aco)=>{const o=mesh(new T.TorusGeometry(r,.0024,8,36),m,p,...at);o.quaternion.setFromUnitVectors(V3(0,0,1),V3(...d).normalize());return o};
// ponteira de escape de parede dupla, com a boca em z=len
export function ponteira(r,len,m,p,fundo){const t=new T.LatheGeometry(v2([[r*.84,0],[r*.98,.004],[r,.012],[r,len-.010],[r*1.03,len-.003],[r*1.01,len],[r*.92,len-.003],[r*.86,len-.018],[r*.84,len*.35]]),48);t.rotateX(Math.PI/2);mesh(t,m,p);mesh(new T.CircleGeometry(r*.86,36),fundo,p,0,0,len*.4)}
// silencioso oval deitado ao longo de z, com tampas soldadas
export function silencioso(p,[x,y,z],r,len,m,larg=1.35){const g=new T.Group();g.position.set(x,y,z);g.scale.x=larg;p.add(g);const t=new T.LatheGeometry(v2([[0,-len/2-.006],[r*.7,-len/2-.005],[r*.94,-len/2],[r,-len/2+.010],[r,len/2-.010],[r*.94,len/2],[r*.7,len/2+.005],[0,len/2+.006]]),44);t.rotateX(Math.PI/2);mesh(t,m,g);for(const s of[-1,1])mesh(new T.TorusGeometry(r*.985,.0035,8,44),m,g,0,0,s*(len/2-.012));return g}

// ---------- turbina ----------
// Bocas medidas no modelo: flange para baixo, entrada de ar em +X, saída de escape em -X. A carcaça fria gira no próprio eixo.
const EY=-.04;let partes=null;
function separa(geo){if(partes)return partes;const p=geo.attributes.position,I=geo.index.array,par=[...Array(p.count).keys()],f=x=>{while(par[x]!==x)x=par[x]=par[par[x]];return x},H=new Map();for(let i=0;i<p.count;i++){const k=[p.getX(i),p.getY(i),p.getZ(i)].map(e=>Math.round(e*3000)).join();if(H.has(k))par[f(i)]=f(H.get(k));else H.set(k,i)}for(let i=0;i<I.length;i+=3){par[f(I[i])]=f(I[i+1]);par[f(I[i+1])]=f(I[i+2])}
 const mn=new Map();for(const i of I){const r=f(i);mn.set(r,Math.min(mn.get(r)??9,p.getX(i)))}const A=[],B=[];for(let i=0;i<I.length;i+=3)(mn.get(f(I[i]))>.10?A:B).push(I[i],I[i+1],I[i+2]);
 return partes=[B,A].map(L=>{const g=geo.clone();g.setIndex(L);return g})}
// flange: onde assenta; giro: em volta do eixo vertical; saida: ângulo da carcaça fria (0 para cima, 180 para baixo)
export function bocas({flange,giro=0,saida=180,esc=.16}){const c=Math.cos(giro),s=Math.sin(giro),R=([x,y,z])=>[x*c+z*s,y,-x*s+z*c],f=R([-.216,-.5,.283]),o=flange.map((v,i)=>v-f[i]*esc),W=v=>R(v).map((q,i)=>o[i]+q*esc),a=saida*Math.PI/180,C=Math.cos(a),S=Math.sin(a);
 return{o,entrada:{p:W([.5,EY,0]),d:R([1,0,0])},escape:{p:W([-.5,EY,0]),d:R([-1,0,0])},saida:{p:W([.285,EY+.54*C+.28*S,.54*S-.28*C]),d:R([0,C,S])}}}
export function turbo(o,filtro,p,cfg){const[q,f]=separa(o.turbo.geometry),b=bocas(cfg),g=new T.Group(),e=cfg.esc||.16;g.position.set(...b.o);g.rotation.y=cfg.giro||0;g.scale.setScalar(e);p.add(g);mesh(q,o.turbo.material,g);const h=new T.Group();h.position.y=EY;g.add(h);const m=mesh(f,o.turbo.material,h);m.position.y=-EY;const clock=a=>{h.rotation.x=a*Math.PI/180};clock(cfg.saida??180);
 const s=.74,F=filtro();F.scale.setScalar(s);F.quaternion.setFromUnitVectors(V3(0,0,1),V3(...b.entrada.d));F.position.set(...b.entrada.p.map((v,i)=>v+b.entrada.d[i]*(.042*s+.012)));p.add(F);luva(p,b.entrada.p.map((v,i)=>v+b.entrada.d[i]*.006),b.entrada.d,.2*e+.001,.034);g.traverse(x=>x.userData.motor=1);F.traverse(x=>x.userData.motor=1);return{g,clock,...b}}
// ponto à frente de uma boca
export const frente=(b,k)=>b.p.map((v,i)=>v+b.d[i]*k);
