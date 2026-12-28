// BMW E36 cupê de seis cilindros (325i e 328i) e tudo que se troca nele. Metros; -Z é a frente, -X é o lado do motorista.
import * as T from './lib/three.module.js';
import {S,std,box,ss,semReflexo} from './garagem.js';
import {junta,filtro,cx} from './motor.js';
import {motorM50,tampaB,M50} from './motores.js';
import {cano,luva,anel,ponteira,silencioso,turbo,bocas,frente} from './canos.js';
import {banco,bacia} from './cabine.js';import {poeVolante,volanteOriginal} from './volantes.js';
import {DS,ph,V3,cy,pinta,vidro,lente,plast,cromo,piano,textu,sombra,mesh,casca,tubo,curva,baixa,pega,espiral,suave,carbono,brilho,kelvin,molaM,hasteM,corpoAm,regM,rimM,porcaM,escM,ferro,placaNeutra,rodagem,forroRoda} from './base.js';
export const car=new T.Group(),corpo=new T.Group(),P={};car.add(corpo);S.add(car);
const PR=.316,CY=PR,ZR=[-.850,1.8715],EE=2.7215,HY=.927,HZ=-.20;let ALTO=0;
const {rodas,roda,pinca,discoTras,original}=rodagem({car,PR,CY,ZR,BIT:.708,W:.1125,RAIO:{16:.217,17:.230,18:.243},furos:5,df:.150,dt:.142});

// ---------- materiais ----------
const pintura=()=>ph({color:0xffffff,clearcoat:1,clearcoatRoughness:.03}),M={lata:pintura(),teto:pintura(),capo:pintura(),retro:pintura(),aero:pintura()};
const vl=vidro(.42),vt=vidro(.42),vd=vidro(.30),aluM=std(0xa3a7a9,.42,.8,DS),polido=std(0xc9cdd0,.18,.95,DS),bor=std(0x101011,.85,0,DS),leite=ph({color:0xa39c82,roughness:.45,transparent:true,opacity:.93}),azul=ph({color:0x14315f,roughness:.45,clearcoat:.4}),quenteM=std(0x4a382e,.75,.4,DS),vermM=ph({color:0xa31712,roughness:.45,clearcoat:.5}),cintoM=std(0x8f1210,.85,0,DS),alcaM=std(0x141416,.95,0,DS),fibraM=ph({color:0x0b0b0c,roughness:.42,clearcoat:.5}),lipM=ph({color:0x0a0a0b,roughness:.6,clearcoat:.3,clearcoatRoughness:.35}),
 couro=std(0x17181a,.72,0,DS),tecido=std(0x26282b,.95,0,DS),painM=std(0x1b1c1e,.78,0,DS),cinzaM=std(0x2c2e31,.7,.05,DS),farolM=std(0xb9bdc0,.16,.95,DS),fundoF=std(0x2a2c2f,.45,.3,DS),mascM=std(0x141517,.35,.4,DS),lentF=ph({ior:2.2,color:0xffffff,roughness:.03,transparent:true,opacity:.10,clearcoat:1,depthWrite:false,forceSinglePass:true}),lentT=ph({color:0x330406,roughness:.04,transparent:true,opacity:.10,clearcoat:1,depthWrite:false,forceSinglePass:true}),cano0=std(0x7a7772,.5,.7,DS);
const baixoM=std(0xffffff,.12,.3,DS),altoM=std(0xffffff,.12,.3,DS),setaM=std(0xffffff,.2,.2,DS),repM=std(0xffffff,.25,.1,DS),lanM=std(0xffffff,.16,0,DS),milhaM=std(0xffffff,.2,.2,DS);
for(const[m,c]of[[baixoM,0xffffff],[altoM,0xffffff],[milhaM,0xffffff],[setaM,0xff8a10],[repM,0xff8a10],[lanM,0xff2010]]){m.emissive=new T.Color(c);m.emissiveIntensity=0}
const MAT={lata:M.lata,mala:M.lata,pc_d:M.lata,pc_t:M.lata,saia_orig:M.lata,teto:M.teto,capo:M.capo,retro:M.retro,borracha:plast,friso_d:plast,saia_tras:plast,grade_inf:plast,capo_det:plast,caixa:escM,fundo:escM,escape_vao:escM,escape_furo:escM,escape_orig:std(0xb4b1ab,.28,.85,DS),grade:plast,grade_cromo:cromo,espelho:cromo,farol:farolM,farol_fundo:fundoF,farol_baixo:baixoM,farol_alto:altoM,farol_lente:lentF,seta:setaM,repetidor:repM,milha:milhaM,milha_lente:lentF,lanterna:lanM,lant_lente:lentT,lant_fundo:fundoF,vidro_tras:vt,vidro_lat:vl,vidro_diant:vd,interior:std(0x111214,.95,0,DS),banco_e:tecido,banco_d:tecido};

// ---------- montagem ----------
const dobra=new T.Group(),luzes=[],EX={},MO={},IN={},DT={};export{EX,MO,IN,DT};let carb,K,logoM;
const ray=new T.Raycaster(),bate=(o,d,ms)=>{ray.set(V3(...o),V3(...d));return ray.intersectObjects(ms,false)[0]},topo=(x,z,ms)=>{const h=bate([x,3,z],[0,-1,0],ms);return h&&h.point.y-corpo.position.y};
export async function monta(prog){const o=await baixa('bmw',prog);carb=carbono();
 for(const[k,m]of[['farol_baixo',baixoM],['farol_alto',altoM],['seta',setaM],['repetidor',repM],['milha',milhaM],['lanterna',lanM]]){m.map=m.emissiveMap=o[k].material.map;m.map.anisotropy=8}
 logoM=std(0xffffff,.25,.1,{map:o.logo.material.map,transparent:true,polygonOffset:true,polygonOffsetFactor:-2});
 // a roda do modelo entra sem o aro de fora, que é desenhado liso; a face recua para dentro do pneu
 const gr=k=>{const g=o[k].geometry;g.translate(-.44,0,0);g.scale(1,1.045,1.045);return g};original([{g:gr('roda_raio'),m:rimM},{g:gr('roda_porca'),m:porcaM},{g:gr('logo'),m:logoM}]);for(const k of['roda_raio','roda_porca','logo'])delete o[k];
 for(const k in o){const q=new T.Mesh(o[k].geometry,MAT[k]||plast);if(!MAT[k])console.warn('sem material',k);q.name=k;P[k]=q;corpo.add(q)}
 {const p=P.farol_fundo.geometry.attributes.position;for(let i=0;i<p.count;i++)p.setY(i,.629+(p.getY(i)-.629)*.86)}
 car.updateMatrixWorld(true);emblemas();
 dobra.position.set(0,HY,HZ);corpo.add(dobra);for(const k of['capo','capo_det']){const g=P[k].geometry;g.translate(0,-HY,-HZ);if(k==='capo'){const p=g.attributes.position,uv=new Float32Array(p.count*2);for(let i=0;i<p.count;i++){uv[i*2]=p.getX(i)*9;uv[i*2+1]=p.getZ(i)*9}g.setAttribute('uv',new T.BufferAttribute(uv,2))}dobra.add(P[k])}P.emb_d.position.y-=HY;P.emb_d.position.z-=HZ;dobra.add(P.emb_d);
 {const g=P.capo.geometry.clone(),n=g.attributes.normal,p=g.attributes.position;for(let i=0;i<p.count;i++)p.setXYZ(i,p.getX(i)*.975-n.getX(i)*.012,p.getY(i)-n.getY(i)*.014,p.getZ(i)*.985-.006);P.capo_forro=mesh(g,std(0x1a1b1d,.8,.05,DS),dobra);P.capo_forro.name='capo_forro'}
 P.vareta=mesh(new T.CylinderGeometry(.004,.004,1,8),aluM,corpo);
 suspensao();exterior();forroRoda(corpo,ZR,0.374,0.558,0.763);farois();cofre();dentro();detalhes();enxuga();sombra(car);const it=['interior','fundo','banco_e','banco_d'];for(const k of it)P[k].castShadow=false;
 semReflexo.push(MO.raiz,IN.raiz,...it.map(k=>P[k]),P.vidro_tras,P.vidro_lat,P.vidro_diant,P.farol_lente,P.capo_forro)}
function emblemas(){const f=(k,o,d,ms,r)=>{const h=bate(o,d,ms),g=mesh(new T.CircleGeometry(r,40),logoM,corpo),n=h.face.normal.clone();if(n.dot(V3(...d))>0)n.negate();g.position.copy(h.point).addScaledVector(n,.0025);g.lookAt(h.point.clone().addScaledVector(n,1));g.name='emblema_'+k;P[k]=g};f('emb_d',[0,3,-1.415],[0,-1,0],[P.capo],.041);f('emb_t',[0,.945,5],[0,0,-1],[P.mala],.039)}

// ---------- suspensão: McPherson na frente, braço puxado e dois braços de cambagem atrás; cardã e diferencial ----------
const sus=new T.Group(),molas=[];car.add(sus);const f2=(a,b,r,m,p=sus)=>tubo([a,a.map((x,i)=>(x+b[i])/2),b],r,m,p,6);
function suspensao(){const difM=DT.difM=std(0x3b3d40,.6,.4,DS);for(const s of[-1,1]){const g=new T.Group();g.position.set(s*.575,CY,ZR[0]);g.rotation.z=s*.05;sus.add(g);
  mesh(cy(.027,.029,.26),corpoAm,g,0,.13,0);mesh(cy(.066,.054,.012,32),corpoAm,g,0,.232,0);mesh(cy(.011,.011,.22,16),hasteM,g,0,.32,0);const an=mesh(cy(.038,.038,.03),regM,g,0,.215,0),top=new T.Group();g.add(top);mesh(cy(.066,.066,.012,32),corpoAm,top);
  molas.push({t:0,mo:mesh(new T.BufferGeometry(),molaM,g),top,anel:an,base:.240,alt:.205,r:.055,f:.0066,n:5});mesh(box(.07,.11,.04),ferro,g,s*.03,.04,0);
  tubo([[s*.65,.215,ZR[0]],[s*.45,.205,ZR[0]+.02],[s*.28,.215,ZR[0]+.05]],.018,ferro,sus,16);tubo([[s*.28,.215,ZR[0]+.05],[s*.36,.205,ZR[0]+.22],[s*.46,.215,ZR[0]+.34]],.016,ferro,sus,16);f2([s*.70,CY-.03,ZR[0]-.11],[s*.22,CY-.05,ZR[0]-.12],.011,ferro);
  const z=ZR[1];tubo([[s*.64,CY,z+.02],[s*.62,CY-.02,z-.20],[s*.58,CY+.01,z-.46]],.026,ferro,sus,22);mesh(box(.05,.22,.08),ferro,sus,s*.635,CY,z);f2([s*.63,CY-.09,z+.01],[s*.20,CY-.075,z+.03],.017,ferro);f2([s*.62,CY+.10,z+.01],[s*.26,CY+.09,z+.02],.014,ferro);
  tubo([[s*.09,CY-.01,z],[s*.35,CY-.005,z],[s*.62,CY,z]],.013,hasteM,sus,8);for(const x of[.15,.56])mesh(cy(.030,.030,.07,20),bor,sus,s*x,CY-.005,z,[0,0,Math.PI/2]);
  // mola e amortecedor separados
  const a=new T.Group();a.position.set(s*.44,CY-.07,z+.02);sus.add(a);const an2=mesh(cy(.050,.054,.018,30),regM,a,0,-.006,0),tp=mesh(cy(.056,.056,.012,32),corpoAm,a);mesh(cy(.054,.054,.010,30),ferro,a,0,.002,0);molas.push({t:1,mo:mesh(new T.BufferGeometry(),molaM,a),top:tp,anel:an2,base:.010,alt:.225,r:.048,f:.0066,n:5});
  const b=new T.Group();b.position.set(s*.60,CY-.06,z+.12);b.rotation.set(-.12,0,s*.10);sus.add(b);mesh(cy(.024,.026,.26),corpoAm,b,0,.12,0);mesh(cy(.0095,.0095,.22,14),hasteM,b,0,.34,0);mesh(cy(.034,.034,.02,24),bor,b,0,.455,0)}
 mesh(box(.60,.045,.12),ferro,sus,0,.215,ZR[0]+.06);tubo([[-.46,CY+.05,ZR[1]-.20],[-.30,CY+.02,ZR[1]-.13],[.30,CY+.02,ZR[1]-.13],[.46,CY+.05,ZR[1]-.20]],.028,ferro,sus,20);
 // cardã com cruzeta no meio e diferencial aletado
 tubo([[-.035,.305,-.14],[-.02,.300,.65]],.030,ferro,sus,6);tubo([[-.02,.300,.68],[0,CY-.005,ZR[1]-.20]],.030,ferro,sus,6);mesh(cy(.045,.045,.05,24),bor,sus,-.02,.300,.665,[Math.PI/2,0,0]);
 {const d=DT.dif=new T.Group();sus.add(d);const z=ZR[1];const e=mesh(new T.SphereGeometry(.098,30,22),difM,d,0,CY-.005,z);e.scale.set(1,1.02,1.12);mesh(cy(.045,.060,.10,26),difM,d,0,CY-.005,z-.13,[Math.PI/2,0,0]);for(let i=0;i<7;i++)mesh(box(.008,.13,.035),difM,d,-.06+i*.02,CY-.005,z+.105);mesh(cy(.055,.055,.24,26),difM,d,0,CY-.005,z,[0,0,Math.PI/2])}
 // dois canos do motor até o silencioso atravessado
 const o=P.escOrigC=new T.Group();sus.add(o);for(const s of[-1,1]){cano([[.0875+s*.0325,.195,-.56],[.0875+s*.0325,.190,1.30],[.0875+s*.05,.22,1.62],[.0875+s*.05,.245,2.18]],.025,cano0,o,{raio:.12})}{const m=silencioso(o,[.0875,.195,.55],.075,.42,cano0,1.5)}}
let chM='';
export function altura(hf,ht,tipo='orig',corMola){const a=Math.atan((ht-hf)/1000/EE);corpo.rotation.x=a;corpo.position.y=ALTO-hf/1000+ZR[0]*Math.sin(a);molaM.color.set(corMola||'#1b1c1e');const ch=[hf,ht,tipo].join();if(ch===chM)return;chM=ch;
 for(const m of molas){const alt=Math.max(.10,m.alt+ALTO-(m.t?ht:hf)/1000);m.mo.geometry.dispose();m.mo.geometry=tipo==='ar'?new T.LatheGeometry([[.7,0],[1.15,.12],[1.2,.36],[.98,.5],[1.2,.64],[1.15,.88],[.7,1]].map(([x,y])=>new T.Vector2(m.r*x,alt*y)),32):espiral(m.r,alt,tipo==='orig'?m.n:m.n-1,m.f);m.mo.position.y=m.base;m.top.position.y=m.base+alt+.008;m.anel.visible=tipo==='rosca'}}
let girar=0,kitA=false;export const esterca=v=>{girar=v;vira()};export const grau=()=>Math.round(girar*(kitA?60:40));const vira=()=>{for(const w of rodas)if(!w.t)w.g.rotation.y=grau()*Math.PI/180;IN.gira?.(girar)};
const fant=ph({color:0xa9bcc6,roughness:.15,transparent:true,opacity:.085,depthWrite:false,clearcoat:1}),some=/^(interior|fundo|banco|borracha|friso|caixa|grade|emblema|espelho|milha|farol|lant|seta|repetidor|escape|capo_|saia_tras)/;let rx=false,quer=false;
function poe(on){if(on===rx)return;rx=on;corpo.traverse(m=>{if(!m.isMesh||m.userData.fica)return;if(on){m.userData.x=[m.material,m.visible,m.castShadow];if(some.test(m.name)||m.userData.motor||m.isInstancedMesh)m.visible=false;else m.material=fant;m.castShadow=false}else if(m.userData.x){[m.material,m.visible,m.castShadow]=m.userData.x;delete m.userData.x}})}
export const raioX=on=>{quer=on;poe(on)};

// ---------- exterior ----------
// borda de baixo de uma chapa de poucos pontos: corta os triângulos em cada x. lado -1: frente
const corte=(m,lado,xm,zm,n=36)=>{const p=m.geometry.attributes.position,I=m.geometry.index.array,L=[];for(let i=0;i<=n;i++){const x=-xm+2*xm*i/n+1e-4,Q=[];for(let t=0;t<I.length;t+=3)for(let e=0;e<3;e++){const a=I[t+e],b=I[t+(e+1)%3],xa=p.getX(a),xb=p.getX(b);if((xa-x)*(xb-x)>0||xa===xb)continue;const u=(x-xa)/(xb-xa),z=p.getZ(a)+(p.getZ(b)-p.getZ(a))*u;if(lado*z>zm)Q.push([p.getY(a)+(p.getY(b)-p.getY(a))*u,lado*z])}const y=Math.min(...Q.map(q=>q[0]));L.push([x,y,lado*Math.max(...Q.filter(q=>q[0]<y+.035).map(q=>q[1]))])}return L};
const ledF=new T.MeshBasicMaterial({color:0x2a0404});
// aerofólio na borda da tampa: pontas apoiadas e lâmina no meio
function lamina(alt,xm,corda,m,led,sobe=.5){const g=new T.Group(),S=[],N=44;for(let i=0;i<=N;i++){const u=-1+2*i/N,x=u*xm,d=t=>topo(Math.min(Math.abs(x),.60)*Math.sign(x||1),t,[P.mala])??.99,zt=2.750-.045*u*u,zf=zt-corda,k=1-ss(sobe,1,Math.abs(u)),yb=Math.max(d(2.60),d(Math.min(2.66,zt-.05)))+.003,y=yb+alt*k,e=.010+.012*k;S.push([[x,y+e*.2,zf],[x,y+e+.004,zf+corda*.35],[x,y+e+.012*k+.004,zt-.012],[x,y+e+.010*k,zt],[x,y+e*.3,zt-.004],[x,y-.004*k-.002,zf+corda*.4]])}
 mesh(casca(S),m,g);if(led)mesh(box(.30,.009,.006),ledF,g,0,S[N/2][4][1],2.752);corpo.add(g);return g}
function exterior(){car.updateMatrixWorld(true);
 EX.m3=lamina(.052,.60,.135,M.aero,true,.70);EX.duck=(()=>{const g=new T.Group(),S=[];for(let i=0;i<=40;i++){const u=-1+i/20,x=u*.615,d=topo(Math.min(.60,Math.abs(x)),2.60,[P.mala])??.99,zt=2.765-.06*u*u,k=1-.45*u*u;S.push([[x,d+.002,2.585],[x,d+.020*k,2.67],[x,d+.050*k,zt-.004],[x,d+.052*k,zt+.004],[x,d+.044*k,zt+.004],[x,d-.012,zt-.030]])}mesh(casca(S),M.aero,g);corpo.add(g);return g})();
 {const L=suave(corte(P.pc_d,-1,.77,1.0)),f=(d,h,m)=>mesh(casca(L.map(([x,y,z])=>{const k=Math.max(.02,1-(Math.abs(x)/.77)**6);return[[x,y+.05,z+.03],[x,y+.030,z-.005*k],[x,y+.004,z-.004-(.004+d*.35)*k],[x,y-h*k,z-.004-(.006+d)*k],[x,y-(h+.012)*k,z-d*k],[x,y-h*.4*k,z+.08]]})),m,corpo);EX.lip=f(.032,.020,lipM);EX.lipM=f(.060,.036,M.aero)}
 {const L=suave(corte(P.saia_tras,1,.55,2.2)),g=EX.difusor=new T.Group();const D=L.filter(l=>Math.abs(l[0])<.47);mesh(casca(D.map(([x,y,z])=>{const k=Math.max(.15,1-(Math.abs(x)/.47)**8);return[[x,y+.05,z-.004],[x,y+.035,z+.010],[x,y-.035*k,z+.012*k],[x,y-.045*k,z],[x,y-.030*k,z-.16],[x,y+.04,z-.16]]})),lipM,g);for(const x of[-.30,-.15,0,.15,.30]){const q=D.reduce((a,b)=>Math.abs(b[0]-x)<Math.abs(a[0]-x)?b:a);mesh(box(.007,.060,.17),lipM,g,x,q[1]-.040,q[2]-.075)}corpo.add(g)}
 {const g=EX.saia=new T.Group();for(const s of[-1,1]){const S=[];for(let i=0;i<=28;i++){const u=i/28,z=-.47+u*1.95,k=Math.min(1,Math.min(u,1-u)*8+.12);S.push([[s*.842,.300,z],[s*(.852+.004*k),.288,z],[s*(.852+.030*k),.225,z],[s*(.850+.034*k),.180,z],[s*(.840+.026*k),.160,z],[s*.79,.168,z]])}mesh(casca(S),M.aero,g)}corpo.add(g)}
 // escapes: as bocas do modelo ficam em x=±0,553, y=0,278 e z=2,61; os recortes do para-choque são os mesmos
 {const inox=std(0xc9cdd0,.20,.95,DS),x=.553,y=.264,o=P.escOrigB=new T.Group();corpo.add(o);const caixa=(g,m,r,len)=>{const s=silencioso(g,[0,.262,2.26],r,len,m,1);s.rotation.y=Math.PI/2;s.scale.set(1.35,.92,1);for(const q of[-1,1])cano([[q*(len/2-.01),.262,2.26],[q*(x),.262,2.26],[q*x,y,2.40],[q*x,y,2.50]],.027,m,g,{raio:.05})};caixa(o,cano0,.085,.80);
  EX.esc=[1,2,3].map(i=>{const g=new T.Group();corpo.add(g);for(const s of[-1,1]){const t=new T.Group();g.add(t);t.position.set(s*x,y,2.475);ponteira(i===1?.040:i===2?.046:.050,.185,i===3?ph({color:0x9aa2c4,metalness:1,roughness:.16}):polido,t,escM);if(i>1)anel(g,[s*x,y,2.488],[0,0,1],.040)}caixa(g,i===1?cano0:inox,i===3?.078:.082,i===3?.62:.76);return g});
  EX.linha=new T.Group();sus.add(EX.linha);cano([[.12,.195,-.56],[.0875,.185,-.20],[.0875,.185,1.30],[.02,.23,1.66],[0,.255,2.18]],.036,inox,EX.linha,{raio:.14});cano([[.055,.195,-.56],[.0875,.185,-.24],[.0875,.185,-.10]],.030,inox,EX.linha,{raio:.08});silencioso(EX.linha,[.0875,.190,.55],.060,.34,inox,1.3)}
 {const m=placaNeutra();P.placaD=mesh(box(.40,.13,.004),m,corpo,0,.418,-1.586,[.05,Math.PI,0]);const h=bate([0,.80,5],[0,0,-1],[P.mala]);P.placaT=mesh(box(.40,.13,.004),m.clone(),corpo,0,.785,(h?.point.z??2.73)+.008);P.placaT.material.emissiveMap=m.map}}
async function asa(){const o=await pega('asa');if(EX.asa)return;const g=EX.asa=new T.Group();g.position.set(0,1.00,2.56);g.rotation.y=Math.PI;mesh(o.asa.geometry,piano,g).scale.setScalar(1.22);const p=mesh(o.pe.geometry,plast,g);p.scale.setScalar(1.22);o.pe.geometry.computeBoundingBox();g.position.y-=o.pe.geometry.boundingBox.min.y*.27;corpo.add(g);sombra(g)}

// ---------- luzes ----------
const LZ={halo:{},drl:new T.MeshBasicMaterial()};
const halo=(k,x,y,z,s)=>{const m=new T.Sprite(new T.SpriteMaterial({map:brilho,blending:T.AdditiveBlending,depthWrite:false,depthTest:false,transparent:true}));m.userData.n=V3(Math.sign(x)*.30,.08,z<0?-1:1).normalize();m.position.set(x,y,z);m.scale.setScalar(s);corpo.add(m);(LZ.halo[k]??=[]).push(m)};
function farois(){LZ.anel=new T.Group();corpo.add(LZ.anel);for(const s of[-1,1]){
  halo('baixo',s*.557,.628,-1.42,.70);halo('alto',s*.413,.628,-1.46,.54);halo('milha',s*.60,.290,-1.52,.26);halo('lanterna',s*.62,.80,2.70,.36);halo('freio',s*.62,.80,2.72,.60);halo('seta',s*.72,.63,-1.36,.40);halo('seta',s*.68,.72,2.70,.36);
  for(const[x,z]of[[.557,-1.358],[.413,-1.411]])mesh(new T.TorusGeometry(.058,.0050,10,48),LZ.drl,LZ.anel,s*x,.629,z);
  const l=new T.SpotLight(0xffffff,0,11,.52,.75,1.4);l.position.set(s*.56,.63,-1.60);l.target.position.set(s*.70,-.02,-5.0);corpo.add(l,l.target);luzes.push(l)}
 LZ.tr=new T.PointLight(0xff2010,0,3.2,1.8);LZ.tr.position.set(0,.60,3.45);corpo.add(LZ.tr)}
const dv=V3(),pv=V3();export function olha(cam){for(const k in LZ.halo)for(const h of LZ.halo[k])if(h.visible){h.getWorldPosition(pv);dv.copy(cam.position).sub(pv).normalize();h.material.opacity=ss(.05,.55,dv.dot(h.userData.n))}}
let lv=null,pOn=null;const pisca=0,laranja=new T.Color(0xff9a30),branco=new T.Color(0xffffff);
export function luz(v,escuro){lv={v,escuro};const m=v.modo||0,on=m>0,al=m===2,fr=m===4,c=new T.Color(...(kelvin[v.temp]||kelvin.quente));P.farol.material=v.mascara?mascM:farolM;P.farol_fundo.material=v.mascara?escM:fundoF;setaM.color.copy(v.setaLaranja?laranja:branco);
 lanM.color.set(v.lantTipo==='fume'?0x4a4040:v.lantTipo==='led'?0xff8a8a:0xffffff);LZ.anel.visible=!!v.anel;LZ.drl.color.setRGB(2.6,2.8,3.1).multiplyScalar(on?1.2:.35);
 for(const[q,l]of[[baixoM,on],[altoM,al],[milhaM,on]]){q.emissive.copy(c);q.emissiveIntensity=l?(q===milhaM?3:6):0}for(const l of luzes){l.color.copy(c);l.intensity=on?(escuro?70:30)*(al?1.7:1):0;l.target.position.y=al?.5:-.02}
 const fu=v.lantTipo==='fume';lanM.emissiveIntensity=!on?0:(fr?3.2:.9)*(fu?.5:1);ledF.color.setRGB(fr?6:.16,fr?.3:.02,fr?.15:.02);LZ.tr.intensity=!on?0:(fr?3.4:.9)*(fu?.5:1);const q=P.placaT.material;q.emissive.set(0xffc98a);q.emissiveIntensity=on?.3:0;if(IN.mostr)IN.mostr.emissiveIntensity=on?1.3:.30;
 const V=new T.Color(1,.06,.03),K={baixo:[on,c,escuro?1.5:.8],alto:[al,c,1.2],milha:[on,c,.45],lanterna:[on,V,fu?.14:.32],freio:[fr,V,fu?.35:.7],seta:[false,V,0]};for(const k in K)for(const h of LZ.halo[k]){h.visible=!!K[k][0];h.material.color.copy(K[k][1]).multiplyScalar(K[k][2])}pOn=null;setas(m===3)}
function setas(on){if(on===pOn)return;pOn=on;setaM.emissiveIntensity=repM.emissiveIntensity=on?3:0;const A=new T.Color(1,.42,.03);for(const h of LZ.halo.seta){h.visible=on;h.material.color.copy(A).multiplyScalar(.85)}}

// ---------- cofre ----------
const fluxo=[];let abre=0,alvo=0;const TB={flange:M50.flange,giro:Math.PI/2,esc:.155,saida:180};
function cofre(){const Rz=MO.raiz=new T.Group();corpo.add(Rz);for(const k of['fixo','caixa','intake','turbina','ligas','press','rad','radA','oleo'])Rz.add(MO[k]=new T.Group());corpo.add(MO.ic=new T.Group());K=MO.k=motorM50();Rz.add(K.raiz);const f=MO.fixo,[bx,by,bz]=M50.borboleta;
 // lataria do cofre na cor do carro: laterais, torres, parede de fogo e travessa
 for(const s of[-1,1]){const S=[];for(let i=0;i<=14;i++){const z=-1.33+i*.066,y=(topo(s*.60,z,[P.capo])??.80)-.040;S.push([[s*.672,y-.020,z],[s*.625,y-.022,z],[s*.605,y-.045,z],[s*.590,y-.16,z],[s*.560,.45,z],[s*.50,.36,z],[s*.49,.34,z],[s*.68,.34,z]])}mesh(casca(S),M.lata,f);
  mesh(cy(.092,.118,.17,40),M.lata,f,s*.560,.692,ZR[0]);mesh(cy(.055,.055,.010,32),bor,f,s*.560,.782,ZR[0]);mesh(cy(.012,.012,.022,12),aluM,f,s*.560,.792,ZR[0]);for(let i=0;i<3;i++){const a=i*2.094+.5;mesh(cy(.0065,.0065,.012,6),polido,f,s*.560+Math.cos(a)*.073,.782,ZR[0]+Math.sin(a)*.073)}mesh(box(.07,.09,.70),escM,f,s*.46,.30,-.86)}
 mesh(cx(1.20,.012,.12,.02),M.lata,f,0,.835,-.415);mesh(box(1.20,.50,.012),M.lata,f,0,.585,-.425);mesh(box(1.00,.22,.010),std(0x141517,.98,0,DS),f,.02,.70,-.433);mesh(box(.60,.028,.05),M.lata,f,0,.668,-1.415);for(const s of[-1,1]){const S=[];for(let i=0;i<=10;i++){const x=s*(.24+i*.044),za=-1.465+.10*Math.pow(i/10,2.2),y1=(topo(x,za+.13,[P.capo])??.70)-.014,y0=Math.min(y1,(topo(x,za+.045,[P.capo])??y1-.02)-.022);S.push([[x,y0-.014,za],[x,y0,za+.012],[x,y1,za+.13],[x,y1-.05,za+.14]])}mesh(casca(S,false),M.lata,f)}mesh(box(.54,.23,.010),escM,f,0,.570,-1.462);
 const rad=(g,m1,m2,esp)=>{mesh(box(.54,.36,esp),m2,g,0,.465,-1.415);for(const s of[-1,1])mesh(cx(.040,.40,esp+.02,.012),m1,g,s*.290,.465,-1.415);const n=44,a=new T.InstancedMesh(box(.0022,.36,esp+.004),m1,n),q=new T.Matrix4();for(let i=0;i<n;i++){q.setPosition(-.265+i*.01235,.465,-1.415);a.setMatrixAt(i,q)}g.add(a);mesh(cy(.026,.026,.018,12),polido,g,-.290,.674,-1.415)};rad(MO.rad,plast,std(0x3a3d40,.6,.5,DS),.032);rad(MO.radA,polido,std(0x73787b,.5,.7,DS),.044);
 // mangueiras do radiador, cinta do cárter e expansão
 tubo([[.290,.62,-1.395],[.270,.655,-1.34],[.18,.665,-1.29],[.09,.655,-1.262]],.018,bor,f,30);tubo([[-.290,.33,-1.395],[-.26,.32,-1.34],[-.14,.40,-1.30],[-.06,.44,-1.27]],.018,bor,f,30);
 mesh(cx(.10,.17,.17,.025),leite,f,.475,.605,-1.235);mesh(cy(.024,.024,.020,18),plast,f,.475,.700,-1.235);
 mesh(cy(.110,.110,.055,40),escM,f,-.350,.690,-.475,[Math.PI/2,0,0]);mesh(cy(.090,.110,.02,40),escM,f,-.350,.690,-.513,[Math.PI/2,0,0]);mesh(cy(.018,.018,.10,20),aluM,f,-.350,.690,-.57,[Math.PI/2,0,0]);mesh(cx(.055,.050,.095,.012),leite,f,-.350,.738,-.565);mesh(cy(.023,.023,.016,20),plast,f,-.350,.771,-.565);
 mesh(cx(.105,.060,.20,.014),plast,f,-.520,.765,-.575);mesh(cx(.095,.010,.19,.012),escM,f,-.520,.800,-.575);mesh(cx(.08,.09,.11,.01),aluM,f,.50,.60,-.60);for(let i=0;i<4;i++)tubo([[.48+i*.012,.645,-.60],[.47+i*.012,.70,-.55],[.30,.72-.008*i,-.445],[-.30,.72-.008*i,-.445],[-.345,.695,-.55]],.0035,aluM,f,40);
 tubo([[-.52,.79,-.66],[-.46,.77,-.72],[-.30,.755,-.66],[-.12,.77,-.60],[.02,.765,-.625]],.012,std(0x17181a,.9,0,DS),f,40);
 {const p=[[-.52,.55,-.98],[.50,.52,-1.02]];for(const[x,y,z]of p)mesh(cy(.035,.035,.06,24),plast,f,x,y,z)}
 // caixa de ar, medidor e tubo sanfonado até a borboleta
 {const a=MO.caixa;mesh(cx(.170,.10,.245,.02),plast,a,-.470,.575,-1.215);mesh(cx(.164,.050,.238,.02,.010),std(0x1b1c1e,.75,0,DS),a,-.470,.648,-1.215);for(const z of[-1.30,-1.13])mesh(box(.014,.032,.012),aluM,a,-.384,.632,z);mesh(cy(.036,.036,.055,30),aluM,a,-.368,by,-1.300,[0,0,Math.PI/2]);
  cano([[bx,by,bz-.004],[bx,by,-1.300],[-.345,by,-1.300]],.037,bor,a,{raio:.045});for(let i=0;i<4;i++)mesh(new T.TorusGeometry(.0385,.0036,8,28),bor,a,bx,by,-1.236-i*.012);anel(a,[bx,by,bz-.008],[0,0,1],.0395)}
 {const a=MO.intake,F=[-.440,by,-1.205];cano([[bx,by,bz],[bx,by,-1.315],[F[0],by,-1.315],F],.0355,polido,a,{raio:.062});luva(a,[bx,by,bz-.012],[0,0,1],.036,.046,ph({color:0x15356e,roughness:.5}));const c=filtro();c.position.set(F[0],F[1],F[2]+.036);a.add(c);anel(a,[F[0],F[1],F[2]-.004],[0,0,1],.0375)}
 {const ic=MO.ic,al=std(0xb4b8ba,.3,.85,DS),z=-1.466;mesh(box(.48,.165,.050),std(0x6d7173,.5,.7,DS),ic,0,.330,z);const n=32,a=new T.InstancedMesh(box(.47,.0022,.055),al,n),q=new T.Matrix4();for(let i=0;i<n;i++){q.setPosition(0,.253+i*.00498,z);a.setMatrixAt(i,q)}ic.add(a);for(const s of[-1,1])mesh(cx(.05,.172,.058,.012),al,ic,s*.262,.330,z)}
 const lig=(g,pts,raio=.06)=>{const r=.0265,c=cano(pts,r,azul,g,{raio});for(const u of[0,1]){const p=c.getPointAt(u),d=c.getTangentAt(u),k=u?-.012:.012;luva(g,[p.x+d.x*k,p.y+d.y*k,p.z+d.z*k],[d.x,d.y,d.z],r)}return c},b=bocas(TB),[x0,,z0]=b.saida.p,bo=[bx,by,bz];
 const quente=lig(MO.ligas,[b.saida.p,[x0,.262,z0],[x0,.262,-1.26],[.262,.262,-1.35],[.262,.262,-1.439]]),fria=lig(MO.ligas,[[-.262,.262,-1.439],[-.262,.262,-1.335],[-.445,.262,-1.318],[-.445,by,-1.318],[bx,by,-1.318],bo],.055);
 lig(MO.press,[b.saida.p,[x0,.212,z0],[x0,.212,-1.262],[-.435,.212,-1.262],[-.435,by,-1.318],[bx,by,-1.318],bo],.055);
 cano([b.escape.p,frente(b.escape,.07),[b.escape.p[0]-.02,.26,b.escape.p[2]+.11],[.12,.195,-.52]],.032,quenteM,MO.turbina,{raio:.06});luva(MO.turbina,frente(b.escape,.006),b.escape.d,.033,.020,quenteM);
 {const g=MO.oleo;mesh(box(.30,.07,.035),std(0x2a2c2e,.5,.5,DS),g,0,.305,-1.500);for(let i=0;i<8;i++)mesh(box(.29,.003,.038),polido,g,0,.275+i*.0085,-1.500);for(const s of[-1,1])cano([[s*.14,.335,-1.485],[s*.14,.36,-1.45],[s*.33,.36,-1.40],[s*.33,.40,-1.18],[-.195+s*.03,.44,-1.09]],.009,bor,g,{raio:.03})}
 for(const k of['ligas','intake','press','fixo','caixa','oleo','rad','radA'])junta(MO[k]);for(const k in MO)if(MO[k]?.isObject3D)MO[k].traverse(m=>m.userData.motor=1);
 const cam=(pts,cor)=>{const N=9,im=new T.InstancedMesh(new T.SphereGeometry(.0085,12,8),new T.MeshBasicMaterial({color:new T.Color(cor).multiplyScalar(1.6),depthTest:false,transparent:true,opacity:.95}),N);im.renderOrder=6;im.userData.motor=1;im.frustumCulled=false;Rz.add(im);im.visible=false;fluxo.push({c:pts.getPoint?pts:curva(pts),im,N})};cam([frente(b.entrada,.17),frente(b.entrada,.08),b.entrada.p],'#7fd0ff');cam(quente,'#ff7a3c');cam([[.24,.33,-1.50],[0,.33,-1.505],[-.24,.33,-1.50]],'#ffd27a');cam(fria,'#7fd0ff')}
async function turbina(){const o=await pega('turbo');if(MO.tu)return;MO.tu=turbo(o,filtro,MO.turbina,TB);sombra(MO.turbina)}

// ---------- interior: o modelo só traz a casca e os bancos ----------
const tela=(w,h,f,e=.3)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return new T.MeshStandardMaterial({map:t,roughness:.4,emissive:0xffffff,emissiveMap:t,emissiveIntensity:e})};
const dial=(x,cx0,cy0,r,n,passo,ini,p)=>{x.strokeStyle='#eceae4';x.fillStyle='#eceae4';x.font=`600 ${r*.20|0}px "Barlow Condensed",sans-serif`;x.textAlign='center';x.textBaseline='middle';for(let i=0;i<=n*2;i++){const a=2.36+i*4.71/(n*2),g=i%2;x.lineWidth=g?2:4;x.beginPath();x.moveTo(cx0+Math.cos(a)*r,cy0+Math.sin(a)*r);x.lineTo(cx0+Math.cos(a)*r*(g?.92:.86),cy0+Math.sin(a)*r*(g?.92:.86));x.stroke();if(!g)x.fillText(String(ini+i/2*passo),cx0+Math.cos(a)*r*.70,cy0+Math.sin(a)*r*.70)}const a=2.36+p*4.71;x.strokeStyle='#e8481c';x.lineWidth=5;x.beginPath();x.moveTo(cx0,cy0);x.lineTo(cx0+Math.cos(a)*r*.84,cy0+Math.sin(a)*r*.84);x.stroke();x.fillStyle='#1a1a1b';x.beginPath();x.arc(cx0,cy0,r*.13,0,7);x.fill()};
function dentro(){const G=IN.raiz=new T.Group();corpo.add(G);const X=-.357,f=IN.painel=new T.Group();G.add(f);
 // painel: perfil único de porta a porta, com capuz sobre os relógios
 {const S=[],pf=[[.905,-.36],[.950,-.255],[.945,-.165],[.915,-.120],[.850,-.108],[.760,-.120],[.660,-.150],[.560,-.200],[.540,-.36]];for(let i=0;i<=30;i++){const x=-.690+i*.046,k=Math.abs(x)/.69,q=.035*k**4;S.push(pf.map(([y,z])=>[x,y-q*.5,z+q]))}mesh(casca(S),painM,f)}
 {const S=[];for(let i=0;i<=16;i++){const u=-1+i/8,x=X+u*.185,h=.052*Math.pow(1-Math.abs(u)**3,.5)+.004;S.push([[x,.935,-.27],[x,.945+h,-.20],[x,.940+h,-.075],[x,.932+h,-.075],[x,.930+h*.7,-.12],[x,.920,-.16]])}mesh(casca(S),painM,f)}
 IN.mostr=tela(768,256,x=>{x.fillStyle='#08090a';x.fillRect(0,0,768,256);dial(x,250,128,112,6,40,0,.0);dial(x,500,128,112,7,1,0,.12);dial(x,82,150,66,2,'',' ',.7);dial(x,682,150,66,2,'',' ',.45);x.fillStyle='#e8481c';x.font='600 20px "Barlow Condensed",sans-serif';x.fillText('km/h',250,190);x.fillText('rpm x1000',500,190)});
 {const g=new T.Group();g.position.set(X,.905,-.105);g.rotation.x=-.30;f.add(g);mesh(new T.PlaneGeometry(.330,.110),IN.mostr,g);mesh(cx(.350,.012,.125,.02,.003),piano,g,0,0,-.010,[Math.PI/2,0,0])}
 // console virado para o motorista: saídas de ar, rádio, ar-condicionado
 {const g=IN.console=new T.Group();g.position.set(.015,.785,-.098);g.rotation.set(-.12,-.26,0,'YXZ');f.add(g);mesh(cx(.215,.030,.280,.018),painM,g,0,0,-.018,[Math.PI/2,0,0]);
  for(const s of[-1,1]){mesh(box(.088,.050,.008),escM,g,s*.050,.100,.002);for(let i=0;i<5;i++)mesh(box(.084,.003,.012),plast,g,s*.050,.082+i*.009,.004)}
  mesh(box(.180,.050,.010),piano,g,0,.034,.002);const r=tela(360,96,x=>{x.fillStyle='#0a0a0b';x.fillRect(0,0,360,96);x.fillStyle='#e8751c';x.font='600 40px "Barlow Condensed",sans-serif';x.fillText('FM  98.7',120,44);x.fillStyle='#333';for(let i=0;i<8;i++)x.fillRect(14+i*42,66,32,18)},.6);mesh(new T.PlaneGeometry(.172,.044),r,g,0,.034,.0085);
  for(let i=0;i<3;i++){mesh(cy(.021,.022,.018,28),plast,g,-.062+i*.062,-.045,.008,[Math.PI/2,0,0]);mesh(box(.003,.016,.004),polido,g,-.062+i*.062,-.040,.018)}for(let i=0;i<6;i++)mesh(box(.024,.014,.006),plast,g,-.070+i*.028,-.095,.003)}
 for(const s of[-1,1]){mesh(box(.095,.050,.010),escM,f,s*.590,.880,-.095,[-.25,0,0]);for(let i=0;i<5;i++)mesh(box(.090,.003,.012),plast,f,s*.590,.862+i*.009,-.094,[-.25,0,0])}
 mesh(box(.32,.004,.010),escM,f,.40,.835,-.104);mesh(cx(.33,.020,.13,.02,.006),painM,f,.40,.765,-.112,[Math.PI/2-.15,0,0]);
 // túnel, freio de mão, porta-objetos e apoio
 mesh(cx(.200,.26,1.25,.04,.014),painM,f,0,.345,.46);mesh(cx(.150,.05,.30,.02,.010),painM,f,0,.500,.66);{const g=new T.Group();g.position.set(.045,.480,.42);g.rotation.x=.18;f.add(g);mesh(cy(.012,.015,.20,16),couro,g,0,.035,-.03,[Math.PI/2,0,0]);mesh(cy(.008,.008,.012,12),plast,g,0,.035,-.136,[Math.PI/2,0,0])}
 // portas, banco de trás e tapetes
 for(const s of[-1,1]){const d=mesh(cx(1.02,.012,.36,.05,.005),painM,f,s*.690,.690,.34,[0,0,Math.PI/2]);d.rotation.set(Math.PI/2,0,Math.PI/2,'YXZ');mesh(box(.010,.17,.60),tecido,f,s*.680,.760,.36);mesh(cx(.060,.045,.52,.018),painM,f,s*.655,.660,.36);mesh(box(.012,.020,.085),cromo,f,s*.672,.800,.02);mesh(cy(.070,.070,.010,36),escM,f,s*.683,.520,-.02,[0,0,Math.PI/2])}
 {const g=IN.tras=new T.Group();f.add(g);mesh(cx(1.16,.15,.46,.06,.025),tecido,g,0,.420,1.44);for(const s of[-1,1]){mesh(cx(.54,.14,.54,.06,.025),tecido,g,s*.285,.690,1.735,[Math.PI/2-.35,0,0]);mesh(cx(.24,.05,.14,.03,.015),tecido,g,s*.30,.975,1.84,[Math.PI/2-.35,0,0])}}
 mesh(box(1.22,.62,.010),MAT.interior,f,0,.54,-.365);
 bacia(f);for(const s of[-1,1])mesh(cx(.42,.012,.50,.03,.003),textu,f,s*.36,.236,.05);{for(const[x,w]of[[-.47,.045],[-.37,.06],[-.26,.045]])mesh(box(w,.065,.012),bor,f,x,.375,-.20,[-.4,0,0])}
 // volante original com airbag, e o esportivo
 const vol=(m)=>{const g=new T.Group(),e=new T.Group();g.position.set(X,.810,.030);g.rotation.x=1.12;g.add(e);G.add(g);mesh(cy(.024,.036,.15,24),plast,g,0,-.09,0);m(e);g.userData.e=e;return g};
 IN.volO=vol(g=>volanteOriginal(g,'quatro',{logo:(r=>(g,y)=>mesh(new T.CircleGeometry(r,40),logoM,g,0,y+.0010,0,[-Math.PI/2,0,0]))(.021)}));
 IN.volante=vol(()=>{});IN.gira=v=>{for(const q of[IN.volO,IN.volante])q.userData.e.rotation.y=v*3};
 // bancos concha e cinto
 const bc=x=>{const g=banco(carb,x);g.position.set(x,-.015,.270);return g};G.add(IN.concha=bc(X),IN.carona=bc(-X));IN.cinto=new T.Group();IN.cinto.position.set(0,-.015,.270);G.add(IN.cinto);const fita=(pts,x)=>mesh(casca(pts.map(([dx,y,z])=>[[x+dx-.024,y,z],[x+dx+.024,y,z],[x+dx+.024,y+.003,z+.003],[x+dx-.024,y+.003,z+.003]])),cintoM,IN.cinto);
 for(const s of[-1,1]){fita([[s*.10,.95,.80],[s*.09,.955,.62],[s*.08,.90,.545],[s*.065,.74,.505],[s*.045,.60,.455],[s*.02,.535,.38]],X);fita([[s*.24,.40,.44],[s*.20,.52,.40],[s*.10,.535,.37],[0,.535,.36]],X)}mesh(cy(.032,.032,.018,24),polido,IN.cinto,X,.54,.365,[.3,0,0]);
 {const g=IN.ext=new T.Group();G.add(g);mesh(cy(.055,.055,.30,28),vermM,g,.36,.31,.06,[0,0,Math.PI/2]);mesh(cy(.02,.05,.04,20),cromo,g,.19,.31,.06,[0,0,Math.PI/2]);for(const x of[.28,.44])mesh(new T.TorusGeometry(.058,.005,8,32),polido,g,x,.31,.06,[0,Math.PI/2,0])}
 {const g=IN.bola=new T.Group();g.position.set(-.005,.520,.12);G.add(g);mesh(cy(.026,.056,.075,28),couro,g,0,-.030,0);mesh(cy(.006,.006,.07,14),polido,g,0,.03,0);IN.bolaE=mesh(new T.SphereGeometry(.026,28,20),plast,g,0,.078,0)}
 {const g=IN.alav=new T.Group();g.position.set(.075,.475,.20);G.add(g);mesh(box(.05,.012,.16),aluM,g,0,.005,0);const h=new T.Group();h.rotation.x=.18;g.add(h);mesh(cy(.009,.011,.36,16),polido,h,0,.19,0);mesh(cy(.016,.015,.12,20),alcaM,h,0,.365,0);mesh(cy(.014,.014,.10,18),aluM,g,0,.045,.055,[Math.PI/2,0,0])}
 {const m=tela(480,276,x=>{x.fillStyle='#07090b';x.fillRect(0,0,480,276);x.textAlign='center';[['RPM','820'],['MAP','-0,64'],['LAMBDA','0,95'],['ÁGUA','86°'],['ÓLEO','4,1'],['BATERIA','14,1']].forEach(([a,b],i)=>{const X=80+i%3*160,Y=(i/3|0)*138;x.strokeStyle='#223039';x.lineWidth=3;x.strokeRect(X-76,Y+4,152,130);x.fillStyle='#7fd0ff';x.font='600 28px "Barlow Condensed",sans-serif';x.fillText(a,X,Y+40);x.fillStyle='#f2f2ee';x.font='700 60px "Barlow Condensed",sans-serif';x.fillText(b,X,Y+104)})},.9);const g=IN.ft=new T.Group();G.add(g);g.position.set(-.105,.990,-.165);g.rotation.set(-.16,-.30,0,'YXZ');mesh(box(.132,.084,.020),piano,g,0,0,-.0105);mesh(new T.PlaneGeometry(.108,.062),m,g,-.004,0,.0006);mesh(box(.03,.05,.012),plast,g,0,-.045,-.018)}
 const mR=tela(128,128,x=>{x.fillStyle='#0b0c0e';x.fillRect(0,0,128,128);dial(x,64,64,56,4,'',' ',.4)}),rel=(p,x,y,z,ry,r=.026)=>{const o=new T.Group();o.position.set(x,y,z);o.rotation.set(-.20,ry,0,'YXZ');p.add(o);mesh(cy(r+.004,r+.001,.045,32),plast,o,0,0,-.012,[Math.PI/2,0,0]);mesh(new T.TorusGeometry(r+.001,.0022,8,36),polido,o,0,0,.011);mesh(new T.CircleGeometry(r,36),mR,o,0,0,.0112)};
 {const g=IN.relogios=new T.Group();G.add(g);for(const i of[-1,0,1])rel(g,.075+i*.064,.988,-.215,-.30);mesh(box(.20,.012,.05),plast,g,.075,.955,-.225)}{const g=IN.relTurbo=new T.Group();G.add(g);rel(g,-.632,1.02,-.075,.40);mesh(cy(.008,.010,.10,14),plast,g,-.640,.97,-.095)}}
function detalhes(){const g=n=>{const q=DT[n]=new T.Group();corpo.add(q);return q},az=ph({color:0x1d4fa0,roughness:.45,clearcoat:.5}),z=ZR[1];
 {const q=g('torre');q.traverse(m=>m);for(const s of[-1,1]){mesh(cy(.090,.090,.006,36),polido,q,s*.560,.794,ZR[0]);mesh(box(.05,.03,.05),polido,q,s*.505,.806,ZR[0])}tubo([[-.50,.806,ZR[0]],[0,.812,ZR[0]+.02],[.50,.806,ZR[0]]],.0125,vermM,q,20);q.traverse(m=>m.userData.motor=1)}
 {const q=DT.estab=new T.Group();sus.add(q);tubo([[-.56,CY-.04,z+.05],[-.52,CY+.06,z+.18],[-.40,CY+.07,z+.22],[0,CY+.08,z+.23],[.40,CY+.07,z+.22],[.52,CY+.06,z+.18],[.56,CY-.04,z+.05]],.011,vermM,q,60);const w=ZR[0];tubo([[-.54,CY+.02,w+.03],[-.50,.25,w-.16],[-.34,.235,w-.20],[0,.235,w-.20],[.34,.235,w-.20],[.50,.25,w-.16],[.54,CY+.02,w+.03]],.012,vermM,q,60)}
 {const q=DT.camber=new T.Group();sus.add(q);for(const s of[-1,1]){f2([s*.63,CY-.09,z+.01],[s*.20,CY-.075,z+.03],.0205,az,q);mesh(cy(.027,.027,.06,6),polido,q,s*.42,CY-.082,z+.02,[0,0,Math.PI/2])}}
 {const q=DT.angulo=new T.Group();sus.add(q);const w=ZR[0];for(const s of[-1,1]){f2([s*.665,.212,w],[s*.28,.214,w+.05],.0225,az,q);f2([s*.28,.214,w+.05],[s*.46,.214,w+.34],.019,az,q);f2([s*.70,CY-.03,w-.11],[s*.22,CY-.05,w-.12],.0145,vermM,q);mesh(box(.05,.15,.10),az,q,s*.655,CY-.01,w-.03)}}}
function enxuga(){const vivo=new Set([...molas.flatMap(m=>[m.mo,m.top,m.anel]),DT.estab,DT.camber,DT.angulo,DT.dif,P.escOrigC,EX.linha]),f=new T.Group();for(const o of[...sus.children])if(!vivo.has(o)&&!o.isGroup)f.add(o);sus.add(f);junta(f);for(const g of[P.escOrigC,EX.linha,DT.dif,IN.painel,IN.concha,IN.carona,IN.cinto,IN.ext,IN.alav,IN.relogios,DT.torre,DT.estab,DT.camber,DT.angulo,EX.saia,EX.difusor])junta(g);DT.torre.traverse(m=>m.userData.motor=1)}

// ---------- movimento ----------
let tf=0,tp=0;export const temAnim=()=>pisca||fluxo[0]?.im.visible;
export function anda(dt){let d=false;if(Math.abs(alvo-abre)>.001){abre+=Math.sign(alvo-abre)*Math.min(Math.abs(alvo-abre),dt/.8);d=true}dobra.rotation.x=ss(0,1,abre)*1.0;
 const v=P.vareta;v.visible=abre>.02&&!rx;if(v.visible){dobra.updateMatrixWorld(true);const a=V3(-.60,.76,-.62),b=corpo.worldToLocal(dobra.localToWorld(V3(-.58,-.07,-.62)));v.position.lerpVectors(a,b,.5);v.scale.y=a.distanceTo(b);v.quaternion.setFromUnitVectors(V3(0,1,0),b.sub(a).normalize())}
 if(fluxo.some(f=>f.im.visible)){tf=(tf+dt*.35)%1;const m=new T.Matrix4();for(const f of fluxo){for(let i=0;i<f.N;i++){{const q=f.c.getPoint((i/f.N+tf)%1),k=q.z<ZR[0]-.46?0:1;m.makeScale(k,k,k).setPosition(q)}f.im.setMatrixAt(i,m)}f.im.instanceMatrix.needsUpdate=true}d=true}
 if(lv?.v.modo===3&&dt){tp=(tp+dt)%.8;const on=tp<.42;if(on!==pOn){setas(on);d=true}}return d}
export const cofreVe=()=>{const v=abre>.001&&!rx;if(MO.raiz&&MO.raiz.visible!==v)MO.raiz.visible=v};
export const capo=(on,ja)=>{alvo=on?1:0;if(ja)abre=alvo};export const capoAberto=()=>alvo>0;

// ---------- aplica um estado inteiro ----------
let seq=0;
export async function aplica(v,{escuro=false,fluxoAr=false}={}){const n=++seq,ps=[roda(v.roda),discoTras(v.alavanca?2:1),pinca(v.pinca)];if(v.aero==='asa')ps.push(asa());if(v.turbina)ps.push(turbina());
 const r=await Promise.allSettled(ps);if(n!==seq)return false;poe(false);
 for(const k in M){const c=v[k+'Cor']||v.cor;pinta(M[k],c.hex,c.tipo)}P.capo.material=v.capo==='carbono'?carb:v.capo==='fibra'?fibraM:M.capo;altura(v.hf,v.ht,v.susp,v.corMola);kitA=!!v.angulo;vira();
 const o=v.vidro||0;vl.opacity=vt.opacity=.42+o*.50;vd.opacity=.30+o*.12;P.grade_cromo.material=v.gradeTipo==='preta'?piano:cromo;
 EX.m3.visible=v.aero==='m3';EX.duck.visible=v.aero==='duck';if(EX.asa)EX.asa.visible=v.aero==='asa';EX.lip.visible=v.lip==='preto';EX.lipM.visible=v.lip==='m3';EX.saia.visible=!!v.saia;EX.difusor.visible=!!v.difusor;P.placaD.visible=!v.ic;
 EX.esc.forEach((e,i)=>e.visible=i+1===v.escape);P.escape_orig.visible=P.escape_furo.visible=P.escOrigB.visible=!v.escape;P.escOrigC.visible=v.escape!==3;EX.linha.visible=v.escape===3;
 const tb=!!v.turbina,co=!!v.coletor||tb;K.escOrig.visible=!co&&!v.dimens;K.dimens.visible=!co&&!!v.dimens;K.coletorT.visible=co;pinta(tampaB,v.tampa||'#141518',v.tampa?'solida':'fosca');MO.turbina.visible=tb;MO.ic.visible=!!v.ic;MO.ligas.visible=tb&&!!v.ic;MO.press.visible=tb&&!v.ic;MO.caixa.visible=!v.filtro&&!tb;MO.intake.visible=!!v.filtro&&!tb;MO.rad.visible=!v.radiador;MO.radA.visible=!!v.radiador;MO.oleo.visible=!!v.oleo&&!v.ic;
 for(const f of fluxo)f.im.visible=tb&&!!v.ic&&fluxoAr;
 P.banco_e.visible=!v.concha;P.banco_d.visible=!v.carona;IN.concha.visible=!!v.concha;IN.carona.visible=!!v.carona;IN.cinto.visible=!!(v.cinto&&v.concha);IN.volO.visible=!v.volante;IN.volante.visible=!!v.volante;if(v.volante)poeVolante(IN.volante,v.volTipo);IN.ext.visible=!!v.extintor;IN.ft.visible=!!v.ft;IN.bolaE.material=v.manopla?polido:plast;IN.relogios.visible=!!v.relogios;IN.relTurbo.visible=!!v.relTurbo;IN.alav.visible=!!v.alavanca;
 DT.difM.color.set(v.blocante?0xb01712:0x3b3d40);for(const k of['torre','estab','camber'])DT[k].visible=!!v.det?.[k];DT.angulo.visible=!!v.angulo;luz(v,escuro);poe(quer);return r.some(x=>x.status==='rejected')?(console.error(r),'erro'):true}
