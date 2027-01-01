// Oficina comum a todos os carros: pintura, materiais, pneus, rodas, freios e formas. Metros; -Z é a frente, -X é o motorista.
import * as T from './lib/three.module.js';
import {GLTFLoader} from './lib/GLTFLoader.js';
import {std,box} from './garagem.js';
import {m28,raiada,disco,aco,ralinho,orbital,weld,forquilha,malha,colmeia,cinco,leque,vv,contornos} from './rodas.js';
import {mergeGeometries} from './lib/utils/BufferGeometryUtils.js';
// A página não pode dar fetch em blob:, então as texturas dos modelos entram por <img>.
self.createImageBitmap=undefined;
export const DS={side:T.DoubleSide},ph=o=>new T.MeshPhysicalMaterial({...DS,...o}),V3=(...a)=>new T.Vector3(...a);
export const cy=(a,b,h,n=24)=>new T.CylinderGeometry(a,b,h,n);
// grão da tinta metálica: cada floco aponta para um lado. Some de longe, antes de virar chuvisco
function grao(m){if(m.userData.gr)return m.userData.gr;const u=m.userData.gr={value:0},a=m.onBeforeCompile;m.onBeforeCompile=(s,r)=>{a?.call(m,s,r);s.uniforms.gr=u;s.vertexShader='varying vec3 vG;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvG=position;');
 s.fragmentShader='uniform float gr;varying vec3 vG;\n'+s.fragmentShader.replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
 if(gr>0.){vec3 p=vG*700.;float w=1.-smoothstep(.35,1.6,max(length(dFdx(p)),length(dFdy(p))));if(w>0.){vec3 c=floor(p),h=fract(sin(vec3(dot(c,vec3(12.7,31.1,74.7)),dot(c,vec3(26.9,18.3,24.6)),dot(c,vec3(11.3,27.1,12.4))))*4375.5)-.5;normal=normalize(normal+h*gr*w);}}`)};const k=m.customProgramCacheKey;m.customProgramCacheKey=()=>k.call(m)+'grao';return u}
export function pinta(m,hex,tipo='solida'){const c=new T.Color(hex),l=(c.r+c.g+c.b)/3,esc=l<.02;m.color.copy(c);if(esc)m.color.lerp(new T.Color(0x24272c),.12);if(l>.55)m.color.multiplyScalar(.80);m.metalness=0;m.roughness=.55;m.specularIntensity=esc?.12:.2;m.clearcoat=1;m.clearcoatRoughness=.035;grao(m).value=0;m.iridescence=0;
 if(tipo==='metalica'){m.color.multiplyScalar(.9);m.metalness=.52;m.roughness=.42;m.specularIntensity=.55;grao(m).value=.20}
 if(tipo==='perolizada'){m.metalness=.28;m.roughness=.44;grao(m).value=.11;m.iridescence=.55;m.iridescenceIOR=1.45;m.iridescenceThicknessMinimum=m.iridescenceThicknessMaximum=260}
 if(tipo==='fosca'){m.clearcoat=0;m.roughness=.62;m.metalness=.12;m.specularIntensity=.55}
 m.needsUpdate=true}
export const vidro=(o,c=0x080b0c)=>ph({forceSinglePass:true,color:c,roughness:.02,transparent:true,opacity:o,clearcoat:1,clearcoatRoughness:.01,depthWrite:false});
export const lente=(c,o)=>ph({forceSinglePass:true,color:c,roughness:.12,transparent:true,opacity:o,clearcoat:1,clearcoatRoughness:.03});
export const plast=std(0x0e0e0f,.55,0,DS),cromo=std(0xc6c9cc,.07,1,DS),piano=ph({color:0x050506,roughness:.3,clearcoat:1,clearcoatRoughness:.03}),inter=std(0x1d1c1b,.85,0,DS),preto=std(0x050505,.95,0,DS),textu=std(0x101011,.82,0,DS);
export const sombra=o=>{o.traverse(m=>{if(m.isMesh)m.castShadow=m.receiveShadow=!m.material.transparent});return o};
export const mesh=(g,m,p,x=0,y=0,z=0,r)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);if(r)o.rotation.set(...r);p?.add(o);return o};
export const geo=(V,I)=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(V.flat(),3));g.setIndex(I);g.computeVertexNormals();return g};
// casca entre seções de mesmo número de pontos: lisa no comprimento, com quina entre as faces da seção
export const casca=(L,fecha=true)=>{const n=L[0].length,I=[],V=[],q=fecha?n:n-1;for(let j=0;j<q;j++){const k=(j+1)%n,b=V.length;L.forEach(s=>V.push(s[j],s[k]));for(let i=0;i<L.length-1;i++){const a=b+i*2;I.push(a,a+1,a+3,a,a+3,a+2)}}if(fecha)for(const e of[L[0],L.at(-1)]){const b=V.length;V.push(...e);for(let j=1;j<n-1;j++)I.push(b,b+j,b+j+1)}return geo(V,I)};
// pele lisa: arredonda cada seção (n pontos por trecho) e divide os vértices, sem quina entre as faces
export const pele=(L,n=4)=>{const V=[],I=[];let m;L.forEach(q=>{const c=new T.CatmullRomCurve3(q.map(a=>V3(...a)),false,'centripetal').getPoints((q.length-1)*n);m=c.length;c.forEach(a=>V.push(a.toArray()))});for(let i=0;i<L.length-1;i++)for(let j=0;j<m-1;j++){const a=i*m+j;I.push(a,a+1,a+m+1,a,a+m+1,a+m)}return geo(V,I)};
// borracha de vedação: acha a borda aberta do vidro e passa um perfil fino por cima dela. larg: quanto entra no vidro
export function vedacao(m,larg,m2,pai,alt=.004,fora=.004){const g=m.geometry,a=g.attributes.position,I=g.index.array,K=new Map(),id=[],P=[],N=[];for(let i=0;i<a.count;i++){const k=[a.getX(i),a.getY(i),a.getZ(i)].map(v=>Math.round(v*2e3)).join();let j=K.get(k);if(j===undefined){K.set(k,j=P.length);P.push(V3(a.getX(i),a.getY(i),a.getZ(i)));N.push(V3())}id.push(j)}
 const E=new Map(),u=V3(),w=V3();for(let i=0;i<I.length;i+=3){const t=[0,1,2].map(k=>id[I[i+k]]);u.subVectors(P[t[1]],P[t[0]]);w.subVectors(P[t[2]],P[t[0]]);u.cross(w);for(const v of t)N[v].add(u);for(let e=0;e<3;e++){const x=t[e],y=t[(e+1)%3],k=x<y?x+'_'+y:y+'_'+x;E.set(k,E.has(k)?null:[x,y])}}
 const nx=new Map();for(const e of E.values())if(e)nx.set(e[0],e[1]);const L=[];while(nx.size){const o=nx.keys().next().value,l=[];let v=o;while(nx.has(v)){l.push(v);const n=nx.get(v);nx.delete(v);v=n}if(l.length>8&&v===o)L.push(l)}
 const G=[];for(const l of L){const C=new T.CatmullRomCurve3(l.map(i=>P[i]),true,'centripetal'),len=C.getLength();if(len<.35)continue;const n=Math.min(260,Math.round(len/.014)),pt=C.getSpacedPoints(n).slice(0,n),S=[];const nm=pt.map(p=>{let b=0,d=9;for(const i of l){const q=P[i].distanceToSquared(p);if(q<d){d=q;b=i}}return N[b].clone().normalize()});
  for(let i=0;i<n;i++){const p=pt[i],t=V3().subVectors(pt[(i+1)%n],pt[(i+n-1)%n]).normalize(),no=V3();for(let k=-3;k<=3;k++)no.add(nm[(i+k+n)%n]);no.normalize();if(no.x*p.x<0&&Math.abs(p.x)>.35||Math.abs(p.x)<=.35&&no.z*p.z<0)no.negate();const s=V3().crossVectors(no,t).normalize(),mid=V3();S.push({p,no,s})}
  const ce=pt.reduce((a,b)=>a.add(b),V3()).divideScalar(n),sg=S.reduce((q,o)=>q+Math.sign(V3().subVectors(ce,o.p).dot(o.s)),0)<0?-1:1,sec=S.map(({p,no,s})=>[[-fora,-.003],[-fora,alt*.6],[-fora*.3,alt],[larg*.7,alt],[larg,alt*.4],[larg,-.003]].map(([d,h])=>p.clone().addScaledVector(s,d*sg).addScaledVector(no,h).toArray()));sec.push(sec[0]);G.push(casca(sec,false))}
 return G.length?mesh(mergeGeometries(G),m2,pai):null}
// estrias verticais no vidro do farol antigo
export function estrias(m,passo=.011,forca=2.2){const p=m.geometry.attributes.position,uv=new Float32Array(p.count*2);for(let i=0;i<p.count;i++){uv[i*2]=(p.getX(i)-p.getZ(i)*.5*Math.sign(p.getX(i)))/passo;uv[i*2+1]=p.getY(i)/.05}m.geometry.setAttribute('uv',new T.BufferAttribute(uv,2));const c=document.createElement('canvas');c.width=64;c.height=64;const x=c.getContext('2d');for(let i=0;i<64;i++){const v=Math.round(255*Math.sin(i/64*Math.PI));x.fillStyle=`rgb(${v},${v},${v})`;x.fillRect(i,0,1,64)}const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;m.material=m.material.clone();m.material.bumpMap=t;m.material.bumpScale=forca;return m}
export const v2=a=>a.map(p=>new T.Vector2(...p));
export const torno=(pts,n=64)=>{const q=new T.LatheGeometry(v2(pts),n);q.rotateZ(-Math.PI/2);return q}; // [raio, x]
export const cil=(r,h,x,n=40)=>{const q=new T.CylinderGeometry(r,r,h,n);q.rotateZ(-Math.PI/2);q.translate(x,0,0);return q};
export const curva=pts=>new T.CatmullRomCurve3(pts.map(a=>V3(...a)),false,'catmullrom',.35);
export const tubo=(pts,r,m,p,n=48)=>mesh(new T.TubeGeometry(curva(pts),n,r,14),m,p);

// ---------- arquivos ----------
export const L=new GLTFLoader(),cache={},ESC={argo:2.6,up:2.6,kanovo:2.6,onix:2.6,celta:2.6,paredao:2.6,saveirog3:2.9,golg3:2.9,kombi:2.9,f147:2.6,escort:2.4,kadett:2.4,supra:2.9,corsa:2.4,monza:2.4,astra:2.4,skyline:2.9,civic10:2.9,fusca:2.6,voyage:2.6,saveiro:2.6,uno:2.6,lancer:2.9,opala:2.9,ka:2.6,gol:2.6,passat:2.9,golf:2.8,bmw:2.9,civic:2.8,etios:2.4,chevette:2.6,motor14:1.2};
async function traz(n,prog){for(let v=0;;v++){const c=new AbortController();let t;const vigia=()=>{clearTimeout(t);t=setTimeout(()=>c.abort(),2e4)};
 try{vigia();const r=await fetch(`m/${n}.glb`,{signal:c.signal});if(!r.ok)throw Error(n);const rd=r.body.getReader(),ch=[];let k=0;for(;;){const{done,value}=await rd.read();if(done)break;vigia();ch.push(value);k+=value.length;prog?.(k)}return await new Blob(ch).arrayBuffer()}
 catch(e){if(v>=2)throw e;await new Promise(f=>setTimeout(f,800*(v+1)))}finally{clearTimeout(t)}}}
export async function baixa(n,prog){const ab=await traz(n,prog);
 const g=await L.parseAsync(ab,''),o={},e=ESC[n]||1.25; // posições vêm em 16 bits
 g.scene.traverse(m=>{if(!m.isMesh)return;const a=m.geometry.attributes.position,F=new Float32Array(a.count*3);for(let i=0;i<a.count;i++){F[i*3]=a.getX(i)*e;F[i*3+1]=a.getY(i)*e;F[i*3+2]=a.getZ(i)*e}m.geometry.setAttribute('position',new T.BufferAttribute(F,3));m.geometry.computeBoundingSphere();m.geometry.computeBoundingBox();o[m.name]=m});return o}
export const pega=n=>cache[n]??=baixa(n).catch(e=>{delete cache[n];throw e});

export function espiral(r,h,n,f){const p=[],N=n*20|0;for(let i=0;i<=N;i++){const u=i/N,a=u*n*6.2832;p.push(V3(Math.cos(a)*r,u*h,Math.sin(a)*r))}return new T.TubeGeometry(new T.CatmullRomCurve3(p),N,f,8)}
export const suave=L=>L.map((q,i)=>{const a=L[Math.max(0,i-1)],b=L[Math.min(L.length-1,i+1)];return[q[0],(a[1]+2*q[1]+b[1])/4,(a[2]+2*q[2]+b[2])/4]});
export function carbono(){const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');for(let j=0;j<8;j++)for(let i=0;i<8;i++){const v=(i+j)%4<2,g=v?x.createLinearGradient(i*16,0,i*16+16,0):x.createLinearGradient(0,j*16,0,j*16+16),a=v?['#0b0b0c','#2b2c2f','#0b0b0c']:['#060607','#151618','#060607'];a.forEach((q,k)=>g.addColorStop(k/2,q));x.fillStyle=g;x.fillRect(i*16,j*16,16,16)}
 const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return ph({map:t,roughness:.45,specularIntensity:.5,clearcoat:1,clearcoatRoughness:.04})}

export const brilho=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.12,'rgba(255,255,255,.55)');g.addColorStop(.4,'rgba(255,255,255,.10)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,128,128);return new T.CanvasTexture(c)})();
export const kelvin={quente:[1,.80,.52],branca:[1,.94,.84],fria:[.78,.89,1]};
export const molaM=ph({color:0x1b1c1e,roughness:.4,clearcoat:.6}),hasteM=std(0x5d6063,.25,.9),corpoAm=ph({color:0x15161a,roughness:.45,clearcoat:.4}),regM=std(0xb99a4a,.3,.85);

// ---------- pneu e roda ----------
export const pneuM=std(0x0b0b0c,.9,0,{...DS,bumpScale:1.4,envMapIntensity:.6});
{const c=document.createElement('canvas');c.width=512;c.height=256;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,512,256);x.fillStyle='#222';for(let i=0;i<16;i++){const u=i*32;x.beginPath();x.moveTo(u,78);x.lineTo(u+7,78);x.lineTo(u+22,112);x.lineTo(u+15,112);x.fill();x.beginPath();x.moveTo(u+16,178);x.lineTo(u+23,178);x.lineTo(u+8,144);x.lineTo(u+1,144);x.fill()}
 const t=new T.CanvasTexture(c);t.wrapS=T.RepeatWrapping;t.repeat.set(5,1);t.anisotropy=8;pneuM.bumpMap=t}
// letras em relevo na lateral, genéricas
export const lc=document.createElement('canvas');lc.width=lc.height=1024;const lt=new T.CanvasTexture(lc);lt.anisotropy=8;const letraM=std(0x34353a,.7,0,{map:lt,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}),anel=new T.RingGeometry(.80,1,96,1);
export const rimM=ph({color:0xc9c9c9,metalness:.6,roughness:.36,clearcoat:.5,clearcoatRoughness:.15}),abaM=std(0xc4c6c8,.17,.92,DS),porcaM=std(0xb9bab8,.25,.9,DS),capaM=std(0x141518,.45,.3,DS),escM=std(0x050505,.9,0,DS);
const cubo={};
// flange com a furação do carro por cima do miolo do modelo, que vem com 5 ou 6 furos
function flange(face,nf=4){let x=-9;const p=face.attributes.position;for(let i=0;i<p.count;i++)if(Math.hypot(p.getY(i),p.getZ(i))<.30)x=Math.max(x,p.getX(i));const g=new T.Group();x+=.012;
 mesh(torno([[0,x],[.325,x],[.352,x-.014],[.362,x-.05],[.37,x-.16]]),rimM,g);for(let i=0;i<nf;i++){const a=i*Math.PI*2/nf+.78,y=.246*Math.cos(a),z=.246*Math.sin(a);mesh(cil(.052,.004,x+.001,28),escM,g,0,y,z);mesh(cil(.036,.03,x+.008,6),porcaM,g,0,y,z)}
 mesh(torno([[0,x+.028],[.10,x+.024],[.122,x+.012],[.126,x-.01]]),capaM,g);return g}
const tambor=torno([[.95,-.22],[.91,-.32],[.90,-.45],[.90,-.80],[.99,-.86]]);
const beira=[[.955,-.02],[.972,.016],[.988,.026],[1.006,.022],[1.018,.008],[1.02,-.03]],barril=[[.93,-.80],[1.0,-.80],[1.0,-.76],[.90,-.70],[.875,-.20],[.90,-.10],[.935,-.055],...beira];
// d: quanto a face entra em relação à borda, em raios do aro. A bacia tem degrau e canto vivo
const fundoB=d=>{const k=[[.93,-.80-d*.5],[1.0,-.80-d*.5],[1.0,-.76-d*.5],[.90,-.70-d*.5],[.875,-.22-d],[.90,-.12-d]];return torno(k,72)},bacia=d=>mergeGeometries([torno([[.86,-.10-d],[.928,-.075-d],[.932,-.06-d],[.934,-.05]],96),torno([[.934,-.05],[.955,-.036],[.957,-.018]],96),torno([[.957,-.018],...beira.slice(1)],96)]);
// bico de encher e contrapeso
const bico=d=>mergeGeometries([cil(.014,.10,-.045-d*.5,12),cil(.021,.045,.020-d*.5,12)].map(g=>{g.rotateX(.33);g.translate(0,.86,.12);return g})),peso=()=>{const g=new T.BoxGeometry(.012,.030,.13);g.translate(-.012,.944,-.05);g.rotateX(2.2);return g};
const POL=/^(weld|bbs|v7)$/,reb=d=>mergeGeometries(Array.from({length:30},(_,i)=>{const g=cil(.0125,.02,-.045-d,6);g.translate(0,.885,0);g.rotateX(i*Math.PI/15);return g}));
const DES={v:m28,aco:()=>aco(),calota:()=>aco(),ralinho,weld,r10:()=>raiada({n:10,cubo:.13,aro:.085}),r12:()=>raiada({n:14,cubo:.075,aro:.052,base:.30,fundo:-.26}),r5:()=>raiada({n:5,cubo:.27,aro:.20,base:.33}),d5:()=>raiada({n:10,cubo:.10,aro:.09,base:.36,dupla:.34}),r6:()=>raiada({n:6,cubo:.20,aro:.15}),orb:orbital,fuchs:()=>raiada({n:5,cubo:.30,aro:.36,base:.31,perfil:[[0,-.05],[.26,-.05],[.45,-.03],[.80,-.06],[.95,-.11]]}),pingo:()=>disco({n:10,gota:true}),r8:()=>raiada({n:8,cubo:.16,aro:.11}),si:()=>raiada({n:10,cubo:.125,aro:.085,base:.31,dupla:.30,perfil:[[0,-.15],[.24,-.15],[.40,-.10],[.90,-.045]]}),tar:()=>raiada({n:16,cubo:.062,aro:.050,base:.31,dupla:.34,fundo:-.20}),t10:()=>raiada({n:10,cubo:.12,aro:.08,torce:.35,fundo:-.22}),
 y5:()=>forquilha(),y8:()=>forquilha({n:8,w:.095,abre:.215,corte:.63,ponta:.062}),leque:()=>leque(),vv:()=>vv(),estrela:()=>raiada({n:5,cubo:.36,aro:.13,base:.36}),r3:()=>raiada({n:3,cubo:.34,aro:.36,base:.34}),r4:()=>raiada({n:4,cubo:.30,aro:.27,base:.33}),t5:()=>raiada({n:5,cubo:.22,aro:.17,torce:.75,base:.33}),turbina:()=>raiada({n:18,cubo:.070,aro:.085,torce:.55,base:.36,fundo:-.19}),r20:()=>raiada({n:20,cubo:.052,aro:.044,base:.36,fundo:-.23}),d6:()=>raiada({n:12,cubo:.09,aro:.072,base:.34,dupla:.36}),mini:()=>raiada({n:8,cubo:.125,aro:.20,base:.33,perfil:[[0,-.16],[.29,-.16],[.42,-.085],[.95,-.05]]}),cinco:()=>cinco(),malha:()=>malha(),colmeia:()=>colmeia()};
// ícone do desenho: os mesmos contornos da malha, em SVG; as quatro rodas que vêm de arquivo usam um parecido
const PAR={te:()=>raiada({n:6,cubo:.19,aro:.17}),rpf:()=>raiada({n:12,cubo:.11,aro:.075,base:.34,dupla:.36}),v7:()=>raiada({n:7,cubo:.17,aro:.13}),bbs:()=>malha({n:14})},IC={};
export const icone=k=>{if(k in IC)return IC[k];const f=PAR[k]||DES[k];if(!f)return IC[k]='';const e=x=>Math.round(x*47+50),d=contornos(f).map(j=>'M'+j.filter((_,i)=>j.length<40||i%2===0).map(([x,y])=>(x*47+50).toFixed(1)+' '+(50-y*47).toFixed(1)).join('L')+'Z').join('');return IC[k]=`<svg viewBox="0 0 100 100" aria-hidden="true"><path fill-rule="evenodd" d="M3 50a47 47 0 1 0 94 0a47 47 0 1 0-94 0Z${d}"/><circle cx="50" cy="50" r="${e(.112)-50}" class="c"/></svg>`};
// só os últimos desenhos ficam na memória: o mais antigo sai quando entra um quarto
const guard=new Map();function desenhada(k,nf){const c=k+nf;let g=guard.get(c);if(g)guard.delete(c);else g=fundida(k,nf);guard.set(c,g);if(guard.size>3){const[v,o]=guard.entries().next().value;guard.delete(v);for(const q of o)q.g.dispose()}return g}
export function fundida(k,nf=4){const out=[{g:DES[k](),m:rimM},{g:torno([[0,-.23],[.33,-.23],[.35,-.27],[.35,-.36]]),m:rimM}];
  if(k==='calota'){out.push({g:torno([[0,.035],[.10,.032],[.115,.022],[.20,.012],[.30,-.022],[.37,-.075],[.395,-.13],[.40,-.17]]),m:cromo});return out}
  const xp={aco:.03,cinco:.03,ralinho:.03,orb:.05,weld:.13}[k]||0;if(k==='weld')out.push({g:torno([[0,.045],[.15,.04],[.175,.02],[.18,-.05]]),m:abaM});
  if(k!=='weld')out.push({g:torno([[0,-.158+xp],[.095,-.158+xp],[.112,-.168+xp],[.114,-.23]]),m:capaM});const F=[],Q=[];
  for(let i=0;i<nf;i++){const a=i*Math.PI*2/nf+.75,y=.235*Math.cos(a),z=.235*Math.sin(a),f=cil(.052,.006,-.189+xp,24),q=mergeGeometries([cil(.036,.055,-.180+xp,6),cil(.024,.05,-.150+xp,14)]);for(const o of[f,q])o.translate(0,y,z);F.push(f);Q.push(q)}
  out.push({g:mergeGeometries(F),m:escM},{g:mergeGeometries(Q),m:porcaM});return out}
const BD={};function borda3(d,nome){const k=d+(POL.test(nome)&&d?nome:'');return BD[k]??=d?[{g:fundoB(d),m:rimM},{g:bacia(d),m:POL.test(nome)?abaM:rimM},{g:bico(d),m:capaM},{g:peso(),m:porcaM},...(POL.test(nome)?[{g:reb(d),m:porcaM}]:[])]:[{g:torno(barril,96),m:rimM},{g:bico(0),m:capaM},{g:peso(),m:porcaM}]}

export const discoM=std(0x8f9294,.34,.85),ferro=std(0x3b3733,.75,.45),pincaM=ph({color:0x6b6d6e,metalness:.45,roughness:.5});

// jogo de rodas de um carro. PR: raio do pneu; CY: altura do cubo; ZR: eixos; BIT: meia bitola; W: meia largura do pneu
export function rodagem({car,PR,CY,ZR,BIT,W=.092,RAIO,furos=4,df=.130,dt=.128}){const rodas=[],W0=W;let orig,laro='';
function letreiro(aro,cheia,PR){const ch=[aro,!!cheia,PR].join();if(ch===laro)return;laro=ch;const x=lc.getContext('2d'),ri=(RAIO[aro]+(PR-RAIO[aro])*.36)/(RAIO[aro]+(PR-RAIO[aro])*.66),m=512*(1+ri)/2,h=512*(1-ri);x.clearRect(0,0,1024,1024);x.fillStyle='#fff';x.font=`${cheia?900:700} ${h*(cheia?.80:.62)}px sans-serif`;x.textAlign='center';x.textBaseline='middle';
 for(const[t,a0]of[['RADIAL TUBELESS',0],['R'+aro,1.9],['STEEL BELTED',3.6],['R'+aro,5.2]]){let a=a0-t.length*h*.27/m;for(const k of t){x.save();x.translate(512,512);x.rotate(a);x.translate(0,-m);x.fillText(k,0,0);x.restore();a+=h*.54/m}}lt.needsUpdate=true}
const pneus={},PR0=PR,Y0=()=>y0??=car.position.y;let y0;
// W: meia largura do pneu; PR: raio de fora; B: meia largura no assento da roda (pneu esticado ou estufado)
function pneuGeo(aro,W=W0,PR=PR0,B=W){const ch=[aro,W,PR,B].join('_');if(pneus[ch])return pneus[ch];const ks=Object.keys(pneus);if(ks.length>7)for(const k of ks)if(!rodas.some(q=>q.pneu.geometry===pneus[k])){pneus[k].dispose();delete pneus[k];break}const r=RAIO[aro],h=PR-r,w=W;
 const Q=[[r-.012,.022-w],[r+.002,.013-w],[r+.06*h,.009-w],[r+.075*h,.004-w],[r+.12*h,.003-w],[r+.135*h,.006-w],[r+.35*h,-w-.001],[r+.62*h,-w],[r+.80*h,.005-w],[r+.81*h,.002-w],[r+.835*h,.002-w],[r+.84*h,.008-w],[PR-.006,.019-w],[PR-.002,.026-w]].map(([a,b])=>[a,b-(B-W)*Math.max(0,1-Math.max(0,a-r)/(h*.7))]),topo=[];for(const g of[-.042,-.014,.014,.042].map(q=>q*w/.092))topo.push([PR,g-.0045],[PR-.008,g-.0035],[PR-.008,g+.0035],[PR,g+.0045]);
 const q=torno([...Q,...topo,...Q.map(([a,b])=>[a,-b]).reverse()],96),uv=q.attributes.uv,ps=q.attributes.position;for(let i=0;i<uv.count;i++)uv.setY(i,ps.getX(i)/(2*W+.002)+.5);return pneus[ch]=q}
let pedido=0;
// eixos: [{fora, tala, camb}] da frente e de trás. fora e fundo em mm; camb em graus
async function roda({nome='orig',aro=15,cor='#c9c9c9',borda='#c4c6c8',fora=0,tala=0,eixos,bacias=false,letra=false,dR=0}){const PR=PR0+dR/1000,n=++pedido,c=new T.Color(cor),esc=(c.r+c.g+c.b)/3<.06,d=await(DES[nome]?desenhada(nome,furos):nome==='orig'?orig:pega('roda_'+nome));if(n!==pedido)return;
 rimM.color.copy(c);rimM.metalness=esc?.35:.6;rimM.roughness=esc?.38:.36;abaM.color.set(borda);letraM.color.set(letra?0xdedbd2:0x34353a);letraM.roughness=letra?.8:.7;letreiro(aro,letra,PR);car.position.y=Y0()+dR/1000;const u=RAIO[aro]+.004;
 for(const w of rodas){const e=eixos?.[w.t]||{},tl=e.tala??tala,fo=e.fora??fora,cb=(e.camb||0)*Math.PI/180,W=e.l?e.l/2000:tl?Math.max(W0,tl*.0127+.004):W0,B=e.pn?Math.min(W+.018,Math.max(W-.022,tl*.0127+.006)):W;w.g.position.x=w.s*(e.centro!=null?BIT+e.centro/1000:BIT+W0-W+fo/1000);w.g.position.y=CY+Math.sin(Math.abs(cb))*W*.8;w.g.rotation.order='YXZ';w.g.rotation.z=w.s*cb;w.W=W;
  // quanto mais a roda sai com o cubo no lugar, mais funda fica a bacia
  const f=bacias&&nome!=='orig'?Math.round(Math.min(.09,Math.max(0,(fo-2)/1000),W*1.05)/u*40)/40:0,f1=/^(aco|calota|ralinho|orb)$/.test(nome)?Math.max(.1,f):f,ch=[nome,aro,W,f,PR,B].join();if(w.ch===ch)continue;w.ch=ch;
  w.pneu.geometry=pneuGeo(aro,W,PR,B);(w.letra??=mesh(anel,letraM,w.g)).position.x=w.s*(W+.0014+Math.max(0,B-W)*.3);w.letra.rotation.y=w.s*Math.PI/2;w.letra.scale.setScalar(RAIO[aro]+(PR-RAIO[aro])*.66);w.aro.clear();w.aro.scale.setScalar(u);w.aro.position.x=w.s*(B-(nome==='orig'?.004:.012));
  const m=new T.Group();w.aro.add(m);if(f1){m.position.x=-f1;m.scale.set(1,.965,.965)}
  if(Array.isArray(d)){for(const q of d)mesh(q.g,q.m,m);for(const q of borda3(f1,nome))mesh(q.g,q.m,w.aro)}
  else{for(const k in d)if(d[k].geometry)mesh(d[k].geometry,k==='face'?rimM:k==='aba'?abaM:k==='logo'?cromo:porcaM,m);if(nome!=='orig'){m.add((cubo[nome+furos]??=flange(d.face.geometry,furos)).clone());for(const q of borda3(f,nome))if(f||q.m===capaM)mesh(q.g,q.m,w.aro)}if(nome==='orig'&&!d.propria)mesh(tambor,rimM,w.aro)}
  sombra(w.aro)}}
function freio(w){const f=w.freio;f.scale.x=w.s;f.position.x=-w.s*.012;
 if(!w.t){mesh(torno([[.066,.012],[df-.002,.012],[df,.010],[df,-.010],[df-.002,-.012],[.066,-.012]]),discoM,f);mesh(torno([[0,.022],[.062,.022],[.068,.016],[.070,0]]),ferro,f)}
 else mesh(torno([[0,.022],[.10,.022],[.108,.014],[.112,.008],[.112,-.022],[.120,-.026],[.120,-.040],[.05,-.044]]),ferro,f)}
async function pinca(cor){pincaM.color.set(cor||'#6b6d6e');pincaM.metalness=cor?.05:.45;pincaM.clearcoat=cor?1:0;const o=await pega('pinca');for(const w of rodas)if(!w.t&&!w.pinca){w.pinca=mesh(o.pinca.geometry,pincaM,w.freio,-.004,0,0,[1.2,0,0]);w.pinca.scale.set(.085,df*.985,df*.985);sombra(w.pinca)}}


 for(const[x,t]of[[-1,0],[1,0],[-1,1],[1,1]]){const w={s:x,t,g:new T.Group(),aro:new T.Group(),freio:new T.Group()};w.g.add(w.aro,w.freio);w.g.userData.roda=w;w.g.position.set(x*BIT,CY,ZR[t]);w.pneu=mesh(new T.BufferGeometry(),pneuM,w.g);car.add(w.g);rodas.push(w);w.aro.rotation.y=x>0?0:Math.PI;freio(w)}
 // disco no lugar do tambor de trás, com uma ou duas pinças
 async function discoTras(n){const o=n?await pega('pinca'):null;for(const w of rodas)if(w.t){if(n&&!w.dt){const f=w.dt=new T.Group();w.g.add(f);f.scale.x=w.s;f.position.x=-w.s*.012;mesh(torno([[.066,.010],[dt-.002,.010],[dt,.008],[dt,-.008],[dt-.002,-.010],[.066,-.010]]),discoM,f);mesh(torno([[0,.022],[.062,.022],[.068,.016],[.070,0]]),ferro,f);w.p2=[1.2,-1.6].map(a=>{const p=mesh(o.pinca.geometry,pincaM,f,-.004,0,0,[a,0,0]);p.scale.set(.085,dt*.985,dt*.985);return p});sombra(f)}w.freio.visible=!n;if(w.dt){w.dt.visible=!!n;w.p2[1].visible=n>1}}}
 return{rodas,roda,pinca,pneuGeo,discoTras,original:d=>{orig=Promise.resolve(d)}}}
// contorno inferior de uma chapa, lido dos vértices. lado -1: frente
export function borda(malha,lado,xm=.74,zm=.9){const p=malha.geometry.attributes.position,Q=[];for(let i=0;i<=28;i++){const x=-xm+2*xm*i/28,s=[];for(let j=0;j<p.count;j++)if(Math.abs(Math.abs(p.getX(j))-Math.abs(x))<.05&&lado*p.getZ(j)>zm)s.push(j);let y=9,z=-9;for(const j of s)y=Math.min(y,p.getY(j));for(const j of s)if(p.getY(j)<y+.05)z=Math.max(z,lado*p.getZ(j));Q.push(s.length?[x,y,lado*z]:[x])}
 return Q.map((q,i)=>{if(q.length>1)return q;let a=i,b=i;while(a>=0&&Q[a].length<2)a--;while(b<Q.length&&Q[b].length<2)b++;const A=Q[a]||Q[b],B=Q[b]||Q[a],k=a<0||b>=Q.length?0:(i-a)/(b-a);return[q[0],A[1]+(B[1]-A[1])*k,A[2]+(B[2]-A[2])*k]})}
export function placaNeutra(){const c=document.createElement('canvas');c.width=512;c.height=168;const x=c.getContext('2d');x.fillStyle='#d9d9d4';x.fillRect(0,0,512,168);x.strokeStyle='#222';x.lineWidth=6;x.strokeRect(3,3,506,162);x.fillStyle='#151515';x.font='700 92px "Barlow Condensed",sans-serif';x.textAlign='center';x.fillText('PROJETINHO',256,122);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return new T.MeshStandardMaterial({map:t,roughness:.5})}

// forro preto dentro do para-lama: arco logo acima do pneu, para não ver através do carro
export function forroRoda(corpo,ZR,R,x0,x1){for(const s of[-1,1])for(const z0 of ZR){const L=[];for(let i=0;i<=24;i++){const a=-.06+i/24*(Math.PI+.12),y=.300+Math.sin(a)*R,z=z0-Math.cos(a)*R;L.push([[s*x1,y,z],[s*x0,y,z]])}const m=mesh(casca(L,false),FR,corpo);m.name='fundo_roda';m.castShadow=false}}
const FR=std(0x050505,.95,0,DS);
