// Cofre do motor refeito a partir de fotos de um Etios 1.5 2013. Metros; -Z é a frente, -X é o lado do motorista.
import * as T from './lib/three.module.js';
import {cano,luva,anel} from './canos.js';
import {std,box} from './garagem.js';
import {mergeGeometries} from './lib/utils/BufferGeometryUtils.js';
// junta as peças paradas de um grupo por material: dezenas de desenhos viram poucos
export function junta(g){const L=new Map(),fora=[];g.updateMatrixWorld(true);const inv=g.matrixWorld.clone().invert();g.traverse(o=>{if(!o.isMesh||o.isInstancedMesh||o.material.map||o.material.transparent||o.userData.so)return;const q=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();for(const k in q.attributes)if(k!=='position'&&k!=='normal')q.deleteAttribute(k);q.morphAttributes={};q.applyMatrix4(inv.clone().multiply(o.matrixWorld));if(!L.has(o.material))L.set(o.material,[]);L.get(o.material).push(q);fora.push(o)});
 for(const o of fora)o.removeFromParent();for(const[m,q]of L)g.add(new T.Mesh(mergeGeometries(q),m));return g}
const DS={side:T.DoubleSide},ph=o=>new T.MeshPhysicalMaterial({...DS,...o}),V3=(...a)=>new T.Vector3(...a);
export const PRIMER=0x6d6c60; // lataria interna sai de fábrica neste cinza-esverdeado, em qualquer cor de carro
const lataI=ph({color:PRIMER,roughness:.5,metalness:.15,clearcoat:.25,clearcoatRoughness:.4}),pl=std(0x1c1d1f,.62,.02,DS),pl2=std(0x121314,.75,0,DS),bor=std(0x101011,.85,0,DS),alu=std(0x9b9e9f,.45,.75,DS),aco=std(0xc9cbcc,.25,.9,DS),leite=ph({color:0xa39c82,roughness:.45,transparent:true,opacity:.93}),ama=std(0xe0a90f,.5,0,DS),verm=std(0x6e0a0c,.5,0,DS),ferr=std(0x3f2e26,.8,.35,DS),escuro=std(0x040404,1,0,DS),conduite=std(0x3a3c3e,.8,0,DS);
const mk=(g,m,p,x=0,y=0,z=0,r)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);if(r)o.rotation.set(...r);p.add(o);return o};
const cil=(r,h,n=32,r2=r)=>new T.CylinderGeometry(r,r2,h,n);
export const curva=pts=>new T.CatmullRomCurve3(pts.map(a=>V3(...a)),false,'catmullrom',.4);
const tubo=(pts,r,m,p,n=48)=>mk(new T.TubeGeometry(curva(pts),n,r,16),m,p);
// caixa de cantos arredondados, com chanfro
export const cx=(w,h,d,r=.012,b=.004)=>{const s=new T.Shape(),X=w/2-b,Z=d/2-b;s.moveTo(-X+r,-Z);s.lineTo(X-r,-Z);s.quadraticCurveTo(X,-Z,X,-Z+r);s.lineTo(X,Z-r);s.quadraticCurveTo(X,Z,X-r,Z);s.lineTo(-X+r,Z);s.quadraticCurveTo(-X,Z,-X,Z-r);s.lineTo(-X,-Z+r);s.quadraticCurveTo(-X,-Z,-X+r,-Z);
 const g=new T.ExtrudeGeometry(s,{depth:h-2*b,bevelEnabled:true,bevelSize:b,bevelThickness:b,bevelSegments:2,curveSegments:5});g.rotateX(-Math.PI/2);g.translate(0,-h/2+b,0);return g};
// peça de perfil (z,y) puxada no comprimento x
const perfil=(pts,x0,x1,b=.006)=>{const s=new T.Shape(pts.map(([z,y])=>new T.Vector2(-z,y))),g=new T.ExtrudeGeometry(s,{depth:x1-x0-2*b,bevelEnabled:true,bevelSize:b,bevelThickness:b,bevelSegments:3});g.rotateY(Math.PI/2);g.translate(x0+b,0,0);return g};
export const placa=(w,h,f,W=256,H=128)=>{const c=document.createElement('canvas');c.width=W;c.height=H;f(c.getContext('2d'),W,H);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map:t,color:0x9a9a9a,roughness:.6,transparent:true}))};
export const deita=(m,p,x,y,z,ry=Math.PI,rx=0)=>{const g=new T.Group();m.rotation.x=-Math.PI/2;g.add(m);g.rotation.set(rx,ry,0,'YXZ');g.position.set(x,y,z);p.add(g)};
const abraca=(p,at,dir,r)=>{const o=mk(new T.TorusGeometry(r,.0028,8,40),aco,p,...at);o.quaternion.setFromUnitVectors(V3(0,0,1),V3(...dir).normalize());return o};

export function filtro(){ // cone plissado: boca em z=0, ponta em +z
 const g=new T.Group(),V=[],I=[],N=264,F=8,vm=ph({color:0x5c0816,roughness:.7}),cap=std(0x0f1011,.55,0,DS);
 for(let i=0;i<=F;i++)for(let j=0;j<=N;j++){const u=i/F,a=j/N*6.2832,r=(.066-.014*u)*(1+(j%4<2?.04:-.04));V.push(Math.cos(a)*r,Math.sin(a)*r,.004+u*.125)}for(let i=0;i<F;i++)for(let j=0;j<N;j++){const a=i*(N+1)+j;I.push(a,a+1,a+N+2,a,a+N+2,a+N+1)}
 const q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute(V,3));q.setIndex(I);q.computeVertexNormals();mk(q,vm,g);
 const lt=(P,m)=>{const l=new T.LatheGeometry(P.map(a=>new T.Vector2(...a)),48);l.rotateX(Math.PI/2);mk(l,m,g)};
 lt([[0,.140],[.045,.139],[.054,.133],[.055,.122],[.050,.121]],cap);lt([[.058,.010],[.071,.008],[.072,-.010],[.062,-.014],[.060,-.026],[.052,-.030],[.050,-.040],[.040,-.044]],cap);lt([[.0725,-.002],[.0735,-.002],[.0735,-.009],[.0725,-.009]],aco);
 return g}

export function cofre(corpo){
 const G={};for(const k of['fixo','escape','caixa','bateria','agua','cone','tubo'])corpo.add(G[k]=new T.Group());const f=G.fixo;
 // ---- casco
 mk(box(1.14,.01,.66),escuro,f,0,.36,-.82);mk(box(1.24,.42,.01),escuro,f,0,.50,-.485);
 for(const s of[-1,1]){mk(cil(.098,.20,40,.105),lataI,f,s*.505,.56,-.575);mk(cil(.088,.014,40,.104),lataI,f,s*.505,.667,-.575);mk(cil(.043,.014,32),bor,f,s*.505,.681,-.575);mk(cil(.011,.028,12),aco,f,s*.505,.695,-.575);
  mk(cx(.12,.03,.50,.01),lataI,f,s*.585,.600,-.83);mk(box(.012,.09,.54),lataI,f,s*.630,.555,-.82);mk(box(.012,.09,.54),escuro,f,s*.642,.55,-.82);mk(box(.012,.22,.54),lataI,f,s*.535,.48,-.86);
  for(let i=0;i<3;i++)mk(cil(.009,.008,6),aco,f,s*.585,.619,-.68-.13*i);
  mk(cx(.075,.024,.10,.008),lataI,f,s*.50,.585,-1.065,[0,s*.5,0])}
 // travessa do radiador, com furos e etiquetas
 const ty=.590,tz=-1.105;mk(cx(1.02,.022,.062,.008),lataI,f,0,ty,tz);mk(box(1.02,.05,.006),lataI,f,0,ty-.034,tz-.030);
 for(const x of[-.42,-.24,-.05,.20,.40]){const h=mk(cil(.0095,.003,20),escuro,f,x,ty+.0105,tz)}for(const x of[-.33,.10,.33])mk(cil(.013,.012,20,.015),bor,f,x,ty+.016,tz);
 deita(placa(.10,.034,(x,W,H)=>{x.fillStyle='#e8c21a';x.fillRect(0,0,W,H);x.fillStyle='#111';x.fillRect(8,8,W-80,14);for(let i=0;i<5;i++)x.fillRect(10,36+i*16,W-96-i%2*30,5);x.strokeStyle='#c22';x.lineWidth=9;x.beginPath();x.arc(W-36,70,24,0,7);x.stroke()}),f,.26,ty+.0125,tz);
 deita(placa(.11,.034,(x,W,H)=>{x.fillStyle='#dfe7ea';x.fillRect(0,0,W,H);x.fillStyle='#2a8fc4';x.fillRect(0,0,W,26);x.fillStyle='#456';for(let i=0;i<6;i++)x.fillRect(10,40+i*14,W-20-i%3*26,4)}),f,-.15,ty+.0125,tz);
 mk(box(.86,.30,.03),std(0x17181a,.7,.3),f,0,.41,-1.075); // radiador
 // ---- motor: bloco, cabeçote e tampa
 mk(cx(.42,.24,.20,.02),std(0x4d5052,.55,.6),f,.10,.47,-.845);mk(cx(.40,.05,.19,.012),alu,f,.10,.607,-.845);
 for(let i=0;i<5;i++)mk(cil(.007,.012,6),aco,f,-.07+i*.085,.628,-.952);
 mk(perfil([[-.755,.632],[-.755,.706],[-.775,.722],[-.862,.716],[-.900,.690],[-.945,.632]],-.09,.30,.008),pl,f);
 {const n=20,m=new T.InstancedMesh(box(.29,.0016,.0018),std(0x292a2d,.7),n),q=new T.Matrix4(),a=Math.atan2(.006,.087);for(let i=0;i<n;i++){const z=-.782-i*.0039;q.makeRotationX(-a);q.setPosition(.105,.7305-(-.775-z)*.069,z);m.setMatrixAt(i,q)}f.add(m)}
 {const g=new T.Group();g.position.set(.115,.694,-.905);g.rotation.x=-.92;f.add(g);const s=new T.Shape();s.absellipse(0,0,.036,.030,0,7);const h=mk(new T.ShapeGeometry(s,28),escuro,g,0,0,0,[-Math.PI/2,0,0]);h.position.y=.0015;const b=new T.TorusGeometry(.036,.004,10,44);b.scale(1,.83,1);mk(b,pl,g,0,.001,0,[Math.PI/2,0,0]);const l=new T.TorusGeometry(.0115,.0036,10,28);l.scale(1,1.35,1);mk(l,ama,f,.115,.704,-.926,[-.35,0,0])}
 mk(cil(.030,.030),pl2,f,.332,.665,-.845);mk(cil(.034,.018,10),pl2,f,.332,.688,-.845);mk(box(.052,.012,.010),pl2,f,.332,.700,-.845,[0,.6,0]); // tampa de óleo
 // alternador, coletor de escape com defletor, sonda
 {const a=mk(cil(.058,.085,40),alu,f,.255,.520,-1.0,[0,0,Math.PI/2]);for(let i=0;i<14;i++){const t=i*.449;mk(box(.088,.006,.012),pl2,f,.255,.520+Math.cos(t)*.057,-1.0+Math.sin(t)*.057,[t,0,0])}mk(cil(.05,.02,36),pl2,f,.312,.520,-1.0,[0,0,Math.PI/2])}
 {const e=new T.SphereGeometry(1,36,20);const o=mk(e,ferr,G.escape,.04,.535,-.985);o.scale.set(.085,.050,.052);mk(box(.20,.03,.02),ferr,G.escape,.05,.555,-.95)}
 // suporte do motor e buzina
 mk(cx(.09,.03,.11,.01),pl2,f,.455,.560,-.86);mk(cil(.022,.03,24),lataI,f,.455,.585,-.88);mk(cil(.034,.018,32),pl2,f,.47,.600,-1.01,[.5,0,0]);mk(cil(.010,.02,16),aco,f,.47,.612,-1.004,[.5,0,0]);
 // chicotes e mangueiras
 tubo([[.33,.63,-.80],[.385,.655,-.86],[.385,.62,-.95],[.36,.60,-1.03],[.20,.603,-1.055],[0,.60,-1.055],[-.10,.605,-1.04]],.0105,conduite,f,90);
 tubo([[-.10,.64,-.86],[-.15,.645,-.90],[-.16,.58,-.95],[-.13,.50,-.97]],.012,bor,f);tubo([[-.10,.655,-.79],[-.16,.66,-.80],[-.19,.62,-.83],[-.17,.50,-.86]],.010,bor,f);
 tubo([[-.215,.555,-1.05],[-.205,.575,-1.0],[-.16,.555,-.95],[-.10,.53,-.92]],.019,bor,f);abraca(f,[-.208,.571,-1.015],[.1,.1,1],.0195);
 mk(cx(.055,.035,.032,.006),pl2,f,-.035,.625,-1.075);mk(cx(.03,.02,.022,.004),alu,f,.03,.622,-1.055);
 // gargalo e tampa do radiador
 mk(cil(.018,.03),alu,f,-.215,.595,-1.055);mk(cil(.027,.008,8),aco,f,-.215,.613,-1.055);{const t=placa(.036,.036,(x,W)=>{x.fillStyle='#e8b81a';x.beginPath();x.arc(W/2,W/2,W/2-6,0,7);x.fill();x.fillStyle='#111';x.beginPath();x.moveTo(W/2,34);x.lineTo(W/2+34,94);x.lineTo(W/2-34,94);x.fill();x.fillRect(40,106,W-80,12)},128,128);deita(t,f,-.215,.618,-1.055)}
 // reservatório de partida a frio, com tampa de gasolina
 mk(cx(.11,.11,.10,.02),leite,f,.33,.600,-.565);mk(cx(.095,.022,.075,.02),pl2,f,.375,.672,-.575);mk(cil(.026,.020,28),pl2,f,.375,.690,-.575);tubo([[.32,.655,-.61],[.30,.63,-.65],[.33,.60,-.72]],.007,bor,f,24);
 // fluido de freio, caixa de fusíveis, água do limpador
 mk(cx(.05,.075,.065,.012),leite,f,-.325,.640,-.560);mk(cil(.024,.022,28),pl2,f,-.325,.688,-.560);mk(cil(.017,.003,24),ama,f,-.325,.700,-.560);
 mk(cx(.115,.06,.135,.014,.006),pl2,f,-.548,.655,-.745);mk(cx(.095,.008,.110,.01,.003),pl,f,-.548,.688,-.745);
 tubo([[-.55,.50,-.93],[-.548,.57,-.935],[-.546,.628,-.94]],.021,leite,f,24);mk(cil(.031,.010,32),leite,f,-.546,.634,-.94);
 tubo([[-.46,.64,-.62],[-.50,.665,-.66],[-.53,.665,-.68]],.008,conduite,f,20);tubo([[-.485,.62,-.70],[-.488,.60,-.86],[-.47,.55,-1.0]],.007,bor,f,24);
 // ---- bateria sem marca
 {const b=G.bateria;mk(cx(.225,.15,.165,.01),pl2,b,-.355,.575,-.725);mk(cx(.222,.018,.162,.01),std(0x2b2d30,.55,0,DS),b,-.355,.658,-.725);for(const[x,m]of[[-.275,verm],[-.44,pl2]]){mk(cx(.055,.032,.045,.008),m,b,x,.680,-.668);mk(cx(.034,.018,.05,.006),m,b,x+.008,.692,-.690)}
  deita(placa(.125,.062,(x,W,H)=>{x.fillStyle='#e9e9e4';x.fillRect(0,0,W,H);x.fillStyle='#1c57a8';x.fillRect(W*.62,0,W*.38,H);x.fillStyle='#eda21a';x.fillRect(W*.34,0,W*.28,H);x.fillStyle='#223';for(let i=0;i<6;i++)x.fillRect(12,16+i*17,60-i%3*14,6);x.fillStyle='#fff';x.font='700 34px sans-serif';x.fillText('60 Ah',W*.655,H*.6)}),b,-.365,.6685,-.752);
  mk(cx(.018,.010,.175,.004),pl2,b,-.350,.677,-.735);mk(cil(.0035,.12,10),aco,b,-.350,.63,-.825);mk(cil(.009,.008,6),aco,b,-.350,.688,-.823)}
 // ---- reservatório do radiador
 {const a=G.agua;mk(cx(.085,.085,.055,.012),leite,a,-.40,.565,-1.045);mk(cil(.020,.03,24),leite,a,-.40,.612,-1.045);mk(cil(.026,.014,10),pl2,a,-.40,.630,-1.045);tubo([[-.225,.602,-1.055],[-.30,.60,-1.02],[-.36,.615,-1.03],[-.392,.622,-1.045]],.006,bor,a,30)}
 // ---- caixa de ar original, atrás do motor
 {const c=G.caixa,s=new T.Shape();[[.165,-.725],[.175,-.60],[.150,-.545],[-.13,-.545],[-.20,-.60],[-.20,-.66],[-.12,-.725]].forEach(([x,z],i)=>i?s.lineTo(x,-z):s.moveTo(x,-z));const ex=(d,b,m,y,k)=>{const g=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelSize:b,bevelThickness:b,bevelSegments:3});g.rotateX(-Math.PI/2);const o=mk(g,m,c,0,y,0);o.scale.set(k,1,1);return o};
  ex(.05,.004,pl2,.600,1);ex(.004,.008,pl2,.660,1);const o=ex(.022,.010,pl,.678,.93);
  deita(placa(.24,.055,(x,W,H)=>{x.clearRect(0,0,W,H);x.font='700 62px sans-serif';x.textAlign='center';x.fillStyle='rgba(0,0,0,.75)';x.fillText('16 VALVE',W/2+2,H/2+24);x.fillStyle='#37393d';x.fillText('16 VALVE',W/2,H/2+21)},384,96),c,-.01,.7115,-.625);
  for(const[x,z]of[[.12,-.735],[-.06,-.735],[-.19,-.70],[.17,-.56]])mk(cx(.012,.03,.008,.002,.001),aco,c,x,.672,z)}
 // ---- intake: tubo preto do corpo de borboleta até o cone, na frente da bateria
 {const t=ph({color:0x151617,roughness:.5,clearcoat:.35,clearcoatRoughness:.35}),y=.642,Q=[-.232,y,-.905];
  // corpo de borboleta sobre a admissão, luva, cano com uma curva e boca do cone
  mk(cx(.30,.055,.075,.02),pl2,G.tubo,.055,.628,-.690);mk(cil(.035,.040),alu,G.tubo,-.112,y-.012,-.690,[0,0,Math.PI/2]);mk(cx(.030,.075,.075,.01),alu,G.tubo,-.128,y-.004,-.690);
  cano([[-.140,y,-.690],[-.232,y,-.690],Q],.034,t,G.tubo,{raio:.075});luva(G.tubo,[-.160,y,-.690],[1,0,0],.0345,.040);anel(G.tubo,[Q[0],y,Q[2]+.055],[0,0,1],.0355,alu);
  G.reto={p:[Q[0],y,Q[2]-.034],d:[0,-.04,-1]}}
 corpo.updateMatrixWorld(true);for(const k of['fixo','escape','caixa','bateria','agua','tubo'])junta(G[k]);for(const k in G)if(G[k].isGroup)G[k].traverse(m=>m.userData.motor=1);return G}

// forro do capô: painéis vincados na cor de fundo, como na foto. Usa o uv (x*9, z*9) do capô.
export function forro(){const c=document.createElement('canvas'),b=document.createElement('canvas');c.width=b.width=1024;c.height=b.height=768;const x=c.getContext('2d'),y=b.getContext('2d');x.fillStyle='#6d6c60';x.fillRect(0,0,1024,768);y.fillStyle='#ddd';y.fillRect(0,0,1024,768);
 for(const q of[x,y])for(let i=0;i<6;i++){const X=70+i*150,w=118;q.save();q.beginPath();q.roundRect(X,110,w,540,46);q.fillStyle=q===x?'#5c5b51':'#555';q.fill();q.lineWidth=q===x?6:16;q.strokeStyle=q===x?'#7d7c70':'#999';q.stroke();q.restore()}
 for(let i=0;i<14;i++){x.fillStyle='#222';x.beginPath();x.arc(60+i*70,70+(i%2)*640,6,0,7);x.fill()}
 const tx=d=>{const t=new T.CanvasTexture(d);t.wrapS=t.wrapT=T.ClampToEdgeWrapping;t.repeat.set(1/12.2,1/8.2);t.offset.set(.5,.98);t.anisotropy=8;return t},m=tx(c);m.colorSpace=T.SRGBColorSpace;return std(0xffffff,.6,.1,{...DS,map:m,emissive:0xffffff,emissiveMap:m,emissiveIntensity:.16,bumpMap:tx(b),bumpScale:3})}
