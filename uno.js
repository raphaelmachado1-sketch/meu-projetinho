// Fiat Uno Mille 1.0 Fire e tudo que se troca nele. Metros; -Z é a frente, -X é o lado do motorista.
import * as T from './lib/three.module.js';
import {S,std,box,ss,semReflexo} from './garagem.js';
import {junta,filtro,cx} from './motor.js';
import {motorRocam,ROCAM} from './motores.js';
import {cano,luva,anel,ponteira,silencioso,turbo,bocas,frente} from './canos.js';
import {banco} from './cabine.js';import {poeVolante} from './volantes.js';
import {DS,ph,V3,cy,geo,pinta,vidro,lente,plast,cromo,piano,textu,sombra,mesh,vedacao,estrias,casca,torno,tubo,curva,baixa,pega,espiral,suave,carbono,brilho,kelvin,molaM,hasteM,corpoAm,regM,rimM,escM,ferro,placaNeutra,rodagem,forroRoda} from './base.js';
export const car=new T.Group(),corpo=new T.Group(),P={};car.add(corpo);S.add(car);
const PR=.2805,CY=PR,ZR=[-1.1805,1.1805],EE=2.361,HY=.992,HZ=-.715,DZ=-.285;let ALTO=0;
const {rodas,roda,pinca,discoTras,original}=rodagem({car,PR,CY,ZR,BIT:.6700,W:.0800,RAIO:{13:.177,14:.190,15:.203,16:.216,17:.229},furos:4,df:.114,dt:.114});

// ---------- materiais ----------
const pintura=()=>ph({color:0xffffff,clearcoat:1,clearcoatRoughness:.03}),M={lata:pintura(),teto:pintura(),capo:pintura(),retro:pintura(),aero:pintura(),pc:pintura()};
const vl=vidro(.42),vt=vidro(.42),vd=vidro(.30),aluM=std(0xa3a7a9,.42,.8,DS),polido=std(0xc9cdd0,.18,.95,DS),bor=std(0x101011,.85,0,DS),leite=ph({color:0xa39c82,roughness:.45,transparent:true,opacity:.93}),azul=ph({color:0x14315f,roughness:.45,clearcoat:.4}),quenteM=std(0x4a382e,.75,.4,DS),vermM=ph({color:0xa31712,roughness:.45,clearcoat:.5}),cintoM=std(0x8f1210,.85,0,DS),alcaM=std(0x141416,.95,0,DS),fibraM=ph({color:0x0b0b0c,roughness:.42,clearcoat:.5}),lipM=ph({color:0x0a0a0b,roughness:.6,clearcoat:.3,clearcoatRoughness:.35}),
 couro=std(0x17181a,.72,0,DS),tecido=std(0x26282b,.95,0,DS),painM=std(0x1b1c1e,.78,0,DS),cinzaM=std(0x2c2e31,.7,.05,DS),farolM=std(0xb9bdc0,.16,.95,DS),fundoF=std(0x2a2c2f,.45,.3,DS),mascM=std(0x141517,.35,.4,DS),lentF=ph({ior:2.2,color:0xffffff,roughness:.03,transparent:true,opacity:.10,clearcoat:1,depthWrite:false,forceSinglePass:true}),lentT=ph({color:0x330406,roughness:.04,transparent:true,opacity:.10,clearcoat:1,depthWrite:false,forceSinglePass:true}),cano0=std(0x7a7772,.5,.7,DS);
const lanM=lente(0xb00a0e,.78),reflM=std(0xb51010,.4,.1,DS),sTras=std(0xd9781a,.4,.1,DS),setaM=std(0xc77a22,.25,.5,DS),baixoM=std(0xdfe5ea,.08,.4,DS),fumeM=lente(0x120405,.86),repM=lente(0xe8dccb,.6),tetoM=std(0x8b8d8e,.95,0,DS);
for(const[m,c]of[[lanM,0xff0a03],[reflM,0xff1505],[sTras,0xff8a10],[setaM,0xff8a10],[repM,0xff8a10],[baixoM,0xffffff]]){m.emissive=new T.Color(c);m.emissiveIntensity=0}
const maqM=std(0x55585a,.9,0,DS),bancoM=std(0x232427,.95,0,DS),bancoM2=std(0x4a4c4f,.95,0,DS),marcaM=new T.MeshBasicMaterial({color:0xb9b6ac}),frisoV=ph({color:0xb3150f,roughness:.45,clearcoat:.5}),vidroI=vidro(.12);
const ABA={},refF=std(0x84898d,.24,.9,DS),plastC=std(0x232527,.62,0,DS),azulF=ph({color:0x12357f,roughness:.35,clearcoat:.8}),fundoL=std(0x3a0607,.4,.2,DS),fundoS=std(0x9a5a1c,.4,.2,DS);
const vidroF=ph({color:0x0a0b0c,roughness:.1}),chapaM=std(0x121315,.8,.1,DS),relevo=ph({color:0x141517,roughness:.7});
const painU=std(0x34373b,.80,0,DS);
const MAT={lata:M.lata,portas:M.lata,mala:M.lata,teto:M.teto,capo:M.capo,cofre_lata:M.lata,macaneta_b:cromo,retro:plast,pc_d:plastC,pc_t:plastC,churrasqueira:plast,grade:std(0x08090a,.7,.1,DS),grade_b:plast,moldura_t:plast,tanque:plastC,vao:bor,calha:plast,friso:plast,coluna_t:tecido,borracha:std(0x0a0a0b,.6,0,DS),caixa:M.lata,emblema:cromo,baixo:chapaM,limpador:plast,estepe:bor,estepe_aro:std(0x8f9396,.45,.6,DS),forro_porta:painU,forro_porta_b:std(0x43464a,.95,0,DS),macaneta:plast,espelho:cromo,farol_aro:std(0x2b2d2f,.4,.4,DS),farol_lente:lentF,seta:setaM,lanterna:lanM,lant_seta:sTras,lant_re:lente(0xcfd0d3,.75),vidro_tras:vt,vidro_lat:vl,vidro_diant:vd,painel:painU,painel2:std(0x232426,.62,.05,DS),coluna:plast,volante:std(0x26272a,.60,0,DS),console:std(0x3a3d41,.74,.03,DS),bagagito:tecido,falante:plast,falante_b:cinzaM,manopla:plast,forro_t:std(0x3a3c40,.95,0,DS),tapete:std(0x222326,.98,0,DS),instrumentos:plast};
for(const b of['T','E','D'])MAT['banco'+b]=bancoM,MAT['banco'+b+'_b']=bancoM2,MAT['banco'+b+'_c']=polido;

// ---------- montagem ----------
const dobra=new T.Group(),luzes=[],EX={},MO={},IN={},DT={};export{EX,MO,IN,DT};let carb,K;
const ray=new T.Raycaster(),bate=(o,d,ms)=>{ray.set(V3(...o),V3(...d));return ray.intersectObjects(ms,false)[0]},topo=(x,z,ms)=>{const h=bate([x,3,z],[0,-1,0],ms);return h&&h.point.y-corpo.position.y};
export async function monta(prog){const o=await baixa('uno',prog);carb=carbono();
 {const r=o.roda_aro.geometry;r.translate(-.62,0,0);original([{g:r,m:rimM},{g:torno([[.05,-.10],[.98,-.10],[.985,-.02],[.95,.0]],48),m:plast}]);delete o.roda_aro}
 for(const k in o){const q=new T.Mesh(o[k].geometry,MAT[k]||plast);if(!MAT[k])console.warn('sem material',k);q.name=k;if(/^(forro|painel|console|coluna|tapete|falante)/.test(k)){const g=q.geometry,c=g.attributes._oc;if(c)g.setAttribute('_oc',new T.BufferAttribute(Float32Array.from({length:c.count},(_,i)=>c.getX(i)*(k[0]==='f'?.62:.85)),1))} // cabine fechada: a sombra calculada sai forte demais
  P[k]=q;corpo.add(q)}
 car.updateMatrixWorld(true);
 dobra.position.set(0,HY,HZ);corpo.add(dobra);{const g=P.capo.geometry;g.translate(0,-HY,-HZ);const p=g.attributes.position,uv=new Float32Array(p.count*2);for(let i=0;i<p.count;i++){uv[i*2]=p.getX(i)*9;uv[i*2+1]=p.getZ(i)*9}g.setAttribute('uv',new T.BufferAttribute(uv,2));dobra.add(P.capo)}
 {const g=P.capo.geometry.clone(),n=g.attributes.normal,p=g.attributes.position;for(let i=0;i<p.count;i++)p.setXYZ(i,p.getX(i)*.965-n.getX(i)*.012,p.getY(i)-Math.max(0,n.getY(i))*.012,p.getZ(i)*.975-.010);P.capo_forro=mesh(g,std(0x1a1b1d,.8,.05,DS),dobra);P.capo_forro.name='capo_forro'}
 P.vareta=mesh(new T.CylinderGeometry(.004,.004,1,8),aluM,corpo);
 suspensao();exterior();forroRoda(corpo,ZR,0.339,0.520,0.725);farois();
 {estrias(P.farol_lente,.010,3);for(const[k,m]of[['lanterna',lanM],['lant_seta',sTras],['lant_re',MAT.lant_re]]){estrias(P[k],.012,2.5);m.bumpMap=P[k].material.bumpMap;m.bumpScale=2.5;P[k].material=m}}
 cofre();dentro();detalhes();enxuga();sombra(car);for(const k of['seta','lanterna','lant_seta','lant_re'])P[k].castShadow=false;
 semReflexo.push(MO.raiz,IN.raiz,P.vidro_tras,P.vidro_lat,P.vidro_diant,P.farol_lente,P.capo_forro)}

// ---------- suspensão: McPherson na frente; atrás, amortecedor e feixe de molas atravessado ----------
const sus=new T.Group(),molas=[];car.add(sus);const f2=(a,b,r,m,p=sus)=>tubo([a,a.map((x,i)=>(x+b[i])/2),b],r,m,p,6);
function suspensao(){for(const s of[-1,1]){const g=new T.Group();g.position.set(s*.545,CY,ZR[0]);g.rotation.z=s*.07;sus.add(g);
  mesh(cy(.025,.027,.26),corpoAm,g,0,.13,0);mesh(cy(.064,.052,.012,32),corpoAm,g,0,.235,0);mesh(cy(.011,.011,.26,16),hasteM,g,0,.34,0);const anel=mesh(cy(.036,.036,.03),regM,g,0,.220,0),top=new T.Group();g.add(top);mesh(cy(.066,.066,.014,32),corpoAm,top);mesh(cy(.045,.055,.03,32),bor,top,0,.02,0);
  molas.push({t:0,mo:mesh(new T.BufferGeometry(),molaM,g),top,anel,base:.243,alt:.225,r:.054,f:.0062,n:5.5});mesh(box(.06,.10,.04),ferro,g,s*.03,.04,0);
  tubo([[s*.62,.195,ZR[0]],[s*.44,.188,ZR[0]+.02],[s*.29,.195,ZR[0]+.05]],.017,ferro,sus,16);tubo([[s*.29,.195,ZR[0]+.05],[s*.42,.188,ZR[0]+.19],[s*.60,.195,ZR[0]+.03]],.013,ferro,sus,16);
  // semieixo com as duas coifas
  f2([s*.62,CY,ZR[0]],[s*.16-.12,.325,ZR[0]+.053],.012,ferro);for(const u of[.12,.86])mesh(cy(.024,.036,.07,20),bor,sus,s*(.62-.46*u)-.12*u,CY+.053*u,ZR[0]+.07*u,[0,0,s*(u<.5?-1:1)*1.44]);
  // atrás: manga, braço de chapa e amortecedor em pé
  const z=ZR[1];mesh(box(.036,.13,.075),ferro,sus,s*.605,CY,z);for(const d of[-.12,.12])tubo([[s*.595,CY-.055,z+d*.25],[s*.40,.215,z+d*.7],[s*.20,.225,z+d]],.015,ferro,sus,14);
  const a=new T.Group();a.position.set(s*.545,CY,z);a.rotation.z=s*.06;sus.add(a);mesh(cy(.023,.025,.26),corpoAm,a,0,.13,0);mesh(cy(.0100,.0100,.26,14),hasteM,a,0,.37,0);const an2=mesh(cy(.050,.044,.016,30),regM,a,0,.205,0),tp=new T.Group();a.add(tp);mesh(cy(.052,.052,.012,32),corpoAm,tp);mesh(cy(.034,.046,.03,28),bor,tp,0,.02,0);
  molas.push({t:1,mo:mesh(new T.BufferGeometry(),molaM,a),top:tp,anel:an2,base:.215,alt:.255,r:.047,f:.0055,n:5.5})}
 mesh(box(.46,.045,.30),ferro,sus,0,.245,ZR[1]);mesh(box(.60,.040,.16),ferro,sus,0,.215,ZR[0]+.12);
 for(let i=0;i<2;i++)FEIXE.push(mesh(new T.BufferGeometry(),ferro,sus));for(const x of[-.17,.17])mesh(box(.050,.030,.075),bor,sus,x,.205,ZR[1]);
 // linha de escape original
 {const o=P.escOrigC=new T.Group();sus.add(o);cano(LINHA,.0235,cano0,o,{raio:.10});silencioso(o,[.055,.176,.15],.046,.30,cano0,1.4)}}
const LINHA=[[.055,.185,-1.165],[.055,.170,.80],[-.10,.165,1.00],[-.26,.170,1.36]],FEIXE=[];
// lâminas do feixe: pontas presas nas mangas, meio preso na carroceria
const lamina=(b,k)=>{const xm=k?.34:.575,e=.0065,y0=.190-k*.011,L=[];for(let i=0;i<=28;i++){const x=-xm+2*xm*i/28,u=Math.abs(x)/.575,y=y0-b*0+(CY-.075-.190+b*.35)*u*u,z=ZR[1];L.push([[x,y+e,z-.028],[x,y+e,z+.028],[x,y-e,z+.028],[x,y-e,z-.028]])}return casca(L)};
let chM='';
export function altura(hf,ht,tipo='orig',corMola){const a=Math.atan((ht-hf)/1000/EE);corpo.rotation.x=a;corpo.position.y=ALTO-hf/1000+ZR[0]*Math.sin(a);molaM.color.set(corMola||'#1b1c1e');const ch=[hf,ht,tipo].join();if(ch===chM)return;chM=ch;FEIXE.forEach((f,k)=>{f.geometry.dispose();f.geometry=lamina(ht/1000,k)});
 for(const m of molas){const alt=Math.max(.10,m.alt+ALTO-(m.t?ht:hf)/1000);m.mo.geometry.dispose();m.mo.geometry=tipo==='ar'?new T.LatheGeometry([[.7,0],[1.15,.12],[1.2,.36],[.98,.5],[1.2,.64],[1.15,.88],[.7,1]].map(([x,y])=>new T.Vector2(m.r*x,alt*y)),32):espiral(m.r,alt,tipo==='orig'?m.n:m.n-1,m.f);m.mo.position.y=m.base;m.top.position.y=m.base+alt+.008;m.anel.visible=tipo==='rosca';if(m.t)m.mo.visible=tipo==='rosca'}}
let girar=0;export const esterca=v=>{girar=v;vira()};export const grau=()=>Math.round(girar*36);const vira=()=>{for(const w of rodas)if(!w.t)w.g.rotation.y=grau()*Math.PI/180;IN.gira?.(girar)};
const fant=ph({color:0xa9bcc6,roughness:.15,transparent:true,opacity:.085,depthWrite:false,clearcoat:1}),some=/^(forro|calha|vao|churr|moldura|coluna|limpador|painel2|falante|retro|tapete|console|estepe|caixa|bagagito|manopla|instr|borracha|grade|emb|espelho|farol|lant|seta|capo_forro|marcas|macaneta|friso|fresta|detalhe|retro_int|painel2|vidro_inst|forro)/;let rx=false,quer=false;
function poe(on){if(on===rx)return;rx=on;corpo.traverse(m=>{if(!m.isMesh||m.userData.fica)return;if(on){m.userData.x=[m.material,m.visible,m.castShadow];if(some.test(m.name)||m.userData.motor||m.isInstancedMesh)m.visible=false;else m.material=fant;m.castShadow=false}else if(m.userData.x){[m.material,m.visible,m.castShadow]=m.userData.x;delete m.userData.x}})}
export const raioX=on=>{quer=on;poe(on)};

// ---------- exterior ----------
const corte=(ms,lado,xm,n=40)=>{const L=[];for(let i=0;i<=n;i++){const x=-xm+2*xm*i/n;let r=null;for(let y=.20;y<.40;y+=.006){const h=bate([x,y,lado*4],[0,0,-lado],ms);if(h&&(!r||h.point.z*lado>r[2]*lado+.004)){r??=[x,y,h.point.z];if(y<r[1]+.04)r[2]=lado*Math.max(lado*r[2],lado*h.point.z)}}if(r)L.push(r)}return L};
const tiraS=(z,y)=>{const h=bate([-3,y,z],[1,0,0],[P.lata,P.portas]);return h?Math.abs(h.point.x):.76};
function exterior(){car.updateMatrixWorld(true);
 // antena e letras
 {const g=new T.Group();corpo.add(g);const t=topo(0,-.20,[P.teto])??1.43;mesh(cy(.013,.017,.020,20),plast,g,0,t+.006,-.20);tubo([[0,t+.01,-.20],[0,t+.13,-.12],[0,t+.27,-.02]],.0028,plast,g,12);junta(g);
  const txt=(q,x,y,w)=>{const c=document.createElement('canvas');c.width=512;c.height=96;const k=c.getContext('2d');k.font='600 82px "Barlow Condensed",sans-serif';k.textAlign='center';k.textBaseline='middle';k.fillStyle='#d5d8da';k.fillText(q,256,50);const m=new T.CanvasTexture(c);m.colorSpace=T.SRGBColorSpace;const h=bate([x,y,5],[0,0,-1],[P.mala]),e=mesh(new T.PlaneGeometry(w,w*96/512),std(0xffffff,.3,.4,{map:m,transparent:true,polygonOffset:true,polygonOffsetFactor:-2}),corpo,x,y,(h?.point.z??1.68)+.003);if(h)e.quaternion.setFromUnitVectors(V3(0,0,1),h.face.normal.clone());e.name='emblema'};txt('UNO  MILLE',.545,.905,.22);txt('FIRE',-.57,.905,.16)}
 // escada no teto: a do Uno da firma
 {const g=DT.escada=new T.Group(),al=std(0xb9bcbe,.35,.8,DS),ta=(x,z)=>(topo(x,z,[P.teto,P.lata,P.mala])??1.42);corpo.add(g);for(const z of[-.10,.88]){const y=ta(0,z)+.075;mesh(box(1.06,.022,.032),escM,g,0,y,z);for(const s of[-1,1]){tubo([[s*.50,y,z],[s*.535,y-.03,z],[s*.545,ta(s*.50,z)-.02,z]],.011,escM,g,10);mesh(box(.05,.014,.07),bor,g,s*.53,ta(s*.49,z)-.004,z)}}
  const y0=ta(0,.4)+.105;for(let k=0;k<2;k++){const y=y0+k*.045,z0=-1.02+k*.12,z1=1.52+k*.12,w=.205-k*.018;for(const s of[-1,1])mesh(box(.024,.040,z1-z0),al,g,.12+s*w,y,(z0+z1)/2);for(let i=0;i<9;i++)mesh(cy(.0125,.0125,w*2,14),al,g,.12,y,z0+.14+i*.28,[0,0,Math.PI/2])}
  for(const z of[-.10,.88])tubo([[-.14,y0-.05,z+.03],[-.14,y0+.075,z+.03],[.38,y0+.075,z+.03],[.38,y0-.05,z+.03]],.007,cintoM,g,30);mesh(box(.40,.16,.003),std(0xd8461c,.8,0,DS),g,.12,y0+.0,1.665)}
 // aerofólio na ponta do teto
 {const g=EX.duck=new T.Group(),L=[],zb=1.17;for(let i=0;i<=48;i++){const u=-1+i/24,a=Math.abs(u),x=u*.500,y=(topo(x*.98,zb,[P.teto,P.lata,P.mala])??1.42),k=1-.45*a**6;L.push([[x,y-.004,zb-.045],[x,y+.012*k,zb-.010],[x,y+.022*k,zb+.060],[x,y+.022*k,zb+.200*k+.004],[x,y+.010*k,zb+.206*k+.004],[x,y-.004*k,zb+.110],[x,y-.022,zb+.060]])}mesh(casca(L),M.aero,g);mesh(cx(.18,.010,.012,.004,.002),lanM,g,0,(topo(0,zb,[P.teto,P.lata,P.mala])??1.42)+.014,zb+.206);corpo.add(g)}
 // aba de baixo do para-choque
 {const L=suave(suave(corte([P.pc_d],-1,.62))),f=(d,h,m)=>mesh(casca(L.map(([x,y,z])=>{const k=Math.max(.02,1-(Math.abs(x)/.62)**8);return[[x,y+.050*k,z+.030],[x,y+.032*k,z-.004*k],[x,y+.004,z-(.006+d*.4)*k],[x,y-h*k,z-(.006+d)*k],[x,y-(h+.010)*k,z-d*k],[x,y-h*.4*k,z+.08]]})),m,corpo);EX.lip=f(.020,.040,plast);EX.lipM=f(.026,.050,M.aero)}
 // saia lateral do XR
 {const g=EX.saia=new T.Group();for(const s of[-1,1]){const L=[];for(let i=0;i<=34;i++){const u=i/34,z=-.835+u*1.665,k=Math.min(1,Math.min(u,1-u)*8+.12),a=tiraS(z,.36),b=tiraS(z,.29);L.push([[s*(a-.004),.390,z],[s*(a+.012*k),.375,z],[s*(a+.022*k),.320,z],[s*(b+.032*k),.250,z],[s*(b+.026*k),.212,z],[s*(b-.04),.225,z]])}mesh(casca(L),M.lata,g)}corpo.add(g)}
 // faróis de milha redondos
 {const g=DT.milha=new T.Group();corpo.add(g);for(const s of[-1,1]){const y=.372,h=bate([s*.515,y,-4],[0,0,1],[P.pc_d]),z=(h?.point.z??-1.45)-.012;mesh(cy(.050,.054,.036,36),plast,g,s*.515,y,z,[Math.PI/2,0,0]);mesh(cy(.042,.042,.010,36),farolM,g,s*.515,y,z-.016,[Math.PI/2,0,0]);mesh(new T.SphereGeometry(.060,28,10,0,6.3,0,.76),lentF,g,s*.515,y,z+.022,[-Math.PI/2,0,0])}}
 // escapes: saída à esquerda, por baixo do para-choque
 {const inox=std(0xc9cdd0,.20,.95,DS),x=-.40,y=.246,ZE=-.31,fim=(g,m,r,len)=>{silencioso(g,[-.28,.236,1.480],r*.86,len*.80,m,1.6);cano([[-.26,.170,1.33],[-.27,.215,1.40]],.0235,m,g);cano([[-.30,.240,1.56],[-.33,.243,1.60],[x,y,1.65],[x,y,1.70]],.021,m,g,{raio:.03})};
  P.escOrigB=new T.Group();corpo.add(P.escOrigB);fim(P.escOrigB,cano0,.060,.22);cano([[x,y,1.69],[x,y,1.735],[x,y-.010,1.760]],.020,cano0,P.escOrigB);
  EX.esc=[1,2,3].map(i=>{const g=new T.Group();corpo.add(g);const t=new T.Group();g.add(t);t.position.set(x,y,1.665);ponteira(i===1?.036:i===2?.040:.045,.135,polido,t,escM);anel(g,[x,y,1.678],[0,0,1],.031);fim(g,i===1?cano0:inox,i===1?.060:.054,i===3?.24:.22);return g});
  EX.linha=new T.Group();sus.add(EX.linha);cano(LINHA,.0285,inox,EX.linha,{raio:.10});silencioso(EX.linha,[.055,.176,.15],.046,.28,inox,1.3)}
 {const m=placaNeutra(),h=bate([0,.478,-5],[0,0,1],[P.pc_d]),t=bate([0,.690,5],[0,0,-1],[P.mala]);P.placaD=mesh(box(.40,.13,.004),m,corpo,0,.480,-1.889,[0,Math.PI,0]);P.placaD.scale.set(.84,.92,1);P.placaT=mesh(box(.40,.13,.004),m.clone(),corpo,0,.690,(t?.point.z??1.66)+.006);P.placaT.material.emissiveMap=m.map}}
async function asa(){const o=await pega('asa');if(EX.asa)return;const g=EX.asa=new T.Group();g.position.set(0,(topo(.3,1.14,[P.teto,P.lata,P.mala])??1.42)+.010,1.13);g.scale.setScalar(.80);g.rotation.y=Math.PI;mesh(o.asa.geometry,piano,g);mesh(o.pe.geometry,plast,g);corpo.add(g);sombra(g)}
// ---------- luzes ----------
const mostM=std(0xd9dad6,.5,0,DS);mostM.emissive=new T.Color(0xffc27a);
const LZ={halo:{},drl:new T.MeshBasicMaterial()};
const halo=(k,x,y,z,s)=>{const m=new T.Sprite(new T.SpriteMaterial({map:brilho,blending:T.AdditiveBlending,depthWrite:false,depthTest:false,transparent:true}));m.userData.n=V3(Math.sign(x)*.30,.08,z<0?-1:1).normalize();m.position.set(x,y,z);m.scale.setScalar(s);corpo.add(m);(LZ.halo[k]??=[]).push(m)};
function farois(){LZ.anel=new T.Group();corpo.add(LZ.anel);
 // fundo atrás de cada lente: cópia dela, empurrada para dentro
 const dentroDe=(k,m,d,n)=>{const g=P[k].geometry.clone(),p=g.attributes.position,q=g.attributes.normal;for(let i=0;i<p.count;i++)p.setXYZ(i,p.getX(i)-Math.sign(p.getX(i))*d*.35,p.getY(i)-d*.30,p.getZ(i)-Math.sign(p.getZ(i))*d*.9);{const a=P[k].geometry.attributes.position,I=P[k].geometry.index.array,E={},c=i=>[a.getX(i),a.getY(i),a.getZ(i)].map(x=>Math.round(x*2e3)).join();for(let i=0;i<I.length;i+=3)for(let e=0;e<3;e++){const u=I[i+e],v=I[i+(e+1)%3],h=[c(u),c(v)].sort().join('|');(E[h]??=[]).push([u,v])}const V=[],N=[];for(const h in E)if(E[h].length===1){const[u,v]=E[h][0],q=[[a,u],[a,v],[p,v],[p,u]].map(([s,i])=>[s.getX(i),s.getY(i),s.getZ(i)]),b=V.length;V.push(...q);N.push(b,b+1,b+2,b,b+2,b+3)}if(k!=='seta'){const w=mesh(geo(V,N),m,corpo);w.name=n+'_aba';w.castShadow=false;ABA[k]=w}}const o=mesh(g,m,corpo);o.name=n;o.castShadow=false;return P[n]=o};dentroDe('farol_lente',refF,.050,'farol');dentroDe('seta',fundoS,.004,'farol_seta');dentroDe('lanterna',fundoL,.022,'lant_f1');dentroDe('lant_seta',fundoS,.022,'lant_f2');dentroDe('lant_re',std(0x8d9092,.3,.6,DS),.022,'lant_f3');
 for(const s of[-1,1]){const hl=bate([s*.500,.674,-4],[0,0,1],[P.farol_lente]),c=[s*.500,.674,(hl?.point.z??-1.80)+.044],nl=(hl?hl.face.normal.clone():V3(0,.3,-1)),gf=new T.Group();if(nl.z>0)nl.negate();gf.position.set(...c);gf.quaternion.setFromUnitVectors(V3(0,0,-1),nl.add(V3(0,0,-.6)).normalize());corpo.add(gf);
  halo('baixo',c[0],c[1],c[2]-.10,.66);halo('alto',c[0],c[1],c[2]-.11,.56);halo('lanterna',s*.65,.80,1.70,.44);halo('freio',s*.65,.80,1.72,.70);halo('seta',s*.66,.67,-1.84,.32);halo('seta',s*.70,.68,1.70,.34);halo('milha',s*.515,.372,-1.90,.42);
  {const q=new T.LatheGeometry([[.012,0],[.034,.006],[.054,.018],[.066,.034]].map(p=>new T.Vector2(...p)),40);mesh(q,farolM,gf,0,0,0,[-Math.PI/2,0,0]).name='farol_par';mesh(new T.TorusGeometry(.066,.004,10,44),cromo,gf,0,0,-.032).name='farol_aro';mesh(new T.SphereGeometry(.013,16,12),baixoM,gf,0,0,-.014).name='farol_bulbo'}
  {const a=new T.Group();a.position.copy(gf.position);a.quaternion.copy(gf.quaternion);LZ.anel.add(a);mesh(new T.TorusGeometry(.060,.0035,10,48),LZ.drl,a,0,0,-.035).name='farol_anel'}
  const l=new T.SpotLight(0xffffff,0,11,.52,.75,1.4);l.position.set(s*.50,.67,-1.98);l.target.position.set(s*.64,-.02,-5.4);corpo.add(l,l.target);luzes.push(l)}
 LZ.tr=new T.PointLight(0xff2010,0,3.2,1.8);LZ.tr.position.set(0,.65,2.45);corpo.add(LZ.tr)}
const dv=V3(),pv=V3();export function olha(cam){for(const k in LZ.halo)for(const h of LZ.halo[k])if(h.visible){h.getWorldPosition(pv);dv.copy(cam.position).sub(pv).normalize();h.material.opacity=ss(.05,.55,dv.dot(h.userData.n))}}
let lv=null,pOn=null;const pisca=0;
export function luz(v,escuro){lv={v,escuro};const m=v.modo||0,on=m>0,al=m===2,fr=m===4,c=new T.Color(...(kelvin[v.temp]||kelvin.quente)),fu=v.lantTipo==='fume';P.farol.material=ABA.farol_lente.material=v.mascara?mascM:refF;for(const[k,mt]of[['lanterna',lanM],['lant_seta',sTras],['lant_re',MAT.lant_re]])P[k].material=fu?fumeM:mt;LZ.anel.visible=!!v.anel;LZ.drl.color.setRGB(2.6,2.8,3.1).multiplyScalar(on?1.2:.35);
 for(const q of[farolM]){q.emissive.copy(c);q.emissiveIntensity=on?1.6:0}for(const l of luzes){l.color.copy(c);l.intensity=on?(escuro?70:30)*(al?1.7:1):0;l.target.position.y=al?.5:-.02}
 baixoM.emissive.copy(c);baixoM.emissiveIntensity=on?8:0;lanM.emissiveIntensity=!on?0:fr?1.9:.42;fumeM.emissive.set(0xff0a03);fumeM.emissiveIntensity=!on?0:fr?.7:.10;LZ.tr.intensity=!on?0:(fr?3.4:.9)*(fu?.5:1);const q=P.placaT.material;q.emissive.set(0xffc98a);q.emissiveIntensity=on?.3:0;mostM.emissiveIntensity=on?.9:.25;
 const V=new T.Color(1,.06,.03),K={baixo:[on,c,escuro?1.5:.8],alto:[al,c,1.2],milha:[on&&!!v.det?.milha,c,escuro?.9:.5],lanterna:[on,V,fu?.14:.32],freio:[fr,V,fu?.35:.7],seta:[false,V,0]};for(const k in K)for(const h of LZ.halo[k]){h.visible=!!K[k][0];h.material.color.copy(K[k][1]).multiplyScalar(K[k][2])}pOn=null;setas(m===3)}
function setas(on){if(on===pOn)return;pOn=on;setaM.emissiveIntensity=sTras.emissiveIntensity=repM.emissiveIntensity=on?3:0;const A=new T.Color(1,.42,.03);for(const h of LZ.halo.seta){h.visible=on;h.material.color.copy(A).multiplyScalar(.85)}}

// ---------- cofre: motor atravessado, escape na frente e admissão atrás ----------
const fluxo=[];let abre=0,alvo=0;const TB={flange:ROCAM.flange,giro:Math.PI,esc:.135,saida:180};
function cofre(){const Rz=MO.raiz=new T.Group();Rz.position.z=DZ;corpo.add(Rz);{const q=MO.estepe=new T.Group();corpo.add(q);q.add(P.estepe,P.estepe_aro);q.traverse(m=>m.userData.motor=1)}for(const k of['fixo','caixa','intake','turbina','ligas','press','rad','radA'])Rz.add(MO[k]=new T.Group());corpo.add(MO.ic=new T.Group());MO.ic.position.z=DZ;K=MO.k=motorRocam(true);Rz.add(K.raiz);const f=MO.fixo;
 // laterais, torres, longarinas, parede e travessa da frente
 for(const s of[-1,1]){mesh(cy(.074,.095,.24,40),M.lata,f,s*.490,.595,ZR[0]-DZ);mesh(cy(.046,.046,.008,32),bor,f,s*.490,.719,ZR[0]-DZ);mesh(box(.07,.08,.72),M.lata,f,s*.44,.33,-1.00)}
 // parede de fogo, por baixo da churrasqueira, e travessa do radiador
 {const S=[];for(let i=0;i<=20;i++){const x=-.66+i*.066,k=(x/.66)**2;S.push([[x,.800,-.545+.03*k],[x,.800,-.570+.03*k],[x,.30,-.570+.03*k],[x,.30,-.545+.03*k]])}mesh(casca(S),M.lata,f)}mesh(cx(1.10,.034,.060,.010),M.lata,f,0,.622,-1.372);mesh(box(.92,.05,.05),M.lata,f,0,.285,-1.36);
 // radiador e ventoinha
 const YR=.440,ZF=-1.350,rad=(g,m1,m2,esp)=>{mesh(box(.56,.27,esp),m2,g,0,YR,ZF);for(const s of[-1,1])mesh(cx(.038,.30,esp+.016,.010),m1,g,s*.298,YR,ZF);const n=58,a=new T.InstancedMesh(box(.0022,.27,esp+.004),m1,n),q=new T.Matrix4();for(let i=0;i<n;i++){q.setPosition(-.274+i*.0096,YR,ZF);a.setMatrixAt(i,q)}g.add(a)};rad(MO.rad,plast,std(0x3a3d40,.6,.5,DS),.026);rad(MO.radA,polido,std(0x73787b,.5,.7,DS),.036);
 mesh(new T.TorusGeometry(.120,.008,8,40),plast,f,-.13,YR,-1.318);for(let i=0;i<6;i++){const b=mesh(box(.028,.108,.004),plast,f,-.13+Math.sin(i*1.0472)*.060,YR+Math.cos(i*1.0472)*.060,-1.318);b.rotation.z=-i*1.0472}mesh(cy(.032,.032,.028,24),plast,f,-.13,YR,-1.312,[Math.PI/2,0,0]);
 cano([[-.298,.560,-1.340],[-.298,.560,-1.270],[-.262,.610,-1.190],[-.262,.640,-.965],[-.160,.640,-.965]],.0155,bor,f,{raio:.05});anel(f,[-.180,.640,-.965],[1,0,0],.017);cano([[.298,.340,-1.340],[.298,.340,-1.260],[.350,.360,-1.10],[.350,.560,-.830],[.260,.600,-.815]],.0155,bor,f,{raio:.05});
 // hidrovácuo, cilindro, bateria, reservatórios e cabos
 mesh(cy(.092,.092,.050,40),escM,f,-.385,0.675,-0.595,[Math.PI/2,0,0]);mesh(cy(.074,.092,.018,40),escM,f,-.385,0.675,-0.629,[Math.PI/2,0,0]);mesh(cy(.016,.016,.08,20),aluM,f,-.385,0.675,-0.670,[Math.PI/2,0,0]);mesh(cx(.048,.040,.074,.012),leite,f,-.385,0.712,-0.670);mesh(cy(.020,.020,.014,20),plast,f,-.385,0.739,-0.670);
 mesh(cx(.150,.150,.200,.010),plast,f,.420,.520,-1.180);mesh(cx(.152,.016,.202,.010),std(0x26292c,.55,0,DS),f,.420,.602,-1.180);for(const z of[-1.25,-1.11])mesh(cy(.009,.011,.018,16),aluM,f,.385,.618,z);tubo([[.385,.624,-1.11],[.36,.650,-1.06],[.33,.62,-1.02],[.30,.56,-1.0]],.007,cintoM,f,24);tubo([[.385,.624,-1.25],[.44,.640,-1.29],[.50,.54,-1.29]],.007,bor,f,20);
 mesh(cx(.105,.115,.115,.025),leite,f,.400,.690,-.680);mesh(cy(.024,.024,.020,20),ph({color:0x1b57a8,roughness:.5}),f,.400,.756,-.680);tubo([[.36,.66,-.70],[.33,.64,-.74],[.30,.61,-.80]],.010,bor,f,20);mesh(cx(.120,.040,.085,.012),plast,f,.170,.775,-.640);
 tubo([[-.545,.690,-1.18],[-.545,.735,-1.05],[-.555,.765,-.80],[-.48,.790,-.635],[0,.800,-.632],[.40,.795,-.632]],.009,std(0x17181a,.9,0,DS),f,60);tubo([[.02,.800,-.632],[.02,.760,-.70],[.02,.725,-.80]],.007,std(0x17181a,.9,0,DS),f,24);
 const [bx,by,bz]=ROCAM.borboleta;
 // caixa de ar de fábrica, em cima do câmbio, e duto com sanfona até a borboleta
 {const a=MO.caixa,yc=.795;mesh(cx(.310,.034,.205,.030),plast,a,.055,yc-.012,-.950);mesh(cx(.300,.026,.195,.030,.008),std(0x1b1c1e,.75,0,DS),a,.055,yc+.012,-.950);for(const x of[-.06,.17])for(const z of[-.858,-1.044])mesh(box(.014,.022,.012),aluM,a,x,yc,z);for(let i=0;i<5;i++)mesh(box(.004,.004,.13),plast,a,.115+i*.016,yc+.027,-.950);
  {const c=document.createElement('canvas');c.width=512;c.height=128;const k=c.getContext('2d');k.font='700 104px "Barlow Condensed",sans-serif';k.textAlign='center';k.textBaseline='middle';k.fillStyle='#e9e7df';k.fillText('FIRE',256,68);const m=new T.CanvasTexture(c);m.colorSpace=T.SRGBColorSpace;mesh(new T.PlaneGeometry(.150,.0375),std(0xffffff,.5,0,{map:m,transparent:true}),a,.010,yc+.0265,-.950,[-Math.PI/2,0,Math.PI])}
  cano([[-.080,yc-.008,-.900],[-.245,yc-.012,-.900],[-.245,by-.006,-.860],[-.245,by-.006,bz],[bx+.004,by-.006,bz]],.0300,bor,a,{raio:.045});luva(a,[bx-.004,by-.006,bz],[1,0,0],.0310,.030,bor);cano([[.215,yc-.010,-.965],[.330,yc-.020,-.965],[.330,.700,-1.200],[.330,.660,-1.310]],.026,bor,a,{raio:.05})}
 // intake: cano de alumínio e cone, cada ponta com a sua luva
 {const a=MO.intake,z=-.900;cano([[bx-.004,by-.006,bz],[-.325,by-.006,bz],[-.325,by-.006,z]],.0335,polido,a,{raio:.070});luva(a,[bx-.006,by-.006,bz],[1,0,0],.0335,.044,azul);const c=filtro();c.scale.setScalar(.92);c.rotation.y=Math.PI;c.position.set(-.325,by-.006,z-.034);a.add(c);anel(a,[-.325,by-.006,z+.004],[0,0,1],.0355)}
 // intercooler atrás da entrada do para-choque
 {const ic=MO.ic,al=std(0xb4b8ba,.3,.85,DS),z=-1.425,y=.335;mesh(box(.50,.130,.044),std(0x6d7173,.5,.7,DS),ic,0,y,z);const n=25,a=new T.InstancedMesh(box(.49,.0022,.048),al,n),q=new T.Matrix4();for(let i=0;i<n;i++){q.setPosition(0,y-.060+i*.005,z);a.setMatrixAt(i,q)}ic.add(a);for(const s of[-1,1])mesh(cx(.045,.137,.052,.012),al,ic,s*.268,y,z)}
 const lig=(g,pts,raio=.05)=>{const r=.0235,c=cano(pts,r,azul,g,{raio});for(const u of[0,1]){const p=c.getPointAt(u),d=c.getTangentAt(u),k=u?-.012:.012;luva(g,[p.x+d.x*k,p.y+d.y*k,p.z+d.z*k],[d.x,d.y,d.z],r)}return c},b=bocas(TB),A=b.saida.p,yb=by-.006;
 const quente=lig(MO.ligas,[A,[A[0],.235,A[2]],[.375,.235,A[2]],[.375,.300,-1.300],[.375,.335,-1.425],[.288,.335,-1.425]],.045),fria=lig(MO.ligas,[[-.288,.335,-1.425],[-.385,.335,-1.425],[-.395,.360,-1.300],[-.375,.600,-1.215],[-.335,yb,-1.080],[-.335,yb,bz],[bx-.004,yb,bz]],.055);
 lig(MO.press,[A,[A[0],.240,A[2]],[-.375,.240,A[2]],[-.375,.600,-1.215],[-.335,yb,-1.080],[-.335,yb,bz],[bx-.004,yb,bz]],.055);
 {const e=b.escape;cano([e.p,frente(e,.075),[e.p[0]+.075,.215,e.p[2]],[.055,.185,-1.000],[.055,.185,-.870]],.027,quenteM,MO.turbina,{raio:.05});luva(MO.turbina,frente(e,.006),e.d,.028,.020,quenteM)}
 for(const k of['fixo','caixa','intake','ligas','press'])junta(MO[k]);for(const k in MO)if(MO[k]?.isObject3D)MO[k].traverse(m=>m.userData.motor=1);
 const cam=(pts,cor)=>{const N=9,im=new T.InstancedMesh(new T.SphereGeometry(.0085,12,8),new T.MeshBasicMaterial({color:new T.Color(cor).multiplyScalar(1.6),depthTest:false,transparent:true,opacity:.95}),N);im.renderOrder=6;im.userData.motor=1;im.frustumCulled=false;Rz.add(im);im.visible=false;fluxo.push({c:pts.getPoint?pts:curva(pts),im,N})};cam(quente,'#ff7a3c');cam([[.26,.335,-1.455],[0,.335,-1.460],[-.26,.335,-1.455]],'#ffd27a');cam(fria,'#7fd0ff')}
async function turbina(){const o=await pega('turbo');if(MO.tu)return;MO.tu=turbo(o,filtro,MO.turbina,TB);sombra(MO.turbina)}

// ---------- interior: painel, bancos e volante são do modelo ----------
const tela=(w,h,f,e=.3)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return new T.MeshStandardMaterial({map:t,roughness:.4,emissive:0xffffff,emissiveMap:t,emissiveIntensity:e})};
const dial=(x,cx0,cy0,r,n,passo,ini,p)=>{x.strokeStyle='#eceae4';x.fillStyle='#eceae4';x.font=`600 ${r*.20|0}px "Barlow Condensed",sans-serif`;x.textAlign='center';x.textBaseline='middle';for(let i=0;i<=n*2;i++){const a=2.36+i*4.71/(n*2),g=i%2;x.lineWidth=g?2:4;x.beginPath();x.moveTo(cx0+Math.cos(a)*r,cy0+Math.sin(a)*r);x.lineTo(cx0+Math.cos(a)*r*(g?.92:.86),cy0+Math.sin(a)*r*(g?.92:.86));x.stroke();if(!g)x.fillText(String(ini+i/2*passo),cx0+Math.cos(a)*r*.70,cy0+Math.sin(a)*r*.70)}const a=2.36+p*4.71;x.strokeStyle='#e8481c';x.lineWidth=5;x.beginPath();x.moveTo(cx0,cy0);x.lineTo(cx0+Math.cos(a)*r*.84,cy0+Math.sin(a)*r*.84);x.stroke();x.fillStyle='#1a1a1b';x.beginPath();x.arc(cx0,cy0,r*.13,0,7);x.fill()};
function dentro(){const G=IN.raiz=new T.Group();corpo.add(G);casco(G);const X=-.357;

 const pega_=(k,...n)=>{const g=IN[k]=new T.Group();G.add(g);for(const q of n)g.add(P[q]);return g};{const k=std(0x141517,.98,0,DS);mesh(box(1.30,.46,.010),k,G,0,.545,-.800);for(const s of[-1,1])mesh(box(.010,.52,.34),k,G,s*.668,.560,-.650)}pega_('painel','painel','painel2','coluna','console','bagagito','falante','falante_b','forro_t','tapete');pega_('manO','manopla');pega_('bancoE','bancoE','bancoE_b','bancoE_c');pega_('bancoD','bancoD','bancoD_b','bancoD_c');pega_('bancoT','bancoT','bancoT_b');
 // relógios: fundo claro, como no Mille
 P.instrumentos.visible=false;{const g=IN.painel,m=tela(512,176,x=>{x.fillStyle='#121314';x.fillRect(0,0,512,176);const d=(cx0,cy0,r,n,ps,p)=>{x.fillStyle='#d9d9d3';x.beginPath();x.arc(cx0,cy0,r+8,0,7);x.fill();x.strokeStyle='#15171a';x.fillStyle='#15171a';x.font=`600 ${r*.23|0}px "Barlow Condensed",sans-serif`;x.textAlign='center';x.textBaseline='middle';for(let i=0;i<=n;i++){const a=2.36+i*4.71/n;x.lineWidth=4;x.beginPath();x.moveTo(cx0+Math.cos(a)*r,cy0+Math.sin(a)*r);x.lineTo(cx0+Math.cos(a)*r*.88,cy0+Math.sin(a)*r*.88);x.stroke();if(ps)x.fillText(String(i*ps),cx0+Math.cos(a)*r*.68,cy0+Math.sin(a)*r*.68)}const a=2.36+p*4.71;x.strokeStyle='#d0381a';x.lineWidth=5;x.beginPath();x.moveTo(cx0,cy0);x.lineTo(cx0+Math.cos(a)*r*.8,cy0+Math.sin(a)*r*.8);x.stroke()};d(256,90,72,10,20,0);d(98,92,52,4,0,.7);d(414,92,52,4,0,.45)},.12);const p=mesh(new T.PlaneGeometry(.440,.151),m,g,X,.938,-.532,[-.12,0,0]);p.name='painel_mostrador'}
 {const m=tela(256,64,x=>{x.fillStyle='#0c0d0f';x.fillRect(0,0,256,64);x.fillStyle='#ff5a2a';x.font='600 34px "Barlow Condensed",sans-serif';x.textAlign='center';x.fillText('FM 98.7',128,44)},.6),g=IN.painel;mesh(cx(.176,.046,.030,.006,.002),piano,g,0,.632,-.482);mesh(new T.PlaneGeometry(.086,.022),m,g,0,.636,-.4665);for(const s of[-1,1])mesh(cy(.011,.012,.014,20),plast,g,s*.068,.632,-.463,[Math.PI/2,0,0])}
 {const g=IN.volO=new T.Group(),e=g.userData.e=new T.Group();g.position.set(X,.9405,-.3130);g.rotation.x=1.20;g.add(e);G.add(g);car.updateMatrixWorld(true);e.attach(P.volante)}
 const vol=(m)=>{const g=new T.Group(),e=new T.Group();g.position.set(X,.9405,-.3130);g.rotation.x=1.20;g.add(e);G.add(g);mesh(cy(.024,.036,.15,24),plast,g,0,-.09,0);m(e);g.userData.e=e;return g};
 IN.volante=vol(()=>{});IN.gira=v=>{IN.volO.userData.e.rotation.y=v*3;IN.volante.userData.e.rotation.y=v*3};
 // bancos concha e cinto
 const bc=x=>{const g=banco(carb,x);g.position.set(x,.020,-.280);return g};G.add(IN.concha=bc(X),IN.carona=bc(-X));IN.cinto=new T.Group();IN.cinto.position.set(0,.020,-.280);G.add(IN.cinto);const fita=(pts,x)=>mesh(casca(pts.map(([dx,y,z])=>[[x+dx-.024,y,z],[x+dx+.024,y,z],[x+dx+.024,y+.003,z+.003],[x+dx-.024,y+.003,z+.003]])),cintoM,IN.cinto);
 for(const s of[-1,1]){fita([[s*.10,.95,.80],[s*.09,.955,.62],[s*.08,.90,.545],[s*.065,.74,.505],[s*.045,.60,.455],[s*.02,.535,.38]],X);fita([[s*.24,.40,.44],[s*.20,.52,.40],[s*.10,.535,.37],[0,.535,.36]],X)}mesh(cy(.032,.032,.018,24),polido,IN.cinto,X,.54,.365,[.3,0,0]);
 {const g=IN.ext=new T.Group();G.add(g);mesh(cy(.055,.055,.30,28),vermM,g,.357,.38,-.40,[0,0,Math.PI/2]);mesh(cy(.02,.05,.04,20),cromo,g,.187,.38,-.40,[0,0,Math.PI/2]);for(const x of[.277,.437])mesh(new T.TorusGeometry(.058,.005,8,32),polido,g,x,.38,-.40,[0,Math.PI/2,0])}
 {const g=IN.bola=new T.Group();g.position.set(0,.590,-.225);G.add(g);mesh(cy(.006,.006,.05,14),polido,g,0,-.02,0);mesh(new T.SphereGeometry(.027,28,20),polido,g,0,.018,0)}
 {const m=tela(480,276,x=>{x.fillStyle='#07090b';x.fillRect(0,0,480,276);x.textAlign='center';[['RPM','820'],['MAP','-0,64'],['LAMBDA','0,95'],['ÁGUA','86°'],['ÓLEO','4,1'],['BATERIA','14,1']].forEach(([a,b],i)=>{const X=80+i%3*160,Y=(i/3|0)*138;x.strokeStyle='#223039';x.lineWidth=3;x.strokeRect(X-76,Y+4,152,130);x.fillStyle='#7fd0ff';x.font='600 28px "Barlow Condensed",sans-serif';x.fillText(a,X,Y+40);x.fillStyle='#f2f2ee';x.font='700 60px "Barlow Condensed",sans-serif';x.fillText(b,X,Y+104)})},.9);const g=IN.ft=new T.Group();G.add(g);g.position.set(.030,.985,-.500);g.rotation.set(-.16,-.30,0,'YXZ');mesh(box(.132,.084,.020),piano,g,0,0,-.0105);mesh(new T.PlaneGeometry(.108,.062),m,g,-.004,0,.0006);mesh(box(.03,.05,.012),plast,g,0,-.045,-.018)}
 const mR=tela(128,128,x=>{x.fillStyle='#0b0c0e';x.fillRect(0,0,128,128);dial(x,64,64,56,4,'',' ',.4)}),rel=(p,x,y,z,ry,r=.026)=>{const o=new T.Group();o.position.set(x,y,z);o.rotation.set(-.20,ry,0,'YXZ');p.add(o);mesh(cy(r+.004,r+.001,.045,32),plast,o,0,0,-.012,[Math.PI/2,0,0]);mesh(new T.TorusGeometry(r+.001,.0022,8,36),polido,o,0,0,.011);mesh(new T.CircleGeometry(r,36),mR,o,0,0,.0112)};
 {const g=IN.relogios=new T.Group();G.add(g);for(const i of[-1,0,1])rel(g,.300+i*.064,.955,-.530,-.32);mesh(box(.20,.012,.05),plast,g,.300,.922,-.540)}{const g=IN.relTurbo=new T.Group();G.add(g);rel(g,-.610,1.010,-.500,.36);mesh(cy(.008,.010,.08,14),plast,g,-.613,.975,-.515)}}
// forro de teto e de portas: cópia da lataria um pouco para dentro
function casco(G){const forro=std(0x3a3b3d,.95,0,DS);for(const[k,m,q0]of[['portas',forro,.36],['lata',forro,.29],['mala',forro,.60],['teto',forro,1]]){const g=P[k].geometry.clone(),n=g.attributes.normal,p=g.attributes.position,I=g.index.array,J=[];for(let i=0;i<I.length;i+=3){const t=[I[i],I[i+1],I[i+2]];if(t.every(e=>p.getZ(e)>-.66&&p.getZ(e)<1.70&&p.getY(e)>q0))J.push(...t)}for(let i=0;i<p.count;i++){const y=p.getY(i);p.setXYZ(i,p.getX(i)*(y>.90?.965:.975)-n.getX(i)*.006,y-(k==='teto'?.020:Math.max(0,n.getY(i))*.022+.002),p.getZ(i)-(k==='mala'?.022:0))}g.setIndex(J);mesh(g,m,G).castShadow=false}}
function detalhes(){const az=ph({color:0x1d4fa0,roughness:.45,clearcoat:.5}),z=ZR[1];
 {const q=DT.torre=new T.Group();MO.raiz.add(q);for(const s of[-1,1]){mesh(cy(.082,.082,.006,36),polido,q,s*.490,.726,ZR[0]-DZ);mesh(box(.05,.022,.05),polido,q,s*.435,.736,ZR[0]-DZ)}tubo([[-.435,.738,ZR[0]-DZ],[-.37,.768,ZR[0]-DZ],[-.28,.788,ZR[0]-DZ],[.28,.788,ZR[0]-DZ],[.37,.768,ZR[0]-DZ],[.435,.738,ZR[0]-DZ]],.0115,vermM,q,30);q.traverse(m=>m.userData.motor=1)}
 {const q=DT.estab=new T.Group();sus.add(q);tubo([[-.55,CY-.05,z-.03],[-.52,CY-.05,z-.17],[-.44,CY-.055,z-.21],[0,CY-.058,z-.22],[.44,CY-.055,z-.21],[.52,CY-.05,z-.17],[.55,CY-.05,z-.03]],.0125,az,q,60)}
 {const q=DT.blocante=new T.Group();sus.add(q);mesh(cy(.072,.072,.09,8),az,q,-.12,.325,-.842+DZ,[0,0,Math.PI/2])}}
function enxuga(){const vivo=new Set([...molas.flatMap(m=>[m.mo,m.top,m.anel]),...FEIXE,DT.estab,DT.blocante,P.escOrigC,EX.linha]),f=new T.Group();for(const o of[...sus.children])if(!vivo.has(o)&&!o.isGroup)f.add(o);sus.add(f);junta(f);for(const g of[P.escOrigC,P.escOrigB,EX.linha,IN.concha,IN.carona,IN.cinto,IN.ext,IN.relogios,DT.escada,DT.torre,DT.estab,DT.milha,EX.saia,EX.duck])junta(g);DT.torre.traverse(m=>m.userData.motor=1)}

// ---------- movimento ----------
let tf=0,tp=0;export const temAnim=()=>pisca||fluxo[0]?.im.visible;
export function anda(dt){let d=false;if(Math.abs(alvo-abre)>.001){abre+=Math.sign(alvo-abre)*Math.min(Math.abs(alvo-abre),dt/.8);d=true}dobra.rotation.x=ss(0,1,abre)*1.0;
 const v=P.vareta;v.visible=abre>.02&&!rx;if(v.visible){dobra.updateMatrixWorld(true);const a=V3(.56,.735,-1.62),b=corpo.worldToLocal(dobra.localToWorld(V3(.52,-.135,-.60)));v.position.lerpVectors(a,b,.5);v.scale.y=a.distanceTo(b);v.quaternion.setFromUnitVectors(V3(0,1,0),b.sub(a).normalize())}
 if(fluxo.some(f=>f.im.visible)){tf=(tf+dt*.35)%1;const m=new T.Matrix4();for(const f of fluxo){for(let i=0;i<f.N;i++){{const q=f.c.getPoint((i/f.N+tf)%1),k=q.z<ZR[0]-.46?0:1;m.makeScale(k,k,k).setPosition(q)}f.im.setMatrixAt(i,m)}f.im.instanceMatrix.needsUpdate=true}d=true}
 if(lv?.v.modo===3&&dt){tp=(tp+dt)%.8;const on=tp<.42;if(on!==pOn){setas(on);d=true}}return d}
export const cofreVe=()=>{const v=abre>.001&&!rx;if(MO.raiz&&MO.raiz.visible!==v)MO.raiz.visible=v};
export const capo=(on,ja)=>{alvo=on?1:0;if(ja)abre=alvo};export const capoAberto=()=>alvo>0;

// ---------- aplica um estado inteiro ----------
let seq=0;
export async function aplica(v,{escuro=false,fluxoAr=false}={}){const n=++seq,ps=[roda(v.roda),discoTras(v.discoTras||0),pinca(v.pinca)];if(v.aero==='asa')ps.push(asa());if(v.turbina)ps.push(turbina());
 const r=await Promise.allSettled(ps);if(n!==seq)return false;poe(false);
 for(const k in M){const c=v[k+'Cor']||v.cor;pinta(M[k],c.hex,c.tipo)}P.capo.material=v.capo==='carbono'?carb:M.capo;const pcM=v.pcPintado?M.pc:plastC;P.pc_d.material=P.pc_t.material=pcM;P.retro.material=v.retroCor?M.retro:v.pcPintado?M.pc:plast;altura(v.hf,v.ht,v.susp,v.corMola);
 const o=v.vidro||0;vl.opacity=vt.opacity=.30+o*.60;vd.opacity=.22+o*.14;
 EX.duck.visible=v.aero==='duck';if(EX.asa)EX.asa.visible=v.aero==='asa';EX.lip.visible=v.lip==='preto';EX.lipM.visible=v.lip==='pintado';EX.saia.visible=!!v.saia;EX.esc.forEach((e,i)=>e.visible=i+1===v.escape);P.escOrigB.visible=!v.escape;P.escOrigC.visible=v.escape!==3;EX.linha.visible=v.escape===3;P.placaD.visible=!0;
 const tb=!!v.turbina,co=tb||!!v.coletor,ic=tb&&!!v.ic;K.escOrig.visible=!co&&!v.dimens;K.dimens.visible=!co&&!!v.dimens;K.coletorT.visible=co;K.admAlu.visible=!!v.admissao;K.adm.visible=!v.admissao;
 MO.turbina.visible=tb;MO.ic.visible=!!v.ic;MO.ligas.visible=ic;MO.press.visible=tb&&!ic;MO.caixa.visible=!v.filtro&&!tb;MO.intake.visible=!!v.filtro&&!tb;MO.rad.visible=!v.radiador;MO.radA.visible=!!v.radiador;
 for(const f of fluxo)f.im.visible=ic&&fluxoAr;
 IN.bancoE.visible=!v.concha;IN.bancoD.visible=!v.carona;IN.concha.visible=!!v.concha;IN.carona.visible=!!v.carona;IN.cinto.visible=!!(v.cinto&&v.concha);IN.volO.visible=!v.volante;IN.volante.visible=!!v.volante;if(v.volante)poeVolante(IN.volante,v.volTipo);IN.ext.visible=!!v.extintor;IN.ft.visible=!!v.ft;IN.bola.visible=!!v.manopla;IN.manO.visible=!v.manopla;MO.estepe.visible=!rx&&!v.filtro&&!tb;IN.relogios.visible=!!v.relogios;IN.relTurbo.visible=!!v.relTurbo;
 for(const k in DT)DT[k].visible=!!v.det?.[k];luz(v,escuro);poe(quer);return r.some(x=>x.status==='rejected')?(console.error(r),'erro'):true}
