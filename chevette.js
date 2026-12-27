// Chevette SL 1976 e tudo que se troca nele. Metros; -Z é a frente, -X é o lado do motorista.
import * as T from 'three';
import {R,S,std,box,ss,semReflexo} from './garagem.js';
import {junta,filtro,cx} from './motor.js';
import {cano,luva,anel,ponteira,silencioso,turbo,bocas,frente} from './canos.js';
import {banco} from './cabine.js';
import {motorAP} from './motores.js';
import {torno,DS,ph,V3,cy,pinta,vidro,plast,cromo,piano,preto,textu,sombra,mesh,casca,v2,curva,tubo,baixa,pega,espiral,suave,carbono,brilho,kelvin,molaM,hasteM,corpoAm,regM,escM,ferro,borda,placaNeutra,rodagem} from './base.js';
export const car=new T.Group(),corpo=new T.Group(),P={};car.add(corpo);S.add(car);
const PR=.2875,CY=PR,ZR=[-.88,1.485],EE=2.365,ALTO=.012,HY=.845,HZ=-.47;
const {rodas,roda,pinca,discoTras,original}=rodagem({car,PR,CY,ZR,BIT:.652,W:.082,RAIO:{13:.1806,14:.193,15:.206}});

// ---------- pintura: faixas e teto saem do shader ----------
const U={f:{value:0},t:{value:0},tc:{value:new T.Color()}},pintura=()=>{const m=ph({color:0xffffff,clearcoat:1,clearcoatRoughness:.03});m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uF:U.f,uT:U.t,uTc:U.tc});s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vO;varying vec3 vN;').replace('#include <begin_vertex>','#include <begin_vertex>\nvO=position;vN=normal;');
 s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vO;varying vec3 vN;uniform float uF,uT;uniform vec3 uTc;').replace('#include <color_fragment>',`#include <color_fragment>
if(uT>.5&&vO.y>.935&&vO.z>-.42)diffuseColor.rgb=uTc;
float ld=step(.60,abs(vO.x))*step(-.9,-abs(vN.y));
if(uF>.5&&uF<1.5&&ld>.5&&vO.z>-1.36&&vO.z<2.36&&((vO.y>.625&&vO.y<.655)||(vO.y>.607&&vO.y<.615)))diffuseColor.rgb=vec3(.42,.012,.012);
if(uF>1.5&&((ld>.5&&vO.y<.47)||(vO.z<-.45&&vN.y>.3&&abs(vO.x)<.34&&abs(vO.x)>.05)))diffuseColor.rgb=vec3(.012);`)};return m};
const M={lata:pintura(),capo:pintura(),grelha:pintura(),aero:pintura(),fibra:ph({color:0x0c0d0e,roughness:.55,clearcoat:.15})};
const vl=vidro(.34),vt=vidro(.34),vd=vidro(.26),aluM=std(0xa3a7a9,.42,.8,DS),polido=std(0xc9cdd0,.18,.95,DS),bor=std(0x101011,.85,0,DS),leite=ph({color:0xa39c82,roughness:.45,transparent:true,opacity:.93}),azul=ph({color:0x14315f,roughness:.45,clearcoat:.4}),fund=std(0x35373a,.62,.5,DS),quenteM=std(0x4a382e,.75,.4,DS),tubM=ph({color:0xa31712,roughness:.45,clearcoat:.5}),alcaM=std(0x141416,.95,0,DS),cintoM=std(0x8f1210,.85,0,DS),conduite=std(0x3a3c3e,.8,0,DS),
 blocoM=std(0x2a2c2f,.6,.35,DS),tampaM=ph({color:0x173a78,roughness:.42,clearcoat:.45}),alarM=ph({color:0x0b0b0c,roughness:.6,clearcoat:.12}),milhaM=ph({color:0xe9eef0,roughness:.10,clearcoat:1,emissive:0x000000}),mostrM=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');x.fillStyle='#0b0c0e';x.fillRect(0,0,128,128);x.translate(64,64);x.strokeStyle='#f2f2ee';for(let i=0;i<=20;i++){const a=2.3+i*.234;x.lineWidth=i%5?2:5;x.beginPath();x.moveTo(Math.cos(a)*56,Math.sin(a)*56);x.lineTo(Math.cos(a)*(i%5?48:42),Math.sin(a)*(i%5?48:42));x.stroke()}x.strokeStyle='#e8481c';x.lineWidth=5;x.beginPath();x.moveTo(0,0);x.lineTo(-34,26);x.stroke();x.fillStyle='#e8481c';x.beginPath();x.arc(0,0,8,0,7);x.fill();const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return new T.MeshStandardMaterial({map:t,roughness:.35,emissive:0xffffff,emissiveMap:t,emissiveIntensity:.25})})();
const COR={lata:M.lata,porta_e:M.lata,porta_d:M.lata,painel_d:M.lata,painel_t:M.lata,churrasq:M.lata,capo:M.capo,pc_d:cromo,pc_t:cromo,friso_arco:cromo,friso_soleira:cromo,retro:cromo,grade:cromo,macaneta:cromo,cromo,borracha:plast,grade_f:plast,farol:cromo,vidro_tras:vt,vidro_lat:vl,vidro_diant:vd,escape_orig:std(0x6c6a66,.55,.7,DS)};
const PONT=std(0xe07a10,.5,0,DS);

// ---------- montagem ----------
const dobra=new T.Group(),luzes=[],EX={},MO={},IN={};export{EX,MO,IN};let carb;
const ray=new T.Raycaster(),bate=(o,d,ms)=>{ray.set(V3(...o),V3(...d));return ray.intersectObjects(ms,false)[0]},topo=(x,z,ms)=>{const h=bate([x,3,z],[0,-1,0],ms);return h&&h.point.y-corpo.position.y};
export async function monta(prog){let a=0,b=0;const[o,m]=await Promise.all([baixa('chevette',k=>prog?.((a=k)+b)),baixa('motor14',k=>prog?.(a+(b=k)))]);carb=carbono();
 for(const k in o){if(k.startsWith('aro_'))continue;const tx=o[k].material.map;let mt=COR[k];if(k==='grelha'){M.grelha.map=tx;mt=M.grelha}else if(!mt)mt=k==='ponteiro'?PONT:std(0xffffff,k==='farol_lente'?.12:.8,0,{...DS,map:tx});const q=new T.Mesh(o[k].geometry,mt);q.name=k;P[k]=q;corpo.add(q)}
 for(const k of['lanterna','lant_base','seta','farol_lente']){const q=P[k].material;q.roughness=.16;q.emissive=new T.Color(k==='farol_lente'?0xffffff:0xff6040);q.emissiveMap=q.map;q.emissiveIntensity=0}
 P.logo.material.transparent=true;P.logo.material.alphaTest=.3;P.logo.material.metalness=.6;P.logo.material.roughness=.3;P.fundo.material.color.set(0x8a8a8a);P.farol_lente.material.color.set(0xeef2f4);
 {const g=P.capo.geometry;g.translate(0,-HY,-HZ);const p=g.attributes.position,uv=new Float32Array(p.count*2);for(let i=0;i<p.count;i++){uv[i*2]=p.getX(i)*9;uv[i*2+1]=p.getZ(i)*9}g.setAttribute('uv',new T.BufferAttribute(uv,2));dobra.position.set(0,HY,HZ);corpo.add(dobra);dobra.add(P.capo);const f=g.clone();mesh(f,std(0x26282a,.8,.1,DS),dobra,0,-.014,0).name='forro_capo';
  for(const s of[-1,1])mesh(box(.035,.018,.78),M.capo,dobra,s*.40,-.075,-.50,[-.09,0,0]);mesh(box(.80,.018,.035),M.capo,dobra,0,-.05,-.14);mesh(box(.80,.018,.035),M.capo,dobra,0,-.12,-.86)}
 P.vareta=mesh(new T.CylinderGeometry(.004,.004,1,8),aluM,corpo);
 {const bb=new T.Box3().setFromBufferAttribute(o.aro_orig.geometry.attributes.position),c=bb.getCenter(V3()),r=(bb.max.y-bb.min.y)/2;const d={propria:1};for(const[k,n]of[['aro_orig','face'],['aro_calota','logo']]){const g=o[k].geometry;g.translate(-bb.min.x,-c.y,-c.z);g.scale(1/r,1/r,1/r);g.rotateY(Math.PI);d[n]={geometry:g}}
  {const p=d.face.geometry.attributes.position;let x=-9;for(let i=0;i<p.count;i++)if(Math.hypot(p.getY(i),p.getZ(i))<.34)x=Math.max(x,p.getX(i));d.logo={geometry:torno([[0,x+.045],[.06,x+.044],[.075,x+.034],[.18,x+.030],[.27,x+.012],[.33,x-.02],[.355,x-.06],[.36,x-.10]])}}original(d)}
 suspensao();exterior();farois();cofre(m);dentro();detalhes();enxuga();sombra(car);for(const k of['forro','fundo','tapete','tampao','painel','volante','ponteiro','banco_t','banco_e','banco_d'])P[k].castShadow=false;
 semReflexo.push(MO.raiz,IN.raiz,P.forro,P.fundo,P.tapete,P.tampao,P.painel,P.volante,P.ponteiro,P.banco_t,P.banco_e,P.banco_d,P.vidro_tras,P.vidro_lat,P.vidro_diant)}

// ---------- chassi: braços sobrepostos na frente, eixo rígido atrás ----------
const sus=new T.Group(),molas=[],CH={};car.add(sus);const f2=(a,b,r,m,p=sus)=>tubo([a,a.map((x,i)=>(x+b[i])/2),b],r,m,p,6);
function suspensao(){const pol=std(0xc02a1a,.5,.1,DS);for(const s of[-1,1]){const z=ZR[0];
  f2([s*.58,.20,z],[s*.24,.215,z-.13],.017,ferro);f2([s*.58,.20,z],[s*.24,.215,z+.13],.017,ferro);f2([s*.55,.42,z],[s*.33,.455,z-.08],.013,ferro);f2([s*.55,.42,z],[s*.33,.455,z+.08],.013,ferro);mesh(box(.035,.25,.05),ferro,sus,s*.575,.31,z);f2([s*.57,.27,z+.11],[s*.20,.27,z+.13],.010,ferro);
  mesh(cy(.066,.066,.012,32),ferro,sus,s*.40,.228,z);molas.push({t:0,mo:mesh(new T.BufferGeometry(),molaM,sus,s*.40,0,z),top:mesh(cy(.066,.060,.014,32),corpoAm,sus,s*.40,0,z),anel:mesh(cy(.070,.070,.03,32),regM,sus,s*.40,.25,z),base:.236,alt:.235,r:.052,f:.0068,n:5.5});
  mesh(cy(.022,.024,.20),corpoAm,sus,s*.40,.34,z);mesh(cy(.009,.009,.16,14),hasteM,sus,s*.40,.50,z);
  // traseira
  mesh(cy(.055,.055,.012,32),ferro,sus,s*.43,CY+.035,ZR[1]-.09);molas.push({t:1,mo:mesh(new T.BufferGeometry(),molaM,sus,s*.43,0,ZR[1]-.09),top:mesh(cy(.055,.05,.014,32),corpoAm,sus,s*.43,0,ZR[1]-.09),anel:mesh(cy(.060,.060,.03,32),regM,sus,s*.43,CY+.055,ZR[1]-.09),base:CY+.042,alt:.215,r:.046,f:.0064,n:5.5});
  const a=new T.Group();a.position.set(s*.47,CY-.03,ZR[1]+.09);a.rotation.set(-.22,0,s*.06);sus.add(a);mesh(cy(.023,.023,.22),corpoAm,a,0,.12,0);mesh(cy(.009,.009,.18,14),hasteM,a,0,.31,0)}
 const E=CH.eixo=new T.Group();sus.add(E);mesh(cy(.036,.036,1.12,24),ferro,E,0,CY,ZR[1],[0,0,Math.PI/2]);const dif=mesh(new T.SphereGeometry(.118,32,22),ferro,E,0,CY,ZR[1]);dif.scale.set(.95,1,1);
 CH.tampa=mesh(new T.SphereGeometry(.108,32,16,0,7,0,1.2),ferro,E,0,CY,ZR[1]+.024,[Math.PI/2,0,0]);for(let i=0;i<10;i++)mesh(cy(.007,.007,.014,6),aluM,E,Math.cos(i*.628)*.108,CY+Math.sin(i*.628)*.113,ZR[1]+.044,[Math.PI/2,0,0]);
 mesh(cy(.030,.045,.30,24),ferro,E,0,CY+.005,ZR[1]-.24,[-Math.PI/2,0,0]);f2([0,CY+.01,ZR[1]-.38],[0,.30,-.06],.030,std(0x6e7072,.45,.7,DS));for(const z of[ZR[1]-.40,-.08])mesh(cy(.042,.042,.05,20),ferro,sus,0,.30,z,[Math.PI/2,0,0]);
 CH.bracos=new T.Group();CH.four=new T.Group();sus.add(CH.bracos,CH.four);for(const s of[-1,1]){f2([s*.44,CY-.07,ZR[1]],[s*.40,.25,ZR[1]-.52],.019,ferro,CH.bracos);for(const[x,y,x2,y2]of[[.46,CY-.09,.42,.22],[.30,CY+.12,.40,.36]]){f2([s*x,y,ZR[1]],[s*x2,y2,ZR[1]-.56],.014,aluM,CH.four);for(const q of[[s*x,y,ZR[1]],[s*x2,y2,ZR[1]-.56]])mesh(new T.SphereGeometry(.022,14,10),regM,CH.four,...q)}}
 CH.pan=[ferro,pol].map(m=>f2([-.50,CY+.05,ZR[1]+.14],[.46,CY+.10,ZR[1]+.14],.013,m));CH.bloq=mesh(cy(.05,.05,.22,8),std(0xe0a020,.4,.6,{...DS,emissive:0x5a3a00}),sus,0,CY,ZR[1],[0,0,Math.PI/2]);CH.bloq.renderOrder=5;CH.bloq.material.depthTest=false;
 // linha de escape até o silencioso
 f2([.24,.20,-.55],[.22,.18,.55],.021,std(0x6c6a66,.55,.7,DS))}
let chM='';const NZ=V3();
export function altura(hf,ht,tipo='orig',corMola){const a=Math.atan((ht-hf)/1000/EE);corpo.rotation.x=a;corpo.position.y=ALTO-hf/1000-.88*Math.sin(a);molaM.color.set(corMola||'#1b1c1e');const ch=[hf,ht,tipo].join();if(ch===chM)return;chM=ch;
 for(const m of molas){const alt=Math.max(.10,m.alt+ALTO-(m.t?ht:hf)/1000);m.mo.geometry.dispose();m.mo.geometry=espiral(m.r,alt,tipo==='orig'?m.n:m.n-1,m.f);m.mo.position.y=m.base;m.top.position.y=m.base+alt+.008;m.anel.visible=tipo==='rosca'}}
// esterço: o kit de ângulo dobra o que as rodas viram
let girar=0,kitA=false;export const esterca=v=>{girar=v;vira()};export const grau=()=>Math.round(girar*(kitA?56:36));
const vira=()=>{for(const w of rodas)if(!w.t)w.g.rotation.y=grau()*Math.PI/180;if(P.volante)IN.gira?.(girar)};
const fant=ph({color:0xa9bcc6,roughness:.15,transparent:true,opacity:.085,depthWrite:false,clearcoat:1}),some=/^(forro|fundo|tapete|tampao|painel|volante|ponteiro|banco|borracha|grade|friso|cromo|macaneta|logo|fundo_roda|farol|lant|seta|retro|escape)/;let rx=false,quer=false;
function poe(on){if(on===rx)return;rx=on;corpo.traverse(m=>{if(!m.isMesh||m.userData.fica)return;if(on){m.userData.x=[m.material,m.visible,m.castShadow];if(some.test(m.name)||m.userData.motor||m.isInstancedMesh)m.visible=false;else m.material=fant;m.castShadow=false}else if(m.userData.x){[m.material,m.visible,m.castShadow]=m.userData.x;delete m.userData.x}})}
export const raioX=on=>{quer=on;poe(on)};

// ---------- exterior ----------
// curva lisa e simétrica por mínimos quadrados em x²: a malha do modelo é irregular na borda
const ajusta=L=>{const f=k=>{const A=[[0,0,0,0],[0,0,0,0],[0,0,0,0]];for(const q of L){const u=q[0]*q[0],b=[1,u,u*u];for(let i=0;i<3;i++){for(let j=0;j<3;j++)A[i][j]+=b[i]*b[j];A[i][3]+=b[i]*q[k]}}for(let i=0;i<3;i++){for(let r=0;r<3;r++)if(r!==i){const m=A[r][i]/A[i][i];for(let c=i;c<4;c++)A[r][c]-=m*A[i][c]}}const w=A.map((r,i)=>r[3]/r[i]);return x=>w[0]+w[1]*x*x+w[2]*x**4},y=f(1),z=f(2);return L.map(q=>[q[0],y(q[0]),z(q[0])])};
function exterior(){car.updateMatrixWorld(true);const lados=[P.lata,P.porta_e,P.porta_d];
 // spoiler de baixo e saia de fibra acompanham o contorno do painel dianteiro
 const L=ajusta(borda(P.painel_d,-1,.66,1.2));EX.lip=mesh(casca(L.map(([x,y,z])=>{const k=Math.max(.05,1-(Math.abs(x)/.66)**4);return[[x*1.03,y+.045,z+.02],[x*1.04,y+.040,z-.012],[x*1.06,y-.02,z-.030*k-.01],[x*1.06,y-.075*k,z-.055*k-.01],[x*1.05,y-.082*k,z-.045*k],[x*1.02,y-.01,z+.03]]})),alarM,corpo);
 EX.bigode=new T.Group();corpo.add(EX.bigode);{const B=[];for(let i=0;i<=32;i++){const x=-.80+1.6*i/32,k=Math.max(0,1-(Math.abs(x)/.80)**5),z=-1.40-.13*k;B.push([[x*.985,.535,z+.06],[x,.525,z-.004],[x,.44,z-.028*k],[x,.33,z-.030*k],[x,.20,z-.060*k],[x,.175,z-.050*k],[x*.99,.185,z+.09]])}mesh(casca(B),M.lata,EX.bigode);mesh(box(.62,.075,.01),escM,EX.bigode,0,.275,-1.5745);for(const s of[-1,1])mesh(box(.15,.05,.01),escM,EX.bigode,s*.50,.40,-1.548,[0,s*.10,0])}
 // alargadores rebitados
 EX.alarg=new T.Group();corpo.add(EX.alarg);{const reb=[],raio=.335,yc=.275;EX.arcos=[];EX.larg=[0,0];for(const s of[-1,1])for(const z0 of ZR){const S2=[],S3=[];
   // contorno da lata: do alto do arco para as pontas, sem degrau onde o raio pega outra peça
   const lx=r=>{const A=[];for(let i=0;i<=30;i++){const a=-.12+3.38*i/30,h=bate([s*2,yc+Math.sin(a)*r+corpo.position.y,z0-Math.cos(a)*r],[-s,0,0],lados);A.push(h?Math.abs(h.point.x):0)}for(const d of[1,-1])for(let i=15+d;i>=0&&i<=30;i+=d)if(Math.abs(A[i]-A[i-d])>.009)A[i]=A[i-d]-(A[i]<A[i-d]?.003:-.003);for(let k=0;k<3;k++)for(let i=1;i<30;i++)A[i]=(A[i-1]+2*A[i]+A[i+1])/4;return A},LA=lx(raio+.085),LB=lx(raio+.03);
   for(let i=0;i<=30;i++){const a=-.12+3.38*i/30,c=Math.cos(a),n=Math.sin(a),x1=LA[i],x0=LB[i],q=(r,x)=>[s*x,yc+n*r,z0-c*r],e=Math.min(1,Math.min(i,30-i)/4+.25),X=Math.max(x0,x1);
    if(i===15)EX.larg[z0===ZR[0]?0:1]=X+.010;
    const sec=l=>[q(raio+.085,x1-.004),q(raio+.080,x1+.006),q(raio+.060,X+.010+.05*l*e),q(raio+.045,X+.010+.32*l*e),q(raio+.030,X+.010+.72*l*e),q(raio+.018,X+.010+.93*l*e),q(raio+.004,X+.010+l*e),q(raio-.007,X+.006+l*e),q(raio-.004,X+.96*l*e),q(raio+.008,X-.03)];S2.push(sec(0));S3.push(sec(1));if(i%3===1)reb.push(q(raio+.066,x1+.013))}const g=casca(S2),a=g.attributes.position.array.slice(),b=casca(S3).attributes.position.array;EX.arcos.push({t:z0===ZR[0]?0:1,g,a,b,m:mesh(g,alarM,EX.alarg)})}
  const im=new T.InstancedMesh(new T.SphereGeometry(.007,10,8),polido,reb.length),q=new T.Matrix4();reb.forEach((p,i)=>{q.setPosition(...p);im.setMatrixAt(i,q)});EX.alarg.add(im)}
 // bico na tampa traseira
 {const D=[],Q=[],W=[];for(let i=0;i<=32;i++){const x=-.66+1.32*i/32;let y=null,z;for(let t=2.20;t<2.52;t+=.005){const h=topo(x*.97,t,[P.lata]);if(h==null||y!=null&&h<y-.02)break;y=h;z=t}if(y==null)continue;Q.push([x,y,z]);W.push([x,topo(x*.97,z-.16,[P.lata])??y,z-.16])}const A=ajusta(Q),B=ajusta(W);for(let i=0;i<A.length;i++){const[x,y,z]=A[i],al=t=>topo(x*.97,z-t,[P.lata])??0,yb=Math.max(B[i][1],al(.16),al(.13)),ym=Math.max(y+.034*(1-(Math.abs(x)/.66)**6*.75),al(.05)+.012,al(.09)+.006),k=1-(Math.abs(x)/.66)**6*.75;D.push([[x,yb+.006,z-.16],[x,Math.max((yb+ym)/2,al(.10)+.008),z-.10],[x,ym+.008,z-.05],[x,y+.066*k+.004,z+.022],[x,y+.060*k,z+.030],[x,y+.012*k,z+.016],[x,y-.02,z+.018],[x,y-.012,z-.06]])}EX.duck=mesh(casca(D),alarM,corpo)}
 // retrovisor do passageiro, espelho do original
 {const g=P.retro.geometry.clone();g.scale(-1,1,1);const i=g.index;for(let k=0;k<i.count;k+=3){const a=i.getX(k);i.setX(k,i.getX(k+1));i.setX(k+1,a)}g.computeVertexNormals();EX.retro2=mesh(g,cromo,corpo);EX.retro2.name='retro2'}
 // ponteiras: 1 abafador esportivo, 2 ponteira grande
 // o cano original termina em (-0,369; 0,295; 2,452), com raio 20 mm
 {const inox=std(0xc9cdd0,.20,.95,DS),x=-.369;EX.esc=[1,2].map(i=>{const g=new T.Group();corpo.add(g);const t=new T.Group();g.add(t);
   if(i===2){t.position.set(x,.295,2.375);ponteira(.034,.165,polido,t,escM);anel(g,[x,.295,2.392],[0,0,1],.0352);return g}
   cano([[-.332,.226,-.60],[-.332,.226,1.12],[-.332,.245,1.45],[x,.272,1.72],[x,.272,1.86]],.0235,inox,g,{raio:.10});silencioso(g,[x,.272,2.03],.062,.36,inox);cano([[x,.272,2.20],[x,.272,2.27],[x,.290,2.34],[x,.290,2.40]],.0235,inox,g,{raio:.04});t.position.set(x,.290,2.385);ponteira(.031,.145,polido,t,escM);return g})}
 const pl=placaNeutra();{const h=bate([0,.36+corpo.position.y,-4],[0,0,1],[P.painel_d,P.pc_d]);P.placaD=mesh(box(.36,.115,.004),pl,corpo,0,.40,(h?.point.z??-1.5)-.075,[0,Math.PI,0]);P.placaT=mesh(box(.36,.115,.004),pl.clone(),corpo,0,.40,2.475);P.placaT.material.emissiveMap=pl.map;const s=mesh(box(.02,.05,.10),plast,corpo,0,.46,2.42)}}
async function asa(){const o=await pega('asa');if(EX.asa)return;const g=EX.asa=new T.Group(),y=topo(0,2.22,[P.lata])??.85;g.position.set(0,y+.03,2.24);g.rotation.y=Math.PI;mesh(o.asa.geometry,piano,g).scale.setScalar(1.12);const p=mesh(o.pe.geometry,plast,g,0,.02,0);p.scale.set(1.12,.75,1.12);corpo.add(g);sombra(g)}

// peças paradas de cada conjunto viram uma malha por material
function enxuga(){const vivo=new Set([...molas.flatMap(m=>[m.mo,m.top,m.anel]),...CH.pan,CH.bloq,CH.eixo,CH.four,CH.bracos]),f=CH.fixo=new T.Group();for(const o of[...sus.children])if(!vivo.has(o))f.add(o);sus.add(f);for(const g of[f,CH.eixo,CH.four,CH.bracos,EX.bigode,IN.concha,IN.cinto,IN.volante,IN.alav,IN.ext,IN.gaiola,IN.gaiola6,LZ.led,LZ.anel,...Object.values(DT)])junta(g);for(const g of[IN.gaiola,IN.gaiola6])g.traverse(o=>o.userData.fica=1);for(const g of[LZ.led,LZ.anel])g.traverse(o=>{o.name='farol_x'});}
// largura por eixo, em mm a partir da lata
let lgA='';export function larguras([f,t]){const k=f+','+t;if(k===lgA)return;lgA=k;for(const r of EX.arcos){const w=(r.t?t:f)/1000,p=r.g.attributes.position;for(let i=0;i<p.array.length;i++)p.array[i]=r.a[i]+(r.b[i]-r.a[i])*w;p.needsUpdate=true;r.g.computeVertexNormals();r.g.computeBoundingSphere()}}
// folga em mm entre o pneu e a beira (do alargador ou da lata). Negativo: pneu para fora
export function folga(v,t){const e=v.roda.eixos[t],W=e.tala?Math.max(.082,e.tala*.0127+.004):.082,c=Math.abs(e.camb)*Math.PI/180,fora=.652+.082-W+e.fora/1000+W*Math.cos(c)-(e.camb<0?1:-1)*Math.sin(c)*PR*.85,b=EX.larg[t]+(v.alarg?v.larg[t]/1000:-.010);return{folga:Math.round((b-fora)*1000),carro:Math.round(Math.max(b,fora)*2000)}}
// ---------- acessórios e peças de competição ----------
const DT={};export{DT};
function detalhes(){const g=n=>{const q=DT[n]=new T.Group();corpo.add(q);return q},cor=corpo.position.y,amar=ph({color:0xc9a227,roughness:.5,clearcoat:.4}),capoY=(x,z)=>{const h=bate([x,3,z],[0,-1,0],[P.capo]);return h?h.point.y-cor:.8};
 // caixa de roda escura: some o cinza que aparecia por dentro do para-lama
 for(const s of[-1,1])for(const z of ZR){const c=new T.CylinderGeometry(.352,.352,.30,48,1,true,-Math.PI*.54,Math.PI*1.08);c.rotateZ(Math.PI/2);c.rotateX(0);const L=[];for(let i=0;i<=32;i++){const a=-.16+3.46*i/32,yy=.275+Math.sin(a)*.334,zz=z-Math.cos(a)*.334;L.push([[s*.715,yy,zz],[s*.44,yy,zz]])}mesh(casca(L,false),escM,corpo).name='fundo_roda'}
 {const q=g('antena'),x=.60,z=-.60,y=(topo(x,z,[P.lata])??.82);mesh(cy(.013,.017,.018,20),cromo,q,x,y+.006,z);let h=0;for(const[r,l]of[[.0042,.20],[.0032,.19],[.0024,.18],[.0017,.18]]){const m=mesh(cy(r,r,l,10),polido,q,x,y+.01+h+l/2,z);h+=l}mesh(new T.SphereGeometry(.0045,10,8),polido,q,x,y+.01+h,z);q.position.set(0,0,0)}
 {const q=g('milha');for(const s of[-1,1]){const x=s*.215,y=.625,z=-1.625;const c=new T.LatheGeometry(v2([[0,.075],[.035,.068],[.060,.045],[.074,.012],[.078,0],[.076,-.008]]),40);c.rotateX(Math.PI/2);mesh(c,cromo,q,x,y,z);mesh(new T.TorusGeometry(.075,.006,10,48),cromo,q,x,y,z-.006);const l=mesh(new T.SphereGeometry(.13,32,10,0,7,0,.60),milhaM,q,x,y,z+.095,[-Math.PI/2,0,0]);mesh(box(.018,.075,.02),plast,q,x,y-.085,z+.03);mesh(box(.05,.008,.08),plast,q,x,.548,z+.055)}}
 // barra entre as torres
 {const q=g('torre');for(const s of[-1,1]){mesh(cy(.070,.070,.006,36),polido,q,s*.445,.711,-.88);mesh(box(.030,.05,.05),polido,q,s*.415,.735,-.85,[0,0,s*.5])}tubo([[-.415,.750,-.845],[0,.768,-.835],[.415,.750,-.845]],.0125,tubM,q,20);for(const s of[-1,1])mesh(cy(.017,.017,.05,20),polido,q,s*.34,.7535,-.8435,[0,0,Math.PI/2])}
 // pinos do capô, presos na própria tampa
 {const q=DT.pinos=new T.Group();dobra.add(q);for(const s of[-1,1]){const x=s*.44,z=-1.27,y=capoY(x,z)+cor*0;const o=new T.Group();o.position.set(x,y-HY+.001,z-HZ);o.rotation.x=.10;q.add(o);mesh(cy(.030,.031,.004,32),polido,o,0,.002,0);mesh(cy(.0055,.0055,.034,14),polido,o,0,.018,0);mesh(new T.TorusGeometry(.011,.0016,8,24),polido,o,0,.022,.012);mesh(cy(.0018,.0018,.045,8),polido,o,0,.022,0,[0,0,Math.PI/2])}}
 // persiana do vidro traseiro
 {const q=g('persiana'),n=9;for(let i=0;i<n;i++){const z0=1.455+i*.047,S=[];for(let j=0;j<=20;j++){const x=-1+2*j/20,m=.50+.085*(i/(n-1)),h=bate([x*m,3,z0],[0,-1,0],[P.vidro_tras,P.lata]);const y=(h?h.point.y-cor:1.1)+.012;S.push([[x*m,y+.004,z0-.004],[x*m,y+.026,z0+.034],[x*m,y+.021,z0+.036],[x*m,y,z0]])}mesh(casca(S),alarM,q)}for(const x of[-.36,0,.36]){const L=[];for(let i=0;i<=8;i++){const z=1.46+i*.043,h=bate([x,3,z],[0,-1,0],[P.vidro_tras,P.lata]),y=(h?h.point.y-cor:1.1)+.008;L.push([[x-.012,y,z],[x+.012,y,z],[x+.012,y+.009,z],[x-.012,y+.009,z]])}mesh(casca(L),alarM,q)}}
 // saia lateral de fibra, na cor do carro
 {const q=g('saia');for(const s of[-1,1]){const S=[];for(let i=0;i<=20;i++){const z=-.52+1.63*i/20,k=Math.min(1,Math.min(i,20-i)/2+.35);S.push([[s*.682,.345,z],[s*(.700+.018*k),.335,z],[s*(.712+.040*k),.262,z],[s*(.712+.052*k),.215,z],[s*(.706+.044*k),.196,z],[s*.66,.200,z],[s*.655,.285,z]])}mesh(casca(S),M.aero,q)}}
 {const q=g('barro');for(const s of[-1,1])for(const z of[ZR[0]+.375,ZR[1]+.375]){mesh(box(.215,.235,.004),tubM,q,s*.690,.190,z,[-.08,0,0]);mesh(box(.215,.018,.008),polido,q,s*.690,.302,z-.008)}}
 // cintas de reboque
 {const q=g('cinta'),f=(x,z,d,Y=.285)=>{const L=[];for(let i=0;i<=18;i++){const a=i/18*Math.PI,r=.055;L.push([[x-.018,Y+Math.cos(a)*.026,z+d*Math.sin(a)*r*1.6],[x+.018,Y+Math.cos(a)*.026,z+d*Math.sin(a)*r*1.6],[x+.018,Y+Math.cos(a)*.022,z+d*Math.sin(a)*r*1.5],[x-.018,Y+Math.cos(a)*.022,z+d*Math.sin(a)*r*1.5]])}mesh(casca(L),cintoM,q);mesh(cy(.009,.009,.05,12),polido,q,x,Y,z,[0,0,Math.PI/2])};f(-.36,-1.40,-1);f(.36,2.44,1,.385)}
 // relógios no alto do painel e o de turbo na coluna
 const rel=(p,x,y,z,ry,r=.026)=>{const o=new T.Group();o.position.set(x,y,z);o.rotation.set(-.22,ry,0,'YXZ');p.add(o);mesh(cy(r+.004,r+.001,.045,32),plast,o,0,0,-.012,[Math.PI/2,0,0]);mesh(new T.TorusGeometry(r+.001,.0022,8,36),polido,o,0,0,.011);mesh(new T.CircleGeometry(r,36),mostrM,o,0,0,.0112)};
 const pain=(x,z)=>{const h=bate([x,1.12,z],[0,-1,0],[P.painel]);return h?h.point.y-cor:.90};{const q=g('relogios'),z=-.20,y=Math.max(pain(-.06,z),pain(.06,z))+.034;for(const i of[-1,0,1])rel(q,i*.064,y,z,-.25);mesh(box(.20,.010,.05),plast,q,0,y-.032,z-.01)}
 {const q=g('relTurbo');rel(q,-.555,.985,-.135,.35,.026);tubo([[-.555,.955,-.15],[-.59,.93,-.19],[-.61,.90,-.24]],.006,plast,q,10)}
 // segundo banco, soleira e chapa de porta
 {const q=g('carona'),c=IN.concha.clone();c.position.x=.385;q.add(c)}
 // bola do câmbio, válvula de alívio do turbo e barra estabilizadora
 {const q=DT.waste=new T.Group();MO.raiz.add(q);const x=.355,y=.50+Y0-.15,z=Z0+.10;mesh(cy(.030,.034,.055,28),polido,q,x,.655,z);mesh(cy(.036,.036,.010,28),azul,q,x,.688,z);mesh(cy(.020,.020,.05,20),quenteM,q,x-.012,.61,z);tubo([[x-.01,.60,z],[x-.02,.50,z+.04],[x-.04,.40,z+.12]],.017,quenteM,q,16);q.traverse(m=>m.userData.motor=1)}
 {const q=DT.estab=new T.Group();sus.add(q);const az=ph({color:0x1d4fa0,roughness:.45,clearcoat:.5});tubo([[-.50,.235,ZR[0]+.02],[-.47,.225,ZR[0]-.24],[-.36,.215,ZR[0]-.31],[0,.212,ZR[0]-.32],[.36,.215,ZR[0]-.31],[.47,.225,ZR[0]-.24],[.50,.235,ZR[0]+.02]],.012,az,q,60);for(const s of[-1,1])mesh(cy(.020,.020,.035,16),bor,q,s*.30,.213,ZR[0]-.318,[0,0,Math.PI/2])}
 sombra(corpo)}
// ---------- interior ----------
function dentro(){const G=IN.raiz=new T.Group();corpo.add(G);const X=-.385;
 G.add(IN.concha=banco(carb,X));IN.cinto=new T.Group();G.add(IN.cinto);const fita=(pts,x)=>mesh(casca(pts.map(([dx,y,z])=>[[x+dx-.024,y,z],[x+dx+.024,y,z],[x+dx+.024,y+.003,z+.003],[x+dx-.024,y+.003,z+.003]])),cintoM,IN.cinto);
 for(const s of[-1,1]){fita([[s*.10,.95,.80],[s*.09,.955,.62],[s*.08,.90,.545],[s*.065,.74,.505],[s*.045,.60,.455],[s*.02,.535,.38]],X);fita([[s*.24,.40,.44],[s*.20,.52,.40],[s*.10,.535,.37],[0,.535,.36]],X)}mesh(cy(.032,.032,.018,24),polido,IN.cinto,X,.54,.365,[.3,0,0]);
 // volante esportivo
 {const g=IN.volante=new T.Group();g.position.set(X-.006,.81,-.045);g.rotation.x=-1.22;mesh(new T.TorusGeometry(.165,.0155,16,64),alcaM,g,0,0,0,[Math.PI/2,0,0]);mesh(cy(.045,.05,.03,32),piano,g,0,-.012,0);for(const a of[0,2.0944,4.1888]){const b=mesh(box(.026,.004,.13),std(0x9a9da0,.35,.85),g,Math.sin(a)*.095,-.004,Math.cos(a)*.095,[0,a,0])}mesh(box(.012,.004,.03),std(0xd8a017,.5),g,0,.015,-.165);mesh(cy(.02,.022,.16,20),plast,g,0,-.09,0);G.add(g)}
 // alavanca hidráulica
 {const g=IN.alav=new T.Group();g.position.set(-.075,.36,.06);G.add(g);mesh(box(.07,.02,.14),std(0x2a2c2e,.5,.7),g,0,.02,0);for(const s of[-1,1])mesh(box(.006,.11,.06),polido,g,s*.02,.08,0);const h=mesh(cy(.010,.012,.40,16),polido,g,0,.27,.03,[.12,0,0]);mesh(cy(.019,.019,.12,20),tubM,g,0,.43,.05,[.12,0,0]);mesh(cy(.018,.018,.10,16),std(0x1a1a1c,.4,.6),g,0,.10,-.07,[Math.PI/2,0,0])}
 {const g=IN.ext=new T.Group();G.add(g);mesh(cy(.055,.055,.30,28),tubM,g,.30,.44,.0,[0,0,Math.PI/2]);mesh(cy(.02,.05,.04,20),cromo,g,.13,.44,0,[0,0,Math.PI/2]);for(const x of[.22,.38])mesh(new T.TorusGeometry(.058,.005,8,32),polido,g,x,.44,0,[0,Math.PI/2,0])}
 // gaiola: arco principal, colunas, travessas e fugas; a completa leva barras de porta e X
 const t=(pts,g,r=.019)=>{const m=tubo(pts,r,tubM,g,40);m.userData.fica=1;return m};IN.gaiola=new T.Group();IN.gaiola6=new T.Group();G.add(IN.gaiola,IN.gaiola6);
 {const g=IN.gaiola,z=.84,y=1.245;t([[-.60,.31,z],[-.60,.70,z],[-.585,.95,z],[-.52,1.19,z],[-.44,y,z],[0,y+.012,z],[.44,y,z],[.52,1.19,z],[.585,.95,z],[.60,.70,z],[.60,.31,z]],g);for(const s of[-1,1]){t([[s*.485,1.228,z],[s*.475,1.255,.52],[s*.475,1.245,.26],[s*.52,1.13,.02],[s*.60,.90,-.20],[s*.62,.60,-.27],[s*.62,.33,-.28]],g);t([[s*.44,y,z],[s*.44,.98,1.25],[s*.43,.66,1.62]],g)}t([[-.475,1.247,.27],[0,1.262,.24],[.475,1.247,.27]],g)}
 {const g=IN.gaiola6,z=.84;for(const s of[-1,1]){t([[s*.60,.66,z],[s*.635,.60,.4],[s*.62,.50,-.27]],g);t([[s*.60,.42,z],[s*.635,.50,.4],[s*.62,.66,-.26]],g)}t([[-.44,1.24,z+.01],[0,.80,z+.01],[.60,.33,z+.01]],g);t([[-.59,.92,z],[0,.92,z],[.59,.92,z]],g);t([[-.62,.62,-.27],[0,.64,-.27],[.62,.62,-.27]],g)}
 // telas: painel digital no lugar dos relógios e central com tela no alto do painel
 const tela=(W,H,f)=>{const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');x.fillStyle='#05070a';x.fillRect(0,0,W,H);f(x);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return new T.MeshStandardMaterial({map:t,roughness:.22,emissive:0xffffff,emissiveMap:t,emissiveIntensity:.75})},
  arco=(x,cx,cy,r,l,n,on,cor)=>{for(let i=0;i<n;i++){const a=2.45+i*(4.5/n);x.beginPath();x.arc(cx,cy,r,a,a+4.5/n*.78);x.lineWidth=l;x.strokeStyle=i<on?i>n*.8?'#ff4a2a':cor:'#1d252c';x.stroke()}},txt=(x,t,a,b,k,cor='#eef4f6',al='center')=>{x.fillStyle=cor;x.font=`700 ${k}px "Barlow Condensed",sans-serif`;x.textAlign=al;x.fillText(t,a,b)};
 {const g=IN.digital=new T.Group();G.add(g);g.position.set(-.385,.874,-.158);g.rotation.x=-.12;mesh(box(.272,.112,.016),piano,g,0,0,-.008);const q=mesh(new T.PlaneGeometry(.256,.098),tela(768,294,x=>{arco(x,150,160,112,26,36,11,'#35c7f2');txt(x,'10',150,178,82);txt(x,'x100 rpm',150,214,26,'#8fa3ad');txt(x,'0',384,186,150);txt(x,'km/h',384,226,30,'#8fa3ad');txt(x,'N',384,60,44,'#5de08a');arco(x,618,160,112,26,36,14,'#5de08a');txt(x,'84°',618,164,70);txt(x,'água',618,200,28,'#8fa3ad');for(const[a,b,c]of[[262,'ÓLEO','3,8 bar'],[506,'BAT','13,9 V']]){txt(x,b,a,262,24,'#8fa3ad');txt(x,c,a,286,26)}}),g,0,0,.0006);q.userData.brilha=1}
 {const g=IN.ft=new T.Group();G.add(g);g.position.set(-.115,.998,-.205);g.rotation.set(-.18,-.42,0,'YXZ');mesh(box(.132,.084,.020),piano,g,0,0,-.0105);mesh(new T.PlaneGeometry(.108,.062),tela(480,276,x=>{const C=[['RPM','980'],['MAP','-0,62'],['LAMBDA','0,92'],['ÁGUA','84°'],['ÓLEO','3,8'],['BATERIA','13,9']];C.forEach(([a,b],i)=>{const X=80+i%3*160,Y=(i/3|0)*138;x.strokeStyle='#223039';x.lineWidth=3;x.strokeRect(X-76,Y+4,152,130);txt(x,a,X,Y+40,28,'#7fd0ff');txt(x,b,X,Y+104,60)})}),g,-.004,0,.0006);for(let i=0;i<3;i++)mesh(cy(.005,.005,.004,14),plast,g,.058,-.022+i*.022,.001,[Math.PI/2,0,0]);mesh(box(.03,.05,.012),plast,g,0,-.055,-.018)}
 // forração das portas: a de fábrica, a refeita em gomos, a com jacarandá e a chapa lisa de pista
 {const napa=std(0x1b1a19,.62,0,DS),napa2=std(0x141413,.7,0,DS),cost=std(0x3b3834,.8,0,DS),mad=(()=>{const c=document.createElement('canvas');c.width=512;c.height=64;const x=c.getContext('2d');x.fillStyle='#4a2412';x.fillRect(0,0,512,64);for(let i=0;i<70;i++){const y=(i*37%64);x.strokeStyle=`rgba(${i%3?20:120},${i%3?8:62},${i%3?3:30},.35)`;x.lineWidth=1+i%3;x.beginPath();x.moveTo(0,y);x.bezierCurveTo(170,y+(i%7)-3,340,y-(i%5)+2,512,y+(i%3));x.stroke()}const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return ph({map:t,roughness:.35,clearcoat:.7})})();
  // u: ao longo da porta (z); v: altura; e: quanto entra na cabine
  IN.forro=[0,1,2,3].map(k=>{const g=new T.Group();G.add(g);for(const s of[-1,1]){const h=new T.Group();g.add(h);const cai=(w,a,e,z,y,m,x0=.669)=>mesh(cx(e,a,w,.004,.002),m,h,s*(x0-e/2),y,z),Z=[-.235,.735],zc=.25,L=.97;
    if(k===3){cai(L,.50,.004,zc,.565,std(0x9a9da0,.38,.85,DS));for(let i=0;i<6;i++)for(const y of[.335,.795])mesh(cy(.005,.005,.004,6),polido,h,s*.663,y,-.20+i*.18,[0,0,Math.PI/2]);tubo([[s*.664,.66,.36],[s*.640,.655,.42],[s*.640,.655,.50],[s*.664,.66,.56]],.008,alcaM,h,20);continue}
    cai(L,.115,.014,zc,.770,napa);cai(L,.10,.010,zc,.375,napa2);
    const n=k?22:16,w=L/n;for(let i=0;i<n;i++){const q=mesh(cy(w*.52,w*.52,.245,10),k===2?napa:napa,h,s*.668,.570,Z[0]+w*(i+.5));q.scale.x=.34}
    if(k!==2)for(const y of[.700,.436])cai(L,.010,.013,zc,y,k?cost:cromo);
    if(k===2){cai(L-.03,.052,.016,zc,.735,mad);for(const y of[.764,.706,.436])cai(L,.007,.018,zc,y,cromo)}
    const b=mesh(cx(.052,.040,.30,.016,.008),k===2?napa2:napa,h,s*.634,.655,.42);if(k===1)mesh(cx(.054,.004,.24,.012,.001),cost,h,s*.634,.676,.42);
    if(k){mesh(cy(.072,.072,.010,40),napa2,h,s*.662,.42,-.06,[0,0,Math.PI/2]);mesh(new T.TorusGeometry(.070,.005,10,44),k===2?cromo:plast,h,s*.656,.42,-.06,[0,Math.PI/2,0]);mesh(cy(.022,.03,.012,28),plast,h,s*.654,.42,-.06,[0,0,Math.PI/2])}}
   return g});IN.forro.forEach(junta)}
 let gi=0;IN.gira=v=>{const a=-v*2.2;IN.volante.rotateY(a-gi);gi=a}}

// ---------- luzes ----------
const LZ={halo:{}},halo=(k,x,y,z,s)=>{const m=new T.Sprite(new T.SpriteMaterial({map:brilho,blending:T.AdditiveBlending,depthWrite:false,depthTest:false,transparent:true}));m.userData.n=V3(Math.sign(x)*.2,.05,z<0?-1:1).normalize();m.position.set(x,y,z);m.scale.setScalar(s);corpo.add(m);(LZ.halo[k]??=[]).push(m)};
function farois(){LZ.led=new T.Group();LZ.anel=new T.Group();corpo.add(LZ.led,LZ.anel);LZ.ledM=new T.MeshBasicMaterial();LZ.anelM=new T.MeshBasicMaterial();const bb=new T.Box3().setFromBufferAttribute(P.farol_lente.geometry.attributes.position),y=(bb.min.y+bb.max.y)/2,r=(bb.max.y-bb.min.y)/2,x=bb.max.x-r,z=bb.min.z;LZ.f=[x,y,z,r];
 for(const s of[-1,1]){for(const g of[LZ.led,LZ.anel]){mesh(cy(r,r*.96,.02,48),ph({color:0x0b0c0e,roughness:.15,clearcoat:1}),g,s*x,y,z+.012,[-Math.PI/2,0,0]);mesh(new T.TorusGeometry(r,.005,10,56),cromo,g,s*x,y,z)}
  for(const dy of[-.030,0,.030])for(const dx of[-.028,.028])mesh(new T.SphereGeometry(.0125,18,12),LZ.ledM,LZ.led,s*x+dx,y+dy,z);mesh(new T.TorusGeometry(r*.74,.0065,10,56),LZ.anelM,LZ.anel,s*x,y,z-.001);mesh(new T.SphereGeometry(.026,24,16),LZ.ledM,LZ.anel,s*x,y,z+.004);
  halo('baixo',s*x,y,z-.05,.75);halo('lanterna',s*.52,.64,2.50,.30);halo('freio',s*.45,.64,2.50,.42);halo('seta',s*.575,.435,-1.47,.30);halo('seta',s*.60,.64,2.50,.30);
  const l=new T.SpotLight(0xffffff,0,11,.52,.75,1.4);l.position.set(s*x,y,z-.06);l.target.position.set(s*(x+.1),-.02,-5);corpo.add(l,l.target);luzes.push(l)}
 LZ.tr=new T.PointLight(0xff2010,0,3.2,1.8);LZ.tr.position.set(0,.45,3.2);corpo.add(LZ.tr)}
const dv=V3(),pv=V3();export function olha(cam){for(const k in LZ.halo)for(const h of LZ.halo[k])if(h.visible){h.getWorldPosition(pv);dv.copy(cam.position).sub(pv).normalize();h.material.opacity=ss(.05,.55,dv.dot(h.userData.n))}}
let lv=null,pOn=false;
export function luz(v,escuro){lv={v,escuro};const m=v.modo||0,on=m>0,al=m===2,c=new T.Color(...(kelvin[v.temp]||kelvin.quente)),fl=P.farol_lente.material;LZ.led.visible=v.farolTipo==='led';LZ.anel.visible=v.farolTipo==='anel';P.farol_lente.visible=!v.farolTipo||v.farolTipo==='amarelo';
 if(v.farolTipo==='amarelo'){c.set(1,.62,.10);P.farol_lente.visible=true;LZ.led.visible=LZ.anel.visible=false}fl.color.set(v.farolTipo==='amarelo'?0xf0b020:0xeef2f4);milhaM.emissive.set(0xfff0d0);milhaM.emissiveIntensity=al?3:0;fl.emissive.copy(c);fl.emissiveIntensity=on?(al?3:2):0;LZ.ledM.color.copy(c).multiplyScalar(on?8:.35);LZ.anelM.color.copy(c).multiplyScalar(on?5:.7);for(const l of luzes){l.color.copy(c);l.intensity=on?(escuro?70:30)*(al?1.7:1):0;l.target.position.y=al?.5:-.02}
 P.lanterna.material.color.set(v.lanterna==='bi'?0xffb0a0:0xffffff);P.lanterna.material.emissiveIntensity=!on?0:m===4?2.2:.55;P.seta.material.emissiveIntensity=0;LZ.tr.intensity=!on?0:m===4?3.4:.9;const q=P.placaT.material;q.emissive.set(0xffc98a);q.emissiveIntensity=on?.3:0;
 const V=new T.Color(1,.06,.03),K={baixo:[on,c,escuro?1.5:.8],lanterna:[on,V,.34],freio:[m===4,V,.75],seta:[false,V,0]};for(const k in K)for(const h of LZ.halo[k]){h.visible=!!K[k][0];h.material.color.copy(K[k][1]).multiplyScalar(K[k][2])}pOn=null;setas(m===3)}
function setas(on){if(on===pOn)return;pOn=on;P.seta.material.emissiveIntensity=on?3:0;const A=new T.Color(1,.42,.03);for(const h of LZ.halo.seta){h.visible=on;h.material.color.copy(A).multiplyScalar(.85)}}

// ---------- cofre ----------
const fluxo=[];let abre=0,alvo=0;const Y0=.15,Z0=-.93;
const mang=(pts,r,p,m=bor)=>tubo(pts,r,m,p,36),abr=(p,at,dir,r)=>{const o=mesh(new T.TorusGeometry(r,.0026,8,32),polido,p,...at);o.quaternion.setFromUnitVectors(V3(0,0,1),V3(...dir).normalize())};
const TB={ohc:{flange:[.262,.452,-.03],giro:Math.PI/2,esc:.16},ap:{flange:[.255,.325,-.060],giro:Math.PI/2,esc:.15}};
function cofre(m){const Rz=MO.raiz=new T.Group();corpo.add(Rz);for(const k of['fixo','motor','esc_orig','esc_dim','coletor','turbina','adm_orig','carb_orig','weber','dupla','filtroE','injecao','ligas','press','rad','radA','oleo','dist'])Rz.add(MO[k]=new T.Group());corpo.add(MO.ic=new T.Group());
 const E=MO.motor,no={bloco:[blocoM,E],carter:[blocoM,E],cabecote:[fund,E],tampa:[tampaM,E],tampa_oleo:[plast,E],cinta:[fund,E],polias:[aluM,E],alternador:[aluM,E],filtro_oleo:[ph({color:0x1c4f9a,roughness:.4,clearcoat:.4}),E],velas:[std(0xd8d4c8,.5,.1,DS),E],coxim:[plast,E],cambio:[aluM,E],coletor_esc:[quenteM,MO.esc_dim],coletor_adm:[aluM,MO.adm_orig],carburador:[std(0xb09a62,.42,.6,DS),MO.carb_orig],filtro_orig:[ph({color:0x101113,roughness:.45,clearcoat:.4}),MO.carb_orig]};
 for(const k in no)if(m[k]){const q=mesh(m[k].geometry,no[k][0],no[k][1]);q.name='m_'+k;if(/bloco|carter|cabecote|tampa|cinta|polias|alternador|cambio/.test(k))q.userData.fica=1}
 for(const k of['motor','esc_orig','esc_dim','coletor','adm_orig','carb_orig','weber','dupla','filtroE','injecao','turbina'])MO[k].position.set(0,Y0,Z0);
 const f=MO.fixo,lat=M.lata;
 // casco: fundo, laterais, corta-fogo, painel do radiador
 mesh(box(1.10,.01,.98),escM,f,0,.20,-.95);mesh(box(1.30,.56,.012),lat,f,0,.53,-.535);mesh(box(1.24,.03,.10),lat,f,0,.80,-.52);
 for(const s of[-1,1]){mesh(casca([-1.42,-1.18,-1.10,-.66,-.58,-.48].map((z,i)=>{const t=i>1&&i<4?1:0;return[[s*.68,.70+.05*(i/5),z],[s*(.60-.03*t),.69+.045*(i/5),z],[s*(.54-.10*t),.60+.02*t,z],[s*(.50-.12*t),.24,z],[s*.66,.24,z]]}),false),lat,f);
  // torre do amortecedor
  mesh(cy(.085,.150,.47,40),lat,f,s*.445,.450,-.88);mesh(cy(.072,.086,.012,40),lat,f,s*.445,.690,-.88);mesh(cy(.034,.034,.016,28),bor,f,s*.445,.703,-.88);mesh(cy(.009,.009,.034,12),polido,f,s*.445,.722,-.88);for(let i=0;i<3;i++)mesh(cy(.008,.008,.008,6),polido,f,s*.445+Math.cos(i*2.1)*.054,.700,-.88+Math.sin(i*2.1)*.054)}
 mesh(box(1.18,.05,.035),lat,f,0,.655,-1.415);for(const s of[-1,1])mesh(box(.30,.34,.012),lat,f,s*.47,.48,-1.40);
 // radiador original (latão pintado) e o de alumínio
 const rad=(g,m1,m2,esp)=>{mesh(box(.50,.33,esp),m2,g,0,.45,-1.345);mesh(box(.52,.055,esp+.018),m1,g,0,.635,-1.345);mesh(box(.52,.045,esp+.018),m1,g,0,.27,-1.345);for(const s of[-1,1])mesh(box(.012,.36,esp+.01),m1,g,s*.254,.45,-1.345);const n=40,a=new T.InstancedMesh(box(.0022,.33,esp+.004),m1,n),q=new T.Matrix4();for(let i=0;i<n;i++){q.setPosition(-.245+i*.01256,.45,-1.345);a.setMatrixAt(i,q)}a.userData.motor=1;g.add(a);mesh(cy(.022,.022,.03,24),m1,g,.16,.670,-1.345);mesh(cy(.031,.031,.010,10),polido,g,.16,.688,-1.345)};rad(MO.rad,std(0x141517,.5,.3,DS),std(0x1c1a16,.8,.3,DS),.042);rad(MO.radA,polido,std(0x73787b,.5,.7,DS),.062);
 mang([[-.17,.635,-1.32],[-.17,.66,-1.27],[-.10,.655,-1.22],[-.03,.63,-1.17]],.019,f);abr(f,[-.17,.648,-1.295],[0,.6,1],.020);mang([[.19,.27,-1.32],[.20,.27,-1.25],[.12,.36,-1.20],[.05,.42,-1.19]],.019,f);
 // expansão, bateria, freio, limpador, bobina, distribuidor
 mesh(new T.SphereGeometry(.062,28,20),leite,f,.47,.60,-1.22).scale.set(1,.95,1);mesh(cy(.022,.022,.02,20),std(0x1b4fae,.5),f,.47,.668,-1.22);mang([[.175,.675,-1.345],[.28,.69,-1.32],[.38,.66,-1.27],[.42,.61,-1.24]],.006,f);
 {const b=new T.Group();f.add(b);b.position.set(.47,.60,-.635);mesh(box(.235,.165,.155),std(0x141517,.5,0,DS),b);mesh(box(.232,.02,.152),std(0x2f7a45,.5,0,DS),b,0,.088,0);for(const s of[-1,1])mesh(cy(.011,.013,.022,16),aluM,b,s*.085,.108,.045);mang([[-.085,.115,.045],[-.16,.12,.02],[-.20,.02,-.02],[-.20,-.10,-.04]],.007,b);mang([[.085,.115,.045],[.10,.14,-.02],[.09,.10,-.09],[.06,-.05,-.10]],.007,b,cintoM)}
 mesh(cy(.105,.105,.055,40),std(0x1b1c1e,.45,.4),f,-.42,.62,-.565,[Math.PI/2,0,0]);mesh(cy(.020,.020,.15,20),aluM,f,-.42,.62,-.66,[Math.PI/2,0,0]);mesh(box(.045,.05,.11),leite,f,-.42,.665,-.66);mesh(box(.048,.012,.112),plast,f,-.42,.696,-.66);for(const z of[-.63,-.69])tubo([[-.42,.61,z],[-.36,.59,z],[-.34,.50,z-.03],[-.34,.36,z-.05]],.0035,polido,f,20);
 mesh(cy(.036,.036,.10,24),std(0x26282b,.5,.5),f,.12,.735,-.55,[0,0,1.2]);mesh(box(.11,.12,.075),leite,f,-.54,.60,-1.20);mesh(cy(.02,.02,.012,16),std(0x1b4fae,.5),f,-.54,.668,-1.20);
 mesh(cy(.027,.027,.11,28),std(0x2a2c2f,.35,.7),f,.60,.60,-1.02);mesh(cy(.016,.024,.035,20),plast,f,.60,.672,-1.02);
 const dis=[.135,.50,-1.06];mesh(cy(.034,.040,.05,28),std(0x6b3a22,.55),MO.dist,...dis);mesh(cy(.024,.024,.09,20),aluM,MO.dist,.135,.43,-1.06);for(let i=0;i<4;i++){const a=i*1.57+.5,p=[.135+Math.cos(a)*.022,.53,-1.06+Math.sin(a)*.022];mesh(cy(.008,.009,.025,12),plast,MO.dist,...p);const z=[-.17,-.056,.077,.195][i]+Z0-.02;tubo([[p[0],.54,p[2]],[p[0]+.03,.60,p[2]+.01],[.19,.665-.01*i,(p[2]+z)/2],[.13,.655,z],[.095,.632,z]],.0042,cintoM,MO.dist,30)}
 mang([[-.05,.66,-.70],[-.10,.70,-.60],[-.12,.69,-.52],[-.12,.64,-.485]],.010,f);mang([[.03,.66,-.69],[-.02,.72,-.58],[-.05,.70,-.50],[-.05,.64,-.485]],.010,f);tubo([[-.22,.62,-.90],[-.32,.66,-.76],[-.30,.70,-.60],[-.24,.66,-.485]],.0045,plast,f,30);tubo([[-.55,.66,-1.10],[-.575,.675,-.9],[-.57,.69,-.70],[-.50,.70,-.52]],.009,conduite,f,30);
 // escape original: coletor de ferro, quatro bocas numa saída. Desenho aproximado
 const PZ=[-.17,-.056,.077,.195],ferM=std(0x5b4334,.85,.3,DS);{const g=MO.esc_orig;for(const z of PZ){mesh(box(.012,.055,.075),ferM,g,.092,.47,z);tubo([[.09,.47,z],[.135,.465,z],[.155,.44,z+(.01-z)*.12]],.023,ferM,g,16)}tubo([[.155,.435,-.19],[.162,.425,-.06],[.165,.405,.01],[.162,.425,.10],[.155,.435,.215]],.031,ferM,g,30);tubo([[.165,.41,.01],[.17,.34,.015],[.17,.22,.03],[.18,.10,.10]],.024,ferM,g,24);mesh(box(.085,.012,.06),ferM,g,.17,.325,.015)}
 // coletor turbo: quatro bocas descem para um tronco e sobem na flange, onde a turbina assenta
 {const g=MO.coletor;for(const z of PZ){mesh(box(.012,.055,.075),quenteM,g,.092,.47,z);cano([[.09,.47,z],[.150,.47,z],[.190,.405,z*.86]],.0215,quenteM,g,{raio:.045})}cano([[.190,.398,PZ[0]*.86-.012],[.190,.398,PZ[3]*.86+.012]],.030,quenteM,g);cano([[.190,.398,-.03],[.262,.398,-.03],[.262,.447,-.03]],.029,quenteM,g,{raio:.045});mesh(box(.074,.012,.050),quenteM,g,.262,.446,-.03)}
 // admissões: Weber simples, dupla, e injeção com plenum
 const trompa=(g,x,y,z)=>{const l=new T.LatheGeometry(v2([[.026,0],[.026,.04],[.030,.055],[.040,.066],[.043,.064]]),32);mesh(l,polido,g,x,y,z)},weber=(g,x,y,z)=>{mesh(box(.075,.075,.115),aluM,g,x,y,z);mesh(box(.082,.014,.122),std(0x8e9294,.35,.8),g,x,y+.04,z);for(const d of[-.028,.028]){mesh(cy(.030,.030,.03,24),aluM,g,x,y+.055,z+d);trompa(g,x,y+.07,z+d)}mesh(cy(.018,.018,.03,16),std(0xb99a4a,.35,.8),g,x-.05,y+.01,z,[0,0,Math.PI/2])};
 weber(MO.weber,-.180,.475,.01);{const g=MO.dupla;for(const z of[-.115,.135]){weber(g,-.215,.462,z);for(const d of[-.055,.055])tubo([[-.085,.46,z+d],[-.14,.455,z+d*.8],[-.185,.452,z+d*.5]],.021,aluM,g,14)}tubo([[-.255,.50,-.2],[-.255,.50,.2]],.006,polido,g,4)}
 {const g=MO.injecao,b=mesh(box(.105,.095,.46),ph({color:0x17181a,roughness:.5,clearcoat:.3}),g,-.245,.50,.01);for(const z of PZ){tubo([[-.085,.455,z],[-.14,.45,z],[-.20,.475,z]],.022,aluM,g,14);mesh(cy(.009,.009,.05,14),std(0x2a6b3c,.5),g,-.125,.495,z,[0,0,-.6])}tubo([[-.145,.525,-.22],[-.145,.525,.24]],.009,polido,g,4);mesh(cy(.034,.034,.05,28),aluM,g,-.245,.50,-.245,[Math.PI/2,0,0])}
 {const c=filtro();MO.filtroE.add(c);c.position.set(-.180,.585,.01);c.rotation.x=-Math.PI/2;c.scale.set(1,1,.42)}
 // intercooler atrás do para-choque, à frente do radiador
 {const ic=MO.ic;mesh(box(.60,.165,.060),std(0x6d7173,.5,.7),ic,0,.40,-1.455);const a=new T.InstancedMesh(box(.59,.0022,.064),aluM,30),q=new T.Matrix4();for(let i=0;i<30;i++){q.setPosition(0,.322+i*.0054,-1.455);a.setMatrixAt(i,q)}ic.add(a);for(const s of[-1,1])mesh(box(.045,.175,.068),aluM,ic,s*.322,.40,-1.455)}
 {const g=MO.oleo;mesh(box(.28,.09,.045),std(0x3a3d40,.5,.7),g,-.02,.555,-1.45);for(let i=0;i<9;i++)mesh(box(.275,.003,.050),aluM,g,-.02,.515+i*.0095,-1.45);for(const s of[-1,1])mang([[-.02+s*.12,.60,-1.45],[-.02+s*.12,.64,-1.42],[-.20,.60+s*.012,-1.28],[-.17,.40,-1.0]],.009,g,conduite)}
 MO.ap=motorAP();MO.ap.raiz.position.set(0,Y0,Z0);Rz.add(MO.ap.raiz);
 // pressurização: cada cano nasce na boca da turbina e termina na boca seguinte
 const lig=(g,pts,r=.0245,raio=.055)=>{const c=cano(pts,r,azul,g,{raio});for(const u of[0,1]){const p=c.getPointAt(u),d=c.getTangentAt(u);luva(g,[p.x+d.x*(u?-.012:.012),p.y+d.y*(u?-.012:.012),p.z+d.z*(u?-.012:.012)],[d.x,d.y,d.z],r)}return c},mundo=([x,y,z])=>[x,y+Y0,z+Z0],B=(c,a)=>{const b=bocas({...c,saida:a});return{p:mundo(b.saida.p),d:b.saida.d}},rab=[[.405,.40,-1.30],[.405,.40,-1.455],[.335,.40,-1.455]],ice=[[-.335,.40,-1.455],[-.415,.40,-1.455]];
 // chapéu do carburador e boca do plenum
 const chapeu=[-.185,.735,-.965],plen=[-.245,.65,-1.205],bap=[.224,.686,-1.190];
 const g1=B(TB.ohc,180),g2=B(TB.ohc,90),a1=B(TB.ap,180),a2=B(TB.ap,90);
 MO.pressI=new T.Group();MO.ligasI=new T.Group();Rz.add(MO.pressI,MO.ligasI);const quente=lig(MO.ligas,[g1.p,[g1.p[0],.42,g1.p[2]],[.33,.40,-1.16],...rab]);const fria=lig(MO.ligas,[...ice,[-.415,.40,-1.30],[-.415,.60,-1.255],[-.185,.735,-1.225],chapeu],.0245,.06);
 lig(MO.ligasI,[g1.p,[g1.p[0],.42,g1.p[2]],[.33,.40,-1.16],...rab]);lig(MO.ligasI,[...ice,[-.415,.40,-1.30],[-.415,.65,-1.28],[-.245,.65,-1.28],plen],.0245,.045);
 const vai=[g2.p,[.362,g2.p[1],g2.p[2]],[.362,.735,-1.255]];lig(MO.press,[...vai,[-.185,.735,-1.255],chapeu]);lig(MO.pressI,[...vai,[-.155,.735,-1.262],[-.245,.65,-1.275],plen],.0245,.04);
 {const c=MO.apIc=new T.Group(),d=MO.apPress=new T.Group();Rz.add(c,d);lig(c,[a1.p,[a1.p[0],.38,a1.p[2]],[.34,.38,-1.17],...rab]);lig(c,[...ice,[-.415,.40,-1.30],[-.415,.700,-1.265],[.224,.700,-1.265],bap],.0245,.05);lig(d,[a2.p,[.362,a2.p[1],a2.p[2]],[.362,.686,-1.16],[.362,.686,-1.262],[.224,.686,-1.262],bap],.0245,.045)}
 for(const g of[MO.ligas,MO.press]){mesh(cy(.046,.050,.050,32),aluM,g,-.185,.725,-.925);mesh(cy(.026,.026,.03,28),aluM,g,-.185,.735,-.966,[Math.PI/2,0,0])}
 {const e=bocas(TB.ohc).escape;cano([e.p,frente(e,.050),[.285,.36,e.p[2]+.085],[.250,.12,e.p[2]+.16],[.24,.05,.34]],.030,quenteM,MO.turbina,{raio:.05});luva(MO.turbina,frente(e,.006),e.d,.031,.020,quenteM)}
 {const e=bocas(TB.ap).escape,g=MO.ap.turbo;cano([e.p,frente(e,.045),[.245,.22,.115],[.235,.08,.26]],.029,quenteM,g,{raio:.045});luva(g,frente(e,.006),e.d,.030,.020,quenteM)}
 for(const k of['ligas','ligasI','press','pressI','apIc','apPress'])junta(MO[k]);for(const k in MO)if(MO[k].isGroup&&!['raiz','ic'].includes(k))MO[k].traverse(q=>q.userData.motor=1);MO.ic.traverse(q=>q.userData.motor=1);MO.motor.traverse(q=>{if(q.name==='m_cambio'||q.name==='m_bloco')q.userData.fica=1});
 for(const k of['fixo','esc_orig','coletor','weber','dupla','injecao','rad','radA','oleo','dist'])junta(MO[k]).traverse(q=>q.userData.motor=1);
 const cam=(pts,cor)=>{const N=9,im=new T.InstancedMesh(new T.SphereGeometry(.0085,12,8),new T.MeshBasicMaterial({color:new T.Color(cor).multiplyScalar(1.6),depthTest:false,transparent:true,opacity:.95}),N);im.renderOrder=6;im.userData.motor=1;im.frustumCulled=false;Rz.add(im);im.visible=false;fluxo.push({c:pts.getPoint?pts:curva(pts),im,N})};cam(quente,'#ff7a3c');cam([[.32,.40,-1.50],[0,.40,-1.51],[-.32,.40,-1.50]],'#ffd27a');cam(fria,'#7fd0ff')}
async function turbina(){const o=await pega('turbo');if(MO.tu)return;MO.tu=turbo(o,filtro,MO.turbina,TB.ohc);sombra(MO.turbina);MO.tuAp=turbo(o,filtro,MO.ap.turbo,TB.ap);sombra(MO.ap.turbo)}
let tf=0,tp=0;export const temAnim=()=>fluxo[0]?.im.visible;
export function anda(dt){let d=false;if(Math.abs(alvo-abre)>.001){abre+=Math.sign(alvo-abre)*Math.min(Math.abs(alvo-abre),dt/.8);d=true}
 dobra.rotation.x=ss(0,1,abre)*1.0;const v=P.vareta;if(v){v.visible=abre>.02&&!rx;if(v.visible){dobra.updateMatrixWorld(true);const a=V3(.60,.69,-1.30),b=corpo.worldToLocal(dobra.localToWorld(V3(.55,-.09,-.62)));v.position.lerpVectors(a,b,.5);v.scale.y=a.distanceTo(b);v.quaternion.setFromUnitVectors(V3(0,1,0),b.sub(a).normalize())}}
 if(fluxo.some(f=>f.im.visible)){tf=(tf+dt*.35)%1;const m=new T.Matrix4();for(const f of fluxo){for(let i=0;i<f.N;i++){m.setPosition(f.c.getPoint((i/f.N+tf)%1));f.im.setMatrixAt(i,m)}f.im.instanceMatrix.needsUpdate=true}d=true}
 if(lv?.v.modo===3&&dt){tp=(tp+dt)%.8;const on=tp<.42;if(on!==pOn){setas(on);d=true}}return d}
export const cofreVe=()=>{const v=abre>.001||rx;if(MO.raiz&&MO.raiz.visible!==v)MO.raiz.visible=v};
export const capo=(on,ja)=>{alvo=on?1:0;if(ja)abre=alvo};export const capoAberto=()=>alvo>0;

// ---------- aplica um estado inteiro ----------
let seq=0;
export async function aplica(v,{escuro=false,fluxoAr=false}={}){const n=++seq,ps=[roda(v.roda),discoTras(v.discoTras||0)];if(v.pinca!==null)ps.push(pinca(v.pinca));if(v.aero==='asa')ps.push(asa());if(v.turbina)ps.push(turbina());
 const r=await Promise.allSettled(ps);if(n!==seq)return false;poe(false);
 for(const k of['lata','grelha','aero'])pinta(M[k],v.cor.hex,v.cor.tipo);const cc=v.capoCor||v.cor;pinta(M.capo,cc.hex,cc.tipo);U.f.value=v.faixa||0;U.t.value=v.tetoCor?1:0;if(v.tetoCor)U.tc.value.set(v.tetoCor.hex);
 P.capo.material=v.capo==='carbono'?carb:v.capo==='fibra'?M.fibra:M.capo;altura(v.hf,v.ht,v.susp,v.corMola);
 kitA=!!v.angulo;vira();
 EX.lip.visible=!!v.lip;EX.bigode.visible=!!v.bigode;P.pc_d.visible=!v.bigode;P.seta.visible=!v.bigode;EX.alarg.visible=!!v.alarg;if(v.alarg){larguras(v.larg);for(const r of EX.arcos)r.m.material=v.alargCor?M.aero:alarM}for(const k in DT)DT[k].visible=!!v.det?.[k];DT.waste.visible=!!v.det?.waste&&!!v.turbina;DT.carona.visible=!!v.det?.carona;P.banco_d.visible=!v.det?.carona;P.friso_arco.visible=!v.alarg;EX.duck.visible=v.aero==='duck';if(EX.asa)EX.asa.visible=v.aero==='asa';EX.retro2.visible=!!v.retro2;P.grade.material=v.gradeTipo==='preta'?plast:v.gradeTipo==='alu'?polido:cromo;EX.esc.forEach((e,i)=>e.visible=i+1===v.escape);P.escape_orig.visible=v.escape!==1;
 P.banco_e.visible=!v.concha;IN.concha.visible=!!v.concha;IN.cinto.visible=!!(v.cinto&&v.concha);P.volante.visible=!v.volante;IN.volante.visible=!!v.volante;IN.alav.visible=!!v.alavanca;IN.gaiola.visible=!!v.gaiola;IN.gaiola6.visible=v.gaiola===2;P.banco_t.visible=!v.gaiola;IN.ext.visible=!!v.extintor;IN.digital.visible=!!v.digital;IN.ft.visible=!!v.ft;P.ponteiro.visible=!v.digital;IN.forro.forEach((f,i)=>f.visible=i===(v.forro||0));
 CH.four.visible=!!v.fourlink;CH.bracos.visible=!v.fourlink;CH.pan[0].visible=!v.panhard&&!v.fourlink;CH.pan[1].visible=!!v.panhard;CH.bloq.visible=!!v.blocante&&quer;
 const tb=!!v.turbina,inj=!!v.injecao;MO.esc_orig.visible=!v.coletor&&!v.dimens;MO.esc_dim.visible=!!v.dimens&&!v.coletor;MO.esc_dim.children[0].material=v.dimens==='inox'?polido:quenteM;MO.coletor.visible=!!v.coletor;MO.turbina.visible=tb;MO.adm_orig.visible=!inj&&!v.dupla;MO.carb_orig.visible=!inj&&!v.weber&&!v.dupla;MO.weber.visible=!inj&&!!v.weber&&!v.dupla;MO.dupla.visible=!inj&&!!v.dupla;MO.injecao.visible=inj;MO.filtroE.visible=!inj&&!!v.filtro&&!tb&&!v.dupla&&!v.weber;
 const fo=MO.carb_orig.children.find(q=>q.name==='m_filtro_orig');if(fo)fo.visible=!v.filtro&&!tb;MO.ic.visible=!!v.ic;P.placaD.visible=!v.ic;MO.ligas.visible=tb&&!!v.ic&&!inj;MO.press.visible=tb&&!v.ic&&!inj;MO.ligasI.visible=tb&&!!v.ic&&inj;MO.pressI.visible=tb&&!v.ic&&inj;if(tb){MO.tu?.clock(v.ic?180:90);MO.tuAp?.clock(v.ic?180:90)}MO.rad.visible=!v.radiador;MO.radA.visible=!!v.radiador;MO.oleo.visible=!!v.oleo&&!v.ic;const ap=v.motor==='ap',A=MO.ap;A.raiz.visible=ap;MO.dist.visible=!ap;for(const q of MO.motor.children)q.visible=!ap||q.name==='m_cambio';for(const k of['esc_orig','esc_dim','coletor','turbina','adm_orig','carb_orig','weber','dupla','injecao','filtroE','ligas','press','ligasI','pressI'])if(ap)MO[k].visible=false;MO.apIc.visible=ap&&tb&&!!v.ic;MO.apPress.visible=ap&&tb&&!v.ic;if(ap){const co=tb||v.coletor;A.orig.visible=!co;A.coletor.visible=co;A.turbo.visible=tb;A.inj.visible=inj||tb;A.dupla.visible=!A.inj.visible&&!!(v.dupla||v.weber);A.carb.visible=!A.inj.visible&&!A.dupla.visible;A.cone.visible=A.carb.visible&&!!v.filtro;A.filtro.visible=A.carb.visible&&!v.filtro}
 for(const f of fluxo)f.im.visible=tb&&!!v.ic&&!inj&&!ap&&fluxoAr;
 luz(v,escuro);poe(quer);return r.some(x=>x.status==='rejected')?(console.error(r),'erro'):true}
