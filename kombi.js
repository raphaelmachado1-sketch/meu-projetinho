// Volkswagen Kombi "corujinha" 1500, motor boxer a ar atrás. Metros; -Z é a frente, -X é o lado do motorista. O motor é o mesmo desenho de fusca.js: mudou um, confira o outro.
import * as T from './lib/three.module.js';
import {S,std,box,ss,semReflexo} from './garagem.js';
import {junta,filtro,cx} from './motor.js';
import {cano,luva,anel,ponteira,silencioso,turbo,bocas,frente} from './canos.js';
import {banco} from './cabine.js';import {poeVolante,classico} from './volantes.js';
import {DS,ph,V3,cy,pinta,vidro,lente,plast,cromo,piano,textu,sombra,mesh,estrias,casca,tubo,curva,baixa,pega,espiral,suave,carbono,fundida,brilho,kelvin,molaM,hasteM,corpoAm,regM,rimM,escM,ferro,placaNeutra,rodagem} from './base.js';
export const car=new T.Group(),corpo=new T.Group(),P={};car.add(corpo);S.add(car);
const PR=.325,CY=PR,ZR=[-1.197,1.203],EE=2.40,HY=.881,HZ=1.976;let ALTO=0;
const {rodas,roda,pinca,discoTras,original}=rodagem({car,PR,CY,ZR,BIT:.722,W:.078,RAIO:{14:.190,15:.203,16:.216,17:.229},furos:5,df:.125,dt:.122});

// ---------- materiais ----------
const pintura=()=>ph({color:0xffffff,clearcoat:1,clearcoatRoughness:.03}),M={lata:pintura(),teto:pintura(),capo:pintura(),retro:pintura(),pc:pintura(),aero:pintura()};
const vl=vidro(.30),vt=vidro(.30),vd=vidro(.24),aluM=std(0xa3a7a9,.42,.8,DS),polido=std(0xc9cdd0,.18,.95,DS),bor=std(0x101011,.85,0,DS),azul=ph({color:0x14315f,roughness:.45,clearcoat:.4}),quenteM=std(0x4a382e,.75,.4,DS),vermM=ph({color:0xa31712,roughness:.45,clearcoat:.5}),cintoM=std(0x8f1210,.85,0,DS),alcaM=std(0x141416,.7,0,DS),
 courv=std(0x2a2420,.62,0,DS),courv2=std(0x3a322b,.62,0,DS),tapM=std(0x191a1b,.98,0,DS),forroM=std(0xb9b3a4,.95,0,DS),farolM=std(0xc4c8cb,.10,.97,DS),mascM=std(0x141517,.35,.4,DS),lentF=ph({ior:2.2,color:0xffffff,roughness:.03,transparent:true,opacity:.16,clearcoat:1,depthWrite:false,forceSinglePass:true}),cano0=std(0x6c6a66,.55,.65,DS),chapaM=ph({color:0x0d0e0f,roughness:.42,clearcoat:.6}),bloco=std(0x868a8c,.62,.55,DS),aletaM=std(0x5d6062,.6,.55,DS),marfim=std(0xd8d2bf,.35,0,DS),madeira=ph({color:0x8a5a2c,roughness:.5,clearcoat:.5}),lona=std(0x16171a,.92,0,DS);
const lanM=lente(0x9a0a0c,.72),setaM=std(0xc77a22,.25,.3,DS),baixoM=std(0xdfe5ea,.08,.4,DS),fumeM=lente(0x120405,.88),marcaM=new T.MeshBasicMaterial({color:0xb9b6ac});
for(const[m,c]of[[lanM,0xff0a03],[setaM,0xff8a10],[baixoM,0xffffff]]){m.emissive=new T.Color(c);m.emissiveIntensity=0}
const MAT={lata:M.lata,teto:M.teto,mala:M.lata,retro:cromo,pc_d:M.pc,pc_t:M.pc,farol_lente:lentF,lanterna:lanM,seta:setaM,vidro_tras:vt,vidro_lat:vl,vidro_diant:vd};
// texturas do autor do modelo, com o material do app
const tm=m=>std(0xffffff,1,1,{...DS,map:m.map,roughnessMap:m.roughnessMap,metalnessMap:m.metalnessMap,normalMap:m.normalMap,normalScale:m.normalScale}),TM={};

// ---------- montagem ----------
const dobra=new T.Group(),luzes=[],EX={},MO={},IN={},DT={};export{EX,MO,IN,DT};let carb;
const ray=new T.Raycaster(),bate=(o,d,ms)=>{ray.set(V3(...o),V3(...d));return ray.intersectObjects(ms.filter(Boolean),false)[0]},topo=(x,z,ms)=>{const h=bate([x,3,z],[0,-1,0],ms);return h&&h.point.y-corpo.position.y};
// centro e normal de uma peça num dos lados do carro
const lado=(m,s)=>{const p=m.geometry.attributes.position,n=m.geometry.attributes.normal,a=[9,9,9],b=[-9,-9,-9],N=V3();for(let i=0;i<p.count;i++)if(p.getX(i)*s>0){[p.getX(i),p.getY(i),p.getZ(i)].forEach((v,k)=>{a[k]=Math.min(a[k],v);b[k]=Math.max(b[k],v)});N.add(V3(n.getX(i),n.getY(i),n.getZ(i)))}return{c:a.map((v,k)=>(v+b[k])/2),r:(b[1]-a[1])/2,n:N.normalize()}};
export async function monta(prog){const o=await baixa('kombi',prog);carb=carbono();original(fundida('calota',5));o.mala=o.tampa;delete o.tampa;
 for(const k in o){const m0=o[k].material,q=new T.Mesh(o[k].geometry,MAT[k]||(m0.map?TM[m0.name]??=tm(m0):farolM));q.name=k;P[k]=q;corpo.add(q)}P.chassi.userData.fica=1;
 car.updateMatrixWorld(true);farois();suspensao();exterior();cofre();dentro();detalhes();
 // tampa do motor: gira em cima, junto com a placa
 dobra.position.set(0,HY,HZ);corpo.add(dobra);for(const m of[P.mala,P.tampa_forro]){m.geometry.translate(0,-HY,-HZ-(m===P.tampa_forro?.006:0));dobra.add(m)}P.placaT.position.sub(dobra.position);dobra.add(P.placaT);
 enxuga();sombra(car);P.farol_lente.castShadow=false;semReflexo.push(MO.raiz,IN.raiz,P.vidro_tras,P.vidro_lat,P.vidro_diant,P.farol_lente,P.tampa_forro,P.banco)}

// ---------- suspensão: feixes de torção dentro de tubos na frente, semieixo oscilante atrás ----------
const sus=new T.Group();car.add(sus);const f2=(a,b,r,m,p=sus)=>tubo([a,a.map((x,i)=>(x+b[i])/2),b],r,m,p,6);
function suspensao(){const LX=1.107;sus.scale.x=LX;sus.position.y=CY-.312;const YC=.312;const zf=ZR[0]-.165,zt=.845;
 for(const y of[.262,.392])mesh(cy(.034,.034,.92,28),chapaM,sus,0,y,zf,[0,0,Math.PI/2]);for(const x of[-.40,-.13,.13,.40])mesh(cx(.030,.225,.060,.010),chapaM,sus,x,.327,zf);
 for(const s of[-1,1]){// dois braços para trás, um em cima do outro
  for(const y of[.262,.392]){mesh(cy(.030,.030,.05,24),ferro,sus,s*.485,y,zf,[0,0,Math.PI/2]);tubo([[s*.492,y,zf],[s*.510,y,zf+.07],[s*.520,y+(YC-y)*.18,ZR[0]-.012]],.019,ferro,sus,16);mesh(new T.SphereGeometry(.024,18,14),ferro,sus,s*.524,y+(YC-y)*.18,ZR[0])}
  mesh(cy(.019,.019,.15,16),ferro,sus,s*.545,YC,ZR[0]);mesh(cx(.050,.10,.060,.012),ferro,sus,s*.565,YC,ZR[0]);
  f2([s*.500,.275,ZR[0]-.03],[s*.455,.55,ZR[0]-.10],.0085,hasteM);const am=mesh(cy(.027,.027,.20,24),corpoAm,corpo,s*.462*LX,.505,ZR[0]-.088,[-.24,0,s*.16]);am.userData.fica=1;tubo([[s*.52,.335,ZR[0]+.05],[s*.30,.345,ZR[0]+.07],[s*.06,.350,ZR[0]+.06]],.010,ferro,sus,14);
  // atrás: tubo do semieixo, facão e amortecedor
  f2([s*.12,.414,ZR[1]],[s*.560,YC+.070,ZR[1]],.031,ferro);mesh(cx(.070,.20,.135,.05,.012),ferro,sus,s*.575,YC+.036,ZR[1]);for(let i=0;i<6;i++){const a=i*1.047;mesh(cy(.007,.007,.012,6),polido,sus,s*.538,YC+.036+Math.sin(a)*.080,ZR[1]+Math.cos(a)*.052,[0,0,Math.PI/2])}mesh(new T.LatheGeometry([[.036,0],[.060,.02],[.050,.035],[.066,.05],[.055,.065],[.072,.085],[.072,.10]].map(p=>new T.Vector2(...p)),28),bor,sus,s*.215,.408,ZR[1],[0,0,s*Math.PI/2]);
  mesh(cy(.046,.046,.10,28),bor,sus,s*.475,.36,zt,[0,0,Math.PI/2]);{const b=mesh(box(.010,.075,.40),ferro,sus,s*.540,(.36+YC)/2,(zt+ZR[1])/2+.02);b.rotation.x=Math.atan2(.36-YC,ZR[1]-zt)}mesh(cx(.055,.12,.11,.02),ferro,sus,s*.560,YC,ZR[1]);
  f2([s*.555,.275,ZR[1]+.07],[s*.500,.60,ZR[1]-.02],.0085,hasteM);const at=mesh(cy(.027,.027,.20,24),corpoAm,corpo,s*.510*LX,.535,ZR[1]-.001,[-.26,0,s*.17]);at.userData.fica=1}
 mesh(cy(.040,.040,.92,28),chapaM,sus,0,.36,zt,[0,0,Math.PI/2]);
 // túnel central e câmbio, com o diferencial na linha das rodas
 {const c=std(0x8f9395,.5,.6,DS);mesh(cx(.17,.18,.34,.05,.014),c,sus,0,.405,1.00);mesh(cy(.125,.105,.16,36),c,sus,0,.410,ZR[1],[Math.PI/2,0,0]);mesh(cy(.165,.125,.10,40),c,sus,0,.435,1.325,[Math.PI/2,0,0]);for(const s of[-1,1])mesh(cy(.098,.104,.05,32),c,sus,s*.115,.414,ZR[1],[0,0,Math.PI/2]);for(const s of[-1,1])tubo([[s*.09,.36,.86],[s*.16,.37,1.02],[s*.23,.39,1.30]],.030,chapaM,sus,18)}
 // tambor da frente, de fábrica
 for(const w of rodas)if(!w.t){const t=w.tamb=new T.Group();t.scale.x=w.s;t.position.x=-w.s*.012;w.g.add(t);mesh(new T.LatheGeometry([[0,.022],[.10,.022],[.116,.014],[.120,.006],[.120,-.030],[.128,-.034],[.128,-.044],[.05,-.048]].map(p=>new T.Vector2(...p)),48).rotateZ(-Math.PI/2),ferro,t)}}
export function altura(hf,ht){const a=Math.atan((ht-hf)/1000/EE);corpo.rotation.x=a;corpo.position.y=ALTO-hf/1000+ZR[0]*Math.sin(a)}
let girar=0;export const esterca=v=>{girar=v;vira()};export const grau=()=>Math.round(girar*36);const vira=()=>{for(const w of rodas)if(!w.t)w.g.rotation.y=grau()*Math.PI/180;IN.gira?.(girar)};
const fant=ph({color:0xa9bcc6,roughness:.15,transparent:true,opacity:.085,depthWrite:false,clearcoat:1}),some=/^(farol|lant|seta|tampa_forro|interior|banco|volante|retro)/;let rx=false,quer=false;
function poe(on){if(on===rx)return;rx=on;corpo.traverse(m=>{if(!m.isMesh||m.userData.fica)return;if(on){m.userData.x=[m.material,m.visible,m.castShadow];if(some.test(m.name)||m.userData.motor||m.isInstancedMesh)m.visible=false;else m.material=fant;m.castShadow=false}else if(m.userData.x){[m.material,m.visible,m.castShadow]=m.userData.x;delete m.userData.x}})}
export const raioX=on=>{quer=on;poe(on)};

// ---------- exterior ----------
const LF={};
function exterior(){car.updateMatrixWorld(true);
 // refletor e lâmpada dentro de cada farol
 for(const s of[-1,1]){const{c,r,n}=LF[s],h=new T.Group();h.position.set(...c);h.quaternion.setFromUnitVectors(V3(0,1,0),n);corpo.add(h);const q=mesh(new T.LatheGeometry([[.010,-.085],[r*.45,-.075],[r*.75,-.050],[r*.97,-.008],[r*1.0,.0]].map(p=>new T.Vector2(...p)),48),farolM,h);q.name='farol_ref';(EX.ref??=[]).push(q);mesh(new T.SphereGeometry(.015,18,14),baixoM,h,0,-.055,0).name='farol_bulbo'}
 {const p=P.farol_lente.geometry.attributes.position,uv=new Float32Array(p.count*2);estrias(P.farol_lente,.014,2.2)}
 // pestana cromada de farol
 {const g=EX.pestana=new T.Group();corpo.add(g);for(const s of[-1,1]){const{c,r,n}=LF[s],h=new T.Group();h.position.set(...c);h.quaternion.setFromUnitVectors(V3(0,0,1),n);g.add(h);const L=[];for(let i=0;i<=30;i++){const a=.35+(Math.PI-.7)*i/30,k=Math.sin((i/30)*Math.PI)**.6;L.push([[Math.cos(a)*r*1.10,Math.sin(a)*r*1.10,-.012],[Math.cos(a)*r*1.09,Math.sin(a)*r*1.09,.014+.030*k],[Math.cos(a)*r*1.04,Math.sin(a)*r*1.04-.004*k,.018+.036*k],[Math.cos(a)*r*1.06,Math.sin(a)*r*1.06,.012+.026*k]])}mesh(casca(L),cromo,h)}}
 // aros cromados redondos nos faróis e nas lanternas
 for(const s of[-1,1]){const{c,r,n}=LF[s],a=mesh(new T.TorusGeometry(r*1.05,.0085,14,64),cromo,corpo,...c);a.quaternion.setFromUnitVectors(V3(0,0,1),n);a.position.addScaledVector(n,-.012);const l=lado(P.lanterna,s),b=mesh(new T.TorusGeometry(l.r*1.12,.0075,14,56),cromo,corpo,...l.c);b.quaternion.setFromUnitVectors(V3(0,0,1),l.n)}
 // bagageiro comprido, com ripas de madeira, preso nas calhas
 {const g=DT.escada=new T.Group();corpo.add(g);const y=1.955,z0=-1.02,z1=1.38,X=.60;for(let i=0;i<5;i++){const z=z0+.14+i*(z1-z0-.28)/4;tubo([[-.722,1.715,z],[-.715,1.80,z],[-.68,1.90,z],[-.60,y,z],[0,y+.004,z],[.60,y,z],[.68,1.90,z],[.715,1.80,z],[.722,1.715,z]],.0105,chapaM,g,60);for(const s of[-1,1])mesh(cx(.030,.060,.055,.008),chapaM,g,s*.722,1.718,z)}
  for(let i=0;i<11;i++)mesh(cx(.070,.016,z1-z0-.03,.008),madeira,g,-.55+i*.11,y+.020,(z0+z1)/2);
  for(const h of[.075,.150])tubo([[-X,y+h,z0+.06],[-X,y+h,z1-.06],[-X+.06,y+h,z1],[X-.06,y+h,z1],[X,y+h,z1-.06],[X,y+h,z0+.06],[X-.06,y+h,z0],[-X+.06,y+h,z0],[-X,y+h,z0+.06]],.0085,chapaM,g,160);
  for(let i=0;i<7;i++)for(const s of[-1,1])mesh(cy(.0075,.0075,.150,14),chapaM,g,s*X,y+.078,z0+.10+i*(z1-z0-.20)/6);for(const z of[z0,z1])for(const x of[-.36,-.12,.12,.36])mesh(cy(.0075,.0075,.150,14),chapaM,g,x,y+.078,z)}
 // teto de lona comprido: pano com gomos sobre a chapa
 {const g=DT.ragtop=new T.Group();corpo.add(g);const L=[],z0=-.95,z1=1.15;for(let i=0;i<=110;i++){const z=z0+(z1-z0)*i/110,R=[],go=Math.abs(Math.sin(i/110*Math.PI*11))**.7*.013;for(let k=-14;k<=14;k++){const u=k/14,x=u*.440,b=Math.abs(k)===14||i===0||i===110;R.push([x,(topo(x,z,[P.teto])??1.9)+(b?-.002:.008+go*(1-u**8)),z])}L.push(R)}mesh(casca(L,false),lona,g);
  const B=[];for(let i=0;i<=30;i++){const x=-.455+i*.91/30;B.push([x,(topo(x,z0-.014,[P.teto])??1.9)+.004,z0-.014])}tubo(B,.0075,cromo,g,60)}
 // farol de milha em cima do para-choque
 {const g=DT.milha=new T.Group();corpo.add(g);for(const s of[-1,1]){const x=s*.30,z=-2.105,y=.560;mesh(new T.LatheGeometry([[0,-.058],[.040,-.052],[.066,-.028],[.074,0],[.076,.010],[.070,.012]].map(p=>new T.Vector2(...p)),40),cromo,g,x,y,z,[-Math.PI/2,0,0]);mesh(cy(.069,.069,.006,40),std(0xe8d48a,.15,.2,{transparent:true,opacity:.9}),g,x,y,z-.011,[Math.PI/2,0,0]);mesh(cy(.008,.008,.09,12),cromo,g,x,y-.075,z+.020)}LF.milhaZ=-2.12}
 // para-brisa basculante: cada vidro abre para fora, preso em cima, com moldura e braço
 {const g=EX.safari=new T.Group();corpo.add(g);const a=P.vidro_diant.geometry,p=a.attributes.position,I=a.index.array;for(const s of[-1,1]){const J=[];let yt=-9,zt=0,yb=9,zb=0;for(let i=0;i<I.length;i+=3)if(p.getX(I[i])*s>0){J.push(I[i],I[i+1],I[i+2]);for(let e=0;e<3;e++){const v=I[i+e],y=p.getY(v),z=p.getZ(v);if(y>yt){yt=y;zt=z}if(y<yb){yb=y;zb=z}}}
   const q=a.clone();q.setIndex(J);q.translate(0,-yt,-zt);const h=new T.Group();h.position.set(0,yt,zt);h.rotation.x=.52;g.add(h);const v=mesh(q,vd,h);v.name='safari_v';
   // moldura: contorno do vidro visto de frente (casco convexo), em tubo cromado
   const U=new Map();for(const i of J)U.set([p.getX(i),p.getY(i)].map(x=>x.toFixed(3)).join(),[p.getX(i),p.getY(i)-yt,p.getZ(i)-zt]);const A=[...U.values()].sort((a,b)=>a[0]-b[0]||a[1]-b[1]),cr=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]),meio=L=>{const r=[];for(const q of L){while(r.length>1&&cr(r.at(-2),r.at(-1),q)<=1e-5)r.pop();r.push(q)}r.pop();return r},H=[...meio(A),...meio([...A].reverse())];mesh(new T.TubeGeometry(new T.CatmullRomCurve3(H.map(a=>V3(...a)),true,'centripetal'),140,.0085,10,true),cromo,h);
   const c=new T.Vector3(0,yb-yt,zb-zt).applyAxisAngle(V3(1,0,0),.52);for(const x of[.12,.50])f2([s*x,yb+.02,zb+.03],[s*x,yt+c.y+.02,zt+c.z],.0055,cromo,g)}}
 {const m=placaNeutra();P.placaD=mesh(box(.36,.117,.004),m,corpo,0,.415,-2.200,[.02,Math.PI,0]);const a=bate([0,.755,5],[0,0,-1],[P.mala]),b=bate([0,.645,5],[0,0,-1],[P.mala]);const z1=a?.point.z??1.98,z2=b?.point.z??1.99;P.placaT=mesh(box(.36,.117,.004),m.clone(),corpo,0,.700,Math.max(z1,z2)+.012,[-Math.atan2(z2-z1,.11),0,0]);P.placaT.material.emissiveMap=m.map}
}
// ---------- luzes ----------
const LZ={halo:{}};
const halo=(k,x,y,z,s)=>{const m=new T.Sprite(new T.SpriteMaterial({map:brilho,blending:T.AdditiveBlending,depthWrite:false,depthTest:false,transparent:true}));m.userData.n=V3(Math.sign(x)*.30,.08,z<0?-1:1).normalize();m.position.set(x,y,z);m.scale.setScalar(s);corpo.add(m);(LZ.halo[k]??=[]).push(m)};
function farois(){for(const s of[-1,1]){const f=LF[s]=lado(P.farol_lente,s),l=lado(P.lanterna,s).c,t=lado(P.seta,s).c,c=f.c;
  halo('baixo',c[0],c[1],c[2]-.05,.74);halo('alto',c[0],c[1],c[2]-.06,.60);halo('lanterna',l[0],l[1],l[2]+.04,.36);halo('freio',l[0],l[1],l[2]+.07,.66);halo('seta',t[0],t[1],t[2]-.05,.30);halo('seta',l[0],l[1]+.03,l[2]+.06,.30);halo('milha',s*.30,.56,-2.15,.46);
  const q=new T.SpotLight(0xffffff,0,11,.52,.75,1.4);q.position.set(c[0],c[1],c[2]-.10);q.target.position.set(s*.70,-.02,-5.2);corpo.add(q,q.target);luzes.push(q)}
 LZ.tr=new T.PointLight(0xff2010,0,3.2,1.8);LZ.tr.position.set(0,.65,2.85);corpo.add(LZ.tr)}
const dv=V3(),pv=V3();export function olha(cam){for(const k in LZ.halo)for(const h of LZ.halo[k])if(h.visible){h.getWorldPosition(pv);dv.copy(cam.position).sub(pv).normalize();h.material.opacity=ss(.05,.55,dv.dot(h.userData.n))}}
let lv=null,pOn=null;const pisca=0;
export function luz(v,escuro){lv={v,escuro};const m=v.modo||0,on=m>0,al=m===2,fr=m===4,c=new T.Color(...(kelvin[v.temp]||kelvin.quente)),fu=v.lantTipo==='fume';for(const q of EX.ref)q.material=v.mascara?mascM:farolM;P.lanterna.material=fu?fumeM:lanM;
 farolM.emissive.copy(c);farolM.emissiveIntensity=on?1.2:0;for(const l of luzes){l.color.copy(c);l.intensity=on?(escuro?70:30)*(al?1.7:1):0;l.target.position.y=al?.5:-.02}
 baixoM.emissive.copy(c);baixoM.emissiveIntensity=on?8:0;lanM.emissiveIntensity=!on?0:fr?1.9:.42;fumeM.emissive.set(0xff0a03);fumeM.emissiveIntensity=!on?0:fr?.7:.10;LZ.tr.intensity=!on?0:(fr?3.4:.9)*(fu?.5:1);const q=P.placaT.material;q.emissive.set(0xffc98a);q.emissiveIntensity=on?.3:0;marcaM.color.set(on?0xffd9a0:0xb9b6ac).multiplyScalar(on?1.5:1);
 const V=new T.Color(1,.06,.03),K={baixo:[on,c,escuro?1.5:.8],alto:[al,c,1.2],milha:[on&&!!v.det?.milha,c,escuro?.9:.5],lanterna:[on,V,fu?.14:.32],freio:[fr,V,fu?.35:.7],seta:[false,V,0]};for(const k in K)for(const h of LZ.halo[k]){h.visible=!!K[k][0];h.material.color.copy(K[k][1]).multiplyScalar(K[k][2])}pOn=null;setas(m===3)}
function setas(on){if(on===pOn)return;pOn=on;setaM.emissiveIntensity=on?3:0;const A=new T.Color(1,.42,.03);for(const h of LZ.halo.seta){h.visible=on;h.material.color.copy(A).multiplyScalar(.85)}}

// ---------- cofre de trás: boxer de quatro cilindros a ar ----------
let abre=0,alvo=0;const TB={flange:[.300,.400,1.735],giro:Math.PI,esc:.135},CB=[-.105,.790,1.600];
const polia=(g,r,l,x,y,z,m=aluM)=>{mesh(cy(r,r,.005,36),m,g,x,y,z-l/2,[Math.PI/2,0,0]);mesh(cy(r,r,.005,36),m,g,x,y,z+l/2,[Math.PI/2,0,0]);mesh(cy(r*.84,r*.84,l,32),m,g,x,y,z,[Math.PI/2,0,0])};
function cofre(){const Rz=MO.raiz=new T.Group();corpo.add(Rz);Rz.scale.setScalar(.9);Rz.position.set(0,.085,1.86-1.77*.9);for(const k of['fixo','base','central','banho','cone','solex','weber','esc0','esc41','esc42','colT','turbina','press','oleo','poliaO','poliaP'])Rz.add(MO[k]=new T.Group());const f=MO.fixo,b=MO.base;
 // cárter, cilindros com aletas, cabeçotes e tampas de válvulas
 mesh(cx(.24,.24,.36,.05,.014),bloco,b,0,.375,1.555);mesh(cx(.20,.030,.30,.03),bloco,b,0,.245,1.555);mesh(cy(.040,.040,.012,6),polido,b,0,.226,1.555);
 for(const s of[-1,1]){for(const z of[1.480,1.630]){mesh(cy(.046,.046,.13,28),bloco,b,s*.180,.375,z,[0,0,Math.PI/2]);const n=13,a=new T.InstancedMesh(cy(.062,.062,.0026,28).rotateZ(Math.PI/2),aletaM,n),q=new T.Matrix4();for(let i=0;i<n;i++){q.setPosition(s*(.125+i*.0098),.375,z);a.setMatrixAt(i,q)}b.add(a)}
  mesh(cx(.075,.125,.31,.012),bloco,b,s*.285,.378,1.555);for(let i=0;i<6;i++)mesh(box(.077,.003,.312),aletaM,b,s*.285,.325+i*.022,1.555);mesh(cx(.046,.080,.290,.020,.012),chapaM,b,s*.343,.372,1.555);tubo([[s*.36,.415,1.43],[s*.372,.36,1.43],[s*.36,.325,1.43]],.0035,polido,b,12);for(const z of[1.44,1.52,1.60,1.68])mesh(cy(.011,.011,.19,12),polido,b,s*.225,.300,z,[0,0,Math.PI/2+s*.20]);
  // chapas que levam o ar da ventoinha até os cilindros
  mesh(casca([[1.405,0],[1.44,1],[1.67,1],[1.705,0]].map(([z,k])=>[[s*.10,.528,z],[s*.13,.535+.030*k,z],[s*.27,.530+.020*k,z],[s*.350,.480,z],[s*.352,.455,z],[s*.10,.50,z]])),chapaM,b)}
 // caixa da ventoinha: arco largo com bojo nos lados
 {const Q=[];for(let i=0;i<=44;i++){const a=Math.PI*i/44,c=Math.cos(a),e=Math.sin(a);Q.push([Math.sign(c)*Math.abs(c)**.78*.330*(1-.18*e),.560+e**.72*.345])}const L=[[1.428,.94],[1.436,1],[1.516,1],[1.527,.985],[1.533,.955],[1.533,.90]].map(([z,k])=>[...Q.map(([x,y])=>[x*k,.56+(y-.56)*k,z]),[-.330*k,.545,z],[.330*k,.545,z]]);mesh(casca(L),chapaM,b);mesh(new T.ShapeGeometry(new T.Shape(Q.map(([x,y])=>new T.Vector2(x*.94,.56+(y-.56)*.94)))),chapaM,b,0,0,1.5338);
  mesh(new T.TorusGeometry(.118,.007,10,48),chapaM,b,.030,.740,1.533);for(const s of[-1,1])tubo([[s*.25,.60,1.535],[s*.20,.72,1.537],[s*.15,.80,1.537]],.004,chapaM,b,16)}
 // dínamo no pedestal, com a correia até o virabrequim
 {const x=.030,y=.740;mesh(cy(.047,.047,.125,36),aletaM,b,x,y,1.600,[Math.PI/2,0,0]);mesh(cy(.049,.049,.012,36),aluM,b,x,y,1.655,[Math.PI/2,0,0]);mesh(cy(.049,.049,.010,36),polido,b,x,y,1.590,[Math.PI/2,0,0]);mesh(cx(.070,.17,.10,.02),bloco,b,x+.012,.610,1.600);mesh(cy(.021,.021,.09,20),bloco,b,x+.080,.640,1.615,[0,0,.5]);mesh(cy(.027,.027,.016,20),chapaM,b,x+.103,.683,1.615,[0,0,.5]);
  polia(MO.poliaO,.052,.016,x,y,1.692,chapaM);polia(MO.poliaO,.086,.020,0,.420,1.752,chapaM);polia(MO.poliaP,.056,.026,x,y,1.692,polido);polia(MO.poliaP,.076,.026,0,.420,1.752,polido);for(const g of[MO.poliaO,MO.poliaP]){mesh(cy(.012,.012,.020,6),polido,g,x,y,1.708,[Math.PI/2,0,0]);mesh(cy(.016,.016,.020,6),polido,g,0,.42,1.768,[Math.PI/2,0,0])}
  // a correia passa pelas duas polias
  const co=(g,r1,r2,l)=>{const p=[];const d=Math.hypot(x,y-.42),t=Math.atan2(y-.42,x),k=Math.acos((r2-r1)/d);for(let i=0;i<=20;i++){const a=t+k+(2*Math.PI-2*k)*i/20;p.push([Math.cos(a)*r2,.42+Math.sin(a)*r2,1.752])}for(let i=0;i<=20;i++){const a=t-k+2*k*i/20;p.push([x+Math.cos(a)*r1,y+Math.sin(a)*r1,1.692])}const P2=[];p.forEach((q,i)=>{const n=p[(i+1)%p.length],m=Math.hypot(n[0]-q[0],n[1]-q[1])>.1?8:1;for(let j=0;j<m;j++)P2.push(q.map((v,e)=>v+(n[e]-v)*j/m))});const c=P2.map(q=>V3(...q)),R=c.map((q,i)=>{const u=c[(i+1)%c.length].clone().sub(c[(i+c.length-1)%c.length]).normalize(),n=V3(-u.y,u.x,0).normalize();return[[q.x-n.x*.004,q.y-n.y*.004,q.z-l],[q.x+n.x*.004,q.y+n.y*.004,q.z-l],[q.x+n.x*.004,q.y+n.y*.004,q.z+l],[q.x-n.x*.004,q.y-n.y*.004,q.z+l]]});R.push(R[0]);mesh(casca(R,true),bor,g)};co(MO.poliaO,.050,.084,.0055);co(MO.poliaP,.055,.075,.010)}
 // distribuidor, cabos de vela, bobina e bomba de gasolina
 {const X=-.090,Z=1.660;mesh(cy(.017,.021,.10,20),aluM,b,X,.560,Z);mesh(cy(.032,.028,.040,28),aluM,b,X,.612,Z);mesh(cy(.024,.032,.036,28),std(0x7a3a1c,.5,0,DS),b,X,.650,Z);for(let i=0;i<4;i++){const a=i*1.571+.6,s=i%2?1:-1,z=i>1?1.63:1.48,p=[X+Math.cos(a)*.017,.670,Z+Math.sin(a)*.017];tubo([p,[p[0]+s*.02,.700,p[2]],[s*.22,.640,1.655],[s*.285,.560,z+.04],[s*.300,.500,z]],.0042,bor,b,30)}
  mesh(cy(.027,.027,.105,28),std(0x1b2f63,.35,.5,DS),b,-.245,.700,1.552,[0,0,.15]);mesh(cy(.013,.022,.03,20),bor,b,-.253,.766,1.552,[0,0,.15]);tubo([[-.256,.782,1.552],[-.22,.80,1.60],[-.12,.72,1.68],[X,.672,Z]],.0042,bor,b,24);mesh(cy(.030,.034,.05,24),aluM,b,-.130,.575,1.735);mesh(cy(.034,.034,.010,24),aluM,b,-.130,.604,1.735)}
 mesh(cy(.024,.024,.018,24),chapaM,b,.150,.610,1.700);mesh(cy(.020,.026,.10,24),chapaM,b,.150,.560,1.700);tubo([[.045,.36,1.735],[.055,.50,1.765],[.058,.56,1.768]],.0035,polido,b,14);mesh(new T.TorusGeometry(.011,.003,8,20),polido,b,.058,.572,1.768);
 // admissão central: cano deitado de um cabeçote ao outro, com o carburador em cima
 {const g=MO.central;tubo([[-.285,.445,1.555],[-.300,.52,1.560],[-.270,.585,1.590],[-.18,.625,1.600],[0,.632,1.600],[.18,.625,1.600],[.270,.585,1.590],[.300,.52,1.560],[.285,.445,1.555]],.0155,aluM,g,90);tubo([[CB[0],.640,1.600],[CB[0],.700,1.600]],.019,aluM,g,6);mesh(cx(.070,.010,.060,.012,.002),aluM,g,CB[0],.704,1.600);mesh(cx(.058,.050,.062,.012),bloco,g,CB[0],.735,1.600);mesh(cx(.074,.012,.068,.012,.003),bloco,g,CB[0],.765,1.600);mesh(cy(.027,.027,.030,28),bloco,g,CB[0],.784,1.600);mesh(cy(.017,.017,.024,20),std(0xb99a4a,.35,.8,DS),g,CB[0]-.042,.748,1.600,[0,0,Math.PI/2]);tubo([[-.130,.60,1.735],[-.16,.66,1.72],[-.15,.735,1.64]],.005,bor,g,18)}
 {const g=MO.banho,x=CB[0]-.030;mesh(cy(.030,.030,.030,28),chapaM,g,CB[0],.806,1.600);mesh(new T.LatheGeometry([[0,.0],[.088,.0],[.096,.012],[.096,.040],[.092,.046],[.098,.050],[.094,.066],[.050,.076],[0,.078]].map(p=>new T.Vector2(...p)),48),chapaM,g,x,.812,1.590);tubo([[x-.06,.842,1.600],[x-.13,.842,1.620],[x-.175,.822,1.640]],.024,chapaM,g,16)}
 {const g=MO.cone;mesh(cy(.030,.030,.018,28),polido,g,CB[0],.804,1.600);mesh(cy(.068,.068,.008,48),polido,g,CB[0],.816,1.600);mesh(cy(.063,.063,.044,48),std(0xb8b2a2,.9,0,DS),g,CB[0],.842,1.600);mesh(new T.LatheGeometry([[0,.012],[.03,.010],[.066,.004],[.069,0],[.066,-.003]].map(p=>new T.Vector2(...p)),48),polido,g,CB[0],.866,1.600);mesh(cy(.009,.009,.012,16),polido,g,CB[0],.882,1.600)}
 // um carburador de cada lado, com a haste que abre os dois
 for(const[g,w]of[[MO.solex,0],[MO.weber,1]]){for(const s of[-1,1]){const x=s*.300;tubo([[s*.285,.44,1.555],[s*.292,.52,1.565],[x,.600,1.600]],w?.024:.018,aluM,g,14);mesh(cx(w?.10:.066,.010,w?.075:.058,.010,.002),aluM,g,x,.603,1.600);mesh(cx(w?.095:.058,w?.085:.062,w?.080:.060,.012),w?polido:bloco,g,x,w?.652:.640,1.600);if(w)for(const d of[-.026,.026]){mesh(new T.LatheGeometry([[.020,0],[.020,.030],[.025,.044],[.034,.050]].map(p=>new T.Vector2(...p)),30),polido,g,x+d,.694,1.600)}else{mesh(cy(.024,.024,.020,24),bloco,g,x,.680,1.600);mesh(cy(.050,.050,.007,40),polido,g,x,.692,1.600);mesh(cy(.046,.046,.040,40),std(0xb8b2a2,.9,0,DS),g,x,.715,1.600);mesh(cy(.051,.051,.008,40),polido,g,x,.739,1.600)}
   f2([x,.655,1.645],[s*.02,.690,1.690],.0035,polido,g);mesh(new T.SphereGeometry(.007,12,8),polido,g,x,.655,1.645)}mesh(cx(.05,.012,.02,.004,.002),polido,g,0,.690,1.690)}
 // canos de escape: cada cabeçote tem uma saída na frente e outra atrás
 const po=(s,z)=>[s*.285,.325,z],inox=std(0xc9cdd0,.22,.95,DS),negM=std(0x242324,.7,.35,DS);
 {const g=MO.esc0;silencioso(g,[0,0,0],.068,.70,cano0,1.05);const m=g.children[0];m.rotation.y=Math.PI/2;m.position.set(0,.292,1.845);for(const s of[-1,1]){cano([po(s,1.655),[s*.285,.292,1.70],[s*.300,.292,1.845]],.019,cano0,g,{raio:.04});cano([po(s,1.455),[s*.290,.250,1.455],[s*.250,.240,1.60],[s*.200,.262,1.800]],.019,cano0,g,{raio:.05});cano([[s*.153,.270,1.880],[s*.153,.222,1.905],[s*.153,.222,2.110]],.015,cromo,g,{raio:.03});mesh(new T.CircleGeometry(.013,24),escM,g,s*.153,.222,2.100)}}
 {const g=MO.esc41,m=inox;for(const[s,z,d]of[[-1,1.655,-.016],[1,1.655,.016],[-1,1.455,-.016],[1,1.455,.016]]){const e=z<1.5;cano([po(s,z),[s*(e?.325:.290),e?.235:.290,z+(e?.02:.05)],[s*(e?.300:.270),e?.225:.285,1.800],[s*.060+d,e?.222:.268,1.860],[.105+d*1.1,.236+(e?-.016:.016),1.905]],.0175,m,g,{raio:.055})}cano([[.105,.236,1.895],[.120,.232,1.960],[.150,.225,2.010]],.034,m,g,{raio:.02});anel(g,[.108,.236,1.905],[.2,0,1],.037);const t=new T.Group();t.position.set(.158,.222,2.005);t.rotation.y=.18;g.add(t);ponteira(.040,.150,polido,t,escM)}
 {const g=MO.esc42;for(const s of[-1,1]){cano([po(s,1.655),[s*.290,.270,1.70],[s*.270,.250,1.830],[s*.120,.246,1.880],[s*.085,.242,1.935]],.0175,negM,g,{raio:.05});cano([po(-s,1.455),[-s*.325,.232,1.470],[-s*.290,.216,1.780],[s*.060,.214,1.868],[s*.085,.222,1.935]],.0175,negM,g,{raio:.055});mesh(cy(.030,.034,.06,28),negM,g,s*.085,.232,1.950,[Math.PI/2,0,0]);const t=new T.Group();t.position.set(s*.085,.232,1.965);g.add(t);ponteira(.034,.185,polido,t,escM);anel(g,[s*.085,.232,1.978],[0,0,1],.036)}}
 // coletor turbo: os quatro canos sobem ao mesmo flange, atrás do motor à direita
 {const g=MO.colT,F=TB.flange;for(const s of[-1,1]){cano([po(s,1.655),[s*.290,.290,1.70],[s*.270,.285,1.790],[F[0]-.05,.285,1.800],[F[0]-.012,F[1]-.06,F[2]+.010],[F[0]-.012,F[1]-.012,F[2]]],.0180,quenteM,g,{raio:.045});cano([po(s,1.455),[s*.325,.232,1.470],[s*.300,.225,1.780],[F[0]+.04,.240,1.815],[F[0]+.014,F[1]-.07,F[2]+.012],[F[0]+.014,F[1]-.012,F[2]]],.0180,quenteM,g,{raio:.045})}mesh(cx(.080,.014,.062,.010,.003),polido,g,F[0],F[1]-.007,F[2])}
 {const b1=bocas({...TB,saida:0}),e=b1.escape,A=b1.saida.p,g=MO.turbina;cano([e.p,frente(e,.045),[e.p[0]+e.d[0]*.06,.300,1.86],[.420,.232,1.900],[.400,.225,2.060]],.027,quenteM,g,{raio:.04});const t=new T.Group();t.position.set(.400,.225,2.030);g.add(t);ponteira(.036,.110,polido,t,escM);
  const G=MO.press,topoC=[CB[0],.835,1.600],pts=[A,frente(b1.saida,.050),[A[0]+b1.saida.d[0]*.09,.835,A[2]+b1.saida.d[2]*.09],[A[0]-.02,.835,1.640],[CB[0]+.080,.835,1.620],[CB[0]+.030,.835,1.605]],c=cano(pts,.0215,azul,G,{raio:.05});for(const u of[0,1]){const p=c.getPointAt(u),d=c.getTangentAt(u),k=u?-.012:.012;luva(G,[p.x+d.x*k,p.y+d.y*k,p.z+d.z*k],[d.x,d.y,d.z],.0215)}mesh(cy(.036,.034,.060,36),aluM,G,CB[0],.828,1.600);mesh(cy(.038,.038,.008,36),polido,G,CB[0],.862,1.600)}
 {const g=MO.oleo;mesh(cx(.20,.115,.036,.008),chapaM,g,-.400,.60,1.470,[0,1.1,0]);for(let i=0;i<9;i++)mesh(box(.196,.003,.040),polido,g,-.400,.552+i*.012,1.470,[0,1.1,0]);for(const d of[0,.03])tubo([[-.44+d,.545,1.52],[-.40,.50+d*.4,1.62],[-.25,.47,1.72],[-.10,.40+d,1.74]],.0075,bor,g,30);mesh(cy(.038,.038,.09,32),std(0xc9762a,.4,.1,DS),g,-.420,.600,1.700)}
 for(const k in MO)if(k!=='raiz'&&k!=='turbina')junta(MO[k]);Rz.traverse(m=>m.userData.motor=1)}
async function turbina(){const o=await pega('turbo');if(MO.tu)return;MO.tu=turbo(o,filtro,MO.turbina,{...TB,saida:0});sombra(MO.turbina)}

// ---------- interior: painel de lata, um relógio só, volante fino ----------
const tela=(w,h,f,e=.3)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return new T.MeshStandardMaterial({map:t,roughness:.4,emissive:0xffffff,emissiveMap:t,emissiveIntensity:e})};
const dial=(x,cx0,cy0,r,n,passo,ini,p)=>{x.strokeStyle='#eceae4';x.fillStyle='#eceae4';x.font=`600 ${r*.20|0}px "Barlow Condensed",sans-serif`;x.textAlign='center';x.textBaseline='middle';for(let i=0;i<=n*2;i++){const a=2.36+i*4.71/(n*2),g=i%2;x.lineWidth=g?2:4;x.beginPath();x.moveTo(cx0+Math.cos(a)*r,cy0+Math.sin(a)*r);x.lineTo(cx0+Math.cos(a)*r*(g?.92:.86),cy0+Math.sin(a)*r*(g?.92:.86));x.stroke();if(!g)x.fillText(String(ini+i/2*passo),cx0+Math.cos(a)*r*.70,cy0+Math.sin(a)*r*.70)}const a=2.36+p*4.71;x.strokeStyle='#e8481c';x.lineWidth=5;x.beginPath();x.moveTo(cx0,cy0);x.lineTo(cx0+Math.cos(a)*r*.84,cy0+Math.sin(a)*r*.84);x.stroke();x.fillStyle='#1a1a1b';x.beginPath();x.arc(cx0,cy0,r*.13,0,7);x.fill()};
function dentro(){const G=IN.raiz=new T.Group();corpo.add(G);const X=-.300;IN.banco=P.banco;
 // volante e coluna do modelo giram juntos no eixo da coluna
 const C0=V3(-.297,.431,-1.786),C1=V3(-.297,1.241,-1.562),eixo=C1.clone().sub(C0).normalize(),Q=new T.Quaternion().setFromUnitVectors(V3(0,1,0),eixo),vol=()=>{const g=new T.Group(),e=new T.Group();g.position.copy(C1);g.quaternion.copy(Q);g.add(e);G.add(g);g.userData.e=e;return g};
 {const g=IN.volO=vol(),m=P.volante;m.geometry.translate(-C1.x,-C1.y,-C1.z);m.geometry.applyQuaternion(Q.clone().invert());g.add(m);{const p=m.geometry.attributes.position,I=m.geometry.index.array,J=[];for(let i=0;i<I.length;i+=3)if([0,1,2].every(k=>p.getY(I[i+k])<-.030))J.push(I[i],I[i+1],I[i+2]);m.geometry.setIndex(J)}g.userData.e.position.set(0,.004,.004);classico(g.userData.e,ph({color:0xcfc8b4,roughness:.38,clearcoat:.5,clearcoatRoughness:.2}))}
 {const g=IN.volante=vol(),e=g.userData.e;f2([0,0,0],[0,-.84,0],.021,chapaM,g);e.position.y=.034}
 IN.gira=v=>{for(const k of['volO','volante'])IN[k].userData.e.rotation.y=v*3};
 IN.bola=mesh(new T.SphereGeometry(.025,28,20),polido,G,-.018,.945,-1.639);
 // bancos concha no lugar do banco inteiriço, em cima da caixa do banco
 const SY=.385,SZ=-1.47,bc=x=>{const g=banco(carb,x);g.position.set(x,SY,SZ);for(const s of[-1,1])mesh(cx(.03,.06,.40,.006),chapaM,g,s*.15,.425,.22);return g};G.add(IN.concha=bc(X),IN.carona=bc(-X));
 IN.cinto=new T.Group();IN.cinto.position.set(0,SY,SZ);G.add(IN.cinto);const fita=(pts,x)=>mesh(casca(pts.map(([dx,y,z])=>[[x+dx-.024,y,z],[x+dx+.024,y,z],[x+dx+.024,y+.003,z+.003],[x+dx-.024,y+.003,z+.003]])),cintoM,IN.cinto);
 for(const s of[-1,1]){fita([[s*.10,.93,.78],[s*.09,.955,.62],[s*.08,.90,.545],[s*.065,.74,.505],[s*.045,.60,.455],[s*.02,.535,.38]],X);fita([[s*.24,.40,.44],[s*.20,.52,.40],[s*.10,.535,.37],[0,.535,.36]],X)}mesh(cy(.032,.032,.018,24),polido,IN.cinto,X,.54,.365,[.3,0,0]);
 {const g=IN.ext=new T.Group(),y=.660,z=-1.60;G.add(g);mesh(cy(.055,.055,.30,28),vermM,g,.32,y,z,[0,0,Math.PI/2]);mesh(cy(.02,.05,.04,20),cromo,g,.15,y,z,[0,0,Math.PI/2]);for(const x of[.24,.40])mesh(new T.TorusGeometry(.058,.005,8,32),polido,g,x,y,z,[0,Math.PI/2,0])}
 const mR=tela(128,128,x=>{x.fillStyle='#0b0c0e';x.fillRect(0,0,128,128);dial(x,64,64,56,4,'',' ',.4)}),rel=(p,x,y,z,ry,r=.026)=>{const o=new T.Group();o.position.set(x,y,z);o.rotation.set(-.35,ry,0,'YXZ');p.add(o);mesh(cy(r+.004,r+.001,.045,32),chapaM,o,0,0,-.012,[Math.PI/2,0,0]);mesh(new T.TorusGeometry(r+.001,.0022,8,36),polido,o,0,0,.011);mesh(new T.CircleGeometry(r,36),mR,o,0,0,.0112)};
 {const g=IN.relogios=new T.Group();G.add(g);for(const i of[-1,0,1])rel(g,.02+i*.064,1.262,-1.735,-.15);mesh(cx(.21,.010,.050,.005,.002),chapaM,g,.02,1.228,-1.742)}{const g=IN.relTurbo=new T.Group();G.add(g);rel(g,-.500,1.275,-1.735,.25);mesh(cy(.007,.010,.05,14),chapaM,g,-.500,1.240,-1.745)}}
function detalhes(){const az=ph({color:0x1d4fa0,roughness:.45,clearcoat:.5}),z=ZR[1];{const q=DT.estab=new T.Group();sus.add(q);tubo([[-.53,CY-.03,z-.05],[-.50,CY-.06,z-.16],[-.40,CY-.075,z-.20],[0,CY-.08,z-.21],[.40,CY-.075,z-.20],[.50,CY-.06,z-.16],[.53,CY-.03,z-.05]],.0115,az,q,60)}}
function enxuga(){const f=new T.Group();for(const o of[...sus.children])if(!o.isGroup)f.add(o);sus.add(f);junta(f);for(const g of[IN.concha,IN.carona,IN.cinto,IN.ext,IN.relogios,DT.escada,DT.milha,DT.estab])junta(g)}

// ---------- movimento ----------
let tp=0;export const temAnim=()=>pisca;
export function anda(dt){let d=false;if(Math.abs(alvo-abre)>.001){abre+=Math.sign(alvo-abre)*Math.min(Math.abs(alvo-abre),dt/.8);d=true}dobra.rotation.x=-ss(0,1,abre)*1.62;
 if(lv?.v.modo===3&&dt){tp=(tp+dt)%.8;const on=tp<.42;if(on!==pOn){setas(on);d=true}}return d}
export const cofreVe=()=>{const v=(abre>.001||cv0)&&!rx;for(const k of['fixo','base','central','banho','cone','solex','weber','colT','press','oleo','poliaO','poliaP'])MO[k].visible=!!(v&&(MO[k].userData.on??true))};const cv0=false;
export const capo=(on,ja)=>{alvo=on?1:0;if(ja)abre=alvo};export const capoAberto=()=>alvo>0;

// ---------- aplica um estado inteiro ----------
let seq=0;
export async function aplica(v,{escuro=false}={}){const n=++seq,ps=[roda(v.roda),discoTras(v.discoTras||0),pinca(v.pinca)];if(v.turbina)ps.push(turbina());
 const r=await Promise.allSettled(ps);if(n!==seq)return false;poe(false);
 for(const k in M){if(k==='pc')continue;const c=v[k+'Cor']||v.cor;pinta(M[k],c.hex,c.tipo)}P.retro.material=v.retroCor?M.retro:cromo;altura(v.hf,v.ht);
 const o=v.vidro||0;vl.opacity=vt.opacity=.24+o*.62;vd.opacity=.18+o*.14;for(const w of rodas)if(!w.t){w.freio.visible=!!v.discoFrente;w.tamb.visible=!v.discoFrente}
 const pc=!v.semPc;P.pc_d.visible=P.pc_t.visible=pc;P.placaD.visible=pc;pinta(M.pc,'#e9e5d8','solida');EX.safari.visible=!!v.safari;P.vidro_diant.visible=!v.safari;EX.pestana.visible=!!v.pestana;
 const tb=!!v.turbina,co=tb||!!v.coletor,W=v.duplo,liga=(k,x)=>{MO[k].userData.on=!!x;MO[k].visible=!!x};liga('central',!W);liga('banho',!W&&!v.filtro&&!tb);liga('cone',!W&&!!v.filtro&&!tb);liga('solex',W==='solex');liga('weber',W==='weber');liga('press',tb);liga('colT',co);liga('oleo',v.oleo);liga('poliaO',!v.polia);liga('poliaP',v.polia);
 MO.esc0.visible=!v.escape&&!co;MO.esc41.visible=v.escape===41&&!co;MO.esc42.visible=v.escape===42&&!co;MO.turbina.visible=tb;MO.tu?.clock(0);
 IN.banco.visible=!v.concha;IN.concha.visible=!!v.concha;IN.carona.visible=!!v.concha;IN.cinto.visible=!!(v.cinto&&v.concha);IN.volO.visible=!v.volante;IN.volante.visible=!!v.volante;if(v.volante)poeVolante(IN.volante,v.volTipo);IN.ext.visible=!!v.extintor;IN.bola.visible=!!v.manopla;IN.relogios.visible=!!v.relogios;IN.relTurbo.visible=!!v.relTurbo;
 for(const k in DT)DT[k].visible=!!v.det?.[k];luz(v,escuro);poe(quer);return r.some(x=>x.status==='rejected')?(console.error(r),'erro'):true}
