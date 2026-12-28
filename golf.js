// Volkswagen Golf Mk4 GTI 1.8 turbo e tudo que se troca nele. Metros; -Z é a frente, -X é o lado do motorista.
import * as T from './lib/three.module.js';
import {S,std,box,ss,semReflexo} from './garagem.js';
import {junta,filtro,cx} from './motor.js';
import {motorT18,tampaT} from './motores.js';
import {cano,luva,anel,ponteira,silencioso,turbo,bocas,frente} from './canos.js';
import {banco} from './cabine.js';
import {DS,ph,V3,cy,pinta,vidro,lente,plast,cromo,piano,textu,sombra,mesh,casca,tubo,curva,baixa,pega,espiral,suave,carbono,brilho,kelvin,molaM,hasteM,corpoAm,regM,escM,ferro,placaNeutra,rodagem,fundida} from './base.js';
export const car=new T.Group(),corpo=new T.Group(),P={};car.add(corpo);S.add(car);
const PR=.316,CY=PR,ZR=[-.855,1.656],EE=2.511,HY=.975,HZ=-.500;let ALTO=0;
const {rodas,roda,pinca,discoTras,original}=rodagem({car,PR,CY,ZR,BIT:.752,W:.1025,RAIO:{16:.217,17:.230,18:.243},furos:5,df:.144,dt:.120});

// ---------- materiais ----------
const pintura=()=>ph({color:0xffffff,clearcoat:1,clearcoatRoughness:.03}),M={lata:pintura(),teto:pintura(),capo:pintura(),retro:pintura(),aero:pintura()};
const vl=vidro(.42),vt=vidro(.42),vd=vidro(.30),aluM=std(0xa3a7a9,.42,.8,DS),polido=std(0xc9cdd0,.18,.95,DS),bor=std(0x101011,.85,0,DS),leite=ph({color:0xa39c82,roughness:.45,transparent:true,opacity:.93}),azul=ph({color:0x14315f,roughness:.45,clearcoat:.4}),quenteM=std(0x4a382e,.75,.4,DS),vermM=ph({color:0xa31712,roughness:.45,clearcoat:.5}),cintoM=std(0x8f1210,.85,0,DS),alcaM=std(0x141416,.95,0,DS),fibraM=ph({color:0x0b0b0c,roughness:.42,clearcoat:.5}),lipM=ph({color:0x070708,roughness:.3,clearcoat:1,clearcoatRoughness:.05}),
 couro=std(0x17181a,.72,0,DS),tecido=std(0x26282b,.95,0,DS),painM=std(0x1b1c1e,.78,0,DS),cinzaM=std(0x2c2e31,.7,.05,DS),farolM=std(0xb9bdc0,.16,.95,DS),fundoF=std(0x2a2c2f,.45,.3,DS),mascM=std(0x141517,.35,.4,DS),lentF=ph({ior:2.2,color:0xffffff,roughness:.03,transparent:true,opacity:.10,clearcoat:1,depthWrite:false,forceSinglePass:true}),lentT=ph({color:0x330406,roughness:.04,transparent:true,opacity:.10,clearcoat:1,depthWrite:false,forceSinglePass:true}),cano0=std(0x7a7772,.5,.7,DS);
const lanM=lente(0x9a0a0c,.62),reflM=std(0xb51010,.4,.1,DS),sTras=std(0xd9781a,.4,.1,DS),setaM=std(0xc77a22,.25,.5,DS),baixoM=std(0xdfe5ea,.08,.4,DS),fumeM=lente(0x120405,.86),repM=lente(0xe8dccb,.6),tetoM=std(0x8b8d8e,.95,0,DS);
for(const[m,c]of[[lanM,0xff0a03],[reflM,0xff1505],[sTras,0xff8a10],[setaM,0xff8a10],[repM,0xff8a10],[baixoM,0xffffff]]){m.emissive=new T.Color(c);m.emissiveIntensity=0}
const MAT={lata:M.lata,portas:M.lata,mala:M.lata,pc_d:M.lata,pc_t:M.lata,spoiler:M.aero,teto:M.teto,capo:M.capo,retro:M.retro,borracha:plast,serig:std(0x08090a,.25,0,DS),grade:plast,grade_inf:escM,lip_orig:plast,fecho:cromo,fundo:escM,espelho:cromo,emb_d:cromo,emb_t:cromo,emb_d_fundo:piano,emb_t_fundo:piano,escape_orig:std(0xb4b1ab,.28,.85,DS),farol:farolM,farol_refl:farolM,farol_bulbo:baixoM,farol_lente:lentF,seta:setaM,repetidor:repM,lanterna:lanM,lant_red:reflM,lant_seta:sTras,lant_ambar:lente(0xd9802a,.55),lant_fundo:fundoF,vidro_tras:vt,vidro_lat:vl,vidro_diant:vd};

// ---------- montagem ----------
const dobra=new T.Group(),luzes=[],EX={},MO={},IN={},DT={};export{EX,MO,IN,DT};let carb,K,logoM;
const ray=new T.Raycaster(),bate=(o,d,ms)=>{ray.set(V3(...o),V3(...d));return ray.intersectObjects(ms,false)[0]},topo=(x,z,ms)=>{const h=bate([x,3,z],[0,-1,0],ms);return h&&h.point.y-corpo.position.y};
export async function monta(prog){const o=await baixa('golf',prog);carb=carbono();
 logoM=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');x.strokeStyle='#d6dadc';x.lineWidth=8;x.beginPath();x.arc(64,64,54,0,7);x.stroke();x.lineWidth=9;x.lineJoin='miter';x.beginPath();x.moveTo(44,20);x.lineTo(64,62);x.lineTo(84,20);x.moveTo(20,38);x.lineTo(46,100);x.lineTo(64,66);x.lineTo(82,100);x.lineTo(108,38);x.stroke();const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return std(0xffffff,.25,.3,{map:t,transparent:true,polygonOffset:true,polygonOffsetFactor:-2})})();
 for(const k in o){const q=new T.Mesh(o[k].geometry,MAT[k]||plast);if(!MAT[k])console.warn('sem material',k);q.name=k;P[k]=q;corpo.add(q)}
 original(fundida('tar',5));car.updateMatrixWorld(true);
 dobra.position.set(0,HY,HZ);corpo.add(dobra);{const g=P.capo.geometry;g.translate(0,-HY,-HZ);const p=g.attributes.position,uv=new Float32Array(p.count*2);for(let i=0;i<p.count;i++){uv[i*2]=p.getX(i)*9;uv[i*2+1]=p.getZ(i)*9}g.setAttribute('uv',new T.BufferAttribute(uv,2));dobra.add(P.capo)}
 {const g=P.capo.geometry.clone(),n=g.attributes.normal,p=g.attributes.position;for(let i=0;i<p.count;i++)p.setXYZ(i,p.getX(i)*.975-n.getX(i)*.012,p.getY(i)-Math.max(0,n.getY(i))*.014,p.getZ(i)*.985-.006);P.capo_forro=mesh(g,std(0x1a1b1d,.8,.05,DS),dobra);P.capo_forro.name='capo_forro'}
 // letras GTI na grade
 {const c=document.createElement('canvas');c.width=256;c.height=96;const x=c.getContext('2d');x.font='italic 700 88px "Barlow Condensed",sans-serif';x.textAlign='center';x.textBaseline='middle';x.lineWidth=8;x.strokeStyle='#d9dcde';x.strokeText('GTI',128,52);x.fillStyle='#b81414';x.fillText('GTI',128,52);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;const h=bate([-.24,.672,-5],[0,0,1],[P.grade]),q=mesh(new T.PlaneGeometry(.098,.037),std(0xffffff,.35,.2,{map:t,transparent:true}),corpo,-.24,.664,(h?.point.z??-1.63)-.026,[0,Math.PI,0]);q.name='emblema_gti';q.rotation.y=Math.PI+.10;P.gti=q}
 P.vareta=mesh(new T.CylinderGeometry(.004,.004,1,8),aluM,corpo);
 suspensao();exterior();farois();cofre();dentro();detalhes();enxuga();sombra(car);P.fundo.castShadow=false;
 semReflexo.push(MO.raiz,IN.raiz,P.fundo,P.vidro_tras,P.vidro_lat,P.vidro_diant,P.farol_lente,P.capo_forro)}

// ---------- suspensão: McPherson na frente, eixo de torção atrás ----------
const sus=new T.Group(),molas=[];car.add(sus);const f2=(a,b,r,m,p=sus)=>tubo([a,a.map((x,i)=>(x+b[i])/2),b],r,m,p,6);
function suspensao(){for(const s of[-1,1]){const g=new T.Group();g.position.set(s*.590,CY,ZR[0]);g.rotation.z=s*.08;sus.add(g);
  mesh(cy(.027,.029,.26),corpoAm,g,0,.14,0);mesh(cy(.066,.054,.012,32),corpoAm,g,0,.255,0);mesh(cy(.011,.011,.26,16),hasteM,g,0,.36,0);const anel=mesh(cy(.038,.038,.03),regM,g,0,.238,0),top=new T.Group();g.add(top);mesh(cy(.068,.068,.014,32),corpoAm,top);mesh(cy(.045,.055,.03,32),bor,top,0,.02,0);
  molas.push({t:0,mo:mesh(new T.BufferGeometry(),molaM,g),top,anel,base:.263,alt:.235,r:.055,f:.0066,n:5.5});mesh(box(.07,.11,.04),ferro,g,s*.03,.05,0);
  tubo([[s*.66,.215,ZR[0]],[s*.45,.205,ZR[0]+.02],[s*.30,.21,ZR[0]+.05]],.018,ferro,sus,16);tubo([[s*.30,.21,ZR[0]+.05],[s*.42,.205,ZR[0]+.20],[s*.64,.215,ZR[0]+.03]],.014,ferro,sus,16);f2([s*.72,CY,ZR[0]],[s*.18,CY+.03,ZR[0]-.02],.014,ferro);
  // atrás: braço do eixo de torção, mola à frente do cubo e amortecedor em pé
  const z=ZR[1];tubo([[s*.645,CY,z],[s*.635,CY-.03,z-.16],[s*.60,CY-.005,z-.42]],.028,ferro,sus,22);mesh(box(.045,.16,.09),ferro,sus,s*.650,CY,z);mesh(cy(.045,.045,.09,24),bor,sus,s*.60,CY-.005,z-.42,[0,0,Math.PI/2]);mesh(cy(.075,.075,.014,32),ferro,sus,s*.545,CY-.045,z-.06);
  const a=new T.Group();a.position.set(s*.545,CY-.035,z-.06);sus.add(a);const an2=mesh(cy(.052,.056,.018,30),regM,a,0,-.004,0),tp=mesh(cy(.058,.058,.012,32),corpoAm,a);molas.push({t:1,mo:mesh(new T.BufferGeometry(),molaM,a),top:tp,anel:an2,base:.010,alt:.220,r:.050,f:.0064,n:5});
  const q=new T.Group();q.position.set(s*.60,CY-.05,z+.07);q.rotation.set(-.10,0,s*.05);sus.add(q);mesh(cy(.024,.026,.28),corpoAm,q,0,.13,0);mesh(cy(.0095,.0095,.24,14),hasteM,q,0,.37,0);mesh(cy(.032,.032,.02,24),bor,q,0,.495,0)}
 mesh(box(1.18,.055,.065),ferro,sus,0,CY-.02,ZR[1]-.23);for(const s of[-1,1])f2([s*.69,CY-.02,ZR[0]-.13],[s*.24,CY-.02,ZR[0]+.17],.011,ferro);
 // linha de escape original
 {const o=P.escOrigC=new T.Group();sus.add(o);cano([[-.02,.20,-.60],[.05,.19,-.30],[.05,.19,.95],[.20,.21,1.20]],.0275,cano0,o,{raio:.12});silencioso(o,[.05,.19,.45],.070,.38,cano0,1.4)}
 mesh(box(.66,.04,.18),ferro,sus,0,.225,ZR[0]+.12)}
let chM='';
export function altura(hf,ht,tipo='orig',corMola){const a=Math.atan((ht-hf)/1000/EE);corpo.rotation.x=a;corpo.position.y=ALTO-hf/1000+ZR[0]*Math.sin(a);molaM.color.set(corMola||'#1b1c1e');const ch=[hf,ht,tipo].join();if(ch===chM)return;chM=ch;
 for(const m of molas){const alt=Math.max(.10,m.alt+ALTO-(m.t?ht:hf)/1000);m.mo.geometry.dispose();m.mo.geometry=tipo==='ar'?new T.LatheGeometry([[.7,0],[1.15,.12],[1.2,.36],[.98,.5],[1.2,.64],[1.15,.88],[.7,1]].map(([x,y])=>new T.Vector2(m.r*x,alt*y)),32):espiral(m.r,alt,tipo==='orig'?m.n:m.n-1,m.f);m.mo.position.y=m.base;m.top.position.y=m.base+alt+.008;m.anel.visible=tipo==='rosca'}}
let girar=0;export const esterca=v=>{girar=v;vira()};export const grau=()=>Math.round(girar*38);const vira=()=>{for(const w of rodas)if(!w.t)w.g.rotation.y=grau()*Math.PI/180;IN.gira?.(girar)};
const fant=ph({color:0xa9bcc6,roughness:.15,transparent:true,opacity:.085,depthWrite:false,clearcoat:1}),some=/^(fundo|borracha|serig|grade|emb|fecho|espelho|farol|lant|seta|repetidor|escape|lip|capo_forro)/;let rx=false,quer=false;
function poe(on){if(on===rx)return;rx=on;corpo.traverse(m=>{if(!m.isMesh||m.userData.fica)return;if(on){m.userData.x=[m.material,m.visible,m.castShadow];if(some.test(m.name)||m.userData.motor||m.isInstancedMesh)m.visible=false;else m.material=fant;m.castShadow=false}else if(m.userData.x){[m.material,m.visible,m.castShadow]=m.userData.x;delete m.userData.x}})}
export const raioX=on=>{quer=on;poe(on)};

// ---------- exterior ----------
// borda de baixo de uma chapa de poucos pontos: corta os triângulos em cada x. lado -1: frente
const corte=(m,lado,xm,zm,n=36)=>{const p=m.geometry.attributes.position,I=m.geometry.index.array,L=[];for(let i=0;i<=n;i++){const x=-xm+2*xm*i/n+1e-4,Q=[];for(let t=0;t<I.length;t+=3)for(let e=0;e<3;e++){const a=I[t+e],b=I[t+(e+1)%3],xa=p.getX(a),xb=p.getX(b);if((xa-x)*(xb-x)>0||xa===xb)continue;const u=(x-xa)/(xb-xa),z=p.getZ(a)+(p.getZ(b)-p.getZ(a))*u;if(lado*z>zm)Q.push([p.getY(a)+(p.getY(b)-p.getY(a))*u,lado*z])}const y=Math.min(...Q.map(q=>q[0]));L.push([x,y,lado*Math.max(...Q.filter(q=>q[0]<y+.035).map(q=>q[1]))])}return L};
const ledF=new T.MeshBasicMaterial({color:0x2a0404});
function exterior(){car.updateMatrixWorld(true);
 // aerofólio maior sobre o original do teto
 EX.aba=(()=>{const g=new T.Group(),S=[];for(let i=0;i<=44;i++){const u=-1+i/22,x=u*.565,d=topo(Math.min(.535,Math.abs(x)),1.90,[P.spoiler,P.teto])??1.40,k=1-.55*Math.abs(u)**4,zt=2.120-.05*u*u;S.push([[x,d+.002,1.850],[x,d+.016*k,1.92],[x,d+.018*k,2.02],[x,d+.006*k,zt],[x,d-.010,zt+.002],[x,d-.022,zt-.03],[x,d-.030,1.95]])}mesh(casca(S),M.aero,g);mesh(box(.26,.008,.005),ledF,g,0,1.378,2.121);corpo.add(g);return g})();
 {const L=suave(corte(P.pc_d,-1,.80,1.0)),f=(d,h,m)=>mesh(casca(L.map(([x,y,z])=>{const k=Math.max(.02,1-(Math.abs(x)/.80)**6);return[[x,y+.05,z+.03],[x,y+.030,z-.005*k],[x,y+.004,z-.004-(.004+d*.35)*k],[x,y-h*k,z-.004-(.006+d)*k],[x,y-(h+.010)*k,z-d*k],[x,y-h*.4*k,z+.08]]})),m,corpo);EX.lip=f(.020,.022,lipM);EX.lipM=f(.040,.030,M.aero)}
 {const g=EX.saia=new T.Group();for(const s of[-1,1]){const S=[];for(let i=0;i<=28;i++){const u=i/28,z=-.40+u*1.60,k=Math.min(1,Math.min(u,1-u)*8+.12);S.push([[s*.800,.275,z],[s*(.806+.004*k),.262,z],[s*(.806+.030*k),.205,z],[s*(.804+.034*k),.165,z],[s*(.796+.026*k),.145,z],[s*.75,.152,z]])}mesh(casca(S),M.aero,g)}corpo.add(g)}
 // escapes: as duas bocas do modelo ficam em x=±0,447, y=0,270 e z=2,39
 {const inox=std(0xc9cdd0,.20,.95,DS),x=.447,y=.270,caixa=(g,m,r,len)=>{const s=silencioso(g,[0,.262,2.13],r,len,m,1);s.rotation.y=Math.PI/2;s.scale.set(1.35,.90,1);cano([[.20,.21,1.20],[.20,.25,1.60],[.20,.262,2.02],[.20,.262,2.10]],.0275,m,g,{raio:.10});for(const q of[-1,1])cano([[q*(len/2-.01),.262,2.13],[q*x,.262,2.13],[q*x,y,2.24],[q*x,y,2.32]],.027,m,g,{raio:.05})};
  caixa(P.escOrigB=new T.Group(),cano0,.080,.62);corpo.add(P.escOrigB);
  EX.esc=[1,2,3].map(i=>{const g=new T.Group();corpo.add(g);for(const s of[-1,1]){const t=new T.Group();g.add(t);t.position.set(s*x,y,2.255);ponteira(i===1?.044:i===2?.048:.052,.175,i===3?ph({color:0x9aa2c4,metalness:1,roughness:.16}):polido,t,escM);anel(g,[s*x,y,2.268],[0,0,1],.040)}caixa(g,i===1?cano0:inox,i===3?.074:.078,i===3?.52:.60);return g});
  EX.linha=new T.Group();sus.add(EX.linha);cano([[-.02,.20,-.60],[.05,.19,-.30],[.05,.19,.95],[.20,.21,1.20]],.036,inox,EX.linha,{raio:.12});silencioso(EX.linha,[.05,.19,.45],.056,.30,inox,1.3)}
 {const m=placaNeutra(),h=bate([0,.485,-5],[0,0,1],[P.pc_d]),t=bate([0,.527,5],[0,0,-1],[P.pc_t]);P.placaD=mesh(box(.40,.13,.004),m,corpo,0,.485,(h?.point.z??-1.71)-.006,[.03,Math.PI,0]);P.placaT=mesh(box(.40,.13,.004),m.clone(),corpo,0,.527,(t?.point.z??2.42)+.006);P.placaT.material.emissiveMap=m.map}}
async function asa(){const o=await pega('asa');if(EX.asa)return;const g=EX.asa=new T.Group();g.position.set(0,1.42,1.86);g.rotation.y=Math.PI;mesh(o.asa.geometry,piano,g).scale.setScalar(1.12);const p=mesh(o.pe.geometry,plast,g);p.scale.set(1.12,.70,1.12);o.pe.geometry.computeBoundingBox();{const b=o.pe.geometry.boundingBox;p.position.y=b.max.y*1.12-b.max.y*.70;g.position.y-=b.max.y*.42};corpo.add(g);sombra(g)}


// ---------- luzes ----------
const LZ={halo:{},drl:new T.MeshBasicMaterial()};
const halo=(k,x,y,z,s)=>{const m=new T.Sprite(new T.SpriteMaterial({map:brilho,blending:T.AdditiveBlending,depthWrite:false,depthTest:false,transparent:true}));m.userData.n=V3(Math.sign(x)*.30,.08,z<0?-1:1).normalize();m.position.set(x,y,z);m.scale.setScalar(s);corpo.add(m);(LZ.halo[k]??=[]).push(m)};
function farois(){LZ.anel=new T.Group();corpo.add(LZ.anel);for(const s of[-1,1]){
  halo('baixo',s*.643,.674,-1.66,.70);halo('alto',s*.449,.660,-1.70,.54);halo('lanterna',s*.64,.80,2.30,.44);halo('freio',s*.64,.80,2.32,.70);halo('seta',s*.556,.700,-1.64,.34);halo('seta',s*.64,.866,2.30,.36);
  for(const[x,y,z,r]of[[.643,.674,-1.578,.043],[.449,.660,-1.622,.040]])mesh(new T.TorusGeometry(r,.0048,10,48),LZ.drl,LZ.anel,s*x,y,z,[0,s*-.18,0]);
  const l=new T.SpotLight(0xffffff,0,11,.52,.75,1.4);l.position.set(s*.62,.66,-1.80);l.target.position.set(s*.74,-.02,-5.2);corpo.add(l,l.target);luzes.push(l)}
 LZ.tr=new T.PointLight(0xff2010,0,3.2,1.8);LZ.tr.position.set(0,.60,3.10);corpo.add(LZ.tr)}
const dv=V3(),pv=V3();export function olha(cam){for(const k in LZ.halo)for(const h of LZ.halo[k])if(h.visible){h.getWorldPosition(pv);dv.copy(cam.position).sub(pv).normalize();h.material.opacity=ss(.05,.55,dv.dot(h.userData.n))}}
let lv=null,pOn=null;const pisca=0;
export function luz(v,escuro){lv={v,escuro};const m=v.modo||0,on=m>0,al=m===2,fr=m===4,c=new T.Color(...(kelvin[v.temp]||kelvin.quente)),fu=v.lantTipo==='fume';P.farol.material=v.mascara?mascM:farolM;P.lanterna.material=fu?fumeM:lanM;P.lant_ambar.visible=P.lant_seta.visible=!fu;LZ.anel.visible=!!v.anel;LZ.drl.color.setRGB(2.6,2.8,3.1).multiplyScalar(on?1.2:.35);
 baixoM.emissive.copy(c);baixoM.emissiveIntensity=on?6:0;for(const l of luzes){l.color.copy(c);l.intensity=on?(escuro?70:30)*(al?1.7:1):0;l.target.position.y=al?.5:-.02}
 for(const q of[lanM,reflM])q.emissiveIntensity=!on?0:(fr?1.9:.42)*(fu?.6:1);fumeM.emissive.set(0xff0a03);fumeM.emissiveIntensity=!on?0:fr?.7:.10;ledF.color.setRGB(fr?6:.16,fr?.3:.02,fr?.15:.02);LZ.tr.intensity=!on?0:(fr?3.4:.9)*(fu?.5:1);const q=P.placaT.material;q.emissive.set(0xffc98a);q.emissiveIntensity=on?.3:0;if(IN.mostr)IN.mostr.emissiveIntensity=on?1.3:.30;
 const V=new T.Color(1,.06,.03),K={baixo:[on,c,escuro?1.5:.8],alto:[al,c,1.2],lanterna:[on,V,fu?.14:.32],freio:[fr,V,fu?.35:.7],seta:[false,V,0]};for(const k in K)for(const h of LZ.halo[k]){h.visible=!!K[k][0];h.material.color.copy(K[k][1]).multiplyScalar(K[k][2])}pOn=null;setas(m===3)}
function setas(on){if(on===pOn)return;pOn=on;setaM.emissiveIntensity=sTras.emissiveIntensity=repM.emissiveIntensity=on?3:0;const A=new T.Color(1,.42,.03);for(const h of LZ.halo.seta){h.visible=on;h.material.color.copy(A).multiplyScalar(.85)}}

// ---------- cofre ----------
const fluxo=[];let abre=0,alvo=0;const TB={flange:[.06,.665,-.785],giro:0,esc:.150,saida:180};
function cofre(){const Rz=MO.raiz=new T.Group();corpo.add(Rz);for(const k of['fixo','caixa','intake','cone','turbina','ligas','press','pressO','rad','radA','oleo'])Rz.add(MO[k]=new T.Group());corpo.add(MO.ic=new T.Group());K=MO.k=motorT18();Rz.add(K.raiz);const f=MO.fixo;
 // lataria do cofre na cor do carro: laterais, torres, parede de fogo e travessa
 for(const s of[-1,1]){const S=[];for(let i=0;i<=15;i++){const z=-1.50+i*.063,y=(topo(s*.62,z,[P.capo])??.86)-.034;S.push([[s*.668,y-.020,z],[s*.640,y-.022,z],[s*.622,y-.045,z],[s*.608,y-.18,z],[s*.585,.46,z],[s*.54,.36,z],[s*.53,.34,z],[s*.70,.34,z]])}mesh(casca(S),M.lata,f);
  mesh(cy(.090,.115,.20,40),M.lata,f,s*.560,.765,ZR[0]);mesh(cy(.055,.055,.010,32),bor,f,s*.560,.870,ZR[0]);mesh(cy(.012,.012,.022,12),aluM,f,s*.560,.880,ZR[0]);mesh(box(.07,.09,.72),escM,f,s*.50,.30,-1.00)}
 mesh(cx(1.24,.012,.11,.02),M.lata,f,0,.905,-.565);mesh(box(1.24,.56,.012),M.lata,f,0,.620,-.575);mesh(box(1.00,.24,.010),std(0x141517,.98,0,DS),f,.02,.74,-.583);
 {const S=[];for(let i=0;i<=24;i++){const x=-.60+i*.05,y=(topo(x,-1.545,[P.capo])??.78)-.030;S.push([[x,y-.045,-1.585],[x,y-.004,-1.580],[x,y,-1.565],[x,y,-1.520],[x,y-.030,-1.515]])}mesh(casca(S,false),std(0x17181a,.7,.1,DS),f)}
 const rad=(g,m1,m2,esp)=>{mesh(box(.60,.32,esp),m2,g,0,.520,-1.510);for(const s of[-1,1])mesh(cx(.045,.36,esp+.02,.012),m1,g,s*.325,.520,-1.510);const n=48,a=new T.InstancedMesh(box(.0022,.32,esp+.004),m1,n),q=new T.Matrix4();for(let i=0;i<n;i++){q.setPosition(-.295+i*.01255,.520,-1.510);a.setMatrixAt(i,q)}g.add(a)};rad(MO.rad,plast,std(0x3a3d40,.6,.5,DS),.030);rad(MO.radA,polido,std(0x73787b,.5,.7,DS),.046);
 for(const x of[-.15,.16]){mesh(new T.TorusGeometry(.125,.010,8,40),plast,f,x,.510,-1.474);for(let i=0;i<7;i++){const b=mesh(box(.026,.112,.004),plast,f,x+Math.sin(i*.8976)*.063,.510+Math.cos(i*.8976)*.063,-1.474);b.rotation.z=-i*.8976}mesh(cy(.036,.036,.03,24),plast,f,x,.510,-1.470,[Math.PI/2,0,0])}
 tubo([[.29,.66,-1.49],[.27,.70,-1.45],[.20,.715,-1.26],[-.06,.725,-1.22],[-.175,.715,-1.05],[-.165,.700,-.955]],.017,bor,f,50);tubo([[-.30,.38,-1.49],[-.32,.34,-1.40],[-.22,.35,-1.18]],.017,bor,f,20);
 // hidrovácuo, reservatórios, bateria e fusíveis
 mesh(cy(.108,.108,.055,40),escM,f,-.380,.745,-.625,[Math.PI/2,0,0]);mesh(cy(.088,.108,.02,40),escM,f,-.380,.745,-.663,[Math.PI/2,0,0]);mesh(cy(.018,.018,.09,20),aluM,f,-.380,.745,-.71,[Math.PI/2,0,0]);mesh(cx(.055,.045,.085,.012),leite,f,-.380,.790,-.71);mesh(cy(.023,.023,.016,20),plast,f,-.380,.820,-.71);
 mesh(cx(.19,.155,.24,.012),plast,f,-.470,.645,-1.19);mesh(cx(.192,.020,.242,.012),std(0x3a3c3e,.6,0,DS),f,-.470,.733,-1.19);mesh(cx(.185,.030,.15,.012),plast,f,-.470,.760,-1.23);mesh(cx(.030,.018,.030,.006),std(0x9a1512,.6),f,-.410,.750,-1.10);
 mesh(new T.SphereGeometry(.062,28,20),leite,f,.480,.775,-1.02).scale.set(1,.92,1);mesh(cy(.022,.022,.02,20),std(0x1b4fae,.5),f,.480,.838,-1.02);tubo([[.43,.76,-1.03],[.36,.74,-1.06],[.34,.70,-1.20],[.28,.68,-1.47]],.009,bor,f,24);mesh(cx(.085,.12,.10,.02),leite,f,.49,.62,-1.40);mesh(cy(.022,.022,.016,20),ph({color:0x1b57a8,roughness:.5}),f,.49,.69,-1.40);
 tubo([[-.50,.80,-.95],[-.46,.82,-.90],[-.30,.84,-.62],[.20,.84,-.60],[.46,.82,-.66],[.50,.78,-.92]],.012,std(0x17181a,.9,0,DS),f,60);
 const b=bocas(TB),[ex,ey,ez]=b.entrada.p,x0=b.saida.p[0],z0=b.saida.p[2],BB=[-.190,.665,-1.372];
 // caixa de ar no lado do passageiro, medidor e mangueira até a turbina
 {const a=MO.caixa,c=[.470,.640,-1.205];mesh(cx(.20,.13,.22,.03),plast,a,...c);mesh(cx(.19,.045,.21,.03,.008),std(0x1b1c1e,.75,0,DS),a,c[0],.725,c[2]);for(const x of[.40,.54])mesh(box(.012,.03,.014),aluM,a,x,.710,-1.092);const y=.690;mesh(cy(.036,.036,.07,30),aluM,a,.405,y,-1.065,[Math.PI/2,0,0]);cano([[.405,y,-1.05],[.405,y,-.90],[.405,ey,z0<0?ez:ez],[ex,ey,ez]],.0335,bor,a,{raio:.070});anel(a,[.405,y,-1.034],[0,0,1],.0365);anel(a,[ex+.010,ey,ez],[1,0,0],.0355)}
 {const a=MO.intake,F=[.440,.700,-1.10];cano([[ex,ey,ez],[F[0],ey,ez],[F[0],F[1],ez-.10],F],.0335,polido,a,{raio:.065});luva(a,[ex+.012,ey,ez],[1,0,0],.034,.046,ph({color:0x15356e,roughness:.5}));const c=filtro();c.quaternion.setFromUnitVectors(V3(0,0,1),V3(0,0,-1));c.position.set(F[0],F[1],F[2]-.036);a.add(c);anel(a,[F[0],F[1],F[2]+.004],[0,0,1],.0355)}
 {const ic=MO.ic,al=std(0xb4b8ba,.3,.85,DS),z=-1.640,y=.315;mesh(box(.60,.150,.052),std(0x6d7173,.5,.7,DS),ic,0,y,z);const n=29,a=new T.InstancedMesh(box(.59,.0022,.057),al,n),q=new T.Matrix4();for(let i=0;i<n;i++){q.setPosition(0,y-.070+i*.005,z);a.setMatrixAt(i,q)}ic.add(a);for(const s of[-1,1])mesh(cx(.05,.157,.060,.012),al,ic,s*.320,y,z)}
 // a turbina assenta na flange do coletor; os canos nascem e terminam nas bocas
 const lig=(g,pts,raio=.055,m=azul,lm)=>{const r=.0265,c=cano(pts,r,m,g,{raio});for(const u of[0,1]){const p=c.getPointAt(u),d=c.getTangentAt(u),k=u?-.012:.012;luva(g,[p.x+d.x*k,p.y+d.y*k,p.z+d.z*k],[d.x,d.y,d.z],r,.046,lm)}return c},sai=[x0,.400,z0];
 const quente=lig(MO.ligas,[b.saida.p,sai,[.405,.400,z0-.02],[.405,.315,-1.30],[.440,.315,-1.50],[.440,.315,-1.640],[.342,.315,-1.640]]),fria=lig(MO.ligas,[[-.342,.315,-1.640],[-.440,.315,-1.640],[-.440,.315,-1.47],[-.440,.480,-1.42],[-.340,.665,-1.372],BB],.05);
 // de fábrica: intercooler pequeno atrás do para-lama do passageiro e canos pretos
 {const g=MO.pressO,al=std(0x9da1a3,.45,.7,DS);mesh(box(.060,.19,.17),al,g,.560,.420,-1.42);for(const s of[-1,1])mesh(cx(.066,.035,.175,.012),plast,g,.560,.420+s*.112,-1.42);lig(g,[b.saida.p,sai,[.430,.400,z0-.02],[.430,.300,-1.24],[.560,.285,-1.42],[.560,.300,-1.42]],.045,bor);lig(g,[[.560,.545,-1.42],[.560,.590,-1.42],[.440,.590,-1.445],[-.330,.330,-1.445],[-.340,.560,-1.40],[-.330,.665,-1.372],BB],.045,bor)}
 lig(MO.press,[b.saida.p,[x0,.205,z0],[x0,.205,-1.30],[-.345,.40,-1.33],[-.345,.665,-1.372],BB]);
 cano([b.escape.p,frente(b.escape,.055),[b.escape.p[0]-.055,.36,b.escape.p[2]+.02],[-.02,.20,-.60]],.030,quenteM,MO.turbina,{raio:.05});luva(MO.turbina,frente(b.escape,.006),b.escape.d,.031,.020,quenteM);
 {const g=MO.oleo;mesh(box(.30,.07,.035),std(0x2a2c2e,.5,.5,DS),g,-.12,.645,-1.600);for(let i=0;i<8;i++)mesh(box(.29,.003,.038),polido,g,-.12,.615+i*.0085,-1.600)}
 for(const k of['fixo','caixa','ligas','intake','press','pressO'])junta(MO[k]);for(const k in MO)if(MO[k]?.isObject3D)MO[k].traverse(m=>m.userData.motor=1);
 const cam=(pts,cor)=>{const N=9,im=new T.InstancedMesh(new T.SphereGeometry(.0085,12,8),new T.MeshBasicMaterial({color:new T.Color(cor).multiplyScalar(1.6),depthTest:false,transparent:true,opacity:.95}),N);im.renderOrder=6;im.userData.motor=1;im.frustumCulled=false;Rz.add(im);im.visible=false;fluxo.push({c:pts.getPoint?pts:curva(pts),im,N})};cam([frente(b.entrada,.17),frente(b.entrada,.08),b.entrada.p],'#7fd0ff');cam(quente,'#ff7a3c');cam([[.30,.315,-1.675],[0,.315,-1.68],[-.30,.315,-1.675]],'#ffd27a');cam(fria,'#7fd0ff')}
async function turbina(){const o=await pega('turbo');if(MO.tu)return;const g=new T.Group();MO.turbina.add(g);MO.tu=turbo(o,filtro,g,TB);for(const q of[...g.children].slice(1))MO.cone.add(q);sombra(MO.turbina);sombra(MO.cone)}

// ---------- interior: todo desenhado; o modelo só traz a casca ----------
const tela=(w,h,f,e=.3)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return new T.MeshStandardMaterial({map:t,roughness:.4,emissive:0xffffff,emissiveMap:t,emissiveIntensity:e})};
const dial=(x,cx0,cy0,r,n,passo,ini,p)=>{x.strokeStyle='#eceae4';x.fillStyle='#eceae4';x.font=`600 ${r*.20|0}px "Barlow Condensed",sans-serif`;x.textAlign='center';x.textBaseline='middle';for(let i=0;i<=n*2;i++){const a=2.36+i*4.71/(n*2),g=i%2;x.lineWidth=g?2:4;x.beginPath();x.moveTo(cx0+Math.cos(a)*r,cy0+Math.sin(a)*r);x.lineTo(cx0+Math.cos(a)*r*(g?.92:.86),cy0+Math.sin(a)*r*(g?.92:.86));x.stroke();if(!g)x.fillText(String(ini+i/2*passo),cx0+Math.cos(a)*r*.70,cy0+Math.sin(a)*r*.70)}const a=2.36+p*4.71;x.strokeStyle='#e8481c';x.lineWidth=5;x.beginPath();x.moveTo(cx0,cy0);x.lineTo(cx0+Math.cos(a)*r*.84,cy0+Math.sin(a)*r*.84);x.stroke();x.fillStyle='#1a1a1b';x.beginPath();x.arc(cx0,cy0,r*.13,0,7);x.fill()};
function dentro(){const G=IN.raiz=new T.Group();corpo.add(G);G.position.set(0,.045,.020);casco(G);const X=-.357,f=IN.painel=new T.Group();G.add(f);
 // painel: perfil único de porta a porta, com capuz sobre os relógios
 {const S=[],pf=[[.905,-.36],[.950,-.255],[.945,-.165],[.915,-.120],[.850,-.108],[.760,-.120],[.660,-.150],[.560,-.200],[.540,-.36]];for(let i=0;i<=30;i++){const x=-.690+i*.046,k=Math.abs(x)/.69,q=.035*k**4;S.push(pf.map(([y,z])=>[x,y-q*.5,z+q]))}mesh(casca(S),painM,f)}
 {const S=[];for(let i=0;i<=16;i++){const u=-1+i/8,x=X+u*.185,h=.052*Math.pow(1-Math.abs(u)**3,.5)+.004;S.push([[x,.935,-.27],[x,.945+h,-.20],[x,.940+h,-.075],[x,.932+h,-.075],[x,.930+h*.7,-.12],[x,.920,-.16]])}mesh(casca(S),painM,f)}
 IN.mostr=tela(768,256,x=>{x.fillStyle='#08090a';x.fillRect(0,0,768,256);dial(x,250,128,112,6,40,0,.0);dial(x,500,128,112,7,1,0,.12);dial(x,82,150,66,2,'',' ',.7);dial(x,682,150,66,2,'',' ',.45);x.fillStyle='#e8481c';x.font='600 20px "Barlow Condensed",sans-serif';x.fillText('km/h',250,190);x.fillText('rpm x1000',500,190)});
 {const g=new T.Group();g.position.set(X,.905,-.105);g.rotation.x=-.30;f.add(g);mesh(new T.PlaneGeometry(.330,.110),IN.mostr,g);mesh(cx(.350,.012,.125,.02,.003),piano,g,0,0,-.010,[Math.PI/2,0,0])}
 // console virado para o motorista: saídas de ar, rádio, ar-condicionado
 {const g=IN.console=new T.Group();g.position.set(.015,.785,-.098);g.rotation.set(-.12,0,0,'YXZ');f.add(g);mesh(cx(.215,.030,.280,.018),painM,g,0,0,-.018,[Math.PI/2,0,0]);
  for(const s of[-1,1]){mesh(box(.088,.050,.008),escM,g,s*.050,.100,.002);for(let i=0;i<5;i++)mesh(box(.084,.003,.012),plast,g,s*.050,.082+i*.009,.004)}
  mesh(box(.180,.050,.010),piano,g,0,.034,.002);const r=tela(360,96,x=>{x.fillStyle='#0a0a0b';x.fillRect(0,0,360,96);x.fillStyle='#e33a2a';x.font='600 40px "Barlow Condensed",sans-serif';x.fillText('FM  98.7',120,44);x.fillStyle='#333';for(let i=0;i<8;i++)x.fillRect(14+i*42,66,32,18)},.6);mesh(new T.PlaneGeometry(.172,.044),r,g,0,.034,.0085);
  for(let i=0;i<3;i++){mesh(cy(.021,.022,.018,28),plast,g,-.062+i*.062,-.045,.008,[Math.PI/2,0,0]);mesh(box(.003,.016,.004),polido,g,-.062+i*.062,-.040,.018)}for(let i=0;i<6;i++)mesh(box(.024,.014,.006),plast,g,-.070+i*.028,-.095,.003)}
 for(const s of[-1,1]){mesh(box(.095,.050,.010),escM,f,s*.590,.880,-.095,[-.25,0,0]);for(let i=0;i<5;i++)mesh(box(.090,.003,.012),plast,f,s*.590,.862+i*.009,-.094,[-.25,0,0])}
 mesh(box(.32,.004,.010),escM,f,.40,.835,-.104);mesh(cx(.33,.020,.13,.02,.006),painM,f,.40,.765,-.112,[Math.PI/2-.15,0,0]);
 // túnel, freio de mão, porta-objetos e apoio
 mesh(cx(.200,.26,1.25,.04,.014),painM,f,0,.345,.46);mesh(cx(.150,.05,.30,.02,.010),painM,f,0,.500,.66);{const g=new T.Group();g.position.set(.045,.480,.42);g.rotation.x=.18;f.add(g);mesh(cy(.012,.015,.20,16),couro,g,0,.035,-.03,[Math.PI/2,0,0]);mesh(cy(.008,.008,.012,12),plast,g,0,.035,-.136,[Math.PI/2,0,0])}
 // portas, banco de trás e tapetes
 for(const s of[-1,1]){const d=mesh(cx(1.02,.012,.36,.05,.005),painM,f,s*.690,.690,.34,[0,0,Math.PI/2]);d.rotation.set(Math.PI/2,0,Math.PI/2,'YXZ');mesh(box(.010,.17,.60),tecido,f,s*.680,.760,.36);mesh(cx(.060,.045,.52,.018),painM,f,s*.655,.660,.36);mesh(box(.012,.020,.085),cromo,f,s*.672,.800,.02);mesh(cy(.070,.070,.010,36),escM,f,s*.683,.520,-.02,[0,0,Math.PI/2])}
 {const g=IN.tras=new T.Group();f.add(g);g.position.z=-.16;mesh(cx(1.16,.15,.46,.06,.025),tecido,g,0,.420,1.44);for(const s of[-1,1]){mesh(cx(.54,.14,.54,.06,.025),tecido,g,s*.285,.690,1.735,[Math.PI/2-.35,0,0]);mesh(cx(.24,.05,.14,.03,.015),tecido,g,s*.30,.975,1.84,[Math.PI/2-.35,0,0])}}
 mesh(cx(1.36,.020,.20,.02),painM,f,0,.925,-.42,[-.10,0,0]);mesh(box(1.24,.62,.010),escM,f,0,.55,-.485);
 for(const s of[-1,1])mesh(cx(.42,.012,.50,.03,.003),textu,f,s*.36,.236,.05);{for(const[x,w]of[[-.47,.045],[-.37,.06],[-.26,.045]])mesh(box(w,.065,.012),bor,f,x,.375,-.20,[-.4,0,0])}
 // volante original com airbag, e o esportivo
 const vol=(m)=>{const g=new T.Group(),e=new T.Group();g.position.set(X,.810,.030);g.rotation.x=1.12;g.add(e);G.add(g);mesh(cy(.024,.036,.15,24),plast,g,0,-.09,0);m(e);g.userData.e=e;return g};
 IN.volO=vol(g=>{mesh(new T.TorusGeometry(.185,.0155,16,64),couro,g,0,0,0,[Math.PI/2,0,0]);mesh(cx(.150,.045,.125,.045,.016),couro,g,0,.006,0);for(const[a,w]of[[1.40,.050],[-1.40,.050],[3.1416,.050]])mesh(cx(w,.018,.125,.010,.004),couro,g,Math.sin(a)*.115,-.004,Math.cos(a+Math.PI)*.115,[0,a,0]);const l=mesh(new T.CircleGeometry(.024,32),logoM,g,0,.0305,0,[-Math.PI/2,0,0])});
 IN.volante=vol(g=>{mesh(new T.TorusGeometry(.165,.0155,16,64),alcaM,g,0,0,0,[Math.PI/2,0,0]);mesh(cy(.045,.05,.03,32),piano,g,0,-.012,0);for(const a of[0,2.0944,4.1888])mesh(box(.026,.004,.13),std(0x9a9da0,.35,.85),g,Math.sin(a)*.095,-.004,Math.cos(a)*.095,[0,a,0]);mesh(box(.012,.004,.03),std(0xb01712,.5),g,0,.015,-.165)});IN.gira=v=>{for(const q of[IN.volO,IN.volante])q.userData.e.rotation.y=v*3};
 // bancos concha e cinto
 const bc=x=>{const g=banco(carb,x);g.position.set(x,-.015,.270);return g};G.add(IN.concha=bc(X),IN.carona=bc(-X));IN.cinto=new T.Group();IN.cinto.position.set(0,-.015,.270);G.add(IN.cinto);const fita=(pts,x)=>mesh(casca(pts.map(([dx,y,z])=>[[x+dx-.024,y,z],[x+dx+.024,y,z],[x+dx+.024,y+.003,z+.003],[x+dx-.024,y+.003,z+.003]])),cintoM,IN.cinto);
 for(const s of[-1,1]){fita([[s*.10,.95,.80],[s*.09,.955,.62],[s*.08,.90,.545],[s*.065,.74,.505],[s*.045,.60,.455],[s*.02,.535,.38]],X);fita([[s*.24,.40,.44],[s*.20,.52,.40],[s*.10,.535,.37],[0,.535,.36]],X)}mesh(cy(.032,.032,.018,24),polido,IN.cinto,X,.54,.365,[.3,0,0]);
 {const g=IN.ext=new T.Group();G.add(g);mesh(cy(.055,.055,.30,28),vermM,g,.36,.31,.06,[0,0,Math.PI/2]);mesh(cy(.02,.05,.04,20),cromo,g,.19,.31,.06,[0,0,Math.PI/2]);for(const x of[.28,.44])mesh(new T.TorusGeometry(.058,.005,8,32),polido,g,x,.31,.06,[0,Math.PI/2,0])}
 {const g=IN.bola=new T.Group();g.position.set(-.005,.520,.12);G.add(g);mesh(cy(.026,.056,.075,28),couro,g,0,-.030,0);mesh(cy(.006,.006,.07,14),polido,g,0,.03,0);IN.bolaE=mesh(new T.SphereGeometry(.026,28,20),plast,g,0,.078,0)}
 {const g=IN.alav=new T.Group();g.position.set(.075,.475,.20);G.add(g);mesh(box(.05,.012,.16),aluM,g,0,.005,0);const h=new T.Group();h.rotation.x=.18;g.add(h);mesh(cy(.009,.011,.36,16),polido,h,0,.19,0);mesh(cy(.016,.015,.12,20),alcaM,h,0,.365,0);mesh(cy(.014,.014,.10,18),aluM,g,0,.045,.055,[Math.PI/2,0,0])}
 {const m=tela(480,276,x=>{x.fillStyle='#07090b';x.fillRect(0,0,480,276);x.textAlign='center';[['RPM','820'],['MAP','-0,64'],['LAMBDA','0,95'],['ÁGUA','86°'],['ÓLEO','4,1'],['BATERIA','14,1']].forEach(([a,b],i)=>{const X=80+i%3*160,Y=(i/3|0)*138;x.strokeStyle='#223039';x.lineWidth=3;x.strokeRect(X-76,Y+4,152,130);x.fillStyle='#7fd0ff';x.font='600 28px "Barlow Condensed",sans-serif';x.fillText(a,X,Y+40);x.fillStyle='#f2f2ee';x.font='700 60px "Barlow Condensed",sans-serif';x.fillText(b,X,Y+104)})},.9);const g=IN.ft=new T.Group();G.add(g);g.position.set(-.105,.990,-.165);g.rotation.set(-.16,-.30,0,'YXZ');mesh(box(.132,.084,.020),piano,g,0,0,-.0105);mesh(new T.PlaneGeometry(.108,.062),m,g,-.004,0,.0006);mesh(box(.03,.05,.012),plast,g,0,-.045,-.018)}
 const mR=tela(128,128,x=>{x.fillStyle='#0b0c0e';x.fillRect(0,0,128,128);dial(x,64,64,56,4,'',' ',.4)}),rel=(p,x,y,z,ry,r=.026)=>{const o=new T.Group();o.position.set(x,y,z);o.rotation.set(-.20,ry,0,'YXZ');p.add(o);mesh(cy(r+.004,r+.001,.045,32),plast,o,0,0,-.012,[Math.PI/2,0,0]);mesh(new T.TorusGeometry(r+.001,.0022,8,36),polido,o,0,0,.011);mesh(new T.CircleGeometry(r,36),mR,o,0,0,.0112)};
 {const g=IN.relogios=new T.Group();G.add(g);for(const i of[-1,0,1])rel(g,.075+i*.064,.988,-.215,-.30);mesh(box(.20,.012,.05),plast,g,.075,.955,-.225)}{const g=IN.relTurbo=new T.Group();G.add(g);rel(g,-.632,1.02,-.075,.40);mesh(cy(.008,.010,.10,14),plast,g,-.640,.97,-.095)}}
// casca interna: portas, colunas e teto vêm da lataria encolhida; assoalho e bancos originais desenhados
function casco(G){const forro=std(0x1b1c1e,.95,0,DS);for(const[k,m]of[['portas',forro],['lata',forro],['teto',tetoM]]){const g=P[k].geometry.clone(),n=g.attributes.normal,p=g.attributes.position,I=g.index.array,J=[];for(let i=0;i<I.length;i+=3){const t=[I[i],I[i+1],I[i+2]];if(t.every(e=>p.getZ(e)>-.42&&p.getZ(e)<2.0&&p.getY(e)>.16))J.push(...t)}for(let i=0;i<p.count;i++)p.setXYZ(i,p.getX(i)*.955-n.getX(i)*.010,p.getY(i)-(k==='teto'?.024:Math.max(0,n.getY(i))*.030+.004),p.getZ(i));g.setIndex(J);const q=mesh(g,m,G,0,-.045,-.020);q.castShadow=false}
 mesh(box(1.42,.020,2.30),textu,G,0,.175,.66);mesh(box(1.30,.020,.62),textu,G,0,.50,1.80);
 for(const[n,s]of[['bancoE',-1],['bancoD',1]]){const g=IN[n]=new T.Group();G.add(g);g.position.set(s*.357,0,.400);mesh(cx(.47,.13,.50,.07,.030),tecido,g,0,.385,0,[-.10,0,0]);for(const q of[-1,1]){mesh(cx(.075,.10,.46,.03,.025),couro,g,q*.215,.440,0,[-.10,0,0]);mesh(cx(.080,.10,.52,.035,.025),couro,g,q*.205,.720,.265,[Math.PI/2-.28,0,0])}mesh(cx(.42,.11,.60,.09,.030),tecido,g,0,.700,.290,[Math.PI/2-.28,0,0]);mesh(cx(.25,.085,.17,.05,.025),tecido,g,0,1.085,.395,[Math.PI/2-.22,0,0]);for(const q of[-1,1])mesh(cy(.006,.006,.10,10),cromo,g,q*.05,.985,.365,[.25,0,0]);mesh(box(.40,.13,.40),escM,g,0,.27,.02);junta(g)}}
function detalhes(){const az=ph({color:0x1d4fa0,roughness:.45,clearcoat:.5}),z=ZR[1];
 {const q=DT.torre=new T.Group();corpo.add(q);for(const s of[-1,1]){mesh(cy(.088,.088,.006,36),polido,q,s*.560,.882,ZR[0]);mesh(box(.05,.022,.05),polido,q,s*.505,.892,ZR[0])}tubo([[-.50,.893,ZR[0]],[0,.897,ZR[0]+.02],[.50,.893,ZR[0]]],.0115,vermM,q,20);q.traverse(m=>m.userData.motor=1)}
 {const q=DT.estab=new T.Group();sus.add(q);tubo([[-.60,CY-.04,z-.02],[-.57,CY-.03,z-.12],[-.50,CY-.06,z-.17],[0,CY-.065,z-.18],[.50,CY-.06,z-.17],[.57,CY-.03,z-.12],[.60,CY-.04,z-.02]],.0135,vermM,q,60)}
 {const q=DT.camber=new T.Group();sus.add(q);for(const s of[-1,1]){mesh(cx(.13,.012,.13,.02),az,q,s*.590,CY+.60,ZR[0]);f2([s*.66,.212,ZR[0]],[s*.30,.207,ZR[0]+.05],.0215,az,q)}}
 {const q=DT.blocante=new T.Group();sus.add(q);mesh(cy(.075,.075,.10,8),az,q,-.10,CY-.02,ZR[0]+.17,[0,0,Math.PI/2])}}
function enxuga(){const vivo=new Set([...molas.flatMap(m=>[m.mo,m.top,m.anel]),DT.estab,DT.camber,DT.blocante,P.escOrigC,EX.linha]),f=new T.Group();for(const o of[...sus.children])if(!vivo.has(o)&&!o.isGroup)f.add(o);sus.add(f);junta(f);for(const g of[P.escOrigC,EX.linha,IN.painel,IN.concha,IN.carona,IN.cinto,IN.ext,IN.alav,IN.relogios,DT.torre,DT.estab,DT.camber,EX.saia])junta(g);DT.torre.traverse(m=>m.userData.motor=1)}

// ---------- movimento ----------
let tf=0,tp=0;export const temAnim=()=>pisca||fluxo[0]?.im.visible;
export function anda(dt){let d=false;if(Math.abs(alvo-abre)>.001){abre+=Math.sign(alvo-abre)*Math.min(Math.abs(alvo-abre),dt/.8);d=true}dobra.rotation.x=ss(0,1,abre)*1.0;
 const v=P.vareta;v.visible=abre>.02&&!rx;if(v.visible){dobra.updateMatrixWorld(true);const a=V3(-.52,.72,-1.42),b=corpo.worldToLocal(dobra.localToWorld(V3(-.50,-.10,-.72)));v.position.lerpVectors(a,b,.5);v.scale.y=a.distanceTo(b);v.quaternion.setFromUnitVectors(V3(0,1,0),b.sub(a).normalize())}
 if(fluxo.some(f=>f.im.visible)){tf=(tf+dt*.35)%1;const m=new T.Matrix4();for(const f of fluxo){for(let i=0;i<f.N;i++){m.setPosition(f.c.getPoint((i/f.N+tf)%1));f.im.setMatrixAt(i,m)}f.im.instanceMatrix.needsUpdate=true}d=true}
 if(lv?.v.modo===3&&dt){tp=(tp+dt)%.8;const on=tp<.42;if(on!==pOn){setas(on);d=true}}return d}
export const cofreVe=()=>{const v=abre>.001&&!rx;if(MO.raiz&&MO.raiz.visible!==v)MO.raiz.visible=v};
export const capo=(on,ja)=>{alvo=on?1:0;if(ja)abre=alvo};export const capoAberto=()=>alvo>0;

// ---------- aplica um estado inteiro ----------
let seq=0;
export async function aplica(v,{escuro=false,fluxoAr=false}={}){const n=++seq,ps=[roda(v.roda),discoTras(1),pinca(v.pinca),turbina()];if(v.aero==='asa')ps.push(asa());
 const r=await Promise.allSettled(ps);if(n!==seq)return false;poe(false);
 for(const k in M){const c=v[k+'Cor']||v.cor;pinta(M[k],c.hex,c.tipo)}P.capo.material=v.capo==='carbono'?carb:M.capo;altura(v.hf,v.ht,v.susp,v.corMola);
 const o=v.vidro||0;vl.opacity=vt.opacity=.42+o*.50;vd.opacity=.30+o*.12;P.grade.material=v.gradeTipo==='cromo'?cromo:plast;P.gti.visible=!v.semEmblema;
 EX.aba.visible=v.aero==='aba';if(EX.asa)EX.asa.visible=v.aero==='asa';EX.lip.visible=v.lip==='preto';EX.lipM.visible=v.lip==='pintado';P.lip_orig.visible=!v.lip;EX.saia.visible=!!v.saia;P.placaD.visible=!0;EX.esc.forEach((e,i)=>e.visible=i+1===v.escape);P.escape_orig.visible=P.escOrigB.visible=!v.escape;P.escOrigC.visible=v.escape!==3;EX.linha.visible=v.escape===3;
 // o GTI já sai de fábrica com turbina: trocar a turbina muda o filtro e os canos
 const tb=!!v.turbina,ic=!!v.ic;K.escOrig.visible=!v.coletor;K.dimens.visible=false;K.coletorT.visible=!!v.coletor;K.admCorrida.visible=!!v.admissao;K.admOrig.visible=!v.admissao;pinta(tampaT,v.tampa||'#101113',v.tampa?'solida':'fosca');MO.cone.visible=tb;MO.caixa.visible=!tb&&!v.filtro;MO.intake.visible=!tb&&!!v.filtro;MO.ic.visible=MO.ligas.visible=ic;MO.pressO.visible=!ic&&!tb&&!v.press;MO.press.visible=!ic&&(tb||!!v.press);MO.rad.visible=!v.radiador;MO.radA.visible=!!v.radiador;MO.oleo.visible=!!v.oleo&&!ic;
 for(const f of fluxo)f.im.visible=tb&&ic&&fluxoAr;
 IN.bancoE.visible=!v.concha;IN.bancoD.visible=!v.carona;IN.concha.visible=!!v.concha;IN.carona.visible=!!v.carona;IN.cinto.visible=!!(v.cinto&&v.concha);IN.volO.visible=!v.volante;IN.volante.visible=!!v.volante;IN.ext.visible=!!v.extintor;IN.ft.visible=!!v.ft;IN.bolaE.material=v.manopla?polido:plast;IN.relogios.visible=!!v.relogios;IN.relTurbo.visible=!!v.relTurbo;IN.alav.visible=false;
 for(const k in DT)DT[k].visible=!!v.det?.[k];luz(v,escuro);poe(quer);return r.some(x=>x.status==='rejected')?(console.error(r),'erro'):true}
