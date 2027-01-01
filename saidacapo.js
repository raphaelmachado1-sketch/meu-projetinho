// Escape do turbo saindo pelo capô (reto para cima) ou de lado, pelo para-lama dianteiro.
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
// para-lama dianteiro do lado da turbina, na frente da roda (-1): lata lisa, longe de pisca, farol e porta
// baixo: na ponta do para-choque, junto da roda, com a ponteira para fora e um pouco para trás
function lado(car,B,fr,L,onde,baixo){const alvo=baixo?[.31,.41]:[.58,.46],y0=baixo?.16:.36;const lista=[],v=o=>{if(!o.visible||o.userData.motor)return;if(o.isMesh&&!o.isInstancedMesh)lista.push(o);o.children.forEach(v)};v(car);const sd=Math.sign(fr.x)||1,inv=B.matrixWorld.clone().invert(),Rm=new T.Matrix4().extractRotation(B.matrixWorld);
 const toca=(y,z)=>{ray.set(V3(sd*1.5,y,z).applyMatrix4(B.matrixWorld),V3(-sd,0,0).transformDirection(Rm));return ray.intersectObjects(lista,false)[0]},pneu=h=>h&&h.object.material.color?.getHex()===0x0b0b0c&&h.object.material.roughness>.8;
 // a roda: onde o raio baixo encontra borracha
 let a=9,b=-9;for(const y of[.14,.10,.18]){for(let z=-1.9;z<-.15;z+=.02){const h=toca(y,z);if(pneu(h)&&Math.abs(h.point.x)>.5){a=Math.min(a,z);b=Math.max(b,z)}}if(b>a)break}if(b<a)return null;const zw=(a+b)/2;
 const G=new Map(),n=new Map();let tot=0;for(let i=0;i<=20;i++)for(let j=0;j<=19;j++){const h=toca(y0+j*.025,zw+onde*(.28+i*.025));if(!h||pneu(h)||h.object.material.transparent||h.object.material.map)continue;G.set(i+','+j,{p:h.point.applyMatrix4(inv),o:h.object});n.set(h.object.material,(n.get(h.object.material)||0)+1);tot++}
 let m=null,nota=1e9;for(const[K,lim]of baixo?[[2,.10],[1,.06],[1,.12]]:[[3,.05],[2,.045],[2,.09],[1,.06]]){if(m)break;for(const[k,h]of G){const mt=h.o.material;if(n.get(mt)<tot*.12)continue;const[i,j]=k.split(',').map(Number),v=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]].map(([a,b])=>G.get((i+a*K)+','+(j+b*K)));if(v.some(q=>!q||q.o!==h.o))continue;const sal=Math.max(...v.map(q=>Math.abs(q.p.x-h.p.x)));if(sal>lim)continue;
  const nr=V3(v[0].p.x-v[1].p.x,0,v[0].p.z-v[1].p.z).cross(V3(v[2].p.x-v[3].p.x,v[2].p.y-v[3].p.y,0)).normalize();if(nr.x*sd<0)nr.negate();if(Math.abs(nr.x)<.6)continue;const q=sal*(baixo?1:3)+Math.abs(Math.abs(h.p.z-zw)-alvo[1])*(baixo?1.6:1)+Math.abs(h.p.y-alvo[0])*(baixo?3.2:.8);if(q<nota){nota=q;m={p:h.p.clone(),n:nr}}}}
 if(!m)return null;const D=m.n.clone().multiplyScalar(baixo?.4:1).add(baixo?V3(sd*.6,-.20,.42):V3(0,-.10,.22)).normalize(),pe=m.p.clone().addScaledVector(D,-.10);let bom=null,bn=99;
 // lata, farol e para-choque o cano não pode atravessar no caminho
 const V=lista.filter(o=>!o.material.map),fora=(a,b)=>{const W=B.matrixWorld;return batidas(V,a.clone().applyMatrix4(W),b.clone().applyMatrix4(W))};
 for(const dx of[.14,.26,.36])for(const dy of[0,.08,.18,-.08])for(const dz of[0,.10,.2]){const c=V3(pe.x-sd*dx,pe.y+dy,pe.z+dz),q=batidas(L,fr,c)+batidas(L,c,pe)+fora(fr,c)*3+fora(c,pe)*3+(Math.abs(dy)+Math.abs(dz))*.8+Math.abs(dx-.18);if(q<bn){bn=q;bom=c}}
 return{...m,L:D,meio:[bom],q:bn|0,pai:B,MP:new T.Matrix4(),...(baixo?{alto:.092,inc:.016,sx:1.16,sz:1.16,justa:1}:{rente:1,alto:.050,sx:.90,sz:1.25}),bate:r=>{const h=ray.intersectObjects(lista,false)[0];return h&&{point:h.point.applyMatrix4(inv)}}}}
const raizDe=(g,B)=>{while(g.parent!==B)g=g.parent;return g};
function pecas(B,g){const L=[],r=raizDe(g,B),v=(o,topo)=>{if(!topo&&!o.visible||o.userData.dp)return;if(o.isMesh&&!o.isInstancedMesh){L.push(o)}o.children.forEach(c=>v(c))};v(r,true);return L}
function faz(car,B,g,cp,onde){const b=g.userData.boca,f=frente(b,.055),Mc=new T.Matrix4().copy(B.matrixWorld).invert().multiply(g.matrixWorld),fr=V3(...f).applyMatrix4(Mc),p=onde==='capo'?ponto(cp,fr.clone(),pecas(B,g)):lado(car,B,fr.clone(),pecas(B,g),-1,onde==='ladoB');if(!p)return null;const s=Math.sign(p.p.x)||1,L=p.L,y=p.p,pe=y.clone().addScaledVector(L,-.115),G=new T.Group();B.add(G);
 // a turbina fica num grupo que pode estar deslocado: tudo aqui é medido no carro
 const l=v=>v.toArray(),boca=V3(...b.p).applyMatrix4(Mc);
 const pts=[boca,fr.distanceTo(pe)<.10?fr.lerp(pe,.3):fr,...p.meio,pe,y.clone().addScaledVector(L,p.rente?-.022:.03)];
 cano(pts.map(l),R,inox,G,{raio:.075});if(!p.rente)anel(G,l(pe.clone().addScaledVector(L,.045)),V3(...L).toArray(),R+.001);anel(G,l(boca.clone().lerp(fr,.35)),V3(...b.d).transformDirection(Mc).toArray(),R+.002);
 // boca cortada na diagonal, com a cor de quem esquentou
 const q=new T.Group(),base=p.rente?-.030:p.justa?.006:.028,h=p.alto-(p.justa?.006:.028),inc=p.inc||(p.rente?.007:.030),sx=p.sx||1,sz=p.sz||1;q.position.set(...l(y.clone().addScaledVector(L,base)));q.scale.set(sx,1,sz);q.quaternion.setFromUnitVectors(V3(0,1,0),V3(...L));G.add(q);const corte=(r,y0,inv)=>{const c=new T.CylinderGeometry(r,r,h,48,10,true),P=c.attributes.position,U=c.attributes.uv;for(let i=0;i<P.count;i++){const k=(P.getY(i)+h/2)/h;U.setY(i,.12+k*(p.alto>.1?.62:.5));P.setY(i,y0+k*(h-y0-s*P.getX(i)/R*inc))}c.computeVertexNormals();return c};
 if(p.justa){const c=mesh(new T.CylinderGeometry(R,R/p.sx,.016,40,1,true),inox,q,0,-.008,0);c.castShadow=true}mesh(corte(R,0),tostado(inox,p.justa?.45:.8),q);mesh(corte(R-.0035,.0),std(0x17130f,.85,.3,{side:T.BackSide}),q);const lab=new T.TorusGeometry(R-.0016,.0022,8,56),P=lab.attributes.position;for(let i=0;i<P.count;i++){const x=P.getX(i),yy=P.getY(i),z=P.getZ(i);P.setXYZ(i,x,h+z-s*x/R*inc,yy)}lab.computeVertexNormals();mesh(lab,mold,q);mesh(new T.CircleGeometry(R-.003,36),breu,q,0,.012,0,[-Math.PI/2,0,0]);
 // moldura parafusada na chapa: presa ao capô, abre junto com ele
 const m=new T.Group(),D=new T.Matrix4().compose(p.p.clone().addScaledVector(p.n,.0012),new T.Quaternion().setFromUnitVectors(V3(0,1,0),p.n),V3(1,1,1));m.matrixAutoUpdate=false;m.matrix.copy(p.MP).invert().multiply(D);p.pai.add(m);
 // a chapa do capô é curva: a moldura acompanha a altura dela ponto a ponto
 const N=40,Di=D.clone().invert(),W=onde==='capo'?new T.Matrix4():B.matrixWorld;const alt=(x,z)=>{const o=V3(x,.08,z).applyMatrix4(D).applyMatrix4(W);ray.set(o,p.n.clone().negate().transformDirection(W));const h=p.bate(ray);if(!h)return 0;const y=h.point.clone().applyMatrix4(Di).y;return Math.abs(y)<.05?y:0};
 const A=[[.014,.007],[.030,.024]].map(([a,b])=>Array.from({length:N},(_,i)=>{const w=i/N*Math.PI*2,x=Math.cos(w)*(R*(p.sx||1)+(p.rente?a*.72:p.justa?a*.62:a)),z=Math.sin(w)*(R*(p.sz||1)+(p.rente?b*.95:p.justa?b*.8:b));return[x,alt(x,z),z]}));
 const faixa=q=>{const P=[],I=[];q.forEach(([k,y])=>{for(let i=0;i<N;i++){const a=A[0][i],b=A[1][i];P.push(a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k+y,a[2]+(b[2]-a[2])*k)}});for(let r=0;r<q.length-1;r++)for(let i=0;i<N;i++){const n=(i+1)%N,a=r*N+i,b=r*N+n;I.push(a,b,a+N,b,b+N,a+N)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();return g};
 mesh(faixa([[0,-.004],[0,.003],[.12,.0042],[.88,.0042],[1,.003],[1,-.003]]),mold,m);
 {const P=[0,A[0].reduce((q,a)=>q+a[1],0)/N+.0016,0],I=[];for(const a of A[0])P.push(a[0],a[1]+.0016,a[2]);for(let i=0;i<N;i++)I.push(0,1+(i+1)%N,1+i);const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();mesh(g,breu,m)}
 for(let i=0;i<6;i++){const k=Math.round((i+.5)*N/6)%N,a=A[0][k],b=A[1][k];mesh(cy(.0036,.0036,.004,6),mold,m,(a[0]+b[0])/2,(a[1]+b[1])/2+.0055,(a[2]+b[2])/2)}
 G.traverse(o=>{if(o.isMesh){o.userData.motor=1;o.castShadow=o.receiveShadow=true}});m.traverse(o=>{if(o.isMesh)o.receiveShadow=true});return{G,m,q:p.q}}
// muda quando o para-choque ou o para-lama troca
const frenteDe=car=>{const L=[],v=o=>{if(!o.visible||o.userData.motor)return;if(o.isMesh)L.push(o.id);o.children.forEach(v)};v(car);return L.join()};
// on: false, 'capo', 'ladoF' (para-lama, na frente da roda) ou 'ladoB' (ponta do para-choque)
export function saida(car,on){const cp=car.userData.cp;if(!cp)return;car.updateMatrixWorld(true);car.traverse(g=>{if(g.userData.boca&&(on||g.userData.sc))cp.L=(cp.L||new Set()).add(g)});let moldura=null;for(const g of cp.L||[]){const u=on&&visivel(g,cp.B);if(u){const k=on+pecas(cp.B,g).map(o=>o.id).join()+(on==='capo'?'':frenteDe(car));if(k!==g.userData.sk){const a=g.userData.sc;if(a){a.G.removeFromParent();a.m.removeFromParent();for(const x of[a.G,a.m])x.traverse(o=>o.geometry?.dispose())}g.userData.sk=k;g.userData.sc=faz(car,cp.B,g,cp,on)}}const q=g.userData.sc;if(!q)continue;q.G.visible=u;q.m.visible=u;for(const o of g.children)if(o.userData.dp)o.visible=!u}}
