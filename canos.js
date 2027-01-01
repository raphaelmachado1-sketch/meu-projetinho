// Canos, emendas e turbina montada pela flange. Todo cano começa e termina em uma boca medida.
import * as T from './lib/three.module.js';
import {std} from './garagem.js';
import {DS,ph,V3,mesh,cy,v2} from './base.js';
import {mergeGeometries} from './lib/utils/BufferGeometryUtils.js';
const luvaM=ph({color:0x14161a,roughness:.55,clearcoat:.25}),aco=std(0xc9cdd0,.18,.95,DS);
// trajeto de trechos retos com curvas de raio fixo, como tubo dobrado
export function trajeto(pts,raio=.05){const P=pts.map(p=>V3(...p)),c=new T.CurvePath();let a=P[0];for(let i=1;i<P.length-1;i++){const e=P[i].clone().sub(P[i-1]),s=P[i+1].clone().sub(P[i]),k=Math.min(raio,(i===1?.98:.49)*e.length(),(i===P.length-2?.98:.49)*s.length()),p=P[i].clone().addScaledVector(e.normalize(),-k),q=P[i].clone().addScaledVector(s.normalize(),k);if(a.distanceTo(p)>1e-4)c.add(new T.LineCurve3(a,p));
  // quarto de volta quase circular
  const w=.5523;c.add(new T.CubicBezierCurve3(p,p.clone().lerp(P[i],w),q.clone().lerp(P[i],w),q));a=q}if(a.distanceTo(P.at(-1))>1e-4)c.add(new T.LineCurve3(a,P.at(-1)));return c}
// cano de metal ganha o cordão de solda onde a curva encontra o trecho reto
export function cano(pts,r,m,p,{raio=.05,n}={}){const c=trajeto(pts,raio);c.arcLengthDivisions=400;let g=new T.TubeGeometry(c,n||Math.max(24,Math.round(c.getLength()*150)),r,20);
 if(m.metalness>.5&&r>.019&&r<.045&&c.curves.length>1){const L=[g];for(const q of c.curves)if(q.isCubicBezierCurve3&&q.getLength()>.02)for(const k of[0,1])L.push(solda(q.getPoint(k),q.getTangent(k),r));if(L.length>1)g=mergeGeometries(L)}
 const o=mesh(g,m,p);if(pts[0].esc)o.userData.dp=o.userData.so=1;return c}
const solda=(at,d,r)=>{const g=new T.TorusGeometry(r+.0003,.0017,6,40),P=g.attributes.position;for(let i=0;i<P.count;i++){const x=P.getX(i),y=P.getY(i),k=1+.0011/r*Math.sin(Math.atan2(y,x)*Math.round(r*900));P.setXY(i,x*k,y*k)}g.computeVertexNormals();g.applyQuaternion(new T.Quaternion().setFromUnitVectors(V3(0,0,1),d.clone().normalize()));g.translate(at.x,at.y,at.z);return g};
// luva de silicone com duas abraçadeiras; d é a direção do cano
export function luva(p,[x,y,z],d,r,len=.046,m=luvaM){const g=new T.Group();g.position.set(x,y,z);g.quaternion.setFromUnitVectors(V3(0,1,0),V3(...d).normalize());p.add(g);mesh(cy(r+.0035,r+.0035,len,32),m,g);for(const s of[-1,1]){mesh(cy(r+.0055,r+.0055,.006,32),aco,g,0,s*len*.32,0);mesh(cy(.0035,.0035,.012,8),aco,g,r+.008,s*len*.32,0,[Math.PI/2,0,0])}return g}
export const anel=(p,at,d,r,m=aco)=>{const o=mesh(new T.TorusGeometry(r,.0024,8,36),m,p,...at);o.quaternion.setFromUnitVectors(V3(0,0,1),V3(...d).normalize());return o};
// inox que já esquentou: palha, roxo e azul perto da solda, limpo na boca
const quentes=new Map();export function tostado(m,forte=.55){const k=m.uuid+forte;if(quentes.has(k))return quentes.get(k);const c=document.createElement('canvas');c.width=64;c.height=256;const x=c.getContext('2d'),g=x.createLinearGradient(0,256,0,0),f=(r,v,b)=>`rgb(${[r,v,b].map(q=>Math.round(255-(255-q)*forte))})`;
 for(const[p,q]of[[0,f(92,104,150)],[.10,f(74,96,176)],[.20,f(128,84,150)],[.30,f(190,128,70)],[.42,f(232,200,140)],[.60,f(250,244,232)],[1,f(255,255,255)]])g.addColorStop(p,q);x.fillStyle=g;x.fillRect(0,0,64,256);for(let i=0;i<260;i++){x.fillStyle=`rgba(${i%2?'0,0,0':'255,255,255'},.05)`;x.fillRect(0,Math.random()*256,64,1)}
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;const n=m.clone();n.map=t;quentes.set(k,n);return n}
// miolo furado do abafador, que aparece no fundo da boca
const furado=(()=>{let m;return()=>{if(m)return m;const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');x.fillStyle='#55585a';x.fillRect(0,0,64,64);x.fillStyle='#050505';for(const[a,b]of[[16,16],[48,48],[48,16],[16,48]]){x.beginPath();x.arc(a,b,9,0,7);x.fill()}const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(14,7);t.anisotropy=8;return m=std(0x8a8d90,.5,.6,{map:t,side:T.BackSide})}})();
const giraZ=p=>{const t=new T.LatheGeometry(v2(p),56),P=t.attributes.position,U=t.attributes.uv,a=Math.min(...p.map(q=>q[1])),b=Math.max(...p.map(q=>q[1]));for(let i=0;i<P.count;i++)U.setY(i,(P.getY(i)-a)/(b-a));t.rotateX(Math.PI/2);return t};
// ponteira de parede dupla, lábio enrolado, solda e abraçadeira na base; a boca fica em z=len
export function ponteira(r,len,m,p,fundo){const L=r*.085;
 mesh(giraZ([[r*.70,-.012],[r*.74,-.004],[r*.90,.004],[r*.985,.014],[r,.026],[r,len-L*2.2],[r*1.035,len-L*1.3],[r*1.05,len-L*.5],[r*1.035,len],[r*.99,len+L*.25],[r*.945,len],[r*.925,len-L],[r*.915,len-.016],[r*.90,len*.45]]),tostado(m),p);
 mesh(giraZ([[r*.72,len*.10],[r*.72,len-.020],[r*.74,len-.016],[r*.90,len-.014]]),furado(),p);
 mesh(solda(V3(0,0,.004),V3(0,0,1),r*.90),m,p);mesh(cy(r*.76,r*.76,.014,36),m,p,0,0,-.012,[Math.PI/2,0,0]);mesh(cy(.0035,.0035,r*.75,8),aco,p,r*.84,0,-.012);mesh(new T.CircleGeometry(r*.74,36),fundo,p,0,0,len*.12)}
// silencioso oval ao longo de z: tampas rebaixadas com borda virada, vincos no corpo, bocais soldados, costura e suportes de borracha
const borr=std(0x0c0c0d,.9,0,DS);
export function silencioso(p,[x,y,z],r,len,m,larg=1.35){const g=new T.Group(),H=len/2;g.position.set(x,y,z);p.add(g);const o=new T.Group();o.scale.x=larg;g.add(o);
 const meio=s=>[[0,.014],[r*.40,.014],[r*.80,.010],[r*.885,.002],[r*.93,-.005],[r*.985,-.005],[r*1.012,0],[r*1.012,.009],[r*.982,.013],[r*.982,len*.22],[r*.968,len*.22+.005],[r*.968,len*.22+.011],[r*.982,len*.22+.016]].map(([a,b])=>[a,s*(b-H)]);
 mesh(giraZ([...meio(1),...meio(-1).reverse()]),m,o);mesh(new T.BoxGeometry(.009,.0022,len-.05),m,o,r*.15,-r*.975,0);
 for(const s of[-1,1]){mesh(solda(V3(0,0,s*(H-.013)),V3(0,0,1),.0245),m,g);mesh(cy(.0245,.0245,.030,28),m,g,0,0,s*(H-.004),[Math.PI/2,0,0])}
 for(const s of[-1,1]){const h=mesh(new T.TubeGeometry(new T.CatmullRomCurve3([V3(s*r*larg*.72,r*.62,-H*.45),V3(s*r*larg*.86,r*1.06,-H*.45),V3(s*r*larg*.98,r*1.18,-H*.38)]),12,.0042,8),m,g);h.userData.sup=1;mesh(new T.TorusGeometry(.011,.0055,8,20),borr,g,s*r*larg*.98,r*1.18+.010,-H*.38)}return g}

// ---------- turbina ----------
// Bocas medidas no modelo: flange para baixo, entrada de ar em +X, saída de escape em -X. A carcaça fria gira no próprio eixo.
const EY=-.04;let partes=null;
function separa(geo){if(partes)return partes;const p=geo.attributes.position,I=geo.index.array,par=[...Array(p.count).keys()],f=x=>{while(par[x]!==x)x=par[x]=par[par[x]];return x},H=new Map();for(let i=0;i<p.count;i++){const k=[p.getX(i),p.getY(i),p.getZ(i)].map(e=>Math.round(e*3000)).join();if(H.has(k))par[f(i)]=f(H.get(k));else H.set(k,i)}for(let i=0;i<I.length;i+=3){par[f(I[i])]=f(I[i+1]);par[f(I[i+1])]=f(I[i+2])}
 const mn=new Map();for(const i of I){const r=f(i);mn.set(r,Math.min(mn.get(r)??9,p.getX(i)))}const A=[],B=[];for(let i=0;i<I.length;i+=3)(mn.get(f(I[i]))>.10?A:B).push(I[i],I[i+1],I[i+2]);
 return partes=[B,A].map(L=>{const g=geo.clone();g.setIndex(L);return g})}
// flange: onde assenta; giro: em volta do eixo vertical; saida: ângulo da carcaça fria (0 para cima, 180 para baixo)
export function bocas({flange,giro=0,saida=180,esc=.16}){const c=Math.cos(giro),s=Math.sin(giro),R=([x,y,z])=>[x*c+z*s,y,-x*s+z*c],f=R([-.216,-.5,.283]),o=flange.map((v,i)=>v-f[i]*esc),W=v=>R(v).map((q,i)=>o[i]+q*esc),a=saida*Math.PI/180,C=Math.cos(a),S=Math.sin(a);
 return{o,entrada:{p:W([.5,EY,0]),d:R([1,0,0])},escape:{p:Object.assign(W([-.5,EY,0]),{esc:1}),d:R([-1,0,0])},saida:{p:W([.285,EY+.54*C+.28*S,.54*S-.28*C]),d:R([0,C,S])}}}
export function turbo(o,filtro,p,cfg){const[q,f]=separa(o.turbo.geometry),b=bocas(cfg),g=new T.Group(),e=cfg.esc||.16;g.position.set(...b.o);g.rotation.y=cfg.giro||0;g.scale.setScalar(e);p.add(g);mesh(q,o.turbo.material,g);const h=new T.Group();h.position.y=EY;g.add(h);const m=mesh(f,o.turbo.material,h);m.position.y=-EY;const clock=a=>{h.rotation.x=a*Math.PI/180};clock(cfg.saida??180);
 const s=.74,F=filtro();F.scale.setScalar(s);F.quaternion.setFromUnitVectors(V3(0,0,1),V3(...b.entrada.d));F.position.set(...b.entrada.p.map((v,i)=>v+b.entrada.d[i]*(.042*s+.012)));p.add(F);luva(p,b.entrada.p.map((v,i)=>v+b.entrada.d[i]*.006),b.entrada.d,.2*e+.001,.034);p.userData.boca=b.escape;g.traverse(x=>x.userData.motor=1);F.traverse(x=>x.userData.motor=1);return{g,clock,...b}}
// ponto à frente de uma boca
export const frente=(b,k)=>b.p.map((v,i)=>v+b.d[i]*k);
