// O carro e tudo que se troca nele. Metros; -Z é a frente, -X é o lado do motorista.
import {cano,luva,anel,ponteira,silencioso,turbo,bocas,frente} from './canos.js';
import * as T from './lib/three.module.js';
import {R,S,std,box,ss,room,semReflexo} from './garagem.js';
import {cofre as novoCofre,filtro,cx,forro,PRIMER} from './motor.js';
import {DS,ph,V3,cy,pinta,vidro,lente,plast,cromo,piano,inter,preto,textu,sombra,mesh,geo,casca,v2,torno,cil,curva,tubo,baixa,pega,espiral,suave,carbono,brilho,kelvin,molaM,hasteM,corpoAm,regM,pneuM,escM,ferro,rodagem} from './base.js';
export const car=new T.Group(),corpo=new T.Group(),P={};car.add(corpo);S.add(car);
const PR=.3015,CY=.167,ZR=[-.62,1.848],EE=2.46; // raio do pneu (603 mm), altura do cubo, eixos
const RAIO={15:.206,16:.218,17:.230};

// ---------- pintura ----------
const faixa={value:0},pintura=()=>{const m=ph({color:0xffffff,clearcoat:1,clearcoatRoughness:.03});
 m.onBeforeCompile=s=>{s.uniforms.uF=faixa;s.uniforms.uP={value:new T.Color(PRIMER)};s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vO;varying vec3 vN;').replace('#include <begin_vertex>','#include <begin_vertex>\nvO=position;vN=normal;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vO;varying vec3 vN;uniform float uF;uniform vec3 uP;').replace('#include <color_fragment>','#include <color_fragment>\nif(uF>.5&&uF<2.5&&abs(vO.x)>.66&&vO.z>-.28+vO.y*.5&&vO.z<1.42+vO.y*.35&&((vO.y>.235&&vO.y<.295)||(vO.y>.212&&vO.y<.224)))diffuseColor.rgb=uF>1.5?vec3(.5,.02,.02):vec3(.03);\nif(uF>2.5&&vN.y>.25&&(uF<3.5?abs(vO.x)>.05&&abs(vO.x)<.23:abs(vO.x)<.20))diffuseColor.rgb=uF<3.5?(dot(diffuseColor.rgb,vec3(.33))<.08?vec3(.75):vec3(.012)):vec3(.02)+.03*step(.5,fract((vO.x+vO.z)*60.));\nif(vO.z>-1.165&&vO.z<-.36&&(abs(vO.x)<.655&&vO.y>.56||abs(vO.x)<.59&&vO.y>.34))diffuseColor.rgb=uP;')};return m};
const M={lata:pintura(),teto:pintura(),capo:pintura(),retro:pintura(),aero:pintura()};
const mascM=ph({color:0x1a1b1e,roughness:.26,metalness:.75,clearcoat:.5});
const vl=vidro(.62),vt=vidro(.62),vd=vidro(.42),lanM=lente(0x6a0305,.96),aluM=std(0xa3a7a9,.42,.8,DS),milhaM=lente(0xd8dcdc,.3),repM=lente(0xd8a060,.7);
for(const[m,c]of[[lanM,0xff0a03],[milhaM,0xffffff],[repM,0xff8a10]]){m.emissive=new T.Color(c);m.emissiveIntensity=0}
// faixa clara da ré e seta na lanterna
lanM.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying float vH;').replace('#include <begin_vertex>','#include <begin_vertex>\nvH=position.y;');s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying float vH;').replace('#include <color_fragment>','#include <color_fragment>\nfloat fx=smoothstep(.663,.667,vH)*(1.-smoothstep(.733,.737,vH));diffuseColor.rgb=mix(diffuseColor.rgb*(.8+.2*step(.5,fract(vH*90.))),diffuseColor.rgb*.35+vec3(.26,.22,.22),fx);').replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance*=1.-.9*fx;')};
const MAT={lata:M.lata,teto:M.teto,capo:M.capo,retro:M.retro,aero:M.aero,pc_d:M.lata,pc_t:M.lata,grade:M.lata,macaneta:M.lata,friso:cromo,emblema:cromo,farol:cromo,milha_aro:cromo,cromo,plast,lip_orig:plast,grade_inf:plast,antena:plast,interior:inter,fundo:preto,
 cofre_plast:std(0x17181a,.6,.05,DS),cofre_alu:aluM,cofre_borr:std(0x0b0b0b,.88,0,DS),cofre_latao:std(0x8d7a45,.42,.65,DS),motor_tampa:std(0x121315,.5,.05,DS),lanterna:lanM,farol_lente:ph({color:0xffffff,roughness:.03,transparent:true,opacity:.14,clearcoat:1,depthWrite:false}),
 vidro_tras:vt,vidro_lat:vl,vidro_diant:vd,milha:milhaM,repetidor:repM};

// ---------- montagem ----------
const dobra=new T.Group(),luzes=[];let carb;const {roda,pinca,pneuGeo,original}=rodagem({car,PR,CY,ZR,BIT:.690,W:.092,RAIO});
export async function monta(prog){
 const o=await baixa('etios',prog);carb=carbono();
 for(const k in o){if(k==='aro_orig'||k==='aro_logo')continue;const m=new T.Mesh(o[k].geometry,MAT[k]||plast);m.name=k;P[k]=m;corpo.add(m)}
 // capô na dobradiça, com forro
 dobra.position.set(0,.835,-.47);corpo.add(dobra);const g=P.capo.geometry;g.translate(0,-.835,.47);{const p=g.attributes.position,uv=new Float32Array(p.count*2);for(let i=0;i<p.count;i++){uv[i*2]=p.getX(i)*9;uv[i*2+1]=p.getZ(i)*9}g.setAttribute('uv',new T.BufferAttribute(uv,2))}dobra.add(P.capo);
 mesh(g,forro(),dobra,0,-.012,0);P.vareta=mesh(new T.CylinderGeometry(.004,.004,1,8),aluM,corpo);
 const ag=o.aro_orig.geometry,lg=o.aro_logo.geometry;for(const q of[ag,lg]){q.translate(.782,-.167,-1.848);q.scale(1/.2195,1/.2195,1/.2195);q.rotateY(Math.PI)}
 original({face:{geometry:ag},logo:{geometry:lg}});
 car.position.y=PR-CY;
 // forro da caixa de roda: esconde a coluna quando se olha de fora
 for(const x of[-1,1])mesh(new T.RingGeometry(.27,.40,40,1,0,Math.PI),preto,corpo,x*.606,CY-.02,ZR[0],[0,x*Math.PI/2,0]).name='fundo_roda';
 suspensao();exterior();farois();cofre();sombra(car);semReflexo.push(MO.raiz,P.interior,P.fundo,P.vidro_tras,P.vidro_lat,P.vidro_diant,P.farol_lente,dobra.children[1]);P.interior.castShadow=P.fundo.castShadow=false;
 const pg=pneuGeo(15);for(let i=0;i<4;i++){const m=mesh(pg,pneuM,room,-3.35+.03*(i%2),.093+i*.186,-2.9+.02*i,[0,0,Math.PI/2]);m.castShadow=m.receiveShadow=true}}

// ---------- suspensão ----------
const sus=new T.Group(),molas=[];car.add(sus);
function suspensao(){for(const s of[-1,1]){ // frente: coluna McPherson
  const g=new T.Group();g.position.set(s*.53,CY,ZR[0]);g.rotation.z=s*.08;sus.add(g);
  mesh(cy(.026,.028,.24),corpoAm,g,0,.13,0);mesh(cy(.062,.05,.012,32),corpoAm,g,0,.25,0);mesh(cy(.0105,.0105,.24,16),hasteM,g,0,.34,0);const anel=mesh(cy(.036,.036,.03),regM,g,0,.232,0),top=new T.Group();g.add(top);
  mesh(cy(.066,.066,.014,32),corpoAm,top);mesh(cy(.045,.055,.03,32),std(0x111111,.85),top,0,.02,0);
  molas.push({t:0,mo:mesh(new T.BufferGeometry(),molaM,g),top,anel,base:.258,alt:.225,r:.053,f:.0062,n:5.5});
  mesh(box(.07,.10,.035),ferro,g,s*.03,.05,0);tubo([[s*.60,.10,ZR[0]],[s*.42,.095,ZR[0]+.02],[s*.28,.10,ZR[0]+.05]],.016,ferro,sus,16);tubo([[s*.28,.10,ZR[0]+.05],[s*.40,.095,ZR[0]+.13],[s*.58,.10,ZR[0]+.02]],.012,ferro,sus,16);tubo([[s*.66,CY,ZR[0]],[s*.18,CY+.03,ZR[0]]],.013,ferro,sus,4);
  // traseira: braço do eixo de torção, mola e amortecedor separados
  tubo([[s*.62,CY,ZR[1]],[s*.55,CY-.005,ZR[1]-.16],[s*.52,CY+.04,ZR[1]-.40]],.024,ferro,sus,20);mesh(cy(.034,.034,.06),std(0x0c0c0c,.9),sus,s*.52,CY+.04,ZR[1]-.41,[0,0,Math.PI/2]);
  mesh(cy(.06,.06,.012,32),ferro,sus,s*.47,CY-.005,ZR[1]-.05);mesh(box(.12,.02,.07),ferro,sus,s*.53,CY-.01,ZR[1]-.05);
  molas.push({t:1,mo:mesh(new T.BufferGeometry(),molaM,sus,s*.47,0,ZR[1]-.05),top:mesh(cy(.06,.05,.016,32),corpoAm,sus,s*.47,0,ZR[1]-.05),base:CY+.004,alt:.215,r:.048,f:.0065,n:5});
  const a2=new T.Group();a2.position.set(s*.56,CY-.01,ZR[1]+.07);a2.rotation.x=-.10;sus.add(a2);mesh(cy(.024,.024,.24),corpoAm,a2,0,.13,0);mesh(cy(.009,.009,.20,16),hasteM,a2,0,.32,0);mesh(cy(.022,.022,.03),std(0x111111,.85),a2,0,.42,0)}
 mesh(cy(.034,.034,1.04,20),ferro,sus,0,CY+.02,ZR[1]-.20,[0,0,Math.PI/2]);mesh(cy(.012,.012,.62,12),ferro,sus,0,.10,ZR[0]+.09,[0,0,Math.PI/2])}
let chM='';
// o modelo já vem baixo: 43 mm de folga no para-lama. De fábrica há mais, e as fotos com mola baixa mostram uns 40.
const ALTO=.040;
// friso das portas, assentado na lataria por raio
function frisos(){const g=EX.friso=new T.Group();corpo.add(g);car.updateMatrixWorld(true);const y0=corpo.getWorldPosition(V3()).y;for(const s of[-1,1])for(const[a,b]of[[-.20,.655],[.675,1.36]]){const L=[];for(let i=0;i<=24;i++){const z=a+(b-a)*i/24,y=.375+z*.022,f=o=>{ray.set(V3(s*2,y+o+y0,z),V3(-s,0,0));return ray.intersectObject(P.lata,false)[0]?.point.x},p=f(-.02),q=f(.02);if(p==null||q==null)continue;const e=.009*Math.min(1,Math.min(i,24-i)/1.5+.15);L.push([[p-s*.004,y-.022,z],[p+s*e*.7,y-.019,z],[(p+q)/2+s*e,y,z],[q+s*e*.7,y+.019,z],[q-s*.004,y+.022,z]])}if(L.length>2)mesh(casca(L),cromo,g)}}
export function altura(hf,ht,tipo='orig',corMola){const a=Math.atan((ht-hf)/1000/EE);corpo.rotation.x=a;corpo.position.y=ALTO-hf/1000-.62*Math.sin(a);molaM.color.set(corMola||'#1b1c1e');const ch=[hf,ht,tipo].join();if(ch===chM)return;chM=ch;
 for(const m of molas){const alt=Math.max(.10,m.alt+ALTO-(m.t?ht:hf)/1000);m.mo.geometry.dispose();m.mo.geometry=tipo==='ar'?new T.LatheGeometry([[.7,0],[1.15,.12],[1.2,.36],[.98,.5],[1.2,.64],[1.15,.88],[.7,1]].map(([x,y])=>new T.Vector2(m.r*x,alt*y)),32):espiral(m.r,alt,tipo==='orig'?m.n:m.n-1,m.f);m.mo.position.y=m.base;m.top.position.y=m.base+alt+.008;if(m.anel)m.anel.visible=tipo==='rosca'}}
const fant=ph({color:0xa9bcc6,roughness:.15,transparent:true,opacity:.085,depthWrite:false,clearcoat:1}),some=/^(interior|fundo|plast|cofre|motor|friso|cromo|macaneta|emblema|farol$|milha|repetidor|grade_inf|lip|antena)/;let rx=false,quer=false;
function poe(on){if(on===rx)return;rx=on;corpo.traverse(m=>{if(!m.isMesh)return;if(on){m.userData.x=[m.material,m.visible,m.castShadow];if(some.test(m.name)||m.userData.motor)m.visible=false;else m.material=fant;m.castShadow=false}else if(m.userData.x){[m.material,m.visible,m.castShadow]=m.userData.x;delete m.userData.x}})}
export const raioX=on=>{quer=on;poe(on)};

// ---------- exterior ----------
const ray=new T.Raycaster(),toca=(o,ms)=>{ray.set(V3(...o),V3(0,-1,0));const h=ray.intersectObjects(ms,false)[0];return h&&{y:h.point.y-corpo.getWorldPosition(V3()).y,n:h.face.normal.clone().multiplyScalar(h.face.normal.y<0?-1:1)}};
const EX={};export{EX};
function borda(malha,lado){ // contorno inferior lido da lataria
 const p=malha.geometry.attributes.position,Q=[];for(let i=0;i<=28;i++){const x=-.74+1.48*i/28,s=[];for(let j=0;j<p.count;j++)if(Math.abs(Math.abs(p.getX(j))-Math.abs(x))<.05&&lado*p.getZ(j)>(lado<0?.9:2))s.push(j);let y=9,z=-9;for(const j of s)y=Math.min(y,p.getY(j));for(const j of s)if(p.getY(j)<y+.05)z=Math.max(z,lado*p.getZ(j));Q.push(s.length?[x,y,lado*z]:[x])}
 // onde a chapa não tem vértices, interpola entre os vizinhos medidos
 return Q.map((q,i)=>{if(q.length>1)return q;let a=i,b=i;while(a>=0&&Q[a].length<2)a--;while(b<Q.length&&Q[b].length<2)b++;const A=Q[a]||Q[b],B=Q[b]||Q[a],k=a<0||b>=Q.length?0:(i-a)/(b-a);return[q[0],A[1]+(B[1]-A[1])*k,A[2]+(B[2]-A[2])*k]})}
function exterior(){corpo.updateMatrixWorld(true);car.updateMatrixWorld(true);const lipM=ph({color:0x0a0a0b,roughness:.6,clearcoat:.3,clearcoatRoughness:.35});
 {const L=suave(borda(P.lip_orig,-1));EX.lip=mesh(casca(L.slice(1,-1).map(([x,y,z])=>{const b=Math.max(.02,1-(Math.abs(x)/.70)**3);return[[x,y+.03+.02*b,z+.035],[x,y+.022,z-.004-.004*b],[x*1.01,y+.012-.018*b,z-.006-.040*b],[x*1.01,y+.008-.024*b,z-.006-.040*b],[x,y+.006-.018*b,z+.07]]})),lipM,corpo)}
 {const L=suave(borda(P.pc_t,1)).filter(q=>Math.abs(q[0])<.56),y=L[L.length>>1][1],g=EX.difusor=new T.Group();mesh(casca(L.map(([x,,z])=>{const k=1-(Math.abs(x)/.6)**6;return[[x,y+.05,z+.004],[x,y+.012,z+.018*k],[x,y-.024*k,z+.004*k],[x,y-.04*k,z-.12],[x,y+.03,z-.14]]})),lipM,g);
  for(const x of[-.24,0,.24]){const z=L.reduce((a,q)=>Math.abs(q[0]-x)<Math.abs(a[0]-x)?q:a)[2],e=new T.ExtrudeGeometry(new T.Shape(v2([[-.13,-.030],[.018,.005],[.030,-.03],[.014,-.062],[-.12,-.066]])),{depth:.007,bevelEnabled:true,bevelSize:.0015,bevelThickness:.0015,bevelSegments:1});e.rotateY(-Math.PI/2);mesh(e,lipM,g,x+.0035,y,z)}corpo.add(g)}
 {let xs=0;const p=P.lata.geometry.attributes.position;for(let i=0;i<p.count;i++)if(p.getY(i)<.12&&p.getY(i)>.05&&Math.abs(p.getZ(i)-.5)<.5)xs=Math.max(xs,Math.abs(p.getX(i)));EX.saiaM=pintura();EX.saia=new T.Group();
  for(const s of[-1,1]){const L=[];for(let i=0;i<=24;i++){const u=i/24,z=-.235+u*1.71,k=Math.min(1,Math.min(u,1-u)*9),x=xs-.03;L.push([[x,.125,z],[x+.022+.018*k,.100,z],[x+.026+.028*k,.062,z],[x+.022+.022*k,.046,z],[x,.05,z]].map(q=>[q[0]*s,q[1],q[2]]))}mesh(casca(L),EX.saiaM,EX.saia)}corpo.add(EX.saia)}
 // lâmina maior: nasce no teto e avança sobre o vidro
 {const L=[];for(let i=0;i<=32;i++){const x=-.53+1.06*i/32,y=toca([x*.94,3,1.80],[P.lata,P.teto])?.y??1.27,e=1-Math.max(0,Math.abs(x)-.44)/.09*.35,zf=1.80+.02*Math.abs(x),zt=2.05+.115*e-.10*(x/.53)**2;L.push([[x,y+.002,zf],[x,y+.008,zf+.10],[x,y+.014,(zf+zt)/2+.05],[x,y+.020,zt],[x,y+.010,zt+.006],[x,y-.010,zt-.02],[x,y-.034,zf+.12],[x,y-.02,zf+.02]])}EX.maior=mesh(casca(L),lipM,corpo)}
 // silencioso atravessado atrás do para-choque; o cano sai dele e passa por baixo (beira do para-choque em 0,151)
 {const inox=std(0xd6d8da,.16,1,DS),fo=std(0x55504a,.6,.7,DS),cb=carbono(),qm=std(0x6f7fae,.16,1,DS),X=.40;qm.emissive=new T.Color(0x201030);cb.map.repeat.set(2,2);
  // 0 original, 1 abafador, 2 dupla, 3 inox larga, 4 carbono, 5 queimada
  EX.esc=[0,1,2,3,4,5].map(i=>{const g=new T.Group();corpo.add(g);const m=i===1?inox:fo,sil=silencioso(g,[X-.13,.195,2.02],.062,.34,m,1.25);sil.rotation.y=Math.PI/2;
   const R=[.020,.030,.027,.036,.034,.035][i],y=.146-R,z0=2.225;cano([[X-.30,.16,1.55],[X-.30,.185,1.80],[X-.27,.19,1.95]],.020,m,g,{raio:.08});cano([[X,.185,1.985],[X,.185,2.05],[X,y,2.12],[X,y,i?z0+.03:2.375]],.0195,m,g,{raio:.035});if(!i){mesh(new T.CircleGeometry(.016,28),escM,g,X,y,2.3755);return g}
   const p=(dx,mt,len=.165)=>{const t=new T.Group();t.position.set(X+dx,y,z0);g.add(t);ponteira(R,len,mt,t,escM);return t};
   if(i===2){for(const s of[-1,1])p(s*.030,inox);mesh(cx(.085,.030,.030,.012),inox,g,X,y,z0+.006)}else p(0,i===4?cb:i===5?qm:inox);if(i===4)anel(g,[X,y,z0+.160],[0,0,1],R+.0015,inox);if(i!==2)anel(g,[X,y,z0+.012],[0,0,1],R+.0012);return g})}
 {const y=toca([0,3,1.60],[P.teto,P.lata])?.y??1.3;EX.barb=mesh(casca(Array.from({length:15},(_,i)=>{const u=i/14,a=.07*Math.sin(Math.min(1,u*1.15)*1.57)**1.4*(1-.25*Math.max(0,u-.87)/.13),w=.032*Math.sin(Math.PI*Math.min(.98,.12+u*.75))**.6,z=-.09+u*.17;return[[-w,-.012,z],[-w*.75,a*.45,z],[-.005,a,z],[.005,a,z],[w*.75,a*.45,z],[w,-.012,z]]})),M.teto,corpo,0,y,1.60)}
 // entrada de ar decorativa, assentada na chapa do capô
 {const q=[-.92,-.84,-.76,-.70,-.66],L=[];const N=16;for(let i=0;i<=N;i++){const x=-.15+.30*i/N,k=Math.min(1,(1-Math.abs(x)/.15)*4),yy=z=>toca([x,3,z],[P.capo])?.y??.8;L.push([[x,yy(-.93)-.004,-.93],[x,yy(-.93)+.036*k+.002,-.925],[x,yy(-.86)+.040*k+.002,-.86],[x,yy(-.76)+.022*k+.002,-.76],[x,yy(-.67)+.0015,-.67],[x,yy(-.80)-.004,-.80]].map(a=>[a[0],a[1]-.835,a[2]+.47]))}
  EX.scoop=mesh(casca(L),plast,dobra);const y=toca([0,3,-.93],[P.capo])?.y??.75;mesh(box(.22,.022,.004),escM,EX.scoop,0,y+.018-.835,-.9285+.47,[.0,0,0])}
 // placas neutras
 {const c=document.createElement('canvas');c.width=512;c.height=168;const x=c.getContext('2d');x.fillStyle='#e9e9e6';x.fillRect(0,0,512,168);x.fillStyle='#1c3f94';x.fillRect(0,0,512,30);x.strokeStyle='#222';x.lineWidth=6;x.strokeRect(3,3,506,162);x.fillStyle='#151515';x.font='700 88px "Barlow Condensed",sans-serif';x.textAlign='center';x.fillText('PROJETINHO',256,132);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;P.placaM=new T.MeshStandardMaterial({map:t,roughness:.5});
  ray.set(V3(0,.36+car.position.y,-4),V3(0,0,1));const a=ray.intersectObject(P.pc_d)[0];ray.set(V3(0,.335+car.position.y,5),V3(0,0,-1));const b=ray.intersectObjects([P.pc_t,P.lata])[0];if(a)mesh(box(.40,.13,.004),P.placaM,corpo,0,.36,a.point.z-.028,[.05,Math.PI,0]);if(b)P.placaT=mesh(box(.40,.13,.004),P.placaM,corpo,0,.335,b.point.z+.010)}}
async function asa(){const o=await pega('asa');if(EX.asa)return;const g=EX.asa=new T.Group();g.position.set(0,1.335,1.90);g.rotation.y=Math.PI;mesh(o.asa.geometry,piano,g).scale.setScalar(1.15);const p=mesh(o.pe.geometry,plast,g,0,.055,0);p.scale.set(1.15,.62,1.15);corpo.add(g);sombra(g)}
async function saidas(){const o=await pega('saida');if(EX.saidas)return;const g=EX.saidas=new T.Group(),a=dobra.rotation.x,b=[corpo.rotation.x,corpo.position.y];dobra.rotation.x=corpo.rotation.x=0;car.updateMatrixWorld(true);const h=toca([.17,3,-.80],[P.capo]);dobra.rotation.x=a;[corpo.rotation.x]=b;
 mesh(o.saida.geometry,piano,g).scale.set(.62,.62,.52);g.position.set(0,h.y-.835+.004,-.33);g.rotation.x=Math.atan2(h.n.z,h.n.y);dobra.add(g);sombra(g)}

// ---------- luzes ----------
const LZ={bulbo:new T.MeshBasicMaterial(),alto:new T.MeshBasicMaterial(),drl:new T.MeshBasicMaterial({color:new T.Color(2.8,3,3.3)}),halo:{}};
const halo=(k,x,y,z,s)=>{const m=new T.Sprite(new T.SpriteMaterial({map:brilho,blending:T.AdditiveBlending,depthWrite:false,depthTest:false,transparent:true}));m.userData.n=k==='lado'?V3(Math.sign(x),0,-.15).normalize():V3(Math.sign(x)*.30,.08,z<0?-1:1).normalize();m.position.set(x,y,z);m.scale.setScalar(s);corpo.add(m);(LZ.halo[k]??=[]).push(m)};
function farois(){LZ.g=new T.Group();LZ.p=new T.Group();LZ.d=new T.Group();corpo.add(LZ.g,LZ.p,LZ.d);
 for(const s of[-1,1]){mesh(new T.SphereGeometry(.016,20,14),LZ.bulbo,LZ.g,s*.60,.575,-1.11);mesh(new T.SphereGeometry(.013,20,14),LZ.alto,LZ.g,s*.47,.525,-1.215);
  halo('baixo',s*.605,.572,-1.17,.72);halo('alto',s*.475,.52,-1.27,.58);halo('milha',s*.655,.21,-1.21,.22);halo('lanterna',s*.63,.70,2.31,.34);halo('freio',s*.63,.80,2.30,.40);halo('seta',s*.70,.60,-1.03,.42);halo('seta',s*.64,.62,2.32,.40);halo('lado',s*.81,.59,-.33,.13);
  for(const[k,x,y,z,r]of[['bulbo',.60,.565,-1.125,.033],['alto',.47,.52,-1.225,.025]]){mesh(new T.SphereGeometry(r,32,16,0,7,0,1.5),ph({color:0xbfcbd4,roughness:.02,metalness:.2,clearcoat:1,emissive:0xffffff,emissiveIntensity:0}),LZ.p,s*x,y,z,[-Math.PI/2,0,0]).userData.k=k;mesh(new T.TorusGeometry(r*1.18,r*.15,12,40),cromo,LZ.p,s*x,y,z)}
  const p=P.farol_lente.geometry.attributes.position,c=[];for(let i=0;i<=12;i++){const x=.40+i*.024;let y=9,z=0;for(let j=0;j<p.count;j++)if(p.getX(j)>0&&Math.abs(p.getX(j)-x)<.014&&p.getY(j)<y){y=p.getY(j);z=p.getZ(j)}if(y<9)c.push([x,y,z])}
  if(c.length>4)tubo(suave(c).map(([x,y,z])=>[s*x,y+.012,z-.005]),.0035,LZ.drl,LZ.d,60);
  const l=new T.SpotLight(0xffffff,0,11,.52,.75,1.4);l.position.set(s*.60,.57,-1.36);l.target.position.set(s*.75,-.02,-4.6);corpo.add(l,l.target);luzes.push(l)}
 LZ.tr=new T.PointLight(0xff2010,0,3.2,1.8);LZ.tr.position.set(0,.45,3.05);corpo.add(LZ.tr)}
const dv=V3(),pv=V3();
export function olha(cam){for(const k in LZ.halo)for(const h of LZ.halo[k])if(h.visible){h.getWorldPosition(pv);dv.copy(cam.position).sub(pv).normalize();h.material.opacity=ss(.05,.55,dv.dot(h.userData.n))}}
let lv=null,pisca=0,pOn=false;
// modo: 0 apagado, 1 baixo, 2 alto, 3 pisca-alerta, 4 freio
export function luz(v,escuro){lv={v,escuro};const m=v.modo||0,on=m>0,c=new T.Color(...(kelvin[v.temp]||kelvin.quente)),al=m===2;P.farol.material=v.mascara?mascM:cromo;LZ.p.visible=!!v.projetor;LZ.g.visible=!v.projetor;LZ.d.visible=!!v.drl;
 LZ.bulbo.color.copy(c).multiplyScalar(on?9:.10);LZ.alto.color.copy(c).multiplyScalar(al?9:.10);LZ.p.traverse(q=>{const k=q.userData.k;if(k){q.material.emissive.copy(c);q.material.emissiveIntensity=(k==='alto'?al:on)?5:0}});
 for(const l of luzes){l.color.copy(c);l.intensity=on?(escuro?70:30)*(al?1.7:1):0;l.target.position.y=al?.45:-.02}milhaM.emissive.copy(c);milhaM.emissiveIntensity=on?1.4:0;
 lanM.color.set(v.fume?0x120405:0x6a0305);lanM.emissiveIntensity=!on?0:(m===4?1.6:.28)*(v.fume?.4:1);LZ.tr.intensity=!on?0:(m===4?3.4:.9)*(v.fume?.45:1);if(P.placaT){if(P.placaT.material===P.placaM)P.placaT.material=P.placaM.clone();const q=P.placaT.material;q.emissive?.set(v.placaLed?0xdde9ff:0xffc98a);q.emissiveMap=q.map;q.emissiveIntensity=on?(v.placaLed?.7:.3):0}
 const V=new T.Color(1,.06,.03),K={baixo:[on,c,escuro?1.5:.8],alto:[al,c,1.2],milha:[on,c,.4],lanterna:[on,V,v.fume?.14:.36],freio:[m===4,V,v.fume?.3:.75],seta:[false,V,0],lado:[false,V,0]};for(const k in K)for(const h of LZ.halo[k]){h.visible=!!K[k][0];h.material.color.copy(K[k][1]).multiplyScalar(K[k][2])}
 pOn=null;setas(m===3)}
function setas(on){if(on===pOn)return;pOn=on;const A=new T.Color(1,.42,.03);repM.emissiveIntensity=on?3:0;for(const k of['seta','lado'])for(const h of LZ.halo[k]){h.visible=on&&(k==='seta'||!!lv.v.setaLateral||true);h.material.color.copy(A).multiplyScalar(k==='lado'?.6:.85)}}

// ---------- cofre ----------
const MO={},fluxo=[];export{MO};let abre=0,alvo=0;
const azul=ph({color:0x14315f,roughness:.45,clearcoat:.4}),vermM=ph({color:0xa3140f,roughness:.62}),ferroF=std(0x362a24,.7,.5);
const TB={flange:[-.440,.520,-1.012],giro:-Math.PI/2,esc:.155,saida:180};
function cofre(){corpo.add(MO.raiz=new T.Group());for(const k of['turbina','coletor','ligas'])MO.raiz.add(MO[k]=new T.Group());corpo.add(MO.ic=new T.Group());
 // cofre desenhado pelas fotos; o do modelo é de outro motor e com volante do outro lado
 for(const k of['cofre_plast','cofre_alu','cofre_borr','cofre_latao','motor_tampa'])if(P[k])P[k].visible=false;
 Object.assign(MO,novoCofre(MO.raiz));MO.cone.add(filtro());
 // intercooler atrás da grade inferior
 const ic=MO.ic,al=std(0xb4b8ba,.3,.85);mesh(box(.70,.150,.052),std(0x6d7173,.5,.7),ic,0,.19,-1.205);const al2=new T.InstancedMesh(box(.69,.0022,.056),al,30),q=new T.Matrix4();for(let i=0;i<30;i++){q.setPosition(0,.121+i*.00475,-1.205);al2.setMatrixAt(i,q)}ic.add(al2);for(const s of[-1,1])mesh(box(.045,.158,.060),al,ic,s*.36,.19,-1.205);
 // a turbina assenta na flange do coletor; os canos nascem e terminam nas bocas
 const lig=(g,pts,raio=.05)=>{const r=.0245,c=cano(pts,r,azul,g,{raio});for(const u of[0,1]){const p=c.getPointAt(u),d=c.getTangentAt(u),k=u?-.012:.012;luva(g,[p.x+d.x*k,p.y+d.y*k,p.z+d.z*k],[d.x,d.y,d.z],r)}return c},b=bocas(TB),q0=b.saida.p,F=TB.flange;
 const quente=lig(MO.ligas,[q0,[q0[0],.30,q0[2]],[-.475,.22,-1.03],[-.475,.19,-1.205],[-.375,.19,-1.205]]),fria=lig(MO.ligas,[[.375,.19,-1.205],[.480,.19,-1.205],[.480,.30,-1.06],[.445,.60,-.96],[.425,.725,-.83],[.350,.735,-.705],[-.232,.735,-.690],[-.232,.655,-.690],[-.142,.655,-.690]],.048);
 // sem intercooler: a carcaça fria gira para cima e o cano vai direto à borboleta
 MO.press=new T.Group();MO.raiz.add(MO.press);{const u=bocas({...TB,saida:0}).saida.p;lig(MO.press,[u,[u[0],.705,u[2]],[-.255,.690,-.790],[-.255,.655,-.690],[-.142,.655,-.690]])}
 for(const g of[MO.ligas,MO.press]){mesh(cx(.30,.055,.075,.02),plast,g,.055,.628,-.690);mesh(cy(.033,.033,.040,32),aluM,g,-.112,.643,-.690,[0,0,Math.PI/2]);mesh(cx(.030,.075,.075,.01),aluM,g,-.128,.651,-.690)}
 // o cabeçote deste motor já junta os quatro cilindros: há uma saída só, e dela um cano vai à turbina
 mesh(box(.085,.062,.012),ferroF,MO.coletor,.04,.548,-.955);for(const x of[-.03,.03])mesh(cy(.006,.006,.012,6),aluM,MO.coletor,.04+x,.548,-.965,[Math.PI/2,0,0]);
 cano([[.04,.548,-.955],[.04,.548,-1.015],[-.10,.500,-1.018],[-.20,F[1]-.065,F[2]],[F[0],F[1]-.065,F[2]],[F[0],F[1]-.004,F[2]]],.0225,ferroF,MO.coletor,{raio:.04});mesh(cx(.074,.012,.050,.01,.003),ferroF,MO.coletor,F[0],F[1]-.006,F[2]);
 {const e=b.escape;cano([e.p,frente(e,.030),[e.p[0]+.01,.34,e.p[2]-.030],[e.p[0]+.03,.20,e.p[2]+.06]],.027,ferroF,MO.turbina,{raio:.03});luva(MO.turbina,frente(e,.004),e.d,.029,.016,ferroF)}
 for(const k of['cone','tubo','turbina','coletor','ic','ligas','press'])MO[k].traverse(m=>m.userData.motor=1);
 const cam=(pts,cor)=>{const N=9,im=new T.InstancedMesh(new T.SphereGeometry(.0085,12,8),new T.MeshBasicMaterial({color:new T.Color(cor).multiplyScalar(1.6),depthTest:false,transparent:true,opacity:.95}),N);im.renderOrder=6;im.userData.motor=1;im.frustumCulled=false;MO.raiz.add(im);im.visible=false;fluxo.push({c:pts.getPoint?pts:curva(pts),im,N})};
 cam([frente(b.entrada,.17),frente(b.entrada,.08),b.entrada.p],'#7fd0ff');cam(quente,'#ff7a3c');cam([[-.36,.19,-1.24],[0,.19,-1.25],[.36,.19,-1.24]],'#ffd27a');cam(fria,'#7fd0ff')}
async function turbina(){const o=await pega('turbo');if(MO.tu)return;MO.tu=turbo(o,filtro,MO.turbina,TB);sombra(MO.turbina)}
let tf=0,tp=0;export const temAnim=()=>pisca||fluxo[0]?.im.visible;
export function anda(dt){let d=false;if(Math.abs(alvo-abre)>.001){abre+=Math.sign(alvo-abre)*Math.min(Math.abs(alvo-abre),dt/.8);d=true}
 dobra.rotation.x=ss(0,1,abre)*1.05;const v=P.vareta;if(v){v.visible=abre>.02&&!rx;if(v.visible){dobra.updateMatrixWorld(true);const a=V3(.52,.62,-1.12),b=corpo.worldToLocal(dobra.localToWorld(V3(.50,-.10,-.52)));v.position.lerpVectors(a,b,.5);v.scale.y=a.distanceTo(b);v.quaternion.setFromUnitVectors(V3(0,1,0),b.sub(a).normalize())}}
 if(fluxo.some(f=>f.im.visible)){tf=(tf+dt*.35)%1;const m=new T.Matrix4();for(const f of fluxo){for(let i=0;i<f.N;i++){{const q=f.c.getPoint((i/f.N+tf)%1),k=q.z<ZR[0]-.46?0:1;m.makeScale(k,k,k).setPosition(q)}f.im.setMatrixAt(i,m)}f.im.instanceMatrix.needsUpdate=true}d=true}
 if(lv?.v.modo===3&&dt){tp=(tp+dt)%.8;const on=tp<.42;if(on!==pOn){setas(on);d=true}}return d}
// com o capô fechado, o cofre não é desenhado
export const cofreVe=()=>{const v=(abre>.001||rx)&&!rx;if(MO.raiz&&MO.raiz.visible!==v)MO.raiz.visible=v};
export const capo=(on,ja)=>{alvo=on?1:0;if(ja)abre=alvo};export const capoAberto=()=>alvo>0;

// ---------- aplica um estado inteiro ----------
let seq=0;
export async function aplica(v,{escuro=false,fluxoAr=false}={}){const n=++seq,ps=[roda(v.roda)];if(v.pinca||v.pinca===undefined)ps.push(pinca(v.pinca));if(v.aero==='asa')ps.push(asa());if(v.capo==='saidas')ps.push(saidas());if(v.turbina)ps.push(turbina());
 const r=await Promise.allSettled(ps);if(n!==seq)return false;poe(false);
 pinta(M.lata,v.cor.hex,v.cor.tipo);for(const k of['teto','capo','retro','aero']){const c=v[k+'Cor']||v.cor;pinta(M[k],c.hex,c.tipo)}pinta(EX.saiaM,v.saia==='preta'?'#050506':v.cor.hex,v.saia==='preta'?'solida':v.cor.tipo);faixa.value=v.faixa||0;
 altura(v.hf,v.ht,v.susp,v.corMola);
 const o=v.vidro||0;vl.opacity=vt.opacity=.62+o*.32;vd.opacity=.42+o*.10;P.friso.material=v.gradeTipo==='preta'?piano:cromo;P.grade.material=v.gradeTipo==='cromo'?cromo:v.gradeTipo?piano:M.lata;P.retro.material=v.retroCromo?cromo:v.retroPreto?textu:M.retro;P.macaneta.material=v.macaneta?cromo:M.lata;if(v.friso&&!EX.friso){corpo.updateMatrixWorld(true);frisos();sombra(EX.friso)}if(EX.friso)EX.friso.visible=!!v.friso;EX.friso?.traverse(m=>{if(m.isMesh)m.material=v.friso==='cor'?M.lata:v.friso==='preto'?piano:cromo});
 for(const k of['lip','saia','difusor','scoop'])EX[k].visible=!!v[k];EX.esc.forEach((e,i)=>e.visible=i===(v.escape||0));EX.maior.visible=v.aero==='maior';P.antena.visible=v.antena!=='barbatana';EX.barb.visible=v.antena==='barbatana';P.capo.material=v.capo==='carbono'?carb:M.capo;
 if(EX.asa)EX.asa.visible=v.aero==='asa';if(EX.saidas)EX.saidas.visible=v.capo==='saidas';MO.cone.visible=!!v.filtro&&!v.turbina;MO.tubo.visible=!!v.filtro&&!v.turbina;MO.caixa.visible=!v.filtro&&!v.turbina;MO.bateria.visible=MO.agua.visible=!v.turbina;MO.escape.visible=!v.coletor;
 MO.cone.position.set(...MO.reto.p);MO.cone.quaternion.setFromUnitVectors(V3(0,0,1),V3(...MO.reto.d).normalize())
 MO.turbina.visible=!!v.turbina;MO.coletor.visible=!!v.coletor;MO.ic.visible=!!v.ic;MO.ligas.visible=!!(v.ic&&v.turbina);MO.press.visible=!!v.turbina&&!v.ic;MO.tu?.clock(v.ic?180:0);for(const f of fluxo)f.im.visible=!!(v.turbina&&v.ic)&&fluxoAr;
 luz(v,escuro);poe(quer);return r.some(x=>x.status==='rejected')?'erro':true}
export const info=()=>({geos:R.info.memory.geometries,tex:R.info.memory.textures,tri:R.info.render.triangles});
