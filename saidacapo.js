// Escape do turbo saindo pelo capô (reto para cima) ou pelo canto do para-choque dianteiro.
// Serve para qualquer carro: acha a boca da turbina e a chapa, e liga uma na outra.
import * as T from './lib/three.module.js';
import {std} from './garagem.js';
import {DS,V3,mesh,cy} from './base.js';
import {cano,frente,anel,tostado} from './canos.js';
const inox=std(0xc4c8ca,.24,.95,DS),mold=std(0xd4d7d9,.34,.75,DS),breu=new T.MeshBasicMaterial({color:0x020202,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
const R=.036,ray=new T.Raycaster();
const baixa=(car,L,x,z)=>{ray.set(car.localToWorld(V3(x,2.6,z)),V3(0,-1,0));return ray.intersectObjects(L,false)[0]};
const chapas=car=>{const L=[],v=o=>{if(!o.visible)return;if(o.isMesh&&!o.isInstancedMesh&&!o.material.transparent)L.push(o);o.children.forEach(v)};v(car);return L};
// com o capô fechado: descobre qual peça é o capô e guarda onde ela fica
export function mede(car){if(car.userData.cp)return;car.updateMatrixWorld(true);const L=chapas(car);const n=new Map();for(let z=-1.55;z<-.75;z+=.1)for(const x of[-.35,-.15,.15,.35]){const h=baixa(car,L,x,z);if(h)n.set(h.object,(n.get(h.object)||0)+1)}const H=[...n].sort((a,b)=>b[1]-a[1])[0]?.[0];if(H){let B=H;while(B.parent!==car)B=B.parent;car.userData.cp={H,B,M:B.matrixWorld.clone().invert().multiply(H.matrixWorld)}}}
// o cofre inteiro some com o capô fechado: isso não conta
const visivel=(o,B)=>{for(;o&&o!==B&&o.parent!==B;o=o.parent)if(!o.visible)return false;return true};
// quanto o cano bateria nas peças do motor indo de a até b
function batidas(L,a,b){const d=b.clone().sub(a),n=d.length();d.normalize();const u=V3(0,0,1).cross(d).normalize(),w=d.clone().cross(u),r=new T.Raycaster();let k=0;for(const[i,j]of[[0,0],[1,0],[-1,0],[0,1],[0,-1]]){r.set(a.clone().addScaledVector(u,i*R).addScaledVector(w,j*R),d);r.near=.045;r.far=n;if(r.intersectObjects(L,false).length)k++}return k}
const inclina=()=>V3(0,1,0);
// ponto do capô mais perto da turbina que tenha chapa em volta e caminho livre até lá
function ponto(cp,fr,L){const[x0,,z0]=fr.toArray();let melhor=null,nota=1e9,vistos=0;const t=new T.Mesh(cp.H.geometry,breu);t.matrixWorld.copy(cp.M);const bate=(x,z)=>{ray.set(V3(x,2.6,z),V3(0,-1,0));const L=[];t.raycast(ray,L);return L.sort((a,b)=>a.distance-b.distance)[0]},C=[];for(let i=-15;i<=15;i++)for(let j=-15;j<=15;j++){const x=x0+i*.025,z=z0+j*.025;if(Math.abs(x)<.60&&Math.abs(x)>.10)C.push([Math.hypot(i,j),x,z])}C.sort((a,b)=>a[0]-b[0]);
 for(const[,x,z]of C){const h=bate(x,z);if(!h)continue;const v=[[.075,0],[-.075,0],[0,.09],[0,-.09]].map(([a,b])=>bate(x+a,z+b));if(v.some(q=>!q||Math.abs(q.point.y-h.point.y)>.030))continue;const n=V3(v[1].point.y-v[0].point.y,.15,(v[3].point.y-v[2].point.y)*.15/.18).normalize();const pt=h.point.clone(),pe=pt.clone().addScaledVector(inclina(pt),-.115),q=batidas(L,fr,pe)+batidas(L,pe,pt),v0=q*.12+Math.hypot(x-x0,z-z0);if(v0<nota){nota=v0;melhor={p:pt,n,q}}if(++vistos>90||q===0&&vistos>8)break}return melhor&&{...melhor,L:inclina(),meio:[],pai:cp.H,MP:cp.M,bate:(r)=>{const L=[];t.raycast(r,L);return L.sort((a,b)=>a.distance-b.distance)[0]},alto:.125}}
// canto do para-choque do lado da turbina: chapa lisa, longe de farol, placa e grade
function canto(car,B,fr,L){const lista=[],v=o=>{if(!o.visible||o.userData.motor)return;if(o.isMesh&&!o.isInstancedMesh)lista.push(o);o.children.forEach(v)};v(car);const sd=Math.sign(fr.x)||1,inv=B.matrixWorld.clone().invert(),Rm=new T.Matrix4().extractRotation(B.matrixWorld);
 const tiro=(x,y)=>{ray.set(V3(x,y,-3.4).applyMatrix4(B.matrixWorld),V3(0,0,1).transformDirection(Rm));const h=ray.intersectObjects(lista,false)[0];if(!h||h.object.material.transparent||h.object.material.map)return null;return{p:h.point.applyMatrix4(inv),o:h.object}};
 const G=new Map(),n=new Map();for(let i=0;i<=13;i++)for(let j=0;j<=14;j++){const h=tiro(sd*(.34+i*.025),.22+j*.025);if(h){G.set(i+','+j,h);n.set(h.o.material,(n.get(h.o.material)||0)+1)}}
 const mat=[...n].sort((a,b)=>b[1]-a[1])[0]?.[0];let m=null,nota=1e9;
 // se não há chapa lisa, aceita mais curva e depois um pedaço menor
 for(const[K,lim,so]of[[2,.075,1],[2,.14,0],[1,.08,0],[1,.16,0]]){if(m)break;for(const[k,h]of G){const mt=so?mat:h.o.material;if(h.o.material!==mt)continue;const[i,j]=k.split(',').map(Number),v=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]].map(([a,b])=>G.get((i+a*K)+','+(j+b*K)));if(v.some(q=>!q||q.o.material!==mt))continue;const sal=Math.max(...v.map(q=>Math.abs(q.p.z-h.p.z)));if(sal>lim)continue;
  const nr=V3(v[0].p.x-v[1].p.x,0,v[0].p.z-v[1].p.z).cross(V3(0,v[2].p.y-v[3].p.y,v[2].p.z-v[3].p.z)).normalize();if(nr.z>0)nr.negate();const q=sal*5+Math.abs(Math.abs(h.p.x)-.56)*1.2+Math.abs(h.p.y-.43)*1.1;if(q<nota){nota=q;m={p:h.p.clone(),n:nr}}}}
 if(!m)return null;const D=V3(sd*.34,0,-1).normalize(),pe=m.p.clone().addScaledVector(D,-.115);let bom=null,bn=99;
 for(const dx of[0,-.06,.06,-.12])for(const dy of[.03,.12,.22,-.04])for(const z of[.16,.26,.36]){const c=V3(pe.x+sd*dx,pe.y+dy,Math.min(pe.z+z,fr.z-.02)),q=batidas(L,fr,c)+batidas(L,c,pe)+Math.abs(dx)+Math.abs(dy)*.5;if(q<bn){bn=q;bom=c}}
 return{...m,L:D,meio:[bom],q:bn|0,pai:B,MP:new T.Matrix4(),alto:.060,bate:r=>{const h=ray.intersectObjects(lista,false)[0];return h&&{point:h.point.applyMatrix4(inv)}}}}
const raizDe=(g,B)=>{while(g.parent!==B)g=g.parent;return g};
function pecas(B,g){const L=[],r=raizDe(g,B),v=(o,topo)=>{if(!topo&&!o.visible||o.userData.dp)return;if(o.isMesh&&!o.isInstancedMesh){L.push(o)}o.children.forEach(c=>v(c))};v(r,true);return L}
function faz(car,B,g,cp,onde){const b=g.userData.boca,f=frente(b,.055),Mc=new T.Matrix4().copy(B.matrixWorld).invert().multiply(g.matrixWorld),fr=V3(...f).applyMatrix4(Mc),p=onde==='capo'?ponto(cp,fr.clone(),pecas(B,g)):canto(car,B,fr.clone(),pecas(B,g));if(!p)return null;const s=Math.sign(p.p.x)||1,L=p.L,y=p.p,pe=y.clone().addScaledVector(L,-.115),G=new T.Group();B.add(G);
 // a turbina fica num grupo que pode estar deslocado: tudo aqui é medido no carro
 const l=v=>v.toArray(),boca=V3(...b.p).applyMatrix4(Mc);
 const pts=[boca,fr.distanceTo(pe)<.10?fr.lerp(pe,.3):fr,...p.meio,pe,y.clone().addScaledVector(L,.03)];
 cano(pts.map(l),R,inox,G,{raio:.075});anel(G,l(pe.clone().addScaledVector(L,.045)),V3(...L).toArray(),R+.001);anel(G,l(boca.clone().lerp(fr,.35)),V3(...b.d).transformDirection(Mc).toArray(),R+.002);
 // boca cortada na diagonal, com a cor de quem esquentou
 const q=new T.Group(),h=p.alto-.028;q.position.set(...l(y.clone().addScaledVector(L,.028)));q.quaternion.setFromUnitVectors(V3(0,1,0),V3(...L));G.add(q);const corte=(r,y0,inv)=>{const c=new T.CylinderGeometry(r,r,h,48,10,true),P=c.attributes.position,U=c.attributes.uv;for(let i=0;i<P.count;i++){const k=(P.getY(i)+h/2)/h;U.setY(i,.12+k*(p.alto>.1?.62:.5));P.setY(i,y0+k*(h-y0-s*P.getX(i)/R*.030))}c.computeVertexNormals();return c};
 mesh(corte(R,0),tostado(inox,.8),q);mesh(corte(R-.0035,.0),std(0x17130f,.85,.3,{side:T.BackSide}),q);const lab=new T.TorusGeometry(R-.0016,.0022,8,56),P=lab.attributes.position;for(let i=0;i<P.count;i++){const x=P.getX(i),yy=P.getY(i),z=P.getZ(i);P.setXYZ(i,x,h+z-s*x/R*.030,yy)}lab.computeVertexNormals();mesh(lab,mold,q);mesh(new T.CircleGeometry(R-.003,36),breu,q,0,.012,0,[-Math.PI/2,0,0]);
 // moldura parafusada na chapa: presa ao capô, abre junto com ele
 const m=new T.Group(),D=new T.Matrix4().compose(p.p.clone().addScaledVector(p.n,.0012),new T.Quaternion().setFromUnitVectors(V3(0,1,0),p.n),V3(1,1,1));m.matrixAutoUpdate=false;m.matrix.copy(p.MP).invert().multiply(D);p.pai.add(m);
 // a chapa do capô é curva: a moldura acompanha a altura dela ponto a ponto
 const N=40,Di=D.clone().invert(),W=onde==='capo'?new T.Matrix4():B.matrixWorld;const alt=(x,z)=>{const o=V3(x,.08,z).applyMatrix4(D).applyMatrix4(W);ray.set(o,p.n.clone().negate().transformDirection(W));const h=p.bate(ray);if(!h)return 0;const y=h.point.applyMatrix4(Di).y;return Math.abs(y)<.05?y:0};
 const A=[[.014,.007],[.030,.024]].map(([a,b])=>Array.from({length:N},(_,i)=>{const w=i/N*Math.PI*2,x=Math.cos(w)*(R+a),z=Math.sin(w)*(R+b);return[x,alt(x,z),z]}));
 const faixa=q=>{const P=[],I=[];q.forEach(([k,y])=>{for(let i=0;i<N;i++){const a=A[0][i],b=A[1][i];P.push(a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k+y,a[2]+(b[2]-a[2])*k)}});for(let r=0;r<q.length-1;r++)for(let i=0;i<N;i++){const n=(i+1)%N,a=r*N+i,b=r*N+n;I.push(a,b,a+N,b,b+N,a+N)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();return g};
 mesh(faixa([[0,-.004],[0,.003],[.12,.0042],[.88,.0042],[1,.003],[1,-.003]]),mold,m);
 {const P=[0,A[0].reduce((q,a)=>q+a[1],0)/N+.0016,0],I=[];for(const a of A[0])P.push(a[0],a[1]+.0016,a[2]);for(let i=0;i<N;i++)I.push(0,1+(i+1)%N,1+i);const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();mesh(g,breu,m)}
 for(let i=0;i<6;i++){const k=Math.round((i+.5)*N/6)%N,a=A[0][k],b=A[1][k];mesh(cy(.0036,.0036,.004,6),mold,m,(a[0]+b[0])/2,(a[1]+b[1])/2+.0055,(a[2]+b[2])/2)}
 G.traverse(o=>{if(o.isMesh){o.userData.motor=1;o.castShadow=o.receiveShadow=true}});m.traverse(o=>{if(o.isMesh)o.receiveShadow=true});return{G,m,q:p.q}}
// muda quando o para-choque troca
const frenteDe=car=>{const L=[],v=o=>{if(!o.visible||o.userData.motor)return;if(o.isMesh)L.push(o.id);o.children.forEach(v)};v(car);return L.join()};
// on: false, 'capo' ou 'choque'
export function saida(car,on){const cp=car.userData.cp;if(!cp)return;car.updateMatrixWorld(true);car.traverse(g=>{if(g.userData.boca&&(on||g.userData.sc))cp.L=(cp.L||new Set()).add(g)});let moldura=null;for(const g of cp.L||[]){const u=on&&visivel(g,cp.B);if(u){const k=on+pecas(cp.B,g).map(o=>o.id).join()+(on==='choque'?frenteDe(car):'');if(k!==g.userData.sk){const a=g.userData.sc;if(a){a.G.removeFromParent();a.m.removeFromParent();for(const x of[a.G,a.m])x.traverse(o=>o.geometry?.dispose())}g.userData.sk=k;g.userData.sc=faz(car,cp.B,g,cp,on)}}const q=g.userData.sc;if(!q)continue;q.G.visible=u;q.m.visible=u;for(const o of g.children)if(o.userData.dp)o.visible=!u}}
