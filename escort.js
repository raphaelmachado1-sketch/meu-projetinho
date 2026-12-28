// Ford Escort XR3 1986 e tudo que se troca nele. O motor desenhado é o AP 1.8 deitado de lado. Metros; -Z é a frente, -X é o lado do motorista.
import * as T from './lib/three.module.js';
import {S,std,box,ss,semReflexo} from './garagem.js';
import {junta,filtro,cx} from './motor.js';
import {motorAP} from './motores.js';
import {cano,luva,anel,ponteira,silencioso,turbo,bocas,frente} from './canos.js';
import {banco,bacia} from './cabine.js';import {poeVolante,volanteOriginal} from './volantes.js';
import {DS,ph,V3,cy,pinta,vidro,lente,plast,cromo,piano,textu,sombra,mesh,estrias,casca,pele,torno,tubo,curva,baixa,pega,espiral,suave,carbono,brilho,kelvin,molaM,hasteM,corpoAm,regM,escM,ferro,rimM,placaNeutra,rodagem,forroRoda} from './base.js';
export const car=new T.Group(),corpo=new T.Group(),P={};car.add(corpo);S.add(car);
const PR=.293,CY=PR,ZR=[-1.226,1.155],EE=2.381,HY=.902,HZ=-.890,DZ=-.314,SOBE=.035;let ALTO=-.005;
const {rodas,roda,pinca,discoTras,original}=rodagem({car,PR,CY,ZR,BIT:.722,W:.0925,RAIO:{13:.177,14:.192,15:.203,16:.217,17:.230},furos:4,df:.128,dt:.118});

// ---------- materiais ----------
const pintura=()=>ph({color:0xffffff,clearcoat:1,clearcoatRoughness:.03}),M={lata:pintura(),teto:pintura(),capo:pintura(),retro:pintura(),aero:pintura()};
const vl=vidro(.42),vt=vidro(.42),vd=vidro(.30),aluM=std(0xa3a7a9,.42,.8,DS),polido=std(0xc9cdd0,.18,.95,DS),bor=std(0x101011,.85,0,DS),leite=ph({color:0xa39c82,roughness:.45,transparent:true,opacity:.93}),azul=ph({color:0x14315f,roughness:.45,clearcoat:.4}),quenteM=std(0x4a382e,.75,.4,DS),vermM=ph({color:0xa31712,roughness:.45,clearcoat:.5}),cintoM=std(0x8f1210,.85,0,DS),alcaM=std(0x141416,.95,0,DS),fibraM=ph({color:0x0b0b0c,roughness:.42,clearcoat:.5}),lipM=ph({color:0x0a0a0b,roughness:.6,clearcoat:.3,clearcoatRoughness:.35}),
 couro=std(0x17181a,.72,0,DS),tecido=std(0x26282b,.95,0,DS),painM=std(0x1b1c1e,.78,0,DS),cinzaM=std(0x2c2e31,.7,.05,DS),farolM=std(0xb9bdc0,.16,.95,DS),fundoF=std(0x2a2c2f,.45,.3,DS),mascM=std(0x141517,.35,.4,DS),lentF=ph({ior:2.2,color:0xe8f0f5,roughness:.02,envMapIntensity:1.5,transparent:true,opacity:.20,clearcoat:1,depthWrite:false,forceSinglePass:true}),lentT=ph({color:0x330406,roughness:.04,transparent:true,opacity:.10,clearcoat:1,depthWrite:false,forceSinglePass:true}),cano0=std(0x7a7772,.5,.7,DS);
const lanM=lente(0x9a0a0c,.70),setaM=std(0xc77a22,.25,.5,DS),baixoM=std(0xdfe5ea,.08,.4,DS),fumeM=lente(0x120405,.86),repM=std(0xb4b7b9,.25,.3,DS),tetoM=std(0x8b8d8e,.95,0,DS),freio3=lente(0x8a0a0c,.85),milhaM=std(0xdfe5ea,.1,.3,DS),drlM=std(0xc9cdd0,.2,.7,DS),luzT=std(0x7a0a0c,.3,.1,DS),casaM=std(0x43474b,.34,.75,DS);
for(const[m,c]of[[lanM,0xff0a03],[luzT,0xff0a03],[milhaM,0xffffff],[drlM,0xeaf2ff],[freio3,0xff0a03],[setaM,0xff8a10],[repM,0xff8a10],[baixoM,0xffffff]]){m.emissive=new T.Color(c);m.emissiveIntensity=0}
const altoM=std(0xdfe5ea,.08,.4,DS),plastC=std(0x232527,.62,0,DS),sTras=lente(0xc25a0a,.86),reM=lente(0xe8e2da,.72);altoM.emissive=new T.Color(0xffffff);altoM.emissiveIntensity=0;sTras.emissive=new T.Color(0xff8a10);sTras.emissiveIntensity=0;lentF.opacity=.24;const setaV=lente(0xd8650f,.80),lentMi=lentF.clone();lentMi.emissive=new T.Color(0xffffff);lentMi.emissiveIntensity=0;
const MAT={lata:M.lata,pc_pint:M.lata,teto:M.teto,capo:M.capo,capo_grelha:escM,retro:plast,espelho:cromo,borracha:plast,grade:plast,emb:polido,cromo:polido,palheta:plast,antena:cromo,spoiler:plastC,pc_d:plastC,pc_t:plastC,saia_d:plastC,seta:setaV,farol:farolM,farol_lente:lentF,milha_ref:farolM,milha_v:lentMi,lanterna:lanM,lant_seta:sTras,lant_re:reM,lant_fundo:fundoF,lant_caixa:fundoF,teto_vidro:vt,vidro_tras:vt,vidro_lat:vl,vidro_diant:vd};

// ---------- montagem ----------
const dobra=new T.Group(),luzes=[],EX={},MO={},IN={},DT={};export{EX,MO,IN,DT};let carb,K;
const ray=new T.Raycaster(),bate=(o,d,ms)=>{ray.set(V3(...o),V3(...d));return ray.intersectObjects(ms.filter(Boolean),false)[0]},topo=(x,z,ms)=>{const h=bate([x,3,z],[0,-1,0],ms);return h&&h.point.y-corpo.position.y};
export async function monta(prog){const o=await baixa('escort',prog);carb=carbono();
 original([{g:o.roda_aro.geometry,m:rimM},{g:o.roda_cromo.geometry,m:polido}]);delete o.roda_aro;delete o.roda_cromo;
 for(const k in o){const q=new T.Mesh(o[k].geometry,MAT[k]||plast);if(!MAT[k])console.warn('sem material',k);q.name=k;P[k]=q;corpo.add(q)}
 for(const k of['farol_lente','milha_v'])estrias(P[k],.012,2.6);for(const k of['lanterna','lant_seta','lant_re'])estrias(P[k],.02,1.2);farolFundo();car.updateMatrixWorld(true);
 dobra.position.set(0,HY,HZ);corpo.add(dobra);{const g=P.capo.geometry;g.translate(0,-HY,-HZ);const p=g.attributes.position,uv=new Float32Array(p.count*2);for(let i=0;i<p.count;i++){uv[i*2]=p.getX(i)*9;uv[i*2+1]=p.getZ(i)*9}g.setAttribute('uv',new T.BufferAttribute(uv,2));dobra.add(P.capo);P.capo_grelha.position.set(0,-HY,-HZ);dobra.add(P.capo_grelha)}
 {const g=P.capo.geometry.clone(),n=g.attributes.normal,p=g.attributes.position;for(let i=0;i<p.count;i++)p.setXYZ(i,p.getX(i)*.975-n.getX(i)*.012,p.getY(i)-Math.max(0,n.getY(i))*.014,p.getZ(i)*.985-.006);P.capo_forro=mesh(g,std(0x1a1b1d,.8,.05,DS),dobra);P.capo_forro.name='capo_forro'}
 {const g=P.fundo=new T.Group();corpo.add(g);for(const z of ZR)for(const s of[-1,1]){const a=mesh(new T.CylinderGeometry(z<0?.330:.345,z<0?.330:.345,z<0?.17:.25,40,1,true,.12,Math.PI-.24),escM,g,s*(z<0?.650:.680),CY+.022,z,[0,0,Math.PI/2]);mesh(cy(.343,.343,.01,40),escM,g,s*.550,CY+.02,z,[0,0,Math.PI/2]).visible=z>0}mesh(box(1.06,.012,3.4),escM,g,0,.200,.02);for(const s of[-1,1])mesh(box(.50,.012,1.85),escM,g,s*.55,.186,.02);g.traverse(m=>{m.name='fundo';m.userData.sem=1})}
 P.vareta=mesh(new T.CylinderGeometry(.004,.004,1,8),aluM,corpo);
 suspensao();exterior();forroRoda(corpo,ZR,0.351,0.572,0.777);farois();cofre();dentro();detalhes();enxuga();sombra(car);
 semReflexo.push(MO.raiz,IN.raiz,P.fundo,P.vidro_tras,P.vidro_lat,P.vidro_diant,P.farol_lente,P.capo_forro)}

// atrás do vidro estriado: refletor espelhado, moldura e lâmpadas
function farolFundo(){P.farol_luz=new T.Group();P.farol_alto=new T.Group();corpo.add(P.farol_luz,P.farol_alto);
 for(const s of[-1,1]){mesh(new T.SphereGeometry(.016,18,14),baixoM,P.farol_luz,s*.525,.592,-1.850).name='farol_bulbo';mesh(new T.SphereGeometry(.012,18,14),altoM,P.farol_alto,s*.525,.562,-1.853).name='farol_bulbo'}}
// centro de uma peça num dos lados do carro
const lado=(m,s)=>{const p=m.geometry.attributes.position,a=[9,9,9],b=[-9,-9,-9];for(let i=0;i<p.count;i++)if(p.getX(i)*s>0)[p.getX(i),p.getY(i),p.getZ(i)].forEach((v,k)=>{a[k]=Math.min(a[k],v);b[k]=Math.max(b[k],v)});return a.map((v,k)=>(v+b[k])/2)};
// ---------- suspensão: McPherson na frente, eixo de torção atrás ----------
const sus=new T.Group(),molas=[];car.add(sus);const f2=(a,b,r,m,p=sus)=>tubo([a,a.map((x,i)=>(x+b[i])/2),b],r,m,p,6);
function suspensao(){for(const s of[-1,1]){const g=new T.Group();g.position.set(s*.535,CY,ZR[0]);g.rotation.z=s*.08;sus.add(g);
  mesh(cy(.027,.029,.26),corpoAm,g,0,.14,0);mesh(cy(.066,.054,.012,32),corpoAm,g,0,.255,0);mesh(cy(.011,.011,.26,16),hasteM,g,0,.36,0);const anel=mesh(cy(.038,.038,.03),regM,g,0,.225,0),top=new T.Group();g.add(top);mesh(cy(.068,.068,.014,32),corpoAm,top);mesh(cy(.045,.055,.03,32),bor,top,0,.02,0);
  molas.push({t:0,mo:mesh(new T.BufferGeometry(),molaM,g),top,anel,base:.250,alt:.180,r:.055,f:.0066,n:5.5});mesh(box(.07,.11,.04),ferro,g,s*.03,.05,0);
  tubo([[s*.66,.215,ZR[0]],[s*.45,.205,ZR[0]+.02],[s*.30,.21,ZR[0]+.05]],.018,ferro,sus,16);tubo([[s*.30,.21,ZR[0]+.05],[s*.42,.205,ZR[0]+.20],[s*.64,.215,ZR[0]+.03]],.014,ferro,sus,16);f2([s*.72,CY,ZR[0]],[s*.18,CY+.03,ZR[0]-.02],.014,ferro);
  // atrás: eixo de torção com mola e amortecedor
  const z=ZR[1];tubo([[s*.615,CY,z],[s*.605,CY-.02,z-.16],[s*.57,CY+.01,z-.40]],.026,ferro,sus,22);mesh(box(.040,.13,.08),ferro,sus,s*.618,CY,z);mesh(cy(.042,.042,.08,24),bor,sus,s*.57,CY+.01,z-.40,[0,0,Math.PI/2]);
  const a=new T.Group();a.position.set(s*.560,CY-.045,z+.02);a.rotation.z=s*.05;sus.add(a);mesh(cy(.022,.024,.24),corpoAm,a,0,.12,0);mesh(cy(.0095,.0095,.30,14),hasteM,a,0,.36,0);const an2=mesh(cy(.052,.046,.016,30),regM,a,0,.135,0),tp=new T.Group();a.add(tp);mesh(cy(.056,.056,.012,32),corpoAm,tp);mesh(cy(.036,.050,.03,28),bor,tp,0,.02,0);
  molas.push({t:1,mo:mesh(new T.BufferGeometry(),molaM,a),top:tp,anel:an2,base:.145,alt:.260,r:.048,f:.0058,n:6.5})}
 mesh(box(1.16,.050,.060),ferro,sus,0,CY-.01,ZR[1]-.20);
 // linha de escape original
 {const o=P.escOrigC=new T.Group();sus.add(o);cano(LINHA,.0265,cano0,o,{raio:.10});silencioso(o,[.055,.185,.20],.060,.34,cano0,1.4)}
 mesh(box(.66,.04,.18),ferro,sus,0,.225,ZR[0]+.12)}
const LINHA=[[-.040,.185,-1.110],[.055,.185,-.850],[.055,.185,.72],[-.18,.205,.98],[-.18,.215,1.10]];
let chM='';
export function altura(hf,ht,tipo='orig',corMola){const a=Math.atan((ht-hf)/1000/EE);corpo.rotation.x=a;corpo.position.y=ALTO-hf/1000+ZR[0]*Math.sin(a);molaM.color.set(corMola||'#1b1c1e');const ch=[hf,ht,tipo].join();if(ch===chM)return;chM=ch;
 for(const m of molas){const alt=Math.max(.10,m.alt+ALTO-(m.t?ht:hf)/1000);m.mo.geometry.dispose();m.mo.geometry=tipo==='ar'?new T.LatheGeometry([[.7,0],[1.15,.12],[1.2,.36],[.98,.5],[1.2,.64],[1.15,.88],[.7,1]].map(([x,y])=>new T.Vector2(m.r*x,alt*y)),32):espiral(m.r,alt,tipo==='orig'?m.n:m.n-1,m.f);m.mo.position.y=m.base;m.top.position.y=m.base+alt+.008;m.anel.visible=tipo==='rosca'}}
let girar=0;export const esterca=v=>{girar=v;vira()};export const grau=()=>Math.round(girar*38);const vira=()=>{for(const w of rodas)if(!w.t)w.g.rotation.y=grau()*Math.PI/180;IN.gira?.(girar)};
const fant=ph({color:0xa9bcc6,roughness:.15,transparent:true,opacity:.085,depthWrite:false,clearcoat:1}),some=/^(fundo|borracha|serig|grade|baixo|friso|brake|rack|emb|fecho|espelho|farol|lant|seta|repetidor|escape|lip|capo_forro)/;let rx=false,quer=false;
function poe(on){if(on===rx)return;rx=on;corpo.traverse(m=>{if(!m.isMesh||m.userData.fica)return;if(on){m.userData.x=[m.material,m.visible,m.castShadow];if(some.test(m.name)||m.userData.motor||m.isInstancedMesh)m.visible=false;else m.material=fant;m.castShadow=false}else if(m.userData.x){[m.material,m.visible,m.castShadow]=m.userData.x;delete m.userData.x}})}
export const raioX=on=>{quer=on;poe(on)};

// ---------- exterior ----------
// borda de baixo de uma chapa de poucos pontos: corta os triângulos em cada x. lado -1: frente
const corte=(m,lado,xm,zm,n=36)=>{const p=m.geometry.attributes.position,I=m.geometry.index.array,L=[];for(let i=0;i<=n;i++){const x=-xm+2*xm*i/n+1e-4,Q=[];for(let t=0;t<I.length;t+=3)for(let e=0;e<3;e++){const a=I[t+e],b=I[t+(e+1)%3],xa=p.getX(a),xb=p.getX(b);if((xa-x)*(xb-x)>0||xa===xb)continue;const u=(x-xa)/(xb-xa),z=p.getZ(a)+(p.getZ(b)-p.getZ(a))*u;if(lado*z>zm)Q.push([p.getY(a)+(p.getY(b)-p.getY(a))*u,lado*z])}const y=Math.min(...Q.map(q=>q[0]));L.push([x,y,lado*Math.max(...Q.filter(q=>q[0]<y+.035).map(q=>q[1]))])}return L};
const ledF=new T.MeshBasicMaterial({color:0x2a0404});
function exterior(){car.updateMatrixWorld(true);
 // aerofólio maior sobre o original do teto
 EX.aba=(()=>{const g=new T.Group(),S=[];for(let i=0;i<=44;i++){const u=-1+i/22,x=u*.712,d=.862,k=1-.45*Math.abs(u)**4,zt=2.140-.070*u*u;S.push([[x,d-.040,1.800-.02*u*u],[x,d+.030*k,1.800-.02*u*u],[x,d+.042*k,1.920-.03*u*u],[x,d+.092*k,zt],[x,d+.076*k,zt+.004],[x,d+.006,zt-.090],[x,d-.055,1.990-.02*u*u]])}mesh(casca(S),M.aero,g);corpo.add(g);return g})();
 // queixo, spoiler e saias seguem o contorno medido na própria lataria
 {const yq=suave(corte(P.saia_d,-1,.40,1.70))[18][1],A=1.10,N=72,ms=[P.saia_d,P.lata,P.pc_d],R=[.09,.055,.02].map(d=>{let u=.9;const q=Array.from({length:N+1},(_,i)=>{const a=-A+2*A*i/N,D=[Math.sin(a),0,-Math.cos(a)],h=bate([D[0]*3,yq+d,-1.18+D[2]*3],[-D[0],0,-D[2]],ms);return u=h&&3-h.distance>.5?3-h.distance:u});return q.map((v,i)=>{const w=[];for(let k=-3;k<=3;k++)w.push(q[Math.min(N,Math.max(0,i+k))]);return w.reduce((x,y)=>x+y)/7})}),
  faixa=(f,m)=>mesh(pele(Array.from({length:N+1},(_,i)=>{const u=-1+2*i/N,a=u*A,k=ss(0,.13,1-Math.abs(u));return f(R[0][i],R[1][i],R[2][i],k).map(([r,y])=>[Math.sin(a)*r,yq+y,-1.18-Math.cos(a)*r])})),m,corpo);
  const lip=(d,m)=>faixa((a,b,c,k)=>[[c-.02,-.004],[c+.016*k,-.010],[c+(.022+d)*k,-.020-.010*k],[c+(.024+d)*k,-.024-.016*k],[c+(.010+d)*k,-.024-.022*k],[c-.05,-.030]],m);EX.lip=lip(.020,lipM);EX.lipM=lip(.012,M.aero)}
 {const g=EX.saia=new T.Group();for(const s of[-1,1]){const S=[];for(let i=0;i<=28;i++){const u=i/28,z=-.80+u*1.54,xo=Math.abs(bate([s*2,.305,z],[-s,0,0],[P.lata])?.point.x??.767),k=Math.min(1,Math.min(u,1-u)*8+.10);S.push([[s*(xo-.03),.300,z],[s*(xo+.006),.292,z],[s*(xo+.026*k),.250,z],[s*(xo+.032*k),.185,z],[s*(xo+.018*k),.172,z],[s*(xo-.09),.178,z]])}mesh(casca(S),M.aero,g)}corpo.add(g)}
 // escape: abafador atravessado e ponta do lado do motorista, na altura da peça do modelo
 {const inox=std(0xc9cdd0,.20,.95,DS),x=-.420,y=.240,caixa=(g,m,r,len)=>{const q=silencioso(g,[.05,.245,1.62],r,len,m,1);q.rotation.y=Math.PI/2;q.scale.set(1.35,.85,1);cano([[-.18,.215,1.08],[-.18,.235,1.30],[-.18,.245,1.54]],.0265,m,g,{raio:.10});cano([[.06-len/2,.245,1.62],[x,.245,1.62],[x,y,1.72],[x,y,1.99]],.030,m,g,{raio:.05})};
  P.escOrigB=new T.Group();corpo.add(P.escOrigB);caixa(P.escOrigB,cano0,.080,.60);
  EX.esc=[1,2,3].map(i=>{const g=new T.Group();corpo.add(g);const t=new T.Group();g.add(t);t.position.set(x,y,1.880);ponteira([0,.042,.050,.054][i],.200,i===3?ph({color:0x9aa2c4,metalness:1,roughness:.16}):polido,t,escM);anel(g,[x,y,1.892],[0,0,1],.040);caixa(g,i<2?cano0:inox,i===3?.074:.080,i===3?.48:.58);return g});
  EX.linha=new T.Group();sus.add(EX.linha);cano(LINHA,.034,inox,EX.linha,{raio:.12});silencioso(EX.linha,[.055,.185,.20],.052,.30,inox,1.3)}
 {const m=placaNeutra(),h=bate([0,.330,-5],[0,0,1],[P.pc_d,P.lata]),q=[.57,.67].map(y=>bate([0,y,5],[0,0,-1],[P.lata])?.point.z??2.06);P.placaD=mesh(box(.40,.13,.004),m,corpo,0,.418,-2.038,[.03,Math.PI,0]);P.placaT=mesh(box(.40,.13,.004),m.clone(),corpo,0,.622,Math.max(...q)+.008,[-Math.atan2(q[1]-q[0],.10),0,0]);P.placaT.material.emissiveMap=m.map}}
async function asa(){const o=await pega('asa');if(EX.asa)return;const g=EX.asa=new T.Group();g.position.set(0,(topo(0,1.90,[P.spoiler])??.88)+.01,1.90);g.rotation.y=Math.PI;mesh(o.asa.geometry,piano,g).scale.setScalar(1.12);const p=mesh(o.pe.geometry,plast,g);p.scale.set(1.12,.70,1.12);o.pe.geometry.computeBoundingBox();{const b=o.pe.geometry.boundingBox;p.position.y=b.max.y*1.12-b.max.y*.70;g.position.y-=b.max.y*.42};corpo.add(g);sombra(g)}


// ---------- luzes ----------
const LZ={halo:{}};
const halo=(k,x,y,z,s)=>{const m=new T.Sprite(new T.SpriteMaterial({map:brilho,blending:T.AdditiveBlending,depthWrite:false,depthTest:false,transparent:true}));m.userData.n=V3(Math.sign(x)*.30,.08,z<0?-1:1).normalize();m.position.set(x,y,z);m.scale.setScalar(s);corpo.add(m);(LZ.halo[k]??=[]).push(m)};
function farois(){for(const s of[-1,1]){const l=lado(P.lanterna,s),t=lado(P.seta,s),q2=lado(P.lant_seta,s);
  halo('baixo',s*.525,.592,-1.97,.60);halo('alto',s*.525,.572,-1.98,.46);halo('alto',s*.240,.585,-2.07,.52);halo('lanterna',l[0],l[1],l[2]+.10,.46);halo('freio',l[0],l[1],l[2]+.12,.74);halo('seta',t[0],t[1],t[2]-.10,.36);halo('seta',q2[0],q2[1],q2[2]+.10,.34);
  const q=new T.SpotLight(0xffffff,0,11,.52,.75,1.4);q.position.set(s*.52,.60,-2.06);q.target.position.set(s*.66,-.02,-5.7);corpo.add(q,q.target);luzes.push(q)}
 LZ.tr=new T.PointLight(0xff2010,0,3.2,1.8);LZ.tr.position.set(0,.66,2.75);corpo.add(LZ.tr)}
const dv=V3(),pv=V3();export function olha(cam){for(const k in LZ.halo)for(const h of LZ.halo[k])if(h.visible){h.getWorldPosition(pv);dv.copy(cam.position).sub(pv).normalize();h.material.opacity=ss(.05,.55,dv.dot(h.userData.n))}}
let lv=null,pOn=null;const pisca=0;
export function luz(v,escuro){lv={v,escuro};const m=v.modo||0,on=m>0,al=m===2,fr=m===4,c=new T.Color(...(kelvin[v.temp]||kelvin.quente)),fu=v.lantTipo==='fume';P.farol.material=v.mascara?mascM:farolM;altoM.emissive.copy(c);altoM.emissiveIntensity=al?6:0;lentMi.emissive.copy(c);lentMi.emissiveIntensity=al?2.2:0;P.milha_ref.material=v.mascara?mascM:farolM;P.lant_seta.material=fu?fumeM:sTras;P.lant_re.material=fu?fumeM:reM;P.lanterna.material=fu?fumeM:lanM;drlM.emissiveIntensity=on?.55:.10;milhaM.emissive.copy(c);milhaM.emissiveIntensity=on?4:0;luzT.emissiveIntensity=!on?0:(fr?3.2:1.3)*(fu?.5:1);
 baixoM.emissive.copy(c);baixoM.emissiveIntensity=on?6:0;for(const l of luzes){l.color.copy(c);l.intensity=on?(escuro?70:30)*(al?1.7:1):0;l.target.position.y=al?.5:-.02}
 for(const q of[lanM,freio3])q.emissiveIntensity=!on?0:(fr?1.9:.42)*(fu?.6:1);fumeM.emissive.set(0xff0a03);fumeM.emissiveIntensity=!on?0:fr?.7:.10;ledF.color.setRGB(fr?6:.16,fr?.3:.02,fr?.15:.02);LZ.tr.intensity=!on?0:(fr?3.4:.9)*(fu?.5:1);const q=P.placaT.material;q.emissive.set(0xffc98a);q.emissiveIntensity=on?.3:0;if(IN.mostr)IN.mostr.emissiveIntensity=on?1.3:.30;
 const V=new T.Color(1,.06,.03),K={baixo:[on,c,escuro?1.5:.8],alto:[al,c,1.2],lanterna:[on,V,fu?.14:.32],freio:[fr,V,fu?.35:.7],seta:[false,V,0]};for(const k in K)for(const h of LZ.halo[k]){h.visible=!!K[k][0];h.material.color.copy(K[k][1]).multiplyScalar(K[k][2])}pOn=null;setas(m===3)}
function setas(on){if(on===pOn)return;pOn=on;setaM.emissiveIntensity=sTras.emissiveIntensity=on?3:0;setaV.emissive.set(0xff8a10);setaV.emissiveIntensity=on?1.6:0;const A=new T.Color(1,.42,.03);for(const h of LZ.halo.seta){h.visible=on;h.material.color.copy(A).multiplyScalar(.85)}}

// ---------- cofre: motor atravessado, escape na frente e admissão atrás ----------
const fluxo=[];let abre=0,alvo=0;const CX=.060,YM=.160,ZM=-1.070,W=(x,y,z)=>[CX-z,YM+y,ZM+x],TB={flange:W(.255,.325,-.060),giro:0,esc:.140,saida:180};
function cofre(){const Rz=MO.raiz=new T.Group();corpo.add(Rz);Rz.position.set(0,SOBE,DZ);const topoG=(x,z,m)=>{const h=topo(x,z+DZ,m);return h==null?h:h-SOBE},larg=z=>{let x=.76;while(x>.42&&topoG(x,z,[P.capo])==null)x-=.01;return x},ZG=ZR[0]-DZ;for(const k of['fixo','dimens','weber','turbina','ligas','press','ligasC','pressC','mufla','rad','radA'])Rz.add(MO[k]=new T.Group());Rz.add(MO.ic=new T.Group());K=MO.k=motorAP();const f=MO.fixo;for(const g of[K.raiz,MO.dimens,MO.weber]){g.position.set(CX,YM,ZM);g.rotation.y=-Math.PI/2;Rz.add(g)}
 // laterais, torres, longarinas, parede e travessa da frente
 for(const s of[-1,1]){const S=[];for(let i=0;i<=15;i++){const z=-1.440+i*.057,w=Math.max(.50,larg(Math.min(z,-.60))),y=(topoG(s*(w-.05),Math.min(z,-.60),[P.capo])??.84)-.032;S.push([[s*(w+.004),y-.012,z],[s*(w-.040),y-.014,z],[s*(w-.065),y-.030,z],[s*Math.min(.585,w-.07),y-.18,z],[s*Math.min(.560,w-.08),.44,z],[s*Math.min(.52,w-.10),.34,z],[s*Math.min(.52,w-.10),.32,z],[s*(w-.02),.32,z]])}mesh(casca(S),M.lata,f);
  mesh(cy(.082,.108,.26,40),M.lata,f,s*.515,.638,ZG);mesh(cy(.050,.050,.010,32),bor,f,s*.515,.770,ZG);mesh(cy(.011,.011,.022,12),aluM,f,s*.515,.782,ZG);mesh(box(.07,.08,.86),M.lata,f,s*.46,.29,-1.00)}
 {const S=[];for(let i=0;i<=24;i++){const x=-.66+i*.055,y=Math.min(.885,(topoG(x,-.600,[P.capo])??.90)-.026);S.push([[x,y,-.545],[x,y,-.615],[x,y-.020,-.622],[x,y-.022,-.592],[x,.30,-.585],[x,.30,-.570]])}mesh(casca(S),M.lata,f)}
 {const S=[];for(let i=0;i<=20;i++){const x=-.46+i*.046,y=(topoG(x,-1.500,[P.capo])??.70)-.028;S.push([[x,y-.055,-1.530],[x,y-.006,-1.525],[x,y,-1.515],[x,y,-1.440],[x,y-.030,-1.435]])}mesh(casca(S,false),M.lata,f);mesh(box(.92,.05,.05),M.lata,f,0,.265,-1.44)}
 // radiador e ventoinha
 const YR=.450,ZF=-1.440,rad=(g,m1,m2,esp)=>{mesh(box(.60,.34,esp),m2,g,0,YR,ZF);for(const s of[-1,1])mesh(cx(.038,.37,esp+.016,.010),m1,g,s*.318,YR,ZF);const n=62,a=new T.InstancedMesh(box(.0022,.34,esp+.004),m1,n),q=new T.Matrix4();for(let i=0;i<n;i++){q.setPosition(-.293+i*.0096,YR,ZF);a.setMatrixAt(i,q)}g.add(a)};rad(MO.rad,plast,std(0x3a3d40,.6,.5,DS),.026);rad(MO.radA,polido,std(0x73787b,.5,.7,DS),.036);
 mesh(new T.TorusGeometry(.140,.009,8,40),plast,f,-.13,YR,-1.405);for(let i=0;i<6;i++){const b=mesh(box(.030,.128,.004),plast,f,-.13+Math.sin(i*1.0472)*.060,YR+Math.cos(i*1.0472)*.060,-1.405);b.rotation.z=-i*1.0472}mesh(cy(.032,.032,.028,24),plast,f,-.13,YR,-1.398,[Math.PI/2,0,0]);
 cano([[.290,.600,-1.430],[.290,.605,-1.345],[.352,.630,-1.250],[.352,.640,-1.100],[.318,.640,-1.100]],.0155,bor,f,{raio:.04});anel(f,[.326,.640,-1.100],[1,0,0],.017);cano([[-.300,.330,-1.430],[-.300,.330,-1.360],[-.250,.360,-1.290],[.200,.380,-1.290],[.300,.400,-1.240]],.0155,bor,f,{raio:.05});
 // câmbio, coifa e semieixo
 mesh(cy(.128,.142,.10,44),aluM,f,CX-.350,YM+.235,ZM,[0,0,Math.PI/2]);mesh(cy(.088,.112,.17,40),aluM,f,CX-.470,YM+.225,ZM+.015,[0,0,-Math.PI/2]);mesh(cy(.090,.090,.12,40),aluM,f,CX-.370,YM+.130,ZM+.150,[0,0,Math.PI/2]);for(let i=0;i<6;i++)mesh(box(.150,.006,.006),aluM,f,CX-.460,YM+.225+Math.cos(i*1.05)*.100,ZM+.015+Math.sin(i*1.05)*.100);mesh(cy(.030,.036,.05,24),bor,f,CX-.420,YM+.340,ZM+.030);tubo([[CX-.42,YM+.36,ZM+.03],[-.33,.60,-.90],[-.25,.62,-.68],[-.22,.60,-.57]],.008,bor,f,24);
 // tubo que leva o escape do coletor à linha
 cano([W(.185,.085,.100),[CX-.100,.150,ZM+.185],[CX-.100,.150,-.780]],.027,cano0,f,{raio:.05});
 // hidrovácuo, cilindro, bateria, reservatórios e cabos
 mesh(cy(.092,.092,.050,40),escM,f,-.420,.700,-.640,[Math.PI/2,0,0]);mesh(cy(.074,.092,.018,40),escM,f,-.420,.700,-.674,[Math.PI/2,0,0]);mesh(cy(.016,.016,.08,20),aluM,f,-.420,.700,-.715,[Math.PI/2,0,0]);mesh(cx(.048,.040,.074,.012),leite,f,-.420,.737,-.715);mesh(cy(.020,.020,.014,20),plast,f,-.420,.764,-.715);
 mesh(cx(.150,.150,.200,.010),plast,f,-.425,.535,-1.110);mesh(cx(.152,.016,.202,.010),std(0x2f5f8f,.55,0,DS),f,-.425,.617,-1.110);for(const z of[-1.18,-1.04])mesh(cy(.009,.011,.018,16),aluM,f,-.390,.633,z);tubo([[-.390,.640,-1.04],[-.36,.665,-1.00],[-.33,.62,-.97],[-.31,.52,-.98]],.007,cintoM,f,24);tubo([[-.390,.640,-1.18],[-.45,.655,-1.23],[-.51,.54,-1.24]],.007,bor,f,20);
 mesh(cx(.105,.115,.115,.025),leite,f,.400,.690,-.680);mesh(cy(.024,.024,.020,20),ph({color:0x1b57a8,roughness:.5}),f,.400,.756,-.680);tubo([[.36,.66,-.70],[.33,.64,-.74],[.30,.61,-.80]],.010,bor,f,20);mesh(cx(.120,.040,.085,.012),plast,f,.170,.775,-.640);
 tubo([[-.545,.690,-1.18],[-.545,.735,-1.05],[-.555,.765,-.80],[-.48,.790,-.635],[0,.800,-.632],[.40,.795,-.632]],.009,std(0x17181a,.9,0,DS),f,60);tubo([[.02,.800,-.632],[.02,.760,-.70],[.02,.725,-.80]],.007,std(0x17181a,.9,0,DS),f,24);
 // coletor dimensionado: quatro canos que se juntam embaixo
 {const g=MO.dimens,Zs=[-.150,-.052,.046,.144],m=g.userData.m=std(0xb9b2a6,.28,.9,DS);for(const z of Zs){mesh(cx(.010,.050,.066,.01,.002),m,g,.100,.428,z);const i=Zs.indexOf(z),dx=i%2?.018:-.018,dy=i>1?.018:-.018;cano([[.10,.426,z],[.165+i*.004,.426,z],[.215+dx*.4,.300,z*.55+.055],[.200+dx,.165+dy*.4,.120+dy]],.0185,m,g,{raio:.06})}cano([[.200,.168,.118],[.192,.120,.150],[.185,.070,.115]],.032,m,g,{raio:.03});anel(g,[.200,.165,.120],[-.2,-.8,.5],.036)}
 // Weber 40 em pé, sobre o coletor curto
 {const g=MO.weber,lt=std(0xa9adaf,.4,.75,DS);for(const z of[-.150,-.052,.046,.144]){mesh(cx(.010,.052,.062,.01,.002),aluM,g,.100,.468,z);tubo([[.10,.468,z],[.140,.474,z],[.170,.480,z*.6],[.205,.500,z*.32]],.0205,aluM,g,18)}mesh(cx(.090,.030,.150,.014),aluM,g,.210,.512,0);mesh(cx(.085,.075,.130,.012),lt,g,.212,.558,0);mesh(cx(.095,.012,.140,.010,.002),lt,g,.212,.598,0);for(const s of[-1,1]){const l=new T.LatheGeometry([[.022,0],[.022,.022],[.027,.036],[.037,.044]].map(p=>new T.Vector2(...p)),30);mesh(l,polido,g,.212,.602,s*.032);mesh(cy(.012,.012,.03,16),std(0xb99a4a,.35,.8,DS),g,.262,.560,s*.035,[0,0,Math.PI/2])}}
 // intercooler atrás da entrada do para-choque
 {const ic=MO.ic,al=std(0xb4b8ba,.3,.85,DS),z=-1.530,y=.345;mesh(box(.50,.130,.044),std(0x6d7173,.5,.7,DS),ic,0,y,z);const n=25,a=new T.InstancedMesh(box(.49,.0022,.048),al,n),q=new T.Matrix4();for(let i=0;i<n;i++){q.setPosition(0,y-.060+i*.005,z);a.setMatrixAt(i,q)}ic.add(a);for(const s of[-1,1])mesh(cx(.045,.137,.052,.012),al,ic,s*.268,y,z)}
 const lig=(g,pts,raio=.05)=>{const r=.0235,c=cano(pts,r,azul,g,{raio});for(const u of[0,1]){const p=c.getPointAt(u),d=c.getTangentAt(u),k=u?-.012:.012;luva(g,[p.x+d.x*k,p.y+d.y*k,p.z+d.z*k],[d.x,d.y,d.z],r)}return c},b1=bocas(TB),b2=bocas({...TB,saida:0}),A=b1.saida.p,B=b2.saida.p,BI=W(.224,.536,-.258),CM=W(.202,.606,-.078);
 // com intercooler: desce, passa pelo lado da correia, cruza na frente do radiador e volta por cima até a boca do carburador ou da injeção
 const ida=[A,[A[0],.330,A[2]],[.398,.345,A[2]],[.398,.345,-1.530],[.288,.345,-1.530]],volta=[[-.288,.345,-1.530],[-.388,.345,-1.530],[-.388,.400,-1.345],[-.388,.665,-1.325],[.396,.665,-1.315],[.396,.700,-.960]];
 const quente=lig(MO.ligas,ida),fria=lig(MO.ligas,[...volta,[.390,BI[1],BI[2]],BI],.038);lig(MO.ligasC,ida);lig(MO.ligasC,[...volta,[.396,CM[1],CM[2]],CM],.045);
 lig(MO.press,[B,[B[0],BI[1]+.030,B[2]],[.392,BI[1]+.030,B[2]],[.392,BI[1],BI[2]],BI],.030);lig(MO.pressC,[B,[B[0],CM[1],B[2]],[.270,CM[1],B[2]],[.270,CM[1],CM[2]],CM],.030);
 {const g=MO.mufla,c=W(.202,.606,-.005);mesh(cx(.140,.045,.105,.016,.006),aluM,g,...c);mesh(cy(.0255,.0255,.03,28),aluM,g,CM[0]-.006,CM[1],CM[2],[0,0,Math.PI/2])}
 {const e=b1.escape;cano([e.p,frente(e,.050),[CX-.110,.300,e.p[2]],[CX-.100,.165,e.p[2]],[CX-.100,.150,-.780]],.028,quenteM,MO.turbina,{raio:.045});luva(MO.turbina,frente(e,.006),e.d,.029,.020,quenteM)}
 for(const k of['fixo','dimens','weber','ligas','ligasC','press','pressC','mufla'])junta(MO[k]);for(const k in MO)if(MO[k]?.isObject3D)MO[k].traverse(m=>m.userData.motor=1);
 const cam=(pts,cor)=>{const N=9,im=new T.InstancedMesh(new T.SphereGeometry(.0085,12,8),new T.MeshBasicMaterial({color:new T.Color(cor).multiplyScalar(1.6),depthTest:false,transparent:true,opacity:.95}),N);im.renderOrder=6;im.userData.motor=1;im.frustumCulled=false;Rz.add(im);im.visible=false;fluxo.push({c:pts.getPoint?pts:curva(pts),im,N})};cam(quente,'#ff7a3c');cam([[.26,.345,-1.560],[0,.345,-1.565],[-.26,.345,-1.560]],'#ffd27a');cam(fria,'#7fd0ff')}
async function turbina(){const o=await pega('turbo');if(MO.tu)return;MO.tu=turbo(o,filtro,MO.turbina,TB);sombra(MO.turbina)}

// ---------- interior: todo desenhado; o modelo só traz a casca ----------
const tela=(w,h,f,e=.3)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return new T.MeshStandardMaterial({map:t,roughness:.4,emissive:0xffffff,emissiveMap:t,emissiveIntensity:e})};
const dial=(x,cx0,cy0,r,n,passo,ini,p)=>{x.strokeStyle='#eceae4';x.fillStyle='#eceae4';x.font=`600 ${r*.20|0}px "Barlow Condensed",sans-serif`;x.textAlign='center';x.textBaseline='middle';for(let i=0;i<=n*2;i++){const a=2.36+i*4.71/(n*2),g=i%2;x.lineWidth=g?2:4;x.beginPath();x.moveTo(cx0+Math.cos(a)*r,cy0+Math.sin(a)*r);x.lineTo(cx0+Math.cos(a)*r*(g?.92:.86),cy0+Math.sin(a)*r*(g?.92:.86));x.stroke();if(!g)x.fillText(String(ini+i/2*passo),cx0+Math.cos(a)*r*.70,cy0+Math.sin(a)*r*.70)}const a=2.36+p*4.71;x.strokeStyle='#e8481c';x.lineWidth=5;x.beginPath();x.moveTo(cx0,cy0);x.lineTo(cx0+Math.cos(a)*r*.84,cy0+Math.sin(a)*r*.84);x.stroke();x.fillStyle='#1a1a1b';x.beginPath();x.arc(cx0,cy0,r*.13,0,7);x.fill()};
function dentro(){const G=IN.raiz=new T.Group();corpo.add(G);G.position.set(0,-.045,-.390);G.scale.x=.900;casco(G);const X=-.385,f=IN.painel=new T.Group();G.add(f);
 // painel: perfil único de porta a porta, com capuz sobre os relógios
 {const S=[],pf=[[.905,-.36],[.950,-.255],[.945,-.165],[.915,-.120],[.850,-.108],[.760,-.120],[.660,-.150],[.560,-.200],[.540,-.36]];for(let i=0;i<=30;i++){const x=-.755+i*.0503,k=Math.abs(x)/.755,q=.035*k**4;S.push(pf.map(([y,z])=>[x,y-q*.5,z+q]))}mesh(casca(S),painM,f)}
 {const S=[];for(let i=0;i<=16;i++){const u=-1+i/8,x=X+u*.185,h=.052*Math.pow(1-Math.abs(u)**3,.5)+.004;S.push([[x,.935,-.27],[x,.945+h,-.20],[x,.940+h,-.075],[x,.932+h,-.075],[x,.930+h*.7,-.12],[x,.920,-.16]])}mesh(casca(S),painM,f)}
 IN.mostr=tela(768,256,x=>{x.fillStyle='#08090a';x.fillRect(0,0,768,256);dial(x,250,128,112,6,40,0,.0);dial(x,500,128,112,7,1,0,.12);dial(x,82,150,66,2,'',' ',.7);dial(x,682,150,66,2,'',' ',.45);x.fillStyle='#e8481c';x.font='600 20px "Barlow Condensed",sans-serif';x.fillText('km/h',250,190);x.fillText('rpm x1000',500,190)});
 {const g=new T.Group();g.position.set(X,.905,-.105);g.rotation.x=-.30;f.add(g);mesh(new T.PlaneGeometry(.330,.110),IN.mostr,g);mesh(cx(.350,.012,.125,.02,.003),piano,g,0,0,-.010,[Math.PI/2,0,0])}
 // console virado para o motorista: saídas de ar, rádio, ar-condicionado
 {const g=IN.console=new T.Group();g.position.set(.015,.785,-.098);g.rotation.set(-.12,0,0,'YXZ');f.add(g);mesh(cx(.215,.030,.280,.018),painM,g,0,0,-.018,[Math.PI/2,0,0]);
  for(const q of[-1,1]){mesh(box(.088,.050,.008),escM,g,q*.050,.100,.002);for(let i=0;i<5;i++)mesh(box(.084,.003,.012),plast,g,q*.050,.082+i*.009,.004)}
  mesh(box(.180,.050,.010),piano,g,0,.034,.002);const r=tela(360,96,x=>{x.fillStyle='#0a0a0b';x.fillRect(0,0,360,96);x.fillStyle='#e8751c';x.font='600 40px "Barlow Condensed",sans-serif';x.fillText('FM  98.7',120,44);x.fillStyle='#333';for(let i=0;i<8;i++)x.fillRect(14+i*42,66,32,18)},.6);mesh(new T.PlaneGeometry(.172,.044),r,g,0,.034,.0085);
  for(let i=0;i<3;i++){mesh(cy(.021,.022,.018,28),plast,g,-.062+i*.062,-.045,.008,[Math.PI/2,0,0]);mesh(box(.003,.016,.004),polido,g,-.062+i*.062,-.040,.018)}for(let i=0;i<6;i++)mesh(box(.024,.014,.006),plast,g,-.070+i*.028,-.095,.003)}
 for(const s of[-1,1]){mesh(box(.095,.050,.010),escM,f,s*.650,.880,-.095,[-.25,0,0]);for(let i=0;i<5;i++)mesh(box(.090,.003,.012),plast,f,s*.650,.862+i*.009,-.094,[-.25,0,0])}
 mesh(box(.32,.004,.010),escM,f,.40,.835,-.104);mesh(cx(.33,.020,.13,.02,.006),painM,f,.40,.765,-.112,[Math.PI/2-.15,0,0]);
 // túnel, freio de mão, porta-objetos e apoio
 mesh(cx(.200,.26,1.25,.04,.014),painM,f,0,.345,.46);mesh(cx(.150,.05,.30,.02,.010),painM,f,0,.500,.66);{const g=new T.Group();g.position.set(.045,.480,.42);g.rotation.x=.18;f.add(g);mesh(cy(.012,.015,.20,16),couro,g,0,.035,-.03,[Math.PI/2,0,0]);mesh(cy(.008,.008,.012,12),plast,g,0,.035,-.136,[Math.PI/2,0,0])}
 // portas, banco de trás e tapetes
 for(const s of[-1,1])for(const[z,w]of[[.34,1.0],[1.27,.82]]){const d=mesh(cx(w,.012,.36,.05,.005),painM,f,s*.765,.690,z,[0,0,Math.PI/2]);d.rotation.set(Math.PI/2,0,Math.PI/2,'YXZ');mesh(box(.010,.17,w*.6),tecido,f,s*.755,.760,z);mesh(cx(.060,.045,w*.52,.018),painM,f,s*.730,.660,z);mesh(box(.012,.020,.085),cromo,f,s*.747,.800,z-w*.32);mesh(cy(.070,.070,.010,36),escM,f,s*.758,.520,z-w*.30,[0,0,Math.PI/2])}
 {const g=IN.tras=new T.Group();f.add(g);g.position.z=-.10;mesh(cx(1.28,.15,.46,.06,.025),tecido,g,0,.420,1.44);for(const s of[-1,1]){mesh(cx(.54,.14,.54,.06,.025),tecido,g,s*.315,.690,1.735,[Math.PI/2-.35,0,0]);mesh(cx(.24,.05,.14,.03,.015),tecido,g,s*.33,.975,1.84,[Math.PI/2-.35,0,0])}}
 mesh(cx(1.10,.004,.02,.002),painM,f,0,.880,-.36,[-.10,0,0]);{const S=[];for(let i=0;i<=24;i++){const u=-1+i/12,x=u*.740,z=-.412+.150*Math.abs(u)**3;S.push([[x,.946,z],[x,.946,-.24],[x,.905,-.24],[x,.76,z]])}mesh(casca(S),painM,f)}mesh(box(1.40,.62,.010),escM,f,0,.55,-.470);mesh(casca([[-.38,.945,.66],[-.42,.940,.52],[-.45,.932,.50],[-.47,.925,.46]].map(([z,y,x])=>[[-x,y-.012,z],[0,y,z-.02],[x,y-.012,z]]),false),painM,f);
 bacia(f);for(const s of[-1,1])mesh(cx(.42,.012,.50,.03,.003),textu,f,s*.36,.236,.05);{for(const[x,w]of[[-.47,.045],[-.37,.06],[-.26,.045]])mesh(box(w,.065,.012),bor,f,x,.375,-.20,[-.4,0,0])}
 // volante original com airbag, e o esportivo
 const vol=(m)=>{const g=new T.Group(),e=new T.Group();g.position.set(X,.810,.030);g.rotation.x=1.12;g.add(e);G.add(g);mesh(cy(.024,.036,.15,24),plast,g,0,-.09,0);m(e);g.userData.e=e;return g};
 IN.volO=vol(g=>volanteOriginal(g,'xr3'));
 IN.volante=vol(()=>{});IN.gira=v=>{for(const q of[IN.volO,IN.volante])q.userData.e.rotation.y=v*3};
 // bancos concha e cinto
 const bc=x=>{const g=banco(carb,x);g.position.set(x,-.015,.270);return g};G.add(IN.concha=bc(X),IN.carona=bc(-X));IN.cinto=new T.Group();IN.cinto.position.set(0,-.015,.270);G.add(IN.cinto);const fita=(pts,x)=>mesh(casca(pts.map(([dx,y,z])=>[[x+dx-.024,y,z],[x+dx+.024,y,z],[x+dx+.024,y+.003,z+.003],[x+dx-.024,y+.003,z+.003]])),cintoM,IN.cinto);
 for(const s of[-1,1]){fita([[s*.10,.95,.80],[s*.09,.955,.62],[s*.08,.90,.545],[s*.065,.74,.505],[s*.045,.60,.455],[s*.02,.535,.38]],X);fita([[s*.24,.40,.44],[s*.20,.52,.40],[s*.10,.535,.37],[0,.535,.36]],X)}mesh(cy(.032,.032,.018,24),polido,IN.cinto,X,.54,.365,[.3,0,0]);
 {const g=IN.ext=new T.Group();G.add(g);mesh(cy(.055,.055,.30,28),vermM,g,.36,.31,.06,[0,0,Math.PI/2]);mesh(cy(.02,.05,.04,20),cromo,g,.19,.31,.06,[0,0,Math.PI/2]);for(const x of[.28,.44])mesh(new T.TorusGeometry(.058,.005,8,32),polido,g,x,.31,.06,[0,Math.PI/2,0])}
 {const g=IN.bola=new T.Group();g.position.set(-.005,.520,.12);G.add(g);mesh(cy(.026,.056,.075,28),couro,g,0,-.030,0);mesh(cy(.006,.006,.07,14),polido,g,0,.03,0);IN.bolaE=mesh(new T.SphereGeometry(.026,28,20),plast,g,0,.078,0)}
 {const g=IN.alav=new T.Group();g.position.set(.075,.475,.20);G.add(g);mesh(box(.05,.012,.16),aluM,g,0,.005,0);const h=new T.Group();h.rotation.x=.18;g.add(h);mesh(cy(.009,.011,.36,16),polido,h,0,.19,0);mesh(cy(.016,.015,.12,20),alcaM,h,0,.365,0);mesh(cy(.014,.014,.10,18),aluM,g,0,.045,.055,[Math.PI/2,0,0])}
 {const m=tela(480,276,x=>{x.fillStyle='#07090b';x.fillRect(0,0,480,276);x.textAlign='center';[['RPM','820'],['MAP','-0,64'],['LAMBDA','0,95'],['ÁGUA','86°'],['ÓLEO','4,1'],['BATERIA','14,1']].forEach(([a,b],i)=>{const X=80+i%3*160,Y=(i/3|0)*138;x.strokeStyle='#223039';x.lineWidth=3;x.strokeRect(X-76,Y+4,152,130);x.fillStyle='#7fd0ff';x.font='600 28px "Barlow Condensed",sans-serif';x.fillText(a,X,Y+40);x.fillStyle='#f2f2ee';x.font='700 60px "Barlow Condensed",sans-serif';x.fillText(b,X,Y+104)})},.9);const g=IN.ft=new T.Group();G.add(g);g.position.set(-.105,.990,-.165);g.rotation.set(-.16,-.30,0,'YXZ');mesh(box(.132,.084,.020),piano,g,0,0,-.0105);mesh(new T.PlaneGeometry(.108,.062),m,g,-.004,0,.0006);mesh(box(.03,.05,.012),plast,g,0,-.045,-.018)}
 const mR=tela(128,128,x=>{x.fillStyle='#0b0c0e';x.fillRect(0,0,128,128);dial(x,64,64,56,4,'',' ',.4)}),rel=(p,x,y,z,ry,r=.026)=>{const o=new T.Group();o.position.set(x,y,z);o.rotation.set(-.20,ry,0,'YXZ');p.add(o);mesh(cy(r+.004,r+.001,.045,32),plast,o,0,0,-.012,[Math.PI/2,0,0]);mesh(new T.TorusGeometry(r+.001,.0022,8,36),polido,o,0,0,.011);mesh(new T.CircleGeometry(r,36),mR,o,0,0,.0112)};
 {const g=IN.relogios=new T.Group();G.add(g);for(const i of[-1,0,1])rel(g,.075+i*.064,.988,-.215,-.30);mesh(box(.20,.012,.05),plast,g,.075,.955,-.225)}{const g=IN.relTurbo=new T.Group();G.add(g);rel(g,-.690,1.02,-.075,.40);mesh(cy(.008,.010,.10,14),plast,g,-.698,.97,-.095)}}
// casca interna: portas, colunas e teto vêm da lataria encolhida; assoalho e bancos originais desenhados
function casco(G){const forro=std(0x1b1c1e,.95,0,DS);for(const[k,m]of[['lata',forro],['teto',tetoM]]){const g=P[k].geometry.clone(),n=g.attributes.normal,p=g.attributes.position,I=g.index.array,J=[];for(let i=0;i<I.length;i+=3){const t=[I[i],I[i+1],I[i+2]];if(t.every(e=>p.getZ(e)>-.78&&p.getZ(e)<1.50&&p.getY(e)>.20))J.push(...t)}for(let i=0;i<p.count;i++)p.setXYZ(i,(p.getX(i)*.965-n.getX(i)*.010)/.900,p.getY(i)-(k==='teto'?.024:Math.max(0,n.getY(i))*.030+.004),p.getZ(i));g.setIndex(J);const q=mesh(g,m,G,0,.045,.390);q.castShadow=false}
 mesh(box(1.58,.020,2.40),textu,G,0,.232,.70);mesh(box(1.16,.020,.50),textu,G,0,.90,1.98);for(const q of[-1,1])mesh(box(.030,.36,2.30),escM,G,q*.665,.330,.62);
 for(const[n,s]of[['bancoE',-1],['bancoD',1]]){const g=IN[n]=new T.Group();G.add(g);g.position.set(s*.385,0,.400);mesh(cx(.47,.13,.50,.07,.030),tecido,g,0,.385,0,[-.10,0,0]);for(const q of[-1,1]){mesh(cx(.075,.10,.46,.03,.025),couro,g,q*.215,.440,0,[-.10,0,0]);mesh(cx(.080,.10,.52,.035,.025),couro,g,q*.205,.720,.265,[Math.PI/2-.28,0,0])}mesh(cx(.42,.11,.60,.09,.030),tecido,g,0,.700,.290,[Math.PI/2-.28,0,0]);mesh(cx(.25,.085,.17,.05,.025),tecido,g,0,1.085,.395,[Math.PI/2-.22,0,0]);for(const q of[-1,1])mesh(cy(.006,.006,.10,10),cromo,g,q*.05,.985,.365,[.25,0,0]);mesh(box(.40,.13,.40),escM,g,0,.27,.02);junta(g)}}
function detalhes(){const az=ph({color:0x1d4fa0,roughness:.45,clearcoat:.5}),z=ZR[1];
 {const q=DT.torre=new T.Group();MO.raiz.add(q);for(const s of[-1,1]){mesh(cy(.082,.082,.006,36),polido,q,s*.515,.786,ZR[0]-DZ);mesh(box(.05,.022,.05),polido,q,s*.480,.796,ZR[0]-DZ)}tubo([[-.475,.798,ZR[0]-DZ],[-.30,.802,ZR[0]-DZ+.10],[0,.804,ZR[0]-DZ+.12],[.30,.802,ZR[0]-DZ+.10],[.475,.798,ZR[0]-DZ]],.0115,vermM,q,20);q.traverse(m=>m.userData.motor=1)}
 {const q=DT.estab=new T.Group();sus.add(q);tubo([[-.57,CY-.02,z-.03],[-.54,CY-.03,z-.12],[-.46,CY-.05,z-.16],[0,CY-.055,z-.17],[.46,CY-.05,z-.16],[.54,CY-.03,z-.12],[.57,CY-.02,z-.03]],.0125,az,q,60)}
 {const q=DT.blocante=new T.Group();sus.add(q);mesh(cy(.072,.072,.09,8),az,q,-.12,CY+.01,-1.30,[0,0,Math.PI/2])}}
function enxuga(){const vivo=new Set([...molas.flatMap(m=>[m.mo,m.top,m.anel]),DT.estab,DT.blocante,P.escOrigC,EX.linha]),f=new T.Group();for(const o of[...sus.children])if(!vivo.has(o)&&!o.isGroup)f.add(o);sus.add(f);junta(f);for(const g of[P.escOrigC,EX.linha,IN.painel,IN.concha,IN.carona,IN.cinto,IN.ext,IN.alav,IN.relogios,DT.torre,DT.estab,EX.saia,P.escOrigB])junta(g);DT.torre.traverse(m=>m.userData.motor=1)}

// ---------- movimento ----------
let tf=0,tp=0;export const temAnim=()=>pisca||fluxo[0]?.im.visible;
export function anda(dt){let d=false;if(Math.abs(alvo-abre)>.001){abre+=Math.sign(alvo-abre)*Math.min(Math.abs(alvo-abre),dt/.8);d=true}dobra.rotation.x=ss(0,1,abre)*1.0;
 const v=P.vareta;v.visible=abre>.02&&!rx;if(v.visible){dobra.updateMatrixWorld(true);const a=V3(-.42,.665,-1.80),b=corpo.worldToLocal(dobra.localToWorld(V3(-.44,-.14,-.76)));v.position.lerpVectors(a,b,.5);v.scale.y=a.distanceTo(b);v.quaternion.setFromUnitVectors(V3(0,1,0),b.sub(a).normalize())}
 if(fluxo.some(f=>f.im.visible)){tf=(tf+dt*.35)%1;const m=new T.Matrix4();for(const f of fluxo){for(let i=0;i<f.N;i++){{const q=f.c.getPoint((i/f.N+tf)%1),k=q.z<ZR[0]-.46?0:1;m.makeScale(k,k,k).setPosition(q)}f.im.setMatrixAt(i,m)}f.im.instanceMatrix.needsUpdate=true}d=true}
 if(lv?.v.modo===3&&dt){tp=(tp+dt)%.8;const on=tp<.42;if(on!==pOn){setas(on);d=true}}return d}
export const cofreVe=()=>{const v=abre>.001&&!rx;if(MO.raiz&&MO.raiz.visible!==v)MO.raiz.visible=v};
export const capo=(on,ja)=>{alvo=on?1:0;if(ja)abre=alvo};export const capoAberto=()=>alvo>0;

// ---------- aplica um estado inteiro ----------
let seq=0;
export async function aplica(v,{escuro=false,fluxoAr=false}={}){const n=++seq,ps=[roda(v.roda),discoTras(v.discoTras||0),pinca(v.pinca)];if(v.turbina)ps.push(turbina());if(v.aero==='asa')ps.push(asa());
 const r=await Promise.allSettled(ps);if(n!==seq)return false;poe(false);
 for(const k in M){const c=v[k+'Cor']||v.cor;pinta(M[k],c.hex,c.tipo)}P.capo.material=v.capo==='carbono'?carb:M.capo;altura(v.hf,v.ht,v.susp,v.corMola);
 const o=v.vidro||0;vl.opacity=vt.opacity=.42+o*.50;vd.opacity=.30+o*.12;P.pc_d.material=P.pc_t.material=v.pcPintado?M.lata:plastC;P.retro.material=v.retroCor?M.retro:plast;P.spoiler.visible=v.aero!=='aba';P.spoiler.material=v.spoilerPint?M.lata:plastC;
 EX.aba.visible=v.aero==='aba';if(EX.asa)EX.asa.visible=v.aero==='asa';EX.lip.visible=v.lip==='preto';EX.lipM.visible=v.lip==='pintado';EX.saia.visible=!!v.saia;P.placaD.visible=!0;EX.esc.forEach((e,i)=>e.visible=i+1===v.escape);P.escOrigB.visible=!v.escape;P.escOrigC.visible=v.escape!==3;EX.linha.visible=v.escape===3;
 const tb=!!v.turbina,inj=!!v.injecao,co=tb||!!v.coletor,w=!inj&&!!v.weber,d=!inj&&!w&&!!v.dupla&&!tb,cb=!inj&&!w&&!d;K.orig.visible=!co&&!v.dimens;MO.dimens.visible=!co&&!!v.dimens;K.coletor.visible=co;K.inj.visible=inj;K.dupla.visible=d;K.carb.visible=cb;K.cone.visible=cb&&!!v.filtro&&!tb;K.filtro.visible=cb&&!v.filtro&&!tb;MO.weber.visible=w;MO.mufla.visible=tb&&!inj;
 const ic=tb&&!!v.ic;MO.turbina.visible=tb;MO.tu?.clock(ic?180:0);MO.ic.visible=!!v.ic;MO.ligas.visible=ic&&inj;MO.ligasC.visible=ic&&!inj;MO.press.visible=tb&&!ic&&inj;MO.pressC.visible=tb&&!ic&&!inj;MO.rad.visible=!v.radiador;MO.radA.visible=!!v.radiador;
 for(const f of fluxo)f.im.visible=ic&&fluxoAr;
 IN.bancoE.visible=!v.concha;IN.bancoD.visible=!v.carona;IN.concha.visible=!!v.concha;IN.carona.visible=!!v.carona;IN.cinto.visible=!!(v.cinto&&v.concha);IN.volO.visible=!v.volante;IN.volante.visible=!!v.volante;if(v.volante)poeVolante(IN.volante,v.volTipo);IN.ext.visible=!!v.extintor;IN.ft.visible=!!v.ft;IN.bolaE.material=v.manopla?polido:plast;IN.relogios.visible=!!v.relogios;IN.relTurbo.visible=!!v.relTurbo;IN.alav.visible=false;
 for(const k in DT)DT[k].visible=!!v.det?.[k];luz(v,escuro);poe(quer);return r.some(x=>x.status==='rejected')?(console.error(r),'erro'):true}
