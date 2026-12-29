// Chevrolet Celta 4 portas, 2006 a 2015, 1.0 VHC 8V Família I, e tudo que se troca nele, com o paredão de som. Metros; -Z é a frente, -X é o lado do motorista.
import * as T from './lib/three.module.js';
import {S,std,box,ss,semReflexo} from './garagem.js';
import {junta,filtro,cx} from './motor.js';
import {motorRocam,ROCAM} from './motores.js';
import {cano,luva,anel,ponteira,silencioso,turbo,bocas,frente} from './canos.js';
import {banco,bacia} from './cabine.js';import {poeVolante} from './volantes.js';
import {DS,ph,V3,cy,pinta,vidro,lente,plast,cromo,piano,textu,sombra,mesh,estrias,casca,pele,torno,tubo,curva,baixa,pega,espiral,suave,carbono,brilho,kelvin,molaM,hasteM,corpoAm,regM,escM,ferro,rimM,placaNeutra,rodagem,fundida} from './base.js';
export const car=new T.Group(),corpo=new T.Group(),P={};car.add(corpo);S.add(car);
const PR=.281,CY=PR,ZR=[-1.300,1.143],EE=2.443,HY=.945,HZ=-.945,TY=1.409,TZ=1.033,DZ=-.500;let ALTO=-.014;
const {rodas,roda,pinca,discoTras,original}=rodagem({car,PR,CY,ZR,BIT:.690,W:.0825,RAIO:{13:.177,14:.190,15:.203,16:.217,17:.230},furos:4,df:.128,dt:.118});

// ---------- materiais ----------
const pintura=()=>ph({color:0xffffff,clearcoat:1,clearcoatRoughness:.03}),M={lata:pintura(),teto:pintura(),capo:pintura(),retro:pintura(),aero:pintura()};
const vl=vidro(.42),vt=vidro(.42),vd=vidro(.30),aluM=std(0xa3a7a9,.42,.8,DS),polido=std(0xc9cdd0,.18,.95,DS),bor=std(0x101011,.85,0,DS),leite=ph({color:0xa39c82,roughness:.45,transparent:true,opacity:.93}),azul=ph({color:0x14315f,roughness:.45,clearcoat:.4}),quenteM=std(0x4a382e,.75,.4,DS),vermM=ph({color:0xa31712,roughness:.45,clearcoat:.5}),cintoM=std(0x8f1210,.85,0,DS),alcaM=std(0x141416,.95,0,DS),fibraM=ph({color:0x0b0b0c,roughness:.42,clearcoat:.5}),lipM=ph({color:0x0a0a0b,roughness:.6,clearcoat:.3,clearcoatRoughness:.35}),
 couro=std(0x17181a,.72,0,DS),tecido=std(0x26282b,.95,0,DS),painM=std(0x1b1c1e,.78,0,DS),cinzaM=std(0x2c2e31,.7,.05,DS),farolM=std(0xb9bdc0,.16,.95,DS),fundoF=std(0x2a2c2f,.45,.3,DS),mascM=std(0x141517,.35,.4,DS),lentF=ph({ior:2.2,color:0xe8f0f5,roughness:.02,envMapIntensity:1.5,transparent:true,opacity:.20,clearcoat:1,depthWrite:false,forceSinglePass:true}),lentT=ph({color:0x330406,roughness:.04,transparent:true,opacity:.10,clearcoat:1,depthWrite:false,forceSinglePass:true}),cano0=std(0x7a7772,.5,.7,DS);
const lanM=lente(0x9a0a0c,.70),setaM=std(0xc77a22,.25,.5,DS),baixoM=std(0xdfe5ea,.08,.4,DS),fumeM=lente(0x120405,.86),repM=std(0xb4b7b9,.25,.3,DS),tetoM=std(0x3f4142,.95,0,DS),freio3=lente(0x8a0a0c,.85),milhaM=std(0xdfe5ea,.1,.3,DS),drlM=std(0xc9cdd0,.2,.7,DS),luzT=std(0x7a0a0c,.3,.1,DS),casaM=std(0x43474b,.34,.75,DS);
for(const[m,c]of[[lanM,0xff0a03],[luzT,0xff0a03],[milhaM,0xffffff],[drlM,0xeaf2ff],[freio3,0xff0a03],[setaM,0xff8a10],[repM,0xff8a10],[baixoM,0xffffff]]){m.emissive=new T.Color(c);m.emissiveIntensity=0}
const altoM=std(0xdfe5ea,.08,.4,DS),plastC=std(0x232527,.62,0,DS),sTras=lente(0xc25a0a,.86),reM=lente(0xe8e2da,.72);altoM.emissive=new T.Color(0xffffff);altoM.emissiveIntensity=0;sTras.emissive=new T.Color(0xff8a10);sTras.emissiveIntensity=0;lentF.opacity=.30;
const logoM=ph({color:0xc9992a,metalness:.7,roughness:.25,clearcoat:1}),teM=std(0x43464b,.95,0,DS),painA=std(0x2b2d31,.80,0,DS),painB=std(0x55585d,.55,.15,DS),painC=std(0xa9acb0,.35,.55,DS),consM=std(0x26282b,.78,0,DS),forroM=std(0x303236,.95,0,DS),refM=std(0xc9cdd0,.14,.95,DS),luzB=lente(0xb01012,.80);
const MAT={lata:M.lata,mala:M.lata,teto:M.teto,capo:M.capo,retro:M.retro,espelho:cromo,borracha:bor,limpador:plast,grade:std(0x0e0f10,.55,.1,DS),pc_d:plastC,pc_t:plastC,seta:setaM,farol_lente:lentF,farol:refM,farol_caixa:mascC(),lanterna:lanM,lant_luz:luzB,lant_seta:sTras,milha:milhaM,milha_c:plast,macaneta:plast,fecho:plast,emblema_a:logoM,emblema_o:logoM,emblema_c:cromo,emblema_l:cromo,luz_placa:plast,vidro_tras:vt,vidro_lat:vl,vidro_diant:vd,
 forro_c:forroM,forro_t:tetoM,forro_tampa:forroM,forro_porta:forroM,painel:painA,painel_b:painB,painel_c:consM,painel_d:painC,mostrador:plast,console:consM,coifa:alcaM,manopla:plast,assoalho:std(0x1c1d1f,1,0,DS),caixa_roda:escM,bancoE:tecido,bancoD:tecido,bancoE_b:teM,bancoD_b:teM};
function mascC(){return std(0x1a1b1d,.5,.2,DS)}

// ---------- montagem ----------
const lanBase=std(0x1c0304,.5,.1,DS),dobra=new T.Group(),luzes=[],EX={},MO={},IN={},DT={};export{EX,MO,IN,DT};let carb,K;
const ray=new T.Raycaster(),bate=(o,d,ms)=>{ray.set(V3(...o),V3(...d));return ray.intersectObjects(ms.filter(Boolean),false)[0]},topo=(x,z,ms)=>{const h=bate([x,3,z],[0,-1,0],ms);return h&&h.point.y-corpo.position.y};
const tampa=new T.Group();
export async function monta(prog){const o=await baixa('celta',prog);carb=carbono();original(fundida('r10',4));
 // volante original: solto do carro para poder girar
 const vg=['volante','volante_c'].map(k=>{const g=o[k].geometry;delete o[k];g.translate(-VC[0],-VC[1],-VC[2]);g.rotateX(-VA);return g});delete o.fundo;
 for(const k in o){const q=new T.Mesh(o[k].geometry,MAT[k]||plast);if(!MAT[k])console.warn('sem material',k);q.name=k;P[k]=q;corpo.add(q);const oc=q.geometry.attributes._oc;if(oc&&/^(forro|painel|console|banco|assoalho)/.test(k))q.geometry.setAttribute('_oc',new T.BufferAttribute(Float32Array.from({length:oc.count},(_,i)=>oc.getX(i)*.72),1))}
 {const p=P.forro_c.geometry.attributes.position;for(let i=0;i<p.count;i++)p.setXYZ(i,p.getX(i)*.972,p.getY(i)-.018,p.getZ(i)-.012)} // o forro vinha colado na lataria
 {const g=P.emblema_l.geometry,p=g.attributes.position,I=g.index.array;g.computeBoundingBox();const m=g.boundingBox.min.z+g.boundingBox.max.z;for(let i=0;i<p.count;i++)if(p.getX(i)<0)p.setZ(i,m-p.getZ(i));for(let i=0;i<I.length;i+=3)if(p.getX(I[i])<0)[I[i],I[i+1]]=[I[i+1],I[i]];g.computeVertexNormals()} // o nome da versão vinha espelhado no lado do motorista
 car.updateMatrixWorld(true);
 dobra.position.set(0,HY,HZ);corpo.add(dobra);{const g=P.capo.geometry;g.translate(0,-HY,-HZ);const p=g.attributes.position,uv=new Float32Array(p.count*2);for(let i=0;i<p.count;i++){uv[i*2]=p.getX(i)*9;uv[i*2+1]=p.getZ(i)*9}g.setAttribute('uv',new T.BufferAttribute(uv,2));dobra.add(P.capo)}
 {const g=P.capo.geometry.clone(),n=g.attributes.normal,p=g.attributes.position;for(let i=0;i<p.count;i++)p.setXYZ(i,p.getX(i)*.975-n.getX(i)*.012,p.getY(i)-Math.max(0,n.getY(i))*.014,p.getZ(i)*.985-.006);P.capo_forro=mesh(g,std(0x1a1b1d,.8,.05,DS),dobra);P.capo_forro.name='capo_forro'}
 {const g=P.fundo=new T.Group();corpo.add(g);mesh(box(1.02,.012,2.95),escM,g,0,.215,-.12);for(const s of[-1,1])mesh(box(.44,.012,1.62),escM,g,s*.52,.205,-.10);mesh(box(1.06,.012,.62),escM,g,0,.300,1.36);for(const s of[-1,1])mesh(cx(.150,.56,.42,.03),fAcab(),g,s*.545,.525,1.180);g.traverse(m=>{m.name='fundo';m.userData.sem=1})}
 P.vareta=mesh(new T.CylinderGeometry(.004,.004,1,8),aluM,corpo);
 suspensao();exterior();farois();cofre();dentro(vg);detalhes();
 // tampa traseira: tudo o que abre junto vai para a dobradiça
 tampa.position.set(0,TY,TZ);corpo.add(tampa);for(const q of[P.mala,P.vidro_tras,P.forro_tampa,P.emblema_a,P.luz_placa,P.tampa_c,P.tampa_o,EX.aba,EX.asa,P.placaT])if(q){q.position.y-=TY;q.position.z-=TZ;tampa.add(q)}
 enxuga();sombra(car);
 semReflexo.push(MO.raiz,IN.raiz,P.fundo,P.vidro_tras,P.vidro_lat,P.vidro_diant,P.farol_lente,P.capo_forro)}

// atrás do vidro estriado: refletor espelhado, moldura e lâmpadas
function farolFundo(){P.farol_luz=new T.Group();P.farol_alto=new T.Group();corpo.add(P.farol_luz,P.farol_alto);
 // emblemas de trás separados dos da frente, para abrir com a tampa
 for(const[k,n]of[['emblema_c','tampa_c'],['emblema_o','tampa_o']]){const g=P[k].geometry,p=g.attributes.position,I=[...g.index.array],A=[],B=[];for(let i=0;i<I.length;i+=3)(p.getZ(I[i])>0?B:A).push(I[i],I[i+1],I[i+2]);const t=g.clone();g.setIndex(A);t.setIndex(B);P[n]=mesh(t,P[k].material,corpo);P[n].name=n}
 for(const s of[-1,1]){mesh(new T.SphereGeometry(.016,18,14),baixoM,P.farol_luz,s*.600,.655,-1.800).name='farol_bulbo';mesh(new T.SphereGeometry(.012,18,14),altoM,P.farol_alto,s*.500,.640,-1.850).name='farol_bulbo'}}
// centro de uma peça num dos lados do carro
const lado=(m,s)=>{const p=m.geometry.attributes.position,a=[9,9,9],b=[-9,-9,-9];for(let i=0;i<p.count;i++)if(p.getX(i)*s>0)[p.getX(i),p.getY(i),p.getZ(i)].forEach((v,k)=>{a[k]=Math.min(a[k],v);b[k]=Math.max(b[k],v)});return a.map((v,k)=>(v+b[k])/2)};
// ---------- suspensão: McPherson na frente, eixo de torção atrás ----------
const sus=new T.Group(),molas=[];car.add(sus);const f2=(a,b,r,m,p=sus)=>tubo([a,a.map((x,i)=>(x+b[i])/2),b],r,m,p,6);
function suspensao(){for(const s of[-1,1]){const g=new T.Group();g.position.set(s*.515,CY,ZR[0]);g.rotation.z=s*.08;sus.add(g);
  mesh(cy(.027,.029,.26),corpoAm,g,0,.14,0);mesh(cy(.066,.054,.012,32),corpoAm,g,0,.255,0);mesh(cy(.011,.011,.26,16),hasteM,g,0,.36,0);const anel=mesh(cy(.038,.038,.03),regM,g,0,.225,0),top=new T.Group();g.add(top);mesh(cy(.068,.068,.014,32),corpoAm,top);mesh(cy(.045,.055,.03,32),bor,top,0,.02,0);
  molas.push({t:0,mo:mesh(new T.BufferGeometry(),molaM,g),top,anel,base:.255,alt:.205,r:.055,f:.0066,n:5.5});mesh(box(.07,.11,.04),ferro,g,s*.03,.05,0);
  tubo([[s*.66,.215,ZR[0]],[s*.45,.205,ZR[0]+.02],[s*.30,.21,ZR[0]+.05]],.018,ferro,sus,16);tubo([[s*.30,.21,ZR[0]+.05],[s*.42,.205,ZR[0]+.20],[s*.64,.215,ZR[0]+.03]],.014,ferro,sus,16);f2([s*.72,CY,ZR[0]],[s*.18,CY+.03,ZR[0]-.02],.014,ferro);
  // atrás: eixo de torção com mola e amortecedor
  const z=ZR[1];tubo([[s*.615,CY,z],[s*.605,CY-.02,z-.16],[s*.57,CY+.01,z-.40]],.026,ferro,sus,22);mesh(box(.040,.13,.08),ferro,sus,s*.618,CY,z);mesh(cy(.042,.042,.08,24),bor,sus,s*.57,CY+.01,z-.40,[0,0,Math.PI/2]);
  const a=new T.Group();a.position.set(s*.560,CY-.045,z+.02);a.rotation.z=s*.05;sus.add(a);mesh(cy(.022,.024,.24),corpoAm,a,0,.12,0);mesh(cy(.0095,.0095,.30,14),hasteM,a,0,.36,0);const an2=mesh(cy(.052,.046,.016,30),regM,a,0,.135,0),tp=new T.Group();a.add(tp);mesh(cy(.056,.056,.012,32),corpoAm,tp);mesh(cy(.036,.050,.03,28),bor,tp,0,.02,0);
  molas.push({t:1,mo:mesh(new T.BufferGeometry(),molaM,a),top:tp,anel:an2,base:.145,alt:.260,r:.048,f:.0058,n:6.5})}
 mesh(box(1.16,.050,.060),ferro,sus,0,CY-.01,ZR[1]-.20);
 // linha de escape original
 {const o=P.escOrigC=new T.Group();sus.add(o);cano(LINHA,.0265,cano0,o,{raio:.10});silencioso(o,[.055,.185,.20],.060,.34,cano0,1.4)}
 mesh(box(.66,.04,.18),ferro,sus,0,.225,ZR[0]+.12)}
const LINHA=[[.055,.185,-1.370],[.055,.185,.62],[-.18,.215,.88],[-.18,.225,.98]];
let chM='';
export function altura(hf,ht,tipo='orig',corMola){const a=Math.atan((ht-hf)/1000/EE);corpo.rotation.x=a;corpo.position.y=ALTO-hf/1000+ZR[0]*Math.sin(a);molaM.color.set(corMola||'#1b1c1e');const ch=[hf,ht,tipo].join();if(ch===chM)return;chM=ch;
 for(const m of molas){const alt=Math.max(.10,m.alt+ALTO-(m.t?ht:hf)/1000);m.mo.geometry.dispose();m.mo.geometry=tipo==='ar'?new T.LatheGeometry([[.7,0],[1.15,.12],[1.2,.36],[.98,.5],[1.2,.64],[1.15,.88],[.7,1]].map(([x,y])=>new T.Vector2(m.r*x,alt*y)),32):espiral(m.r,alt,tipo==='orig'?m.n:m.n-1,m.f);m.mo.position.y=m.base;m.top.position.y=m.base+alt+.008;m.anel.visible=tipo==='rosca'}}
let girar=0;export const esterca=v=>{girar=v;vira()};export const grau=()=>Math.round(girar*38);const vira=()=>{for(const w of rodas)if(!w.t)w.g.rotation.y=grau()*Math.PI/180;IN.gira?.(girar)};
const fant=ph({color:0xa9bcc6,roughness:.15,transparent:true,opacity:.085,depthWrite:false,clearcoat:1}),some=/^(fundo|borracha|serig|grade|milha|limpador|macaneta|luz_placa|som|emb|tampa|fecho|espelho|farol|lant|seta|fresta|caixa_roda|repetidor|escape|lip|capo_forro)/;let rx=false,quer=false;
function poe(on){if(on===rx)return;rx=on;corpo.traverse(m=>{if(!m.isMesh||m.userData.fica)return;if(on){m.userData.x=[m.material,m.visible,m.castShadow];if(some.test(m.name)||m.userData.motor||m.isInstancedMesh)m.visible=false;else m.material=fant;m.castShadow=false}else if(m.userData.x){[m.material,m.visible,m.castShadow]=m.userData.x;delete m.userData.x}})}
export const raioX=on=>{quer=on;poe(on)};

// ---------- exterior ----------
// borda de baixo de uma chapa de poucos pontos: corta os triângulos em cada x. lado -1: frente
const corte=(m,lado,xm,zm,n=36)=>{const p=m.geometry.attributes.position,I=m.geometry.index.array,L=[];for(let i=0;i<=n;i++){const x=-xm+2*xm*i/n+1e-4,Q=[];for(let t=0;t<I.length;t+=3)for(let e=0;e<3;e++){const a=I[t+e],b=I[t+(e+1)%3],xa=p.getX(a),xb=p.getX(b);if((xa-x)*(xb-x)>0||xa===xb)continue;const u=(x-xa)/(xb-xa),z=p.getZ(a)+(p.getZ(b)-p.getZ(a))*u;if(lado*z>zm)Q.push([p.getY(a)+(p.getY(b)-p.getY(a))*u,lado*z])}const y=Math.min(...Q.map(q=>q[0]));L.push([x,y,lado*Math.max(...Q.filter(q=>q[0]<y+.035).map(q=>q[1]))])}return L};
const ledF=new T.MeshBasicMaterial({color:0x2a0404});
function exterior(){farolFundo();car.updateMatrixWorld(true);
 // aerofólio maior sobre o original do teto
 EX.aba=(()=>{const g=new T.Group(),S=[];for(let i=0;i<=44;i++){const u=-1+i/22,x=u*.560,at=z=>topo(Math.min(.500,Math.abs(x)),z,[P.mala,P.teto,P.lata])??1.40,c=.045*u*u,k=1-.5*Math.abs(u)**5,a=at(1.070),b=at(1.130),zt=1.330-c;S.push([[x,a-.004,1.062-c],[x,a+.010*k,1.095-c],[x,b+.026*k,1.170-c],[x,b+.030*k,1.250-c],[x,b+.026*k,zt],[x,b+.010*k,zt+.004],[x,b-.012,zt-.020],[x,b-.030,1.200-c]])}mesh(casca(S),M.aero,g);corpo.add(g);return g})();
 // queixo, spoiler e saias seguem o contorno medido na própria lataria
 {const yq=suave(corte(P.pc_d,-1,.40,1.80))[18][1],A=1.10,N=72,ms=[P.pc_d],R=[.09,.055,.02].map(d=>{let u=.9;const q=Array.from({length:N+1},(_,i)=>{const a=-A+2*A*i/N,D=[Math.sin(a),0,-Math.cos(a)],h=bate([D[0]*3,yq+d,-1.30+D[2]*3],[-D[0],0,-D[2]],ms);return u=h&&3-h.distance>.5?3-h.distance:u});return q.map((v,i)=>{const w=[];for(let k=-3;k<=3;k++)w.push(q[Math.min(N,Math.max(0,i+k))]);return w.reduce((x,y)=>x+y)/7})}),
  faixa=(f,m)=>mesh(pele(Array.from({length:N+1},(_,i)=>{const u=-1+2*i/N,a=u*A,k=ss(0,.13,1-Math.abs(u));return f(R[0][i],R[1][i],R[2][i],k).map(([r,y])=>[Math.sin(a)*r,yq+y,-1.30-Math.cos(a)*r])})),m,corpo);
  const lip=(d,m)=>faixa((a,b,c,k)=>[[c-.02,-.004],[c+.016*k,-.010],[c+(.022+d)*k,-.020-.010*k],[c+(.024+d)*k,-.024-.016*k],[c+(.010+d)*k,-.024-.022*k],[c-.05,-.030]],m);EX.lip=lip(.020,lipM);EX.lipM=lip(.012,M.aero)}
 {const g=EX.saia=new T.Group();for(const s of[-1,1]){const S=[];for(let i=0;i<=28;i++){const u=i/28,z=-.95+u*1.74,xo=Math.abs(bate([s*2,.300,z],[-s,0,0],[P.lata])?.point.x??.790),k=Math.min(1,Math.min(u,1-u)*8+.10);S.push([[s*(xo-.03),.272,z],[s*(xo+.006),.262,z],[s*(xo+.032*k),.236,z],[s*(xo+.036*k),.214,z],[s*(xo+.022*k),.205,z],[s*(xo-.05),.211,z]])}mesh(casca(S),M.aero,g)}corpo.add(g)}
 // escape: abafador atravessado e ponta do lado do motorista, na altura da peça do modelo
 {const inox=std(0xc9cdd0,.20,.95,DS),x=-.470,y=.235,caixa=(g,m,r,len)=>{const q=silencioso(g,[.05,.262,1.52],r,len,m,1);q.rotation.y=Math.PI/2;q.scale.set(1.35,.85,1);cano([[-.18,.225,.96],[-.18,.262,1.14],[-.18,.262,1.46]],.0265,m,g,{raio:.10});cano([[.06-len/2,.262,1.52],[x,.262,1.52],[x,y,1.68],[x,y,1.76]],.030,m,g,{raio:.05})};
  P.escOrigB=new T.Group();corpo.add(P.escOrigB);caixa(P.escOrigB,cano0,.080,.60);
  EX.esc=[1,2,3].map(i=>{const g=new T.Group();corpo.add(g);const t=new T.Group();g.add(t);t.position.set(x,y,1.592);ponteira([0,.042,.050,.054][i],.200,i===3?ph({color:0x9aa2c4,metalness:1,roughness:.16}):polido,t,escM);anel(g,[x,y,1.604],[0,0,1],.040);caixa(g,i<2?cano0:inox,i===3?.074:.080,i===3?.48:.58);return g});
  EX.linha=new T.Group();sus.add(EX.linha);cano(LINHA,.034,inox,EX.linha,{raio:.12});silencioso(EX.linha,[.055,.185,.20],.052,.30,inox,1.3)}
 {const m=placaNeutra(),h=bate([0,.392,-5],[0,0,1],[P.pc_d]),q=[.70,.80].map(y=>bate([.1,y,5],[0,0,-1],[P.mala])?.point.z??1.66);P.placaD=mesh(box(.40,.13,.004),m,corpo,0,.392,(h?.point.z??-2.09)-.006,[.03,Math.PI,0]);P.placaT=mesh(box(.40,.13,.004),m.clone(),corpo,0,.755,Math.max(...q)+.006,[-Math.atan2(q[1]-q[0],.10),0,0]);P.placaT.material.emissiveMap=m.map}}


// ---------- luzes ----------
const LZ={halo:{}};
const halo=(k,x,y,z,s)=>{const m=new T.Sprite(new T.SpriteMaterial({map:brilho,blending:T.AdditiveBlending,depthWrite:false,depthTest:false,transparent:true}));m.userData.n=V3(Math.sign(x)*.30,.08,z<0?-1:1).normalize();m.position.set(x,y,z);m.scale.setScalar(s);corpo.add(m);(LZ.halo[k]??=[]).push(m)};
function farois(){for(const s of[-1,1]){const l=lado(P.lanterna,s),t=lado(P.seta,s),q2=lado(P.lant_seta,s);
  halo('baixo',s*.600,.655,-1.96,.62);halo('alto',s*.500,.640,-2.00,.50);halo('lanterna',l[0],l[1],l[2]+.10,.46);halo('freio',l[0],l[1],l[2]+.12,.74);halo('seta',t[0],t[1],t[2]-.10,.36);halo('seta',q2[0],q2[1],q2[2]+.10,.34);
  const q=new T.SpotLight(0xffffff,0,11,.52,.75,1.4);q.position.set(s*.58,.655,-2.05);q.target.position.set(s*.66,-.02,-5.7);corpo.add(q,q.target);luzes.push(q)}
 LZ.tr=new T.PointLight(0xff2010,0,3.2,1.8);LZ.tr.position.set(0,.80,2.55);corpo.add(LZ.tr)}
const dv=V3(),pv=V3();export function olha(cam){for(const k in LZ.halo)for(const h of LZ.halo[k])if(h.visible){h.getWorldPosition(pv);dv.copy(cam.position).sub(pv).normalize();h.material.opacity=ss(.05,.55,dv.dot(h.userData.n))}}
let lv=null,pOn=null;const pisca=0;
export function luz(v,escuro){lv={v,escuro};const m=v.modo||0,on=m>0,al=m===2,fr=m===4,c=new T.Color(...(kelvin[v.temp]||kelvin.quente)),fu=v.lantTipo==='fume';P.farol.material=v.mascara?mascM:refM;altoM.emissive.copy(c);altoM.emissiveIntensity=al?6:0;P.lant_seta.material=fu?fumeM:sTras;P.lant_luz.material=fu?fumeM:luzB;P.lanterna.material=fu?fumeM:lanM;drlM.emissiveIntensity=on?.55:.10;milhaM.emissive.copy(c);milhaM.emissiveIntensity=on&&v.det?.milha?4:0;luzT.emissiveIntensity=!on?0:(fr?3.2:1.3)*(fu?.5:1);
 baixoM.emissive.copy(c);baixoM.emissiveIntensity=on?6:0;for(const l of luzes){l.color.copy(c);l.intensity=on?(escuro?70:30)*(al?1.7:1):0;l.target.position.y=al?.5:-.02}
 for(const q of[lanM,freio3])q.emissiveIntensity=!on?0:(fr?1.9:.42)*(fu?.6:1);fumeM.emissive.set(0xff0a03);fumeM.emissiveIntensity=!on?0:fr?.7:.10;ledF.color.setRGB(fr?6:.16,fr?.3:.02,fr?.15:.02);LZ.tr.intensity=!on?0:(fr?3.4:.9)*(fu?.5:1);const q=P.placaT.material;q.emissive.set(0xffc98a);q.emissiveIntensity=on?.3:0;if(IN.mostr)IN.mostr.emissiveIntensity=on?1.3:.30;
 const V=new T.Color(1,.06,.03),K={baixo:[on,c,escuro?1.5:.8],alto:[al,c,1.2],lanterna:[on,V,fu?.14:.32],freio:[fr,V,fu?.35:.7],seta:[false,V,0]};for(const k in K)for(const h of LZ.halo[k]){h.visible=!!K[k][0];h.material.color.copy(K[k][1]).multiplyScalar(K[k][2])}pOn=null;setas(m===3)}
function setas(on){if(on===pOn)return;pOn=on;setaM.emissiveIntensity=sTras.emissiveIntensity=on?3:0;const A=new T.Color(1,.42,.03);for(const h of LZ.halo.seta){h.visible=on;h.material.color.copy(A).multiplyScalar(.85)}}

// ---------- cofre: motor atravessado, escape na frente e admissão atrás ----------
const fluxo=[];let abre=0,alvo=0;const TB={flange:ROCAM.flange,giro:Math.PI,esc:.135,saida:180};
function cofre(){const Rz=MO.raiz=new T.Group();corpo.add(Rz);Rz.position.z=DZ;const topoG=(x,z,m)=>topo(x,z+DZ,m),larg=z=>{let x=.76;while(x>.42&&topoG(x,z,[P.capo])==null)x-=.01;return x},ZG=ZR[0]-DZ;for(const k of['fixo','caixa','intake','turbina','ligas','press','rad','radA'])Rz.add(MO[k]=new T.Group());Rz.add(MO.ic=new T.Group());K=MO.k=motorRocam('1.0  VHC');Rz.add(K.raiz);const f=MO.fixo;
 // laterais, torres, longarinas, parede e travessa da frente
 for(const s of[-1,1]){const S=[];for(let i=0;i<=15;i++){const z=-1.360+i*.0520,w=Math.max(.50,larg(Math.min(z,-.66))),y=(topoG(s*(w-.05),Math.min(z,-.66),[P.capo])??.84)-.032;S.push([[s*(w+.004),y-.012,z],[s*(w-.040),y-.014,z],[s*(w-.065),y-.030,z],[s*Math.min(.585,w-.07),y-.18,z],[s*Math.min(.560,w-.08),.44,z],[s*Math.min(.52,w-.10),.34,z],[s*Math.min(.52,w-.10),.32,z],[s*(w-.02),.32,z]])}mesh(casca(S),M.lata,f);
  mesh(cy(.082,.108,.26,40),M.lata,f,s*.490,.655,ZG);mesh(cy(.050,.050,.010,32),bor,f,s*.490,.787,ZG);mesh(cy(.011,.011,.022,12),aluM,f,s*.490,.799,ZG);mesh(box(.07,.08,.86),M.lata,f,s*.46,.29,-1.00)}
 {const S=[];for(let i=0;i<=24;i++){const x=-.66+i*.055,y=Math.min(.885,(topoG(x,-.665,[P.capo])??.90)-.026);S.push([[x,y,-.545],[x,y,-.615],[x,y-.020,-.622],[x,y-.022,-.592],[x,.30,-.585],[x,.30,-.570]])}mesh(casca(S),M.lata,f)}
 {const S=[];for(let i=0;i<=20;i++){const x=-.46+i*.046,y=(topoG(x,-1.410,[P.capo])??.70)-.028;S.push([[x,y-.055,-1.440],[x,y-.006,-1.435],[x,y,-1.425],[x,y,-1.350],[x,y-.030,-1.345]])}mesh(casca(S,false),M.lata,f);mesh(box(.92,.05,.05),M.lata,f,0,.285,-1.36)}
 // radiador e ventoinha
 const YR=.475,ZF=-1.365,rad=(g,m1,m2,esp)=>{mesh(box(.60,.34,esp),m2,g,0,YR,ZF);for(const s of[-1,1])mesh(cx(.038,.37,esp+.016,.010),m1,g,s*.318,YR,ZF);const n=62,a=new T.InstancedMesh(box(.0022,.34,esp+.004),m1,n),q=new T.Matrix4();for(let i=0;i<n;i++){q.setPosition(-.293+i*.0096,YR,ZF);a.setMatrixAt(i,q)}g.add(a)};rad(MO.rad,plast,std(0x3a3d40,.6,.5,DS),.026);rad(MO.radA,polido,std(0x73787b,.5,.7,DS),.036);
 mesh(new T.TorusGeometry(.140,.009,8,40),plast,f,-.13,YR,-1.330);for(let i=0;i<6;i++){const b=mesh(box(.030,.128,.004),plast,f,-.13+Math.sin(i*1.0472)*.060,YR+Math.cos(i*1.0472)*.060,-1.330);b.rotation.z=-i*1.0472}mesh(cy(.032,.032,.028,24),plast,f,-.13,YR,-1.323,[Math.PI/2,0,0]);
 cano([[-.318,.610,-1.355],[-.318,.610,-1.280],[-.262,.615,-1.170],[-.262,.640,-.965],[-.160,.640,-.965]],.0155,bor,f,{raio:.05});anel(f,[-.180,.640,-.965],[1,0,0],.017);cano([[.318,.350,-1.355],[.318,.350,-1.285],[.350,.365,-1.14],[.350,.560,-.830],[.260,.600,-.815]],.0155,bor,f,{raio:.05});
 // hidrovácuo, cilindro, bateria, reservatórios e cabos
 mesh(cy(.092,.092,.050,40),escM,f,-.420,.700,-.640,[Math.PI/2,0,0]);mesh(cy(.074,.092,.018,40),escM,f,-.420,.700,-.674,[Math.PI/2,0,0]);mesh(cy(.016,.016,.08,20),aluM,f,-.420,.700,-.715,[Math.PI/2,0,0]);mesh(cx(.048,.040,.074,.012),leite,f,-.420,.737,-.715);mesh(cy(.020,.020,.014,20),plast,f,-.420,.764,-.715);
 mesh(cx(.150,.150,.200,.010),plast,f,.420,.520,-1.180);mesh(cx(.152,.016,.202,.010),std(0x2f5f8f,.55,0,DS),f,.420,.602,-1.180);for(const z of[-1.25,-1.11])mesh(cy(.009,.011,.018,16),aluM,f,.385,.618,z);tubo([[.385,.624,-1.11],[.36,.650,-1.06],[.33,.62,-1.02],[.30,.56,-1.0]],.007,cintoM,f,24);tubo([[.385,.624,-1.25],[.44,.640,-1.29],[.50,.54,-1.29]],.007,bor,f,20);
 mesh(cx(.105,.115,.115,.025),leite,f,.400,.690,-.680);mesh(cy(.024,.024,.020,20),ph({color:0x1b57a8,roughness:.5}),f,.400,.756,-.680);tubo([[.36,.66,-.70],[.33,.64,-.74],[.30,.61,-.80]],.010,bor,f,20);mesh(cx(.120,.040,.085,.012),plast,f,.170,.775,-.640);
 tubo([[-.545,.690,-1.18],[-.545,.735,-1.05],[-.555,.765,-.80],[-.48,.790,-.635],[0,.800,-.632],[.40,.795,-.632]],.009,std(0x17181a,.9,0,DS),f,60);tubo([[.02,.800,-.632],[.02,.760,-.70],[.02,.725,-.80]],.007,std(0x17181a,.9,0,DS),f,24);
 const [bx,by,bz]=ROCAM.borboleta;
 // caixa de ar de fábrica, em cima do câmbio, e duto com sanfona até a borboleta
 {const a=MO.caixa;mesh(cx(.190,.080,.200,.03),plast,a,-.330,.585,-1.040);mesh(cx(.182,.040,.192,.03,.008),std(0x1b1c1e,.75,0,DS),a,-.330,.645,-1.040);for(const x of[-.40,-.26])mesh(box(.012,.028,.014),aluM,a,x,.622,-.936);cano([[-.330,.650,-.945],[-.330,by-.006,bz],[bx+.004,by-.006,bz]],.0335,bor,a,{raio:.10});for(let i=0;i<4;i++)anel(a,[-.330,.650,-.925+i*.014],[0,0,1],.0345,bor);luva(a,[bx-.004,by-.006,bz],[1,0,0],.0335,.030,bor);cano([[-.330,.590,-1.135],[-.330,.590,-1.230],[-.380,.570,-1.300]],.026,bor,a,{raio:.05})}
 // intake: cano de alumínio e cone, cada ponta com a sua luva
 {const a=MO.intake,z=-.900;cano([[bx-.004,by-.006,bz],[-.325,by-.006,bz],[-.325,by-.006,z]],.0335,polido,a,{raio:.070});luva(a,[bx-.006,by-.006,bz],[1,0,0],.0335,.044,azul);const c=filtro();c.scale.setScalar(.92);c.rotation.y=Math.PI;c.position.set(-.325,by-.006,z-.034);a.add(c);anel(a,[-.325,by-.006,z+.004],[0,0,1],.0355)}
 // intercooler atrás da entrada do para-choque
 {const ic=MO.ic,al=std(0xb4b8ba,.3,.85,DS),z=-1.450,y=.360;mesh(box(.50,.130,.044),std(0x6d7173,.5,.7,DS),ic,0,y,z);const n=25,a=new T.InstancedMesh(box(.49,.0022,.048),al,n),q=new T.Matrix4();for(let i=0;i<n;i++){q.setPosition(0,y-.060+i*.005,z);a.setMatrixAt(i,q)}ic.add(a);for(const s of[-1,1])mesh(cx(.045,.137,.052,.012),al,ic,s*.268,y,z)}
 const lig=(g,pts,raio=.05)=>{const r=.0235,c=cano(pts,r,azul,g,{raio});for(const u of[0,1]){const p=c.getPointAt(u),d=c.getTangentAt(u),k=u?-.012:.012;luva(g,[p.x+d.x*k,p.y+d.y*k,p.z+d.z*k],[d.x,d.y,d.z],r)}return c},b=bocas(TB),A=b.saida.p,yb=by-.006;
 const quente=lig(MO.ligas,[A,[A[0],.235,A[2]],[.375,.235,A[2]],[.375,.300,-1.330],[.375,.360,-1.450],[.288,.360,-1.450]],.045),fria=lig(MO.ligas,[[-.288,.360,-1.450],[-.385,.360,-1.450],[-.395,.380,-1.345],[-.375,.600,-1.215],[-.335,yb,-1.080],[-.335,yb,bz],[bx-.004,yb,bz]],.055);
 lig(MO.press,[A,[A[0],.240,A[2]],[-.375,.240,A[2]],[-.375,.600,-1.215],[-.335,yb,-1.080],[-.335,yb,bz],[bx-.004,yb,bz]],.055);
 {const e=b.escape;cano([e.p,frente(e,.075),[e.p[0]+.075,.215,e.p[2]],[.055,.185,-1.000],[.055,.185,-.870]],.027,quenteM,MO.turbina,{raio:.05});luva(MO.turbina,frente(e,.006),e.d,.028,.020,quenteM)}
 for(const k of['fixo','caixa','intake','ligas','press'])junta(MO[k]);for(const k in MO)if(MO[k]?.isObject3D)MO[k].traverse(m=>m.userData.motor=1);
 const cam=(pts,cor)=>{const N=9,im=new T.InstancedMesh(new T.SphereGeometry(.0085,12,8),new T.MeshBasicMaterial({color:new T.Color(cor).multiplyScalar(1.6),depthTest:false,transparent:true,opacity:.95}),N);im.renderOrder=6;im.userData.motor=1;im.frustumCulled=false;Rz.add(im);im.visible=false;fluxo.push({c:pts.getPoint?pts:curva(pts),im,N})};cam(quente,'#ff7a3c');cam([[.26,.360,-1.480],[0,.360,-1.485],[-.26,.360,-1.480]],'#ffd27a');cam(fria,'#7fd0ff')}
async function turbina(){const o=await pega('turbo');if(MO.tu)return;MO.tu=turbo(o,filtro,MO.turbina,TB);sombra(MO.turbina)}

// ---------- interior: todo desenhado; o modelo só traz a casca ----------
const tela=(w,h,f,e=.3)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return new T.MeshStandardMaterial({map:t,roughness:.4,emissive:0xffffff,emissiveMap:t,emissiveIntensity:e})};
const dial=(x,cx0,cy0,r,n,passo,ini,p)=>{x.strokeStyle='#eceae4';x.fillStyle='#eceae4';x.font=`600 ${r*.20|0}px "Barlow Condensed",sans-serif`;x.textAlign='center';x.textBaseline='middle';for(let i=0;i<=n*2;i++){const a=2.36+i*4.71/(n*2),g=i%2;x.lineWidth=g?2:4;x.beginPath();x.moveTo(cx0+Math.cos(a)*r,cy0+Math.sin(a)*r);x.lineTo(cx0+Math.cos(a)*r*(g?.92:.86),cy0+Math.sin(a)*r*(g?.92:.86));x.stroke();if(!g)x.fillText(String(ini+i/2*passo),cx0+Math.cos(a)*r*.70,cy0+Math.sin(a)*r*.70)}const a=2.36+p*4.71;x.strokeStyle='#e8481c';x.lineWidth=5;x.beginPath();x.moveTo(cx0,cy0);x.lineTo(cx0+Math.cos(a)*r*.84,cy0+Math.sin(a)*r*.84);x.stroke();x.fillStyle='#1a1a1b';x.beginPath();x.arc(cx0,cy0,r*.13,0,7);x.fill()};
const VC=[-.3065,.8626,-.5766],VA=1.170;
function dentro(vg){const G=IN.raiz=new T.Group();corpo.add(G);G.position.set(0,.045,-.600);const X=-.357,f=IN.painel=new T.Group();G.add(f);
 // quadro de instrumentos, no lugar da chapa lisa do modelo
 {const m=IN.mostr=tela(560,190,x=>{x.fillStyle='#0a0b0d';x.fillRect(0,0,560,190);dial(x,135,100,84,8,'',' ',.02);dial(x,425,100,84,11,20,0,.01);x.fillStyle='#e9a21a';x.fillRect(230,62,100,58);x.fillStyle='#1b1204';x.font='700 34px "Barlow Condensed",sans-serif';x.textAlign='center';x.fillText('084 512',280,102)}),g=P.mostrador.geometry,p=g.attributes.position;g.computeBoundingBox();const b=g.boundingBox,uv=new Float32Array(p.count*2);for(let i=0;i<p.count;i++){uv[i*2]=(p.getX(i)-b.min.x)/(b.max.x-b.min.x);uv[i*2+1]=(p.getY(i)-b.min.y)/(b.max.y-b.min.y)}g.setAttribute('uv',new T.BufferAttribute(uv,2));P.mostrador.material=m}
 // o modelo não traz banco de trás: desenhado
 {const g=IN.tras=new T.Group();corpo.add(g);mesh(cx(1.16,.15,.47,.06,.025),tecido,g,0,.480,.560);for(const s of[-1,1]){mesh(cx(.40,.03,.40,.05,.014),teM,g,s*.31,.552,.545);mesh(cx(.57,.13,.58,.06,.025),tecido,g,s*.290,.740,.840,[Math.PI/2-.30,0,0]);mesh(cx(.38,.03,.42,.05,.014),teM,g,s*.300,.760,.772,[Math.PI/2-.30,0,0]);mesh(cx(.24,.05,.14,.03,.015),tecido,g,s*.31,1.075,.930,[Math.PI/2-.30,0,0])}mesh(box(1.10,.20,.40),escM,g,0,.36,.60)}
 {const g=IN.cob=new T.Group();corpo.add(g);mesh(box(1.02,.014,.42),forroM,g,0,.930,1.215)}
 for(const[x,w]of[[-.47,.045],[-.37,.06],[-.26,.045]])mesh(box(w,.065,.012),bor,f,x,.375,-.20,[-.4,0,0]);
 const vol=(m)=>{const g=new T.Group(),e=new T.Group();g.position.set(VC[0],VC[1]-.045,VC[2]+.600);g.rotation.x=VA;g.add(e);G.add(g);m(e);g.userData.e=e;return g};
 IN.volO=vol(g=>{mesh(vg[0],couro,g);mesh(vg[1],logoM,g)});
 IN.volante=vol(g=>{});mesh(cy(.024,.036,.12,24),plast,IN.volante,0,-.075,0);IN.gira=v=>{for(const q of[IN.volO,IN.volante])q.userData.e.rotation.y=v*3};
 // bancos concha e cinto
 const bc=x=>{const g=banco(carb,x);g.position.set(x,-.015,.190);return g};G.add(IN.concha=bc(X),IN.carona=bc(-X));IN.cinto=new T.Group();IN.cinto.position.set(0,-.015,.190);G.add(IN.cinto);const fita=(pts,x)=>mesh(casca(pts.map(([dx,y,z])=>[[x+dx-.024,y,z],[x+dx+.024,y,z],[x+dx+.024,y+.003,z+.003],[x+dx-.024,y+.003,z+.003]])),cintoM,IN.cinto);
 for(const s of[-1,1]){fita([[s*.10,.95,.80],[s*.09,.955,.62],[s*.08,.90,.545],[s*.065,.74,.505],[s*.045,.60,.455],[s*.02,.535,.38]],X);fita([[s*.24,.40,.44],[s*.20,.52,.40],[s*.10,.535,.37],[0,.535,.36]],X)}mesh(cy(.032,.032,.018,24),polido,IN.cinto,X,.54,.365,[.3,0,0]);
 {const g=IN.ext=new T.Group();G.add(g);mesh(cy(.055,.055,.30,28),vermM,g,.36,.31,.06,[0,0,Math.PI/2]);mesh(cy(.02,.05,.04,20),cromo,g,.19,.31,.06,[0,0,Math.PI/2]);for(const x of[.28,.44])mesh(new T.TorusGeometry(.058,.005,8,32),polido,g,x,.31,.06,[0,Math.PI/2,0])}
 {const g=IN.bola=new T.Group();g.position.set(.028,.525,.095);G.add(g);mesh(cy(.006,.006,.07,14),polido,g,0,.03,0);IN.bolaE=mesh(new T.SphereGeometry(.026,28,20),polido,g,0,.078,0)}
 {const g=IN.alav=new T.Group();g.position.set(.075,.475,.20);G.add(g);mesh(box(.05,.012,.16),aluM,g,0,.005,0);const h=new T.Group();h.rotation.x=.18;g.add(h);mesh(cy(.009,.011,.36,16),polido,h,0,.19,0);mesh(cy(.016,.015,.12,20),alcaM,h,0,.365,0);mesh(cy(.014,.014,.10,18),aluM,g,0,.045,.055,[Math.PI/2,0,0])}
 {const m=tela(480,276,x=>{x.fillStyle='#07090b';x.fillRect(0,0,480,276);x.textAlign='center';[['RPM','820'],['MAP','-0,64'],['LAMBDA','0,95'],['ÁGUA','86°'],['ÓLEO','4,1'],['BATERIA','14,1']].forEach(([a,b],i)=>{const X=80+i%3*160,Y=(i/3|0)*138;x.strokeStyle='#223039';x.lineWidth=3;x.strokeRect(X-76,Y+4,152,130);x.fillStyle='#7fd0ff';x.font='600 28px "Barlow Condensed",sans-serif';x.fillText(a,X,Y+40);x.fillStyle='#f2f2ee';x.font='700 60px "Barlow Condensed",sans-serif';x.fillText(b,X,Y+104)})},.9);const g=IN.ft=new T.Group();G.add(g);g.position.set(-.075,.985,-.150);g.rotation.set(-.16,-.30,0,'YXZ');mesh(box(.132,.084,.020),piano,g,0,0,-.0105);mesh(new T.PlaneGeometry(.108,.062),m,g,-.004,0,.0006);mesh(box(.03,.05,.012),plast,g,0,-.045,-.018)}
 const mR=tela(128,128,x=>{x.fillStyle='#0b0c0e';x.fillRect(0,0,128,128);dial(x,64,64,56,4,'',' ',.4)}),rel=(p,x,y,z,ry,r=.026)=>{const o=new T.Group();o.position.set(x,y,z);o.rotation.set(-.20,ry,0,'YXZ');p.add(o);mesh(cy(r+.004,r+.001,.045,32),plast,o,0,0,-.012,[Math.PI/2,0,0]);mesh(new T.TorusGeometry(r+.001,.0022,8,36),polido,o,0,0,.011);mesh(new T.CircleGeometry(r,36),mR,o,0,0,.0112)};
 {const g=IN.relogios=new T.Group();G.add(g);for(const i of[-1,0,1])rel(g,.150+i*.064,1.000,-.200,-.30);mesh(box(.20,.012,.05),plast,g,.150,.966,-.210)}{const g=IN.relTurbo=new T.Group();G.add(g);rel(g,-.610,1.00,-.120,.40);mesh(cy(.008,.010,.10,14),plast,g,-.618,.95,-.140)}}
// ---------- paredão: caixa de woofers no porta-malas e painel pendurado na tampa aberta ----------
const somM={verm:ph({color:0xa01210,roughness:.4,clearcoat:.5,side:2}),branco:ph({color:0xd9dcdd,roughness:.45,clearcoat:.3,side:2}),preto:std(0x131415,.7,.05,DS)};
// falantes desenhados, virados para trás (+z): perfil [raio, z] girado
function falantes(cx_,tp){const gira=(p,m,g,x,y,z,n=40)=>mesh(new T.LatheGeometry(p.map(([r,q])=>new T.Vector2(r,q)),n),m,g,x,y,z,[Math.PI/2,0,0]),pap=std(0x26272a,.92,0,DS),bord=std(0x0c0c0d,.55,0,DS),crom=std(0xd2d5d8,.16,.95,DS),cob=std(0xb5652a,.3,.8,DS),copo=ph({color:0x0d0d0e,roughness:.3,clearcoat:.8}),aro=std(0x3a3d41,.4,.6,DS);
 // alto-falante: aro, borda em meia cana, cone e calota
 const fal=(g,x,y,z,R,cal)=>{gira([[R*.86,-.004],[R*.86,.006],[R*.99,.006],[R,0],[R,-.008]],aro,g,x,y,z,56);for(let i=0;i<8;i++){const a=(i+.5)*Math.PI/4;mesh(cy(R*.022,R*.022,.004,10),crom,g,x+Math.cos(a)*R*.93,y+Math.sin(a)*R*.93,z+.007,[Math.PI/2,0,0])}const M=[];for(let i=0;i<=12;i++){const a=Math.PI*i/12;M.push([R*(.79+.07*Math.cos(a)),.003+R*.075*Math.sin(a)])}gira(M,bord,g,x,y,z,56);gira([[R*.72,.002],[R*.60,-R*.07],[R*.45,-R*.17],[R*.30,-R*.29]],pap,g,x,y,z,56);const D=[];for(let i=0;i<=10;i++){const a=i/10*Math.PI/2;D.push([R*.33*Math.cos(a),-R*.27+R*.15*Math.sin(a)])}gira(D,cal,g,x,y,z)};
 for(const[x,y]of[[-.251,1.156],[-.251,.614],[.243,.616],[.243,1.160]])fal(cx_,x,y,.800,.222,copo);
 for(const x of[-.293,.011,.309])for(const y of[1.436,1.715])fal(tp,x,y,1.652,.123,crom);
 // corneta: boca que abre em curva, garganta e difusor de cobre
 const B=[];for(let i=0;i<=16;i++){const u=i/16;B.push([.014+.056*Math.pow(u,2.3)+.004*u,-.115+.115*u])}B.push([.077,.003],[.078,-.002]);
 for(const x of[-.7525,-.5535,.5425,.7415])for(const y of[1.275,1.440,1.606,1.771]){gira(B,crom,tp,x,y,1.780,44);gira([[0,-.060],[.006,-.075],[.013,-.112]],cob,tp,x,y,1.780,20)}
 // supertweeter: aro cromado com bala no meio
 for(const x of[-.258,-.157,-.055,.048,.151,.252]){gira([[.040,-.020],[.041,.004],[.036,.007],[.024,-.010],[.015,-.018]],crom,tp,x,1.2505,1.778,36);gira([[0,.010],[.006,.006],[.011,-.006],[.012,-.018]],cob,tp,x,1.2505,1.778,24)}
 mesh(cx(.735,.082,.030,.008),plast,tp,.004,1.909,1.764);
 // laterais e piso do porta-malas em volta da caixa
 mesh(box(1.20,.014,.62),fAcab(),cx_,0,.330,1.30)}
let acab;const fAcab=()=>acab??=std(0x1b1c1e,1,0,DS);
async function paredao(){if(IN.som)return;const o=await pega('paredao');if(IN.som)return;const g=IN.som=new T.Group();corpo.add(g);g.userData={cx:new T.Group(),tp:new T.Group()};g.add(g.userData.cx,g.userData.tp);
 for(const k in o){const[l,c]=k.split('_'),m=mesh(o[k].geometry,somM[c]||plast,g.userData[l]);if(c==='tela'){const p=o[k].geometry.attributes.position,b=(o[k].geometry.computeBoundingBox(),o[k].geometry.boundingBox),uv=new Float32Array(p.count*2);for(let i=0;i<p.count;i++){uv[i*2]=(p.getX(i)-b.min.x)/(b.max.x-b.min.x);uv[i*2+1]=(p.getY(i)-b.min.y)/(b.max.y-b.min.y)}o[k].geometry.setAttribute('uv',new T.BufferAttribute(uv,2));m.material=tela(720,64,x=>{x.fillStyle='#050506';x.fillRect(0,0,720,64);for(let i=0;i<40;i++){const h=2+Math.round(5*Math.abs(Math.sin(i*1.9)+Math.sin(i*.63))/2);for(let j=0;j<h;j++){x.fillStyle=j>5?'#ff3b1f':j>3?'#ffc21f':'#2fe06a';x.fillRect(i*18+2,55-j*7,14,5)}}},1.2)}}
 falantes(g.userData.cx,g.userData.tp);for(const q of[g.userData.cx,g.userData.tp])junta(q);g.traverse(m=>m.name='som');sombra(g)}
function detalhes(){const az=ph({color:0x1d4fa0,roughness:.45,clearcoat:.5}),z=ZR[1];
 {const q=DT.torre=new T.Group();MO.raiz.add(q);for(const s of[-1,1]){mesh(cy(.082,.082,.006,36),polido,q,s*.490,.803,ZR[0]-DZ);mesh(box(.05,.022,.05),polido,q,s*.455,.813,ZR[0]-DZ)}tubo([[-.450,.815,ZR[0]-DZ],[-.30,.819,ZR[0]-DZ+.10],[0,.821,ZR[0]-DZ+.12],[.30,.819,ZR[0]-DZ+.10],[.450,.815,ZR[0]-DZ]],.0115,vermM,q,20);q.traverse(m=>m.userData.motor=1)}
 {const q=DT.estab=new T.Group();sus.add(q);tubo([[-.57,CY-.02,z-.03],[-.54,CY-.03,z-.12],[-.46,CY-.05,z-.16],[0,CY-.055,z-.17],[.46,CY-.05,z-.16],[.54,CY-.03,z-.12],[.57,CY-.02,z-.03]],.0125,az,q,60)}
 {const q=DT.blocante=new T.Group();sus.add(q);mesh(cy(.072,.072,.09,8),az,q,-.12,CY+.01,-1.30,[0,0,Math.PI/2])}}
function enxuga(){const vivo=new Set([...molas.flatMap(m=>[m.mo,m.top,m.anel]),DT.estab,DT.blocante,P.escOrigC,EX.linha]),f=new T.Group();for(const o of[...sus.children])if(!vivo.has(o)&&!o.isGroup)f.add(o);sus.add(f);junta(f);for(const g of[P.escOrigC,EX.linha,IN.painel,IN.tras,IN.concha,IN.carona,IN.cinto,IN.ext,IN.alav,IN.relogios,DT.torre,DT.estab,EX.saia,P.escOrigB])junta(g);DT.torre.traverse(m=>m.userData.motor=1)}

// ---------- movimento ----------
let tf=0,tp=0;export const temAnim=()=>pisca||fluxo[0]?.im.visible;
export function anda(dt){let d=false;if(Math.abs(alvo-abre)>.001){abre+=Math.sign(alvo-abre)*Math.min(Math.abs(alvo-abre),dt/.8);d=true}dobra.rotation.x=ss(0,1,abre)*1.0;
 const v=P.vareta;v.visible=abre>.02&&!rx;if(v.visible){dobra.updateMatrixWorld(true);const a=V3(-.30,.62,-1.78),b=corpo.worldToLocal(dobra.localToWorld(V3(-.42,-.13,-.66)));v.position.lerpVectors(a,b,.5);v.scale.y=a.distanceTo(b);v.quaternion.setFromUnitVectors(V3(0,1,0),b.sub(a).normalize())}
 if(fluxo.some(f=>f.im.visible)){tf=(tf+dt*.35)%1;const m=new T.Matrix4();for(const f of fluxo){for(let i=0;i<f.N;i++){{const q=f.c.getPoint((i/f.N+tf)%1),k=q.z<ZR[0]-.46?0:1;m.makeScale(k,k,k).setPosition(q)}f.im.setMatrixAt(i,m)}f.im.instanceMatrix.needsUpdate=true}d=true}
 if(lv?.v.modo===3&&dt){tp=(tp+dt)%.8;const on=tp<.42;if(on!==pOn){setas(on);d=true}}return d}
export const cofreVe=()=>{const v=abre>.001&&!rx;if(MO.raiz&&MO.raiz.visible!==v)MO.raiz.visible=v};
export const capo=(on,ja)=>{alvo=on?1:0;if(ja)abre=alvo};export const capoAberto=()=>alvo>0;

// ---------- aplica um estado inteiro ----------
let seq=0;
export async function aplica(v,{escuro=false,fluxoAr=false}={}){const n=++seq,ps=[roda(v.roda),discoTras(v.discoTras||0),pinca(v.pinca)];if(v.turbina)ps.push(turbina());if(v.som_cx||v.som_tp)ps.push(paredao());
 const r=await Promise.allSettled(ps);if(n!==seq)return false;poe(false);
 for(const k in M){const c=v[k+'Cor']||v.cor;pinta(M[k],c.hex,c.tipo)}P.capo.material=v.capo==='carbono'?carb:M.capo;altura(v.hf,v.ht,v.susp,v.corMola);
 const o=v.vidro||0;vl.opacity=vt.opacity=.42+o*.50;vd.opacity=.30+o*.12;P.pc_d.material=P.pc_t.material=v.pcPintado?M.lata:plastC;
 EX.aba.visible=!!v.aero;{const c=!!v.som_cx,t=!!v.som_tp,a=c||t||!!v.tampa;tampa.rotation.x=a?-1.548:0;if(IN.som){IN.som.userData.cx.visible=c;IN.som.userData.tp.visible=t}IN.cob.visible=!a;IN.tras.visible=!c}for(const q of[P.milha,P.milha_c])q.visible=!!v.det?.milha;EX.lip.visible=v.lip==='preto';EX.lipM.visible=v.lip==='pintado';EX.saia.visible=!!v.saia;P.placaD.visible=!0;EX.esc.forEach((e,i)=>e.visible=i+1===v.escape);P.escOrigB.visible=!v.escape;P.escOrigC.visible=v.escape!==3;EX.linha.visible=v.escape===3;
 const tb=!!v.turbina,co=tb||!!v.coletor,ic=tb&&!!v.ic;K.escOrig.visible=!co&&!v.dimens;K.dimens.visible=!co&&!!v.dimens;K.coletorT.visible=co;K.admAlu.visible=!!v.admissao;K.adm.visible=!v.admissao;
 MO.turbina.visible=tb;MO.ic.visible=!!v.ic;MO.ligas.visible=ic;MO.press.visible=tb&&!ic;MO.caixa.visible=!v.filtro&&!tb;MO.intake.visible=!!v.filtro&&!tb;MO.rad.visible=!v.radiador;MO.radA.visible=!!v.radiador;
 for(const f of fluxo)f.im.visible=ic&&fluxoAr;
 P.bancoE.visible=P.bancoE_b.visible=!v.concha;P.bancoD.visible=P.bancoD_b.visible=!v.carona;IN.concha.visible=!!v.concha;IN.carona.visible=!!v.carona;IN.cinto.visible=!!(v.cinto&&v.concha);IN.volO.visible=!v.volante;IN.volante.visible=!!v.volante;if(v.volante)poeVolante(IN.volante,v.volTipo);IN.ext.visible=!!v.extintor;IN.ft.visible=!!v.ft;IN.bola.visible=!!v.manopla;P.manopla.visible=!v.manopla;IN.relogios.visible=!!v.relogios;IN.relTurbo.visible=!!v.relTurbo;IN.alav.visible=false;
 for(const k in DT)DT[k].visible=!!v.det?.[k];luz(v,escuro);poe(quer);return r.some(x=>x.status==='rejected')?(console.error(r),'erro'):true}
