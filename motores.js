// Motores desenhados à mão, sem modelo pronto. Coordenadas do grupo: Y para cima, -Z é a frente do motor AP.
import * as T from './lib/three.module.js';
import {cano,anel} from './canos.js';
import {std,box} from './garagem.js';
import {cx,junta,filtro} from './motor.js';
import {DS,ph,V3,cy,mesh,tubo,v2,cromo,plast,casca} from './base.js';
const alu=std(0x9fa3a5,.5,.7,DS),polido=std(0xc9cdd0,.18,.95,DS),bloco=std(0x3a3d40,.62,.4,DS),negro=ph({color:0x101113,roughness:.45,clearcoat:.35}),bor=std(0x101011,.85,0,DS),ferroM=std(0x54382b,.85,.3,DS),inox=std(0xb9a98c,.28,.9,DS),lat=std(0xb09a62,.42,.6,DS),cabo=std(0x18316f,.6,0,DS),verde=std(0x2a6b3c,.5,0,DS);
// contorno (x,y) puxado no eixo z, com chanfro
export const barra=(pts,z0,z1,b=.005)=>{const s=new T.Shape(pts.map(p=>new T.Vector2(...p))),g=new T.ExtrudeGeometry(s,{depth:z1-z0-2*b,bevelEnabled:true,bevelSize:b,bevelThickness:b,bevelSegments:2,curveSegments:16});g.translate(0,0,z0+b);return g};
const polia=(g,m,r,e,x,y,z)=>{const l=[[.012,-e/2],[r*.55,-e/2],[r*.62,-e*.2],[r*.86,-e*.2],[r,-e/2],[r,-e*.30],[r*.90,0],[r,e*.30],[r,e/2],[.012,e/2]];const q=new T.LatheGeometry(v2(l),48);q.rotateX(Math.PI/2);return mesh(q,m,g,x,y,z)};
// correia: laço em volta das polias, na ordem em que passa por elas
export const correia=(g,P,z,m=bor,larg=.013)=>{const n=P.length,H=[];for(let i=0;i<n;i++){const[a,b,r]=P[i],[c,d,q]=P[(i+1)%n],dx=c-a,dy=d-b,l=Math.hypot(dx,dy),t=Math.atan2(dy,dx),k=Math.acos((r-q)/l),A=t-k;H.push([a+Math.cos(A)*r,b+Math.sin(A)*r],[c+Math.cos(A)*q,d+Math.sin(A)*q])}
 const pts=[];for(let i=0;i<n;i++){const p=H[(2*i+2*n-1)%(2*n)],q=H[2*i],[a,b,r]=P[i];let u=Math.atan2(p[1]-b,p[0]-a),v=Math.atan2(q[1]-b,q[0]-a);while(v<u)v+=2*Math.PI;for(let j=0;j<=10;j++){const w=u+(v-u)*j/10;pts.push([a+Math.cos(w)*r,b+Math.sin(w)*r])}}
 const V=[],I=[],N=pts.length;for(let i=0;i<=N;i++){const[a,b]=pts[i%N];V.push(a,b,z-larg/2,a,b,z+larg/2)}for(let i=0;i<N;i++){const a=i*2;I.push(a,a+1,a+3,a,a+3,a+2)}const q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute(V,3));q.setIndex(I);q.computeVertexNormals();return mesh(q,m,g)};

// VW AP: oito válvulas, comando no cabeçote, coletores juntos na direita, velas e distribuidor na esquerda.
export function motorAP(){const G={raiz:new T.Group()};for(const k of['base','orig','dupla','inj','coletor','turbo','filtro'])G.raiz.add(G[k]=new T.Group());const g=G.base,PZ=[-.150,-.052,.046,.144];
 // cárter, bloco com camisas de água e selos
 mesh(barra([[-.085,.075],[-.085,.045],[-.06,0],[.06,0],[.085,.045],[.085,.075]],-.215,.215),negro,g);mesh(cx(.215,.014,.45,.012),alu,g,0,.083,0);mesh(cy(.011,.011,.012,6),polido,g,.03,-.004,.14);
 mesh(barra([[-.098,.09],[-.108,.17],[-.092,.23],[-.092,.385],[.092,.385],[.092,.23],[.108,.17],[.098,.09]],-.222,.222,.008),bloco,g);
 for(const s of[-1,1])for(const z of PZ){const c=mesh(cy(.047,.047,.15,24),bloco,g,s*.054,.305,z);c.scale.x=.9;if(z<.1)mesh(cy(.019,.019,.010,24),alu,g,s*.097,.27,z+.049,[0,0,Math.PI/2])}
 // cabeçote e parafusos; velas na esquerda
 mesh(cx(.196,.013,.445,.012,.003),std(0x25272a,.8,.1,DS),g,0,.396,0);mesh(cx(.188,.088,.440,.014),alu,g,0,.447,0);for(const z of PZ){mesh(cy(.017,.017,.02,20),bloco,g,-.094,.440,z,[0,0,Math.PI/2]);mesh(cy(.0085,.0085,.035,6),polido,g,-.112,.446,z,[0,0,1.2]);mesh(cy(.010,.008,.045,14),bor,g,-.140,.457,z,[0,0,1.2])}
 // tampa de válvulas estampada, com nervuras, porcas e tampa de óleo
 mesh(cx(.176,.010,.436,.016,.003),alu,g,0,.497,0);mesh(barra([[-.078,.500],[-.074,.548],[-.052,.578],[.030,.580],[.066,.556],[.076,.500]],-.205,.205,.010),negro,g);
 for(let i=0;i<4;i++)mesh(cx(.070,.005,.030,.008,.002),negro,g,-.012,.5905,-.115+i*.078);for(const s of[-1,1])for(const z of[-.17,-.055,.055,.17]){mesh(cy(.0075,.0075,.012,6),polido,g,s*.081,.507,z)}
 mesh(cy(.030,.030,.014,28),negro,g,-.012,.596,-.170);mesh(cy(.036,.034,.016,10),negro,g,-.012,.610,-.170);mesh(box(.056,.010,.010),negro,g,-.012,.622,-.170);
 // capa da correia dentada, em duas partes
 mesh(barra([[-.088,.155],[-.100,.27],[-.080,.42],[-.078,.545],[-.045,.588],[.045,.588],[.078,.545],[.080,.42],[.098,.27],[.088,.155]],-.262,-.226,.007),plast,g);mesh(box(.166,.004,.040),bloco,g,0,.392,-.245);for(const[x,y]of[[-.066,.545],[.066,.545],[-.082,.30],[.082,.30],[0,.20]])mesh(cy(.007,.007,.008,6),polido,g,x,y,-.265,[Math.PI/2,0,0]);
 // virabrequim, bomba d'água, alternador e correia
 polia(g,bloco,.072,.026,0,.105,-.285);mesh(cy(.017,.017,.02,6),polido,g,0,.105,-.302,[Math.PI/2,0,0]);polia(g,negro,.050,.022,-.132,.245,-.285);mesh(cy(.036,.042,.06,24),alu,g,-.130,.245,-.245,[Math.PI/2,0,0]);
 {const x=-.150,y=.120;mesh(cy(.060,.060,.095,36),alu,g,x,y,-.215,[Math.PI/2,0,0]);for(let i=0;i<14;i++){const a=i*.449;mesh(box(.010,.006,.075),negro,g,x+Math.sin(a)*.060,y+Math.cos(a)*.060,-.215,[0,0,-a])}polia(g,polido,.032,.024,x,y,-.285);mesh(box(.10,.02,.03),alu,g,-.09,.165,-.235,[0,0,.6])}
 correia(g,[[0,.105,.070],[-.132,.245,.048],[-.150,.120,.030]],-.285);
 // distribuidor e cabos, filtro de óleo, bomba de gasolina
 mesh(cy(.022,.026,.075,20),alu,g,-.138,.275,.045,[0,0,.38]);mesh(cy(.038,.036,.030,28),alu,g,-.160,.322,.045,[0,0,.38]);mesh(cy(.030,.038,.042,28),std(0x7a3a1c,.5,0,DS),g,-.174,.356,.045,[0,0,.38]);
 for(let i=0;i<4;i++){const a=i*1.571+.6,p=[-.183+Math.cos(a)*.021,.378,.045+Math.sin(a)*.021],z=PZ[[0,2,3,1][i]];mesh(cy(.0075,.0085,.022,12),bor,g,p[0],p[1],p[2],[0,0,.38]);tubo([[p[0]-.004,.390,p[2]],[p[0]-.022,.425+.008*i,p[2]+(z-p[2])*.35],[-.190,.480+.004*i,p[2]+(z-p[2])*.8],[-.160,.465,z]],.0042,cabo,g,26)}
 mesh(cy(.038,.038,.085,32),std(0xd9dbdc,.4,.1,DS),g,-.150,.190,.150,[0,0,1.25]);mesh(cy(.040,.040,.02,10),cabo,g,-.186,.202,.150,[0,0,1.25]);
 // saída de água, vareta e flange para o câmbio do Chevette
 tubo([[-.02,.455,-.225],[-.025,.47,-.245],[-.030,.480,-.262]],.020,alu,g,14);tubo([[.102,.20,.10],[.125,.33,.11],[.128,.50,.10]],.004,polido,g,20);mesh(new T.TorusGeometry(.012,.0032,8,22),std(0xe0a90f,.5),g,.128,.512,.10);
 mesh(cy(.150,.150,.016,48),alu,g,0,.245,.235,[Math.PI/2,0,0]);mesh(cy(.142,.150,.060,48),alu,g,0,.245,.268,[Math.PI/2,0,0]);for(let i=0;i<8;i++){const a=i*.785+.3;mesh(cy(.008,.008,.012,6),polido,g,Math.cos(a)*.136,.245+Math.sin(a)*.136,.224,[Math.PI/2,0,0])}
 // coletor de escape de ferro, embaixo da admissão
 const esc=(G2,m)=>{for(const z of PZ)mesh(cx(.010,.050,.066,.01,.002),m,G2,.100,.428,z).rotation.z=0};
 {const o=G.orig;esc(o,ferroM);for(const z of PZ)tubo([[.10,.426,z],[.140,.420,z],[.168,.395,z*.72]],.021,ferroM,o,14);tubo([[.166,.395,-.115],[.176,.385,-.01],[.166,.395,.110]],.027,ferroM,o,20);tubo([[.176,.385,-.01],[.190,.33,-.01],[.190,.18,.02],[.185,.06,.10]],.025,ferroM,o,24)}
 {const o=G.coletor;esc(o,ferroM);for(const z of PZ)cano([[.10,.426,z],[.150,.426,z],[.195,.300,z*.45-.035],[.250,.262,-.060]],.0195,inox,o,{raio:.05});cano([[.250,.258,-.060],[.255,.262,-.060],[.255,.318,-.060]],.027,inox,o,{raio:.004});mesh(cx(.070,.014,.050,.01,.003),inox,o,.255,.316,-.060)}
 // admissões: carburador de corpo duplo, duas Weber ou injeção
 const curvaAdm=(o,x,y,k=.7,r=.020)=>{for(const z of PZ){mesh(cx(.010,.052,.062,.01,.002),alu,o,.100,.468,z);tubo([[.10,.468,z],[.140,.474,z],[x-.045,y-.022,z*(1+k)/2],[x,y,z*k]],r,alu,o,18)}};
 {const o=new T.Group();G.raiz.add(G.carb=o);curvaAdm(o,.190,.492,.40);mesh(cx(.085,.040,.15,.014),alu,o,.200,.496,-.005);mesh(cx(.070,.062,.105,.01),lat,o,.202,.546,-.005);mesh(cx(.078,.012,.112,.01,.002),lat,o,.202,.582,-.005);mesh(cy(.020,.020,.035,20),lat,o,.250,.548,.020,[0,0,Math.PI/2]);tubo([[.20,.55,.06],[.16,.57,.12],[.08,.55,.22]],.0045,bor,o,18);
  const f=G.filtro;mesh(cy(.098,.102,.040,44),negro,f,.190,.613,-.005);mesh(cy(.088,.098,.010,44),negro,f,.190,.637,-.005);mesh(cy(.012,.014,.012,6),polido,f,.190,.645,-.005);tubo([[.19,.612,-.09],[.185,.610,-.15],[.18,.60,-.20]],.024,negro,f,14)}
 G.cone=filtro();G.cone.position.set(.202,.592,-.005);G.cone.rotation.x=-Math.PI/2;G.cone.scale.set(.95,.95,.38);G.raiz.add(G.cone);
 {const o=G.dupla;for(const c of[-.101,.095]){for(const d of[-.049,.049]){mesh(cx(.010,.052,.062,.01,.002),alu,o,.100,.468,c+d);tubo([[.10,.468,c+d],[.15,.482,c+d*.8],[.180,.496,c+d*.6]],.021,alu,o,12)}mesh(cx(.070,.080,.112,.01),alu,o,.215,.508,c);mesh(cx(.030,.016,.100,.006,.002),lat,o,.212,.555,c);for(const d of[-.030,.030]){const l=new T.LatheGeometry(v2([[.024,0],[.024,.028],[.030,.042],[.040,.050]]),30);l.rotateZ(-Math.PI/2);mesh(l,polido,o,.250,.510,c+d)}}tubo([[.262,.470,-.15],[.262,.470,.15]],.005,polido,o,4)}
 {const o=G.inj;curvaAdm(o,.215,.512,.95);mesh(barra([[.185,.500],[.185,.560],[.205,.580],[.245,.580],[.262,.560],[.262,.505],[.245,.490],[.205,.490]],-.205,.205,.008),alu,o);for(let i=0;i<5;i++)mesh(box(.060,.004,.010),polido,o,.224,.581,-.14+i*.07);mesh(cy(.036,.036,.055,28),alu,o,.224,.536,-.230,[Math.PI/2,0,0]);tubo([[.135,.525,-.19],[.135,.525,.19]],.009,polido,o,4);for(const z of PZ)mesh(cy(.0085,.0085,.045,12),verde,o,.132,.502,z,[0,0,-.25])}
 for(const k of['base','orig','coletor','carb','dupla','inj','filtro'])junta(G[k]);G.raiz.traverse(q=>q.userData.motor=1);return G}

// Honda K20: dezesseis válvulas, corrente, deitado de lado no cofre. Admissão na frente, escape atrás, câmbio do lado do motorista.
// Coordenadas do carro. Desenho aproximado, sem medidas de fábrica.
const barraX=(pts,x0,x1,b=.006)=>{const g=barra(pts.map(([z,y])=>[-z,y]),x0,x1,b);g.rotateY(Math.PI/2);return g};
const letra=(t,w,h,cor,k=88)=>{const c=document.createElement('canvas');c.width=512;c.height=Math.round(512*h/w);const x=c.getContext('2d');x.font=`700 ${k}px "Barlow Condensed",sans-serif`;x.textAlign='center';x.textBaseline='middle';x.fillStyle=cor;x.fillText(t,256,c.height/2);const q=new T.CanvasTexture(c);q.colorSpace=T.SRGBColorSpace;q.anisotropy=8;const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map:q,transparent:true,roughness:.5,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}));return m};
const deitado=(m,p,x,y,z,rx=0)=>{const g=new T.Group();m.rotation.x=-Math.PI/2;g.add(m);g.position.set(x,y,z);g.rotation.x=rx;g.rotation.y=Math.PI;g.rotation.order='XYZ';p.add(g)};
export const tampaK=ph({color:0x4a4d50,roughness:.55,metalness:.35,clearcoat:.2});
// Volkswagen 1.8 turbo de vinte válvulas (EA113): mesma disposição do K20 no cofre, com capa própria
export const tampaT=ph({color:0x101113,roughness:.5,clearcoat:.3});
export const motorT18=()=>motorK20('1.8  T'),motorEA=t=>motorK20(t);
// GM CSS Prime 1.0 turbo: três cilindros e coletor de escape dentro do cabeçote; a turbina parafusa numa saída só
export const motorCSS=t=>motorK20(t,tampaT,1);
// três cilindros da Ford, aspirado: coletor curto com catalisador; a flange da turbina é opcional
export const motorTiVCT=t=>motorK20(t,tampaT,2);
// Fiat E.torQ 1.8 16V: quatro cilindros aspirado, corrente, admissão na frente e escape atrás, com catalisador colado no cabeçote
export const motorTorq=t=>motorK20(t,tampaT,0,1);
// Mitsubishi 4B11T: bloco de alumínio, admissão na frente e turbina atrás; capa estreita com nervuras entre as bobinas
export const tampa4B=ph({color:0x1c1d1f,roughness:.5,clearcoat:.3});
export const motor4B=()=>motorK20('MIVEC  TURBO',tampa4B);
export function motorK20(vw='',mt=tampaT,css=0,asp=0){const G={raiz:new T.Group()};for(const k of['base','admOrig','admCorrida','escOrig','dimens','coletorT'])G.raiz.add(G[k]=new T.Group());const g=G.base,xa=-.135,xb=.300,PX=css?[-.040,.0825,.205]:[-.075,.030,.135,.240];
 // cárter, bloco com nervuras, carcaça do câmbio
 mesh(barraX([[-1.13,.36],[-1.11,.255],[-.97,.255],[-.93,.36]],xa+.02,xb-.02),alu,g);mesh(barraX([[-1.145,.36],[-1.150,.45],[-1.135,.62],[-.915,.62],[-.905,.45],[-.915,.36]],xa,xb),alu,g);for(let i=0;i<6;i++)mesh(box(.007,.20,.010),alu,g,xa+.05+i*.066,.49,-1.153);for(const y of[.42,.52])mesh(box(.40,.007,.010),alu,g,.08,y,-1.153);
 mesh(barraX([[-1.16,.44],[-1.13,.30],[-1.00,.27],[-.88,.32],[-.86,.47],[-.93,.58],[-1.09,.59]],xa-.10,xa),alu,g);{const c=mesh(cy(.128,.145,.20,36),alu,g,-.33,.435,-1.01,[0,0,Math.PI/2]);c.scale.z=.95;mesh(cy(.10,.125,.05,32),alu,g,-.45,.435,-1.01,[0,0,Math.PI/2]);for(let i=0;i<8;i++){const a=i*.785;mesh(cy(.007,.007,.21,6),polido,g,-.335,.435+Math.sin(a)*.138,-1.01+Math.cos(a)*.134,[0,0,Math.PI/2])}mesh(cx(.10,.035,.09,.012),negro,g,-.33,.592,-1.03);tubo([[-.30,.60,-1.0],[-.25,.66,-.94],[-.20,.68,-.80],[-.16,.66,-.68],...(css?[[-.16,.66,-.578]]:[])],.008,bor,g,20);tubo([[-.34,.60,-1.0],[-.29,.67,-.93],[-.24,.69,-.80],[-.20,.67,-.68],...(css?[[-.20,.67,-.578]]:[])],.008,bor,g,20)}
 // cabeçote, solenoide do VTEC e capa da corrente
 mesh(barraX([[-1.160,.625],[-1.165,.745],[-.905,.745],[-.895,.625]],xa,xb,.008),alu,g);for(const x of PX){mesh(cx(.070,.052,.012,.012,.002),alu,g,x,.690,-1.168);mesh(cx(.064,.050,.012,.012,.002),alu,g,x,.680,-.893)}
 mesh(barraX([[-1.150,.30],[-1.165,.50],[-1.170,.745],[-.900,.745],[-.890,.50],[-.915,.30]],xb,xb+.045),alu,g);for(const[y,z]of[[.36,-1.12],[.36,-.93],[.50,-1.145],[.50,-.91],[.64,-1.15],[.64,-.915],[.73,-1.03]])mesh(cy(.008,.008,.010,6),polido,g,xb+.048,y,z,[0,0,Math.PI/2]);
 mesh(cx(.055,.050,.050,.01),negro,g,xa-.028,.70,-.955);mesh(cy(.020,.020,.055,20),alu,g,xa-.028,.745,-.955);
 // tampa de válvulas, bobinas sob a capa central e tampa de óleo
 mesh(cx(.445,.012,.278,.02,.004),alu,g,.0825,.750,-1.032);mesh(barraX([[-1.158,.755],[-1.152,.800],[-1.118,.822],[-1.074,.826],[-1.066,.812],[-.998,.812],[-.990,.826],[-.946,.822],[-.912,.800],[-.906,.755]],xa+.004,xb+.036,.010),tampaK,g);
 if(mt===tampa4B){mesh(cx(.425,.030,.225,.030,.010),mt,g,.075,.830,-1.030);mesh(cx(.300,.012,.110,.020,.005),negro,g,.075,.848,-1.030);for(const z of[-1.128,-1.112,-.948,-.932])mesh(cx(.375,.007,.007,.003,.002),mt,g,.075,.8475,z);for(let i=0;i<4;i++)mesh(cx(.034,.024,.050,.008,.003),negro,g,PX[i]-.01,.838,-1.158);const q=letra(vw,.250,.046,'#d23a30',84);deitado(q,g,.075,.8550,-1.030)}else if(vw){mesh(cx(.420,.034,.285,.045,.012),tampaT,g,.075,.832,-1.035);for(const z of[-1.120,-.950])mesh(cx(.360,.006,.012,.005,.002),negro,g,.075,.8505,z);const q=letra(vw,.150,.050,'#d5d8da',150);deitado(q,g,.075,.8500,-1.035)}else{mesh(cx(.385,.020,.060,.012,.005),negro,g,.075,.822,-1.032);deitado(letra('DOHC  i-VTEC',.24,.038,'#c9ccce'),g,.075,.8335,-1.032)}for(const x of[-.10,.25])mesh(cy(.008,.008,.006,6),polido,g,x,.834,-1.032);for(const x of[xa+.02,.08,xb+.02])for(const z of[-1.160,-.904])mesh(cy(.0075,.0075,.014,6),polido,g,x,.764,z);
 mesh(cy(.030,.032,.018,10),negro,g,xb-.03,.835,-.968);mesh(box(.046,.010,.010),negro,g,xb-.03,.848,-.968);tubo([[xa+.03,.820,-.95],[xa-.03,.838,-.98],[xa-.05,.82,-1.12],[xa-.01,.78,-1.23]],.009,bor,g,24);
 // polias: virabrequim, alternador, bomba d'água, direção, ar; uma correia só
 const lado=new T.Group();g.add(lado);lado.position.set(xb+.075,0,-1.03);lado.rotation.y=Math.PI/2;const PL=[[0,.335,.070],[.118,.40,.050],[.165,.585,.030],[.055,.52,.052],[.105,.69,.052]];for(const[z,y,r]of PL)polia(lado,r>.04?negro:polido,r,.024,z,y,0);correia(lado,[[0,.335,.068],[.118,.40,.048],[.165,.585,.028],[.105,.69,.050],[.03,.52,.030]],0);
 mesh(cy(.058,.058,.10,32),alu,g,xb-.02,.585,-1.215,[0,0,Math.PI/2]);for(let i=0;i<12;i++){const a=i*.524;mesh(box(.08,.006,.010),negro,g,xb-.02,.585+Math.cos(a)*.058,-1.215+Math.sin(a)*.058,[a,0,0])}
 // vareta e coxim
 tubo([[.18,.45,-1.15],[.185,.62,-1.19],[.180,.72,-1.185]],.004,polido,g,16);mesh(new T.TorusGeometry(.012,.0034,8,22),std(0xe0a90f,.5),g,.18,.735,-1.185);
 mesh(cx(.13,.035,.09,.012),negro,g,.42,.675,-1.0);mesh(cy(.028,.03,.05,24),bor,g,.455,.645,-1.0);mesh(cy(.010,.010,.02,6),polido,g,.40,.70,-1.0);
 // admissão de fábrica: dutos que sobem e um corpo comprido, com a capa de plástico
 const ramos=(o,m,y,z,r)=>{for(const x of PX)tubo([[x,.690,-1.165],[x,.700,-1.205],[x,y-.008,z+.075],[x,y,z]],r,m,o,18)};
 {const o=G.admOrig;ramos(o,alu,.665,-1.345,.022);mesh(barraX([[-1.420,.610],[-1.425,.690],[-1.395,.715],[-1.335,.715],[-1.320,.690],[-1.325,.610]],xa+.005,xb-.02,.012),alu,o);mesh(cy(.040,.040,.055,32),alu,o,xa-.022,.665,-1.372,[0,0,Math.PI/2]);mesh(cx(.05,.055,.06,.01),negro,o,xa-.03,.715,-1.372);
  if(!vw){mesh(barraX([[-1.430,.700],[-1.424,.728],[-1.38,.742],[-1.21,.772],[-1.180,.765],[-1.185,.745],[-1.36,.712]],xa+.035,xb-.04,.006),negro,o);const l=letra('i-VTEC',.17,.045,'#c21818',110);const q=new T.Group();l.rotation.x=-Math.PI/2;q.add(l);q.position.set(.075,.7660,-1.295);q.rotation.set(-.172,Math.PI,0,'XYZ');o.add(q)}
  tubo([[-.11,.745,-1.19],[.05,.750,-1.185],[.27,.745,-1.19]],.008,polido,o,6)}
 {const o=G.admCorrida;ramos(o,alu,.675,-1.335,.0245);mesh(barraX([[-1.420,.615],[-1.432,.665],[-1.420,.715],[-1.385,.735],[-1.335,.725],[-1.315,.68],[-1.325,.62]],xa-.005,xb-.005,.014),polido,o);for(let i=0;i<9;i++)mesh(box(.006,.006,.085),polido,o,-.10+i*.044,.733,-1.380);mesh(cy(.042,.042,.055,32),polido,o,xa-.030,.672,-1.375,[0,0,Math.PI/2]);tubo([[-.11,.745,-1.195],[.05,.748,-1.195],[.27,.745,-1.195]],.010,std(0x8e1717,.4,.4),o,6);for(const x of PX)mesh(cy(.0085,.0085,.045,12),verde,o,x,.722,-1.19,[.5,0,0])}
 // escape: coletor curto com catalisador e defletor; dimensionado de quatro tubos; ferro para turbina
 if(css)for(const[o,m,r]of css===2?[[G.coletorT,inox,.032]]:[[G.escOrig,ferroM,.029],[G.coletorT,inox,.032]]){mesh(cx(.105,.082,.014,.018,.003),m,o,.06,.672,-.888);for(const[a,b]of[[-1,-1],[1,-1],[-1,1],[1,1]])mesh(cy(.0065,.0065,.016,6),polido,o,.06+a*.041,.672+b*.030,-.880,[Math.PI/2,0,0]);cano([[.06,.672,-.892],[.06,.672,-.785],[.06,.722,-.785]],r,m,o,{raio:.040});mesh(cx(.082,.014,.058,.010,.003),m,o,.06,.719,-.785)}
 if(css===2){const o=G.escOrig;for(const x of PX)cano([[x,.680,-.892],[x,.676,-.858],[.0825+(x-.0825)*.42,.610,-.838],[.0825+(x-.0825)*.30,.565,-.836]],.021,ferroM,o,{raio:.028});mesh(cy(.050,.036,.030,28),ferroM,o,.0825,.575,-.835);mesh(cy(.054,.054,.15,28),ferroM,o,.0825,.490,-.835);mesh(cy(.036,.054,.034,28),ferroM,o,.0825,.398,-.835);cano([[.0825,.410,-.835],[.0825,.300,-.835],[.0825,.200,-.720],[.0825,.200,-.560]],.0265,ferroM,o,{raio:.07});
  mesh(barraX([[-.888,.716],[-.862,.726],[-.822,.700],[-.787,.60],[-.772,.46],[-.777,.46],[-.794,.60],[-.830,.690],[-.864,.714],[-.888,.704]],-.045,.210,.002),std(0xa8abad,.42,.75,DS),o);for(const x of[-.02,.0825,.185])mesh(cy(.008,.008,.006,6),polido,o,x,.722,-.858);
  const d=G.dimens;PX.forEach((x,i)=>{mesh(cx(.058,.050,.010,.012,.002),inox,d,x,.680,-.890);const a=i*2.094+.5;cano([[x,.680,-.888],[x,.680,-.842],[x+(.0825-x)*.55,.560,-.800],[.0825+Math.cos(a)*.024,.420,-.800+Math.sin(a)*.024],[.0825+Math.cos(a)*.022,.330,-.800+Math.sin(a)*.022]],.0205,inox,d,{raio:.045})});mesh(cy(.050,.029,.075,28),inox,d,.0825,.300,-.800);cano([[.0825,.275,-.800],[.0825,.200,-.770],[.0825,.200,-.560]],.0285,inox,d,{raio:.045})}
 else if(!css)if(vw&&!asp){const o=G.escOrig;for(const x of PX)cano([[x,.680,-.892],[x,.672,-.852],[x+(.06-x)*.7,.615,-.810],[.06,.600,-.785]],.024,ferroM,o,{raio:.030});cano([[.06,.585,-.785],[.06,.655,-.785]],.031,ferroM,o);mesh(cx(.078,.016,.054,.01,.003),ferroM,o,.06,.655,-.785)}
 else{const o=G.escOrig;for(const x of PX)tubo([[x,.680,-.892],[x,.672,-.862],[.0825+(x-.0825)*.5,.60,-.838]],.022,ferroM,o,14);mesh(cy(.050,.050,.17,28),ferroM,o,.0825,.50,-.835);mesh(barraX([[-.888,.716],[-.862,.726],[-.822,.700],[-.795,.60],[-.785,.46],[-.790,.46],[-.802,.60],[-.830,.690],[-.864,.714],[-.888,.704]],-.07,.235,.002),std(0xa8abad,.42,.75,DS),o);for(const x of[-.03,.0825,.195])mesh(cy(.008,.008,.006,6),polido,o,x,.722,-.858)}
 if(asp)cano([[.0825,.430,-.835],[.0825,.300,-.835],[.0825,.200,-.720],[.0825,.200,-.560]],.0265,ferroM,G.escOrig,{raio:.07});
 if(!css){const o=G.dimens;PX.forEach((x,i)=>{const a=i%3?-.018:.018,c=.0825+(i<2?-.030:.030);tubo([[x,.680,-.892],[x,.690,-.858],[x+(c-x)*.35,.66,-.822],[c+a*.6,.52,-.800],[c,.36,-.800]],.0215,inox,o,30)});for(const c of[-.03,.03])tubo([[.0825+c,.37,-.80],[.0825+c*.8,.28,-.79],[.0825,.20,-.74],[.0825,asp?.20:.17,asp?-.56:-.60]],.026,inox,o,20)}
 if(!css){const o=G.coletorT;for(const x of PX)cano([[x,.680,-.892],[x,.680,-.850],[x+(.06-x)*.6,.610,-.800],[.06,.590,-.785]],.0205,ferroM,o,{raio:.035});cano([[.06,.575,-.785],[.06,.655,-.785]],.028,ferroM,o);mesh(cx(.074,.014,.050,.01,.003),inox,o,.06,.655,-.785)}
 for(const k of['base','admOrig','admCorrida','escOrig','dimens','coletorT'])junta(G[k]);G.raiz.traverse(q=>q.userData.motor=1);return G}

// BMW M50/M52: seis cilindros em linha, 24 válvulas, deitado 29 graus para o lado do passageiro. Admissão na esquerda, escape na direita.
// Coordenadas do carro. Desenho aproximado, sem medidas de fábrica.
export const tampaB=ph({color:0x141518,roughness:.5,clearcoat:.3});
export const M50={x:-.07,y:.325,t:.50,PZ:[-1.160,-1.069,-.978,-.887,-.796,-.705],borboleta:[-.285,.605,-1.225],flange:[.36,.600,-.93]};
export function motorM50(){const G={raiz:new T.Group()};for(const k of['base','adm','escOrig','dimens','coletorT'])G.raiz.add(G[k]=new T.Group());const g=G.base,{x:X0,y:Y0,t,PZ}=M50,c=Math.cos(t),s=Math.sin(t),W=(x,y,z)=>[X0+x*c+y*s,Y0-x*s+y*c,z],i=new T.Group();i.position.set(X0,Y0,0);i.rotation.z=-t;g.add(i);
 // cárter em pé, bloco e cabeçote deitados
 mesh(barra([[-.205,.27],[-.175,.165],[.045,.165],[.075,.27]],-1.215,-.64),alu,g);mesh(barra([[-.108,-.07],[-.110,.02],[-.090,.06],[-.090,.236],[.090,.236],[.090,.06],[.110,.02],[.108,-.07]],-1.222,-.632,.008),bloco,i);for(const z of PZ)mesh(cy(.018,.018,.008,22),alu,i,.093,.13,z,[0,0,Math.PI/2]);
 mesh(cx(.196,.006,.590,.012,.002),std(0x25272a,.8,.1,DS),i,0,.240,-.927);mesh(barra([[-.096,.244],[-.102,.344],[.102,.344],[.096,.244]],-1.225,-.628,.006),alu,i);
 mesh(barra([[-.107,.346],[-.104,.386],[-.086,.412],[-.050,.420],[.050,.420],[.086,.412],[.104,.386],[.107,.346]],-1.222,-.632,.010),tampaB,i);for(const x of[-.108,.108])for(let k=0;k<6;k++)mesh(cy(.0075,.0075,.010,6),polido,i,x,.352,-1.18+k*.101);
 // capa das bobinas no meio, dutos dos bicos e tampa de óleo
 mesh(cx(.074,.020,.47,.012,.005),negro,i,0,.428,-.905);for(let k=0;k<3;k++)for(const x of[-.027,.027])mesh(box(.004,.004,.40),alu,i,x+(x>0?-1:1)*k*.007,.4395,-.905);
 {const m=letra('BMW  24V',.17,.030,'#d5d8da',110),q=new T.Group(),r=new T.Group();m.rotation.x=-Math.PI/2;q.add(m);q.rotation.y=Math.PI/2;r.add(q);r.rotation.z=-.22;r.position.set(.071,.4300,-.88);i.add(r)}
 mesh(cy(.028,.030,.018,10),negro,i,.046,.430,-1.175);mesh(box(.044,.010,.010),negro,i,.046,.443,-1.175);
 // capa da corrente, volante do motor e câmbio
 mesh(barra([[-.112,-.07],[-.105,.10],[-.100,.345],[.100,.345],[.105,.10],[.112,-.07]],-1.262,-1.222),alu,i);for(const[x,y]of[[-.09,.33],[.09,.33],[-.09,.20],[.09,.20],[-.095,.06],[.095,.06]])mesh(cy(.0075,.0075,.010,6),polido,i,x,y,-1.265,[Math.PI/2,0,0]);
 mesh(cy(.150,.165,.16,44),alu,g,X0,Y0+.01,-.55,[Math.PI/2,0,0]);mesh(cy(.075,.11,.34,32),alu,g,X0*.5,Y0-.03,-.31,[Math.PI/2-.06,0,0]);
 // polias, alternador, ventoinha viscosa
 const wp=W(0,.150,0),al=[-.235,.455];polia(g,negro,.078,.026,X0,Y0,-1.292);polia(g,alu,.055,.024,wp[0],wp[1],-1.292);polia(g,polido,.030,.024,...al,-1.292);correia(g,[[X0,Y0,.076],[wp[0],wp[1],.053],[...al,.028]],-1.292,bor,.020);
 mesh(cy(.060,.060,.10,34),alu,g,...al,-1.215,[Math.PI/2,0,0]);for(let k=0;k<14;k++){const a=k*.449;mesh(box(.010,.006,.080),negro,g,al[0]+Math.sin(a)*.060,al[1]+Math.cos(a)*.060,-1.215,[0,0,-a])}
 mesh(cy(.045,.050,.034,28),alu,g,wp[0],wp[1],-1.325,[Math.PI/2,0,0]);for(let k=0;k<9;k++){const a=k*.698,b=mesh(box(.046,.135,.004),plast,g,wp[0]+Math.sin(a)*.112,wp[1]+Math.cos(a)*.112,-1.342);b.rotation.set(0,.45,-a,'ZYX')}
 // vareta e filtro de óleo em pé, do lado da admissão
 mesh(cy(.040,.044,.13,32),negro,g,-.195,.505,-1.075);mesh(cy(.036,.040,.018,8),negro,g,-.195,.578,-1.075);
 // admissão: seis dutos que passam por cima e um corpo comprido
 {const o=G.adm;for(const z of PZ){const a=W(-.100,.300,z);mesh(cx(.012,.058,.070,.012,.002),negro,o,a[0],a[1],z).rotation.z=-t;tubo([a,W(-.150,.303,z),[-.150,.722,z],[-.225,.726,z],[-.282,.690,z],[-.288,.645,z]],.0235,negro,o,26);mesh(cy(.009,.009,.050,12),verde,o,...W(-.128,.352,z),[0,0,-t+.5])}
  mesh(barra([[-.345,.575],[-.338,.640],[-.310,.662],[-.262,.662],[-.232,.640],[-.226,.575],[-.250,.548],[-.320,.548]],-1.185,-.665,.012),negro,o);tubo([W(-.142,.372,-1.18),W(-.142,.374,-.93),W(-.142,.372,-.68)],.009,polido,o,6);
  const[x,y,z]=M50.borboleta;mesh(cy(.040,.040,.046,32),alu,o,x,y,z+.023,[Math.PI/2,0,0]);mesh(cx(.090,.090,.010,.012,.002),alu,o,x,y,z+.040,[Math.PI/2,0,0]);mesh(cx(.030,.045,.040,.008),negro,o,x-.055,y,z+.025)}
 // escape: dois coletores de ferro, 6 em 2 de inox ou coletor para turbina
 const saida=(o,z)=>{const p=W(.102,.292,z);const f=mesh(cx(.010,.052,.066,.010,.002),o===G.escOrig?ferroM:inox,o,...p);f.rotation.z=-t;return p},meio=z=>z<-.93?-1.069:-.796;
 {const o=G.escOrig;for(const z of PZ){const m=meio(z);cano([saida(o,z),W(.150,.292,z),[.232,.440,m+(z-m)*.45],[.236,.375,m+(z-m)*.12]],.0205,ferroM,o,{raio:.045})}for(const m of[-1.069,-.796])cano([[.236,.395,m],[.236,.235,m+.02],[.10+(m<-.9?.035:-.03),.195,-.55]],.027,ferroM,o,{raio:.07})}
 {const o=G.dimens;for(const z of PZ){const m=meio(z),k=Math.round((z-m)/.091);cano([saida(o,z),W(.165,.292,z),[.258+(k?0:.018),.420,z+(m-z)*.35],[.236+(k?0:.026),.290,m+.05+k*.022],[.236+(k?0:.026),.240,m+.05+k*.022]],.0195,inox,o,{raio:.055})}for(const m of[-1.069,-.796])cano([[.243,.262,m+.05],[.243,.215,m+.08],[.10+(m<-.9?.035:-.03),.195,-.50]],.030,inox,o,{raio:.05})}
 {const o=G.coletorT,[x,y,z0]=M50.flange;for(const z of PZ){const d=z-z0;cano([saida(o,z),W(.150,.292,z),[x-.045,.470,z0+d*.30],[x,.480,z0+d*.06],[x,.530,z0+d*.03]],.0190,ferroM,o,{raio:.045})}cano([[x,.492,z0],[x,y-.004,z0]],.030,ferroM,o);mesh(cx(.050,.014,.074,.01,.003),inox,o,x,y-.005,z0)}
 for(const k of['base','adm','escOrig','dimens','coletorT'])junta(G[k]);G.raiz.traverse(q=>q.userData.motor=1);return G}

// Nissan RB26DETT: seis em linha, duas turbinas do lado +x e seis borboletas do lado -x. Coordenadas do carro.
export const tampaN=ph({color:0x8f1512,roughness:.38,clearcoat:.6});
export const RB26={PZ:[-1.160,-1.069,-.978,-.887,-.796,-.705],entrada:[-.300,.610,-1.275],bi:[-1.040,-.780],flange:[.360,.590,-.930]};
export function motorRB26(nome='RB26DETT'){const G={raiz:new T.Group()};for(const k of['base','adm','escOrig','coletorT'])G.raiz.add(G[k]=new T.Group());const g=G.base,{PZ}=RB26,Y=.325;
 mesh(barra([[-.150,.27],[-.120,.165],[.100,.165],[.130,.27]],-1.215,-.64),alu,g);mesh(barra([[-.115,.255],[-.112,.34],[-.092,.38],[-.092,.535],[.092,.535],[.092,.38],[.112,.34],[.115,.255]],-1.222,-.632,.008),bloco,g);
 for(const z of PZ){mesh(cy(.018,.018,.008,22),alu,g,.095,.43,z,[0,0,Math.PI/2]);mesh(box(.008,.10,.012),bloco,g,-.096,.46,z+.045)}
 mesh(cx(.200,.006,.590,.012,.002),std(0x25272a,.8,.1,DS),g,0,.538,-.927);mesh(barra([[-.100,.541],[-.112,.615],[.112,.615],[.100,.541]],-1.225,-.628,.006),alu,g);
 // duas tampas vermelhas e a capa das bobinas entre elas
 for(const s of[-1,1]){mesh(barra([[s*.114,.617],[s*.113,.650],[s*.098,.676],[s*.074,.684],[s*.050,.676],[s*.034,.650],[s*.033,.617]],-1.215,-.638,.010),tampaN,g);for(let k=0;k<6;k++)mesh(cy(.0065,.0065,.010,6),polido,g,s*.116,.624,-1.18+k*.101)}
 mesh(cx(.066,.020,.55,.010,.004),alu,g,0,.648,-.925);
 {const m=letra(nome,.34,.046,'#1c1d1f',110),q=new T.Group();m.rotation.x=-Math.PI/2;q.add(m);q.rotation.y=Math.PI/2;q.position.set(0,.6595,-.925);g.add(q)}
 mesh(cy(.026,.028,.020,10),negro,g,.074,.692,-1.150);mesh(box(.040,.010,.010),negro,g,.074,.705,-1.150);
 // capa da correia, polias e ventoinha
 mesh(barra([[-.118,.20],[-.112,.50],[-.122,.62],[-.100,.690],[-.050,.690],[0,.650],[.050,.690],[.100,.690],[.122,.62],[.112,.50],[.118,.20]],-1.268,-1.222,.006),negro,g);for(const[x,y]of[[-.075,.640],[.075,.640]])mesh(cy(.030,.030,.006,30),std(0x202225,.6,.1,DS),g,x,y,-1.270,[Math.PI/2,0,0]);
 mesh(cy(.150,.165,.16,44),alu,g,0,Y+.01,-.55,[Math.PI/2,0,0]);mesh(cy(.075,.11,.34,32),alu,g,0,Y-.03,-.31,[Math.PI/2-.06,0,0]);
 const wp=[0,.475],al=[-.180,.375];polia(g,negro,.076,.026,0,Y-.04,-1.296);polia(g,alu,.055,.024,...wp,-1.296);polia(g,polido,.030,.024,...al,-1.296);correia(g,[[0,Y-.04,.074],[...wp,.053],[...al,.028]],-1.296,bor,.020);
 mesh(cy(.058,.058,.10,34),alu,g,...al,-1.220,[Math.PI/2,0,0]);mesh(cy(.045,.050,.034,28),alu,g,...wp,-1.329,[Math.PI/2,0,0]);for(let k=0;k<7;k++){const a=k*.898,b=mesh(box(.056,.135,.004),plast,g,wp[0]+Math.sin(a)*.112,wp[1]+Math.cos(a)*.112,-1.350);b.rotation.set(0,.45,-a,'ZYX')}
 // seis borboletas curtas e o coletor largo de alumínio
 {const o=G.adm;for(const z of PZ){mesh(cx(.012,.064,.078,.012,.002),alu,o,-.118,.585,z);tubo([[-.118,.585,z],[-.170,.592,z],[-.235,.604,z]],.0245,alu,o,14);mesh(cy(.0315,.0315,.030,28),negro,o,-.185,.594,z,[0,0,Math.PI/2+.18]);mesh(cy(.009,.009,.046,12),verde,o,-.140,.632,z,[0,0,.5])}
  mesh(barra([[-.375,.575],[-.382,.625],[-.362,.668],[-.320,.690],[-.275,.690],[-.240,.668],[-.226,.620],[-.236,.572],[-.275,.548],[-.335,.548]],-1.215,-.645,.014),alu,o);for(let k=0;k<4;k++)mesh(box(.070,.004,.40),alu,o,-.298,.690,-.93).position.x=-.330+k*.021;tubo([[-.142,.646,-1.18],[-.142,.648,-.93],[-.142,.646,-.68]],.009,polido,o,6);
  const[x,y,z]=RB26.entrada;mesh(cy(.039,.044,.060,32),alu,o,x,y,z+.032,[Math.PI/2,0,0]);anel(o,[x,y,z+.006],[0,0,1],.039)}
 const boca=(o,z,m)=>{mesh(cx(.010,.056,.068,.010,.002),m,o,.117,.575,z);return[.112,.575,z]};
 // original: dois coletores de ferro curtos, três cilindros para cada turbina
 {const o=G.escOrig;PZ.forEach((z,i)=>{const c=RB26.bi[i<3?0:1];cano([boca(o,z,ferroM),[.165,.575,z],[.180,.455,c+(z-c)*.40],[.215,.400,c+(z-c)*.10]],.0190,ferroM,o,{raio:.045})});for(const c of RB26.bi){cano([[.195,.405,c],[.290,.392,c],[.290,.420,c]],.026,ferroM,o,{raio:.028});mesh(cx(.046,.012,.060,.008,.003),ferroM,o,.290,.418,c)}}
 {const o=G.coletorT,[x,y,z0]=RB26.flange;for(const z of PZ){const d=z-z0;cano([boca(o,z,inox),[.165,.575,z],[x-.075,.470,z0+d*.32],[x,.470,z0+d*.06],[x,.525,z0+d*.03]],.0190,inox,o,{raio:.045})}cano([[x,.485,z0],[x,y-.004,z0]],.030,inox,o);mesh(cx(.050,.014,.074,.01,.003),inox,o,x,y-.005,z0)}
 for(const k of['base','adm','escOrig','coletorT'])junta(G[k]);G.raiz.traverse(q=>q.userData.motor=1);return G}

// Ford Zetec Rocam: oito válvulas com corrente, atravessado. Escape na frente, perto do radiador; admissão atrás.
// Coordenadas do carro. Desenho aproximado, sem medidas de fábrica.
export const tampaR=ph({color:0x1a1b1d,roughness:.5,clearcoat:.25});
const tampaF=ph({color:0x1c1d1f,roughness:.5,clearcoat:.3});
export const ROCAM={borboleta:[-.205,.655,-.715],flange:[.10,.590,-1.195]};
// fire: Fiat Fire 8 válvulas, mesma posição, com correia dentada coberta de plástico; um texto vira o nome na tampa (GM Família II); 'FIAT' é o Fiasa do 147, com distribuidor
export function motorRocam(fire=false){const fs=fire==='FIAT',TV=fs?alu:fire?tampaF:tampaR,capa=fire?negro:alu;const G={raiz:new T.Group()};for(const k of['base','adm','admAlu','escOrig','dimens','coletorT'])G.raiz.add(G[k]=new T.Group());const g=G.base,xa=-.150,xb=.260,PX=[-.095,.005,.105,.205],zf=-1.075,zt=-.865;
 // cárter, bloco de ferro com nervuras, câmbio
 mesh(barraX([[-1.045,.33],[-1.030,.225],[-.910,.225],[-.890,.33]],xa+.02,xb-.02),alu,g);mesh(barraX([[-1.065,.33],[-1.070,.60],[-.868,.60],[-.872,.33]],xa,xb),bloco,g);for(const x of PX)mesh(cy(.021,.021,.008,24),alu,g,x-.02,.47,-1.072,[Math.PI/2,0,0]);for(const y of[.38,.56])mesh(box(.40,.008,.012),bloco,g,.055,y,-1.072);
 {mesh(cy(.120,.138,.12,36),alu,g,-.212,.420,-.965,[0,0,Math.PI/2]);mesh(cy(.092,.116,.14,32),alu,g,-.340,.425,-.960,[0,0,Math.PI/2]);mesh(cy(.060,.088,.04,28),alu,g,-.428,.425,-.960,[0,0,Math.PI/2]);for(let i=0;i<8;i++){const a=i*.785;mesh(cy(.0065,.0065,.14,6),polido,g,-.212,.420+Math.sin(a)*.130,-.965+Math.cos(a)*.130,[0,0,Math.PI/2])}mesh(cy(.075,.075,.16,28),alu,g,-.24,.325,-.840,[0,0,Math.PI/2]);mesh(cy(.035,.035,.11,24),negro,g,-.215,.520,-1.090,[0,0,Math.PI/2])}
 // cabeçote de alumínio, tampa de válvulas, tampa de óleo, bobina e cabos
 mesh(barraX([[zf,.602],[zf-.004,.690],[zt+.004,.690],[zt,.602]],xa,xb,.007),alu,g);mesh(barraX([[-1.066,.694],[-1.060,.728],[-1.036,.752],[-.985,.760],[-.915,.752],[-.884,.728],[-.878,.694]],xa+.006,xb+.030,.009),TV,g);for(let i=0;i<9;i++)mesh(box(.005,.004,.115),TV,g,-.105+i*.021,.7600,-.965);
 for(const x of[-.115,.055,.225])for(const z of[-1.050,-.892])mesh(cy(.0065,.0065,.008,6),polido,g,x,.727,z);mesh(cy(.027,.029,.020,12),negro,g,.205,.768,-.965);mesh(box(.044,.009,.010),negro,g,.205,.782,-.965);{const l=letra(typeof fire==="string"?fire:fire?'FIRE':'ROCAM',typeof fire==="string"?.160:.110,.030,fs?'#2a2c2e':fire?'#f0efe9':'#b9bcbe',typeof fire==="string"?80:150);deitado(l,g,.120,.7635,-.965)}
 if(fs){mesh(cy(.030,.034,.050,24),alu,g,-.178,.690,-.960,[0,0,Math.PI/2]);mesh(cy(.037,.034,.040,24),negro,g,-.220,.695,-.960,[0,0,Math.PI/2])}else mesh(cx(.085,.045,.075,.01),negro,g,-.205,.700,-.960);PX.forEach((x,i)=>{mesh(cy(.010,.012,.040,16),bor,g,x,.655,-1.092,[-1.05,0,0]);tubo([[x,.668,-1.110],[x-.01,.700,-1.108],[x-.05,.738,-1.082-.004*i],[-.120,.742+.004*i,-1.040+.014*i],[-.185,.726,-.985+.017*i]],.0042,cabo,g,30)});
 // capa da corrente, polias e correia de acessórios
 mesh(barraX([[-1.055,.27],[-1.074,.45],[-1.072,.735],[-.876,.735],[-.866,.45],[-.890,.27]],xb,xb+.036),capa,g);for(const[y,z]of[[.32,-1.04],[.32,-.90],[.50,-1.055],[.50,-.885],[.68,-1.055],[.68,-.89]])mesh(cy(.007,.007,.010,6),polido,g,xb+.039,y,z,[0,0,Math.PI/2]);
 {const l=new T.Group();g.add(l);l.position.set(xb+.060,0,-.965);l.rotation.y=Math.PI/2;for(const[z,y,r]of[[0,.310,.062],[-.085,.440,.045],[.050,.505,.030],[-.100,.600,.034]])polia(l,r>.04?negro:polido,r,.022,z,y,0);correia(l,[[0,.310,.060],[-.085,.440,.043],[-.100,.600,.032],[.050,.505,.028]].reverse(),0)}
 mesh(cy(.050,.050,.085,28),alu,g,xb-.03,.600,-.815,[0,0,Math.PI/2]);tubo([[-.02,.42,-1.075],[-.025,.60,-1.115],[-.030,.725,-1.105]],.004,polido,g,16);mesh(new T.TorusGeometry(.012,.0034,8,22),std(0xe0a90f,.5),g,-.030,.737,-1.105);
 mesh(cx(.11,.030,.08,.012),negro,g,.375,.610,-.955);mesh(cy(.026,.028,.045,24),bor,g,.405,.582,-.955);mesh(cy(.009,.009,.018,6),polido,g,.36,.632,-.955);
 // admissão: quatro dutos curvos e o corpo, atrás; de plástico na fábrica, de alumínio na preparação
 const [bx,by,bz]=ROCAM.borboleta,flauta=(o,m)=>{tubo([[-.12,.712,-.850],[.06,.714,-.846],[.235,.712,-.850]],.008,m,o,8);for(const x of PX)mesh(cy(.0085,.0075,.045,14),negro,o,x,.690,-.852,[.4,0,0])};
 {const o=G.adm;for(const x of PX)tubo([[x,.650,zt],[x,.655,-.825],[x,.640,-.780],[x,.600,-.745],[x,.585,-.700]],.0215,negro,o,24);mesh(barraX([[-.780,.600],[-.785,.660],[-.760,.695],[-.690,.700],[-.655,.670],[-.655,.590],[-.690,.560],[-.750,.565]],xa+.005,xb-.02,.014),negro,o);for(let i=0;i<7;i++)mesh(box(.004,.006,.080),negro,o,-.10+i*.052,.701,-.725);mesh(cy(.036,.036,.060,32),alu,o,bx+.030,by-.010,bz,[0,0,Math.PI/2]);mesh(cx(.040,.050,.050,.008),negro,o,bx+.03,by+.040,bz);flauta(o,alu)}
 {const o=G.admAlu;for(const x of PX){mesh(cx(.064,.010,.052,.012,.002),alu,o,x,.650,zt+.006,[Math.PI/2,0,0]);cano([[x,.650,zt],[x,.650,-.800],[x,.650,-.770]],.0225,polido,o)}mesh(cy(.052,.052,.40,36),polido,o,.045,.650,-.725,[0,0,Math.PI/2]);for(const x of[-.156,.246])mesh(cy(.055,.055,.008,36),alu,o,x,.650,-.725,[0,0,Math.PI/2]);mesh(cy(.038,.038,.045,32),alu,o,bx+.022,.652,bz,[0,0,Math.PI/2]);flauta(o,polido)}
 // escape na frente: ferro com defletor de calor, dimensionado e coletor para turbina
 for(const k of['escOrig','dimens','coletorT'])for(const x of PX)mesh(cx(.066,.010,.054,.012,.002),k==='dimens'?inox:ferroM,G[k],x,.640,zf-.008,[Math.PI/2,0,0]);
 {const o=G.escOrig,c=.055;for(const x of PX)cano([[x,.640,zf],[x,.636,-1.125],[c+(x-c)*.55,.575,-1.160],[c+(x-c)*.18,.500,-1.160]],.0205,ferroM,o,{raio:.035});mesh(cy(.045,.036,.05,28),ferroM,o,c,.485,-1.160);cano([[c,.475,-1.160],[c,.300,-1.160],[c,.190,-1.110],[c,.185,-.860]],.0235,ferroM,o,{raio:.06});
  mesh(barraX([[-1.108,.680],[-1.128,.690],[-1.165,.672],[-1.190,.630],[-1.194,.520],[-1.189,.520],[-1.184,.628],[-1.162,.665],[-1.128,.683],[-1.108,.674]],-.120,.230,.002),std(0xa8abad,.42,.75,DS),o);for(const x of[-.08,.055,.19])mesh(cy(.007,.007,.008,6),polido,o,x,.600,-1.194,[Math.PI/2,0,0])}
 {const o=G.dimens,c=.055;PX.forEach((x,i)=>{const dx=i%2?.019:-.019,dz=i<2?-.019:.019;cano([[x,.640,zf],[x,.640,-1.130+dz*.4],[c+(x-c)*.62,.520,-1.150+dz],[c+dx,.340,-1.150+dz],[c+dx,.290,-1.150+dz]],.0185,inox,o,{raio:.055})});cano([[c,.310,-1.150],[c,.190,-1.120],[c,.185,-.860]],.030,inox,o,{raio:.06});mesh(cy(.041,.032,.06,28),inox,o,c,.275,-1.146,[-.15,0,0])}
 {const o=G.coletorT,[fx,fy,fz]=ROCAM.flange;for(const x of PX)cano([[x,.640,zf],[x,.636,-1.128],[fx+(x-fx)*.45,.530,fz+.020],[fx,.505,fz]],.0205,ferroM,o,{raio:.035});cano([[fx,.495,fz],[fx,fy,fz]],.028,ferroM,o);mesh(cx(.074,.014,.050,.01,.003),inox,o,fx,fy,fz)}
 for(const k of['base','adm','admAlu','escOrig','dimens','coletorT'])junta(G[k]);G.raiz.traverse(q=>q.userData.motor=1);return G}

// Chevrolet 250 (4.1) do Opala: seis cilindros em linha, em pé, com varetas. Admissão e escape do mesmo lado, o do motorista.
// Coordenadas do carro. Desenho aproximado, sem medidas de fábrica.
export const tampa250=ph({color:0xc2521a,roughness:.42,clearcoat:.45});
const bloco250=ph({color:0xb54a17,roughness:.6,clearcoat:.15});
export const M250={PZ:[-1.325,-1.213,-1.101,-.990,-.878,-.766],carb:[-.200,.700,-1.045],chapeu:[-.200,.838,-1.095],flange:[-.335,.575,-1.170]};
export function motor250(){const G={raiz:new T.Group()};for(const k of['base','adm','carb','filtro','esporte','quadri','dupla','inj','chapeu','escOrig','dimens','coletorT'])G.raiz.add(G[k]=new T.Group());const g=G.base,{PZ}=M250,za=-1.400,zb=-.690;
 // cárter fundo atrás, bloco com nervuras e cabeçote de ferro
 mesh(barra([[-.085,.315],[-.075,.215],[.075,.215],[.085,.315]],za+.01,-1.02),negro,g);mesh(barra([[-.095,.315],[-.085,.160],[.085,.160],[.095,.315]],-1.02,zb-.01),negro,g);
 mesh(barra([[-.120,.318],[-.120,.365],[-.094,.410],[-.094,.622],[.094,.622],[.094,.410],[.120,.365],[.120,.318]],za,zb,.007),bloco250,g);mesh(barra([[-.092,.628],[-.096,.705],[.082,.705],[.090,.660],[.090,.628]],za+.004,zb-.004,.007),bloco250,g);mesh(cx(.186,.006,.70,.012,.002),std(0x25272a,.8,.1,DS),g,0,.625,-1.045);
 for(const z of PZ){mesh(cy(.020,.020,.008,22),alu,g,-.0965,.50,z+.035,[0,0,Math.PI/2]);mesh(box(.010,.16,.010),bloco250,g,-.096,.50,z-.02)}
 // tampa de válvulas de chapa, com degraus, parafusos, bocal e respiro
 mesh(barra([[-.074,.708],[-.078,.722],[-.066,.728],[-.066,.764],[-.052,.786],[-.018,.794],[.018,.794],[.052,.786],[.066,.764],[.066,.728],[.078,.722],[.074,.708]],za+.008,zb-.012,.008),tampa250,g);for(const s of[-1,1])for(let i=0;i<4;i++)mesh(cy(.0065,.0065,.010,6),polido,g,s*.072,.728,za+.04+i*.21);
 {const m=letra('CHEVROLET 250',.26,.036,'#f3ead8',74),q=new T.Group(),r=new T.Group();m.rotation.x=-Math.PI/2;q.add(m);q.rotation.y=-Math.PI/2;r.add(q);r.position.set(0,.7965,-1.02);g.add(r)}
 mesh(cy(.024,.026,.022,22),cromo,g,0,.806,-1.315);mesh(cy(.017,.017,.024,18),cromo,g,.0,.806,-.76);for(const k of['filtro','dupla'])tubo([[0,.815,-.76],[-.05,.840,-.775],[-.10,.838,-.83],[-.135,.830,-.885]],.009,bor,G[k],20);
 // lado do passageiro: tampas dos tuchos, velas, distribuidor, bobina, bomba e filtro de óleo, motor de partida
 for(const z of[-1.235,-.86]){mesh(cx(.012,.115,.30,.014,.004),bloco250,g,.098,.520,z);for(const d of[-.10,.10])mesh(cy(.006,.006,.010,6),polido,g,.107,.520,z+d,[0,0,Math.PI/2])}
 const D=[.165,.560,-1.045];mesh(cy(.020,.024,.14,20),alu,g,D[0]-.012,.480,D[2],[0,0,-.18]);mesh(cy(.040,.036,.035,28),alu,g,D[0],D[1]-.005,D[2]);mesh(cy(.036,.041,.045,28),std(0x1b1c1f,.35,.1,DS),g,D[0],D[1]+.034,D[2]);mesh(cy(.030,.030,.014,24),alu,g,D[0]+.040,D[1]-.01,D[2]+.03,[Math.PI/2,0,.6]);
 PZ.forEach((z,i)=>{const a=-1.9+i*1.047,p=[D[0]+Math.cos(a)*.024,D[1]+.058,D[2]+Math.sin(a)*.024];mesh(cy(.0075,.009,.022,12),bor,g,...p);mesh(cy(.0075,.0095,.055,14),std(0xd8d4c8,.5,.1,DS),g,.112,.650,z,[0,0,-1.05]);mesh(cy(.011,.009,.034,14),bor,g,.136,.664,z,[0,0,-1.05]);const y=.690+.012*Math.abs(i-2.5);tubo([[p[0],p[1]+.008,p[2]],[p[0]+.004,p[1]+.035,p[2]],[.180,y,(p[2]*2+z)/3],[.176,y-.004,(p[2]+z*2)/3],[.163,.684,z],[.146,.670,z]],.0044,cabo,g,34)});
 mesh(cy(.026,.026,.105,26),std(0x26282b,.35,.6,DS),g,.128,.470,-.775,[Math.PI/2,0,0]);mesh(cy(.012,.022,.03,18),plast,g,.128,.470,-.842,[Math.PI/2,0,0]);
 mesh(cy(.046,.046,.115,30),ph({color:0x1c4f9a,roughness:.4,clearcoat:.4}),g,.155,.345,-.900,[0,0,.35]);mesh(cy(.040,.040,.20,28),negro,g,.165,.300,-.77,[Math.PI/2,0,0]);mesh(cy(.024,.024,.14,20),negro,g,.170,.355,-.80,[Math.PI/2,0,0]);
 mesh(cy(.036,.030,.040,26),alu,g,.140,.410,-1.305,[0,0,Math.PI/2]);mesh(cy(.038,.038,.012,26),polido,g,.165,.410,-1.305,[0,0,Math.PI/2]);
 tubo([[.10,.33,-1.18],[.150,.45,-1.17],[.165,.60,-1.16],[.150,.735,-1.15]],.0045,polido,g,24);mesh(new T.TorusGeometry(.012,.0034,8,22),std(0xe0a90f,.5),g,.149,.747,-1.15);
 // capa seca, câmbio e alavancas
 mesh(cy(.150,.168,.070,44),alu,g,0,.365,-.650,[Math.PI/2,0,0]);mesh(barra([[-.075,.265],[-.082,.40],[-.05,.445],[.05,.445],[.082,.40],[.075,.265]],-.60,-.24,.010),alu,g);mesh(cy(.040,.062,.24,28),alu,g,0,.345,-.13,[Math.PI/2,0,0]);
 // frente: capa da distribuição, bomba d'água, polias, alternador, ventoinha de chapa e saída de água
 mesh(barra([[-.100,.325],[-.092,.47],[-.045,.53],[.045,.53],[.092,.47],[.100,.325]],-1.428,za),bloco250,g);mesh(cy(.050,.058,.05,28),alu,g,0,.575,-1.425,[Math.PI/2,0,0]);
 const zp=-1.462,al=[.215,.590];polia(g,negro,.080,.026,0,.365,zp);polia(g,negro,.066,.024,0,.575,zp);polia(g,polido,.036,.022,...al,zp);correia(g,[[0,.365,.078],[al[0],al[1],.034],[0,.575,.064]].map(p=>p),zp,bor,.012);
 mesh(cy(.062,.062,.105,34),alu,g,...al,-1.380,[Math.PI/2,0,0]);for(let k=0;k<14;k++){const a=k*.449;mesh(box(.010,.006,.085),negro,g,al[0]+Math.sin(a)*.062,al[1]+Math.cos(a)*.062,-1.380,[0,0,-a])}mesh(box(.10,.014,.02),bloco250,g,.140,.650,-1.40,[0,0,.12]);mesh(box(.11,.018,.018),negro,g,.135,.515,-1.40,[0,0,.35]);
 mesh(cy(.030,.034,.022,24),alu,g,0,.575,-1.486,[Math.PI/2,0,0]);for(let k=0;k<5;k++){const a=k*1.2566,b=mesh(cx(.062,.004,.150,.014,.001),alu,g,Math.sin(a)*.118,.575+Math.cos(a)*.118,-1.500);b.rotation.set(Math.PI/2,0,0);const q=new T.Group();q.position.set(0,.575,-1.500);b.position.set(0,.118,0);b.rotation.set(Math.PI/2-.0,.42,0);q.rotation.z=-a;q.add(b);g.add(q)}
 mesh(cy(.027,.032,.034,24),alu,g,0,.722,-1.418);cano([[0,.730,-1.418],[0,.766,-1.418],[.03,.766,-1.450]],.020,alu,g,{raio:.02});
 // admissão de alumínio por cima do coletor de escape de ferro
 const PA=[-1.269,-1.045,-.822],tronco=(o,m)=>{cano([[-.200,.672,-1.300],[-.200,.672,-.790]],.0265,m,o);for(const z of[-1.300,-.790])mesh(cy(.0265,.0265,.006,26),m,o,-.200,.672,z,[Math.PI/2,0,0]);for(const z of PA){cano([[-.094,.674,z],[-.200,.674,z]],.0225,m,o);mesh(cx(.012,.052,.085,.012,.002),m,o,-.098,.674,z)}};
 tronco(G.adm,alu);mesh(cx(.100,.022,.115,.016,.003),alu,G.adm,-.200,.704,-1.045);
 const vert=(o,m,x,y,z,r,a)=>{mesh(cy(r,r,a,28),m,o,x,y,z)},dfv=std(0xb7a271,.42,.65,DS);
 {const o=G.carb,[x,y,z]=M250.carb;mesh(cx(.082,.018,.105,.012,.003),negro,o,x,y+.022,z);mesh(cx(.078,.042,.100,.014,.004),dfv,o,x,y+.052,z);mesh(cx(.094,.022,.112,.016,.003),dfv,o,x,y+.085,z);mesh(cx(.045,.034,.030,.008),dfv,o,x-.055,y+.055,z+.02);mesh(cy(.014,.014,.018,16),lat,o,x-.060,y+.083,z-.03,[0,0,Math.PI/2]);tubo([[x+.05,y+.035,z+.04],[x+.09,y+.045,z+.10],[x+.08,y+.05,z+.24],[x+.02,y+.06,z+.36]],.0035,negro,o,20);mesh(box(.004,.05,.012),polido,o,x-.050,y+.030,z-.045,[0,0,.3])}
 {const o=G.filtro;const q=new T.LatheGeometry(v2([[.030,-.005],[.150,-.005],[.166,.004],[.170,.018],[.170,.040],[.166,.050],[.158,.054],[.150,.062],[.030,.066],[0,.066]]),64);mesh(q,negro,o,-.185,.800,-1.045);mesh(cy(.010,.012,.018,6),polido,o,-.185,.872,-1.045);cano([[-.300,.826,-1.120],[-.355,.826,-1.300]],.030,negro,o);mesh(new T.TorusGeometry(.171,.003,8,64),polido,o,-.185,.826,-1.045,[Math.PI/2,0,0])}
 const aberto=(o,x,y,z,r,h)=>{const n=44,P=[];for(let i=0;i<=n*2;i++){const a=i/(n*2)*Math.PI*2,k=r*(i%2?1:.945);P.push([[x+Math.cos(a)*k,y,z+Math.sin(a)*k],[x+Math.cos(a)*k,y+h,z+Math.sin(a)*k]])}mesh(casca(P,false),std(0x8c1512,.85,0,DS),o);mesh(cy(r*1.05,r*1.05,.007,48),cromo,o,x,y,z);const t=new T.LatheGeometry(v2([[0,.016],[r*.55,.013],[r*.95,.006],[r*1.06,0],[r*1.05,-.005]]),56);mesh(t,cromo,o,x,y+h,z);mesh(cy(.007,.009,.018,12),polido,o,x,y+h+.020,z)};
 aberto(G.esporte,-.200,.803,-1.045,.112,.052);
 // carburador de corpo maior, dupla de carburadores e injeção no corpo de borboleta
 {const o=G.quadri,x=-.200,z=-1.045;mesh(cx(.115,.020,.140,.014,.003),polido,o,x,.722,z);mesh(cx(.108,.040,.132,.016,.004),alu,o,x,.752,z);mesh(cx(.118,.020,.142,.018,.003),alu,o,x,.784,z);for(const s of[-1,1])mesh(cx(.090,.036,.026,.008),alu,o,x,.752,z+s*.078);mesh(cy(.013,.013,.030,16),lat,o,x-.066,.775,z+.03,[0,0,Math.PI/2]);aberto(o,x,.803,z,.120,.052)}
 {const o=G.dupla;tronco(o,polido);for(const z of[-1.205,-.885]){mesh(cx(.090,.024,.110,.014,.003),polido,o,-.200,.706,z);mesh(cx(.080,.046,.100,.014,.004),alu,o,-.200,.742,z);mesh(cx(.094,.020,.112,.016,.003),alu,o,-.200,.776,z);mesh(cx(.040,.034,.030,.008),alu,o,-.256,.744,z);aberto(o,-.200,.792,z,.075,.050)}mesh(cy(.0045,.0045,.32,10),polido,o,-.256,.728,-1.045,[Math.PI/2,0,0]);tubo([[-.262,.760,-1.205],[-.285,.775,-1.10],[-.285,.775,-.98],[-.262,.760,-.885]],.0055,std(0x8c1512,.6,0,DS),o,26)}
 {const o=G.inj;mesh(cx(.105,.070,.110,.018,.005),polido,o,-.200,.748,-1.045);mesh(cx(.034,.050,.042,.008),negro,o,-.270,.748,-1.045);tubo([[-.232,.716,-1.300],[-.232,.716,-1.05],[-.232,.716,-.790]],.0095,polido,o,6);for(const z of PZ)mesh(cy(.0085,.0085,.036,14),verde,o,-.217,.695,-1.045+(z+1.045)*.84,[0,0,.63])}
 {const o=G.chapeu,[x,y,z]=M250.chapeu;mesh(new T.LatheGeometry(v2([[.048,-.040],[.056,-.030],[.056,.018],[.048,.032],[.030,.038],[0,.040]]),40),polido,o,x,y,-1.045);cano([[x,y,-1.050],[x,y,z]],.0265,polido,o)}
 // escape original: coletor de ferro com saída central; seis em dois; e coletor da turbina
 const saida=(o,m,z)=>{mesh(cx(.012,.050,.058,.010,.002),m,o,-.098,.640,z)};
 {const o=G.escOrig;for(const z of PZ){saida(o,ferroM,z);cano([[-.096,.640,z],[-.150,.632,z],[-.160,.600,z+(-1.045-z)*.10]],.0205,ferroM,o,{raio:.03})}cano([[-.162,.598,-1.290],[-.162,.590,-1.045],[-.162,.598,-.800]],.028,ferroM,o);cano([[-.162,.590,-1.045],[-.168,.440,-1.045],[-.172,.240,-.97],[-.172,.200,-.60]],.026,ferroM,o,{raio:.09});mesh(cx(.080,.012,.062,.01,.002),ferroM,o,-.166,.480,-1.045)}
 {const o=G.dimens;for(const m of[-1.213,-.878]){[-1,0,1].forEach(k=>{const z=m+k*.112,x=-.245-(k?0:.030);saida(o,inox,z);cano([[-.096,.640,z],[-.175-(k?0:.020),.636,z],[x,.530,z-k*.030],[-.222+(k?.010:-.024),.330,m+.075+k*.019],[-.222+(k?.010:-.024),.280,m+.080+k*.019]],.0195,inox,o,{raio:.055})});cano([[-.222,.305,m+.078],[-.222,.215,m+.095],[-.172+(m<-1?-.030:.030),.200,m<-1?-.98:-.62]],.030,inox,o,{raio:.05})}}
 {const o=G.coletorT,[x,y,z0]=M250.flange;for(const z of PZ){saida(o,ferroM,z);cano([[-.096,.640,z],[-.160,.632,z],[-.215,.545,z+(z0-z)*.12]],.0200,ferroM,o,{raio:.04})}cano([[-.215,.545,-1.310],[-.215,.545,-.835]],.030,ferroM,o);cano([[-.215,.545,z0],[x,.520,z0],[x,y-.004,z0]],.031,ferroM,o,{raio:.045});mesh(cx(.052,.014,.076,.01,.003),inox,o,x,y-.005,z0)}
 for(const k in G)if(k!=='raiz')junta(G[k]);G.raiz.traverse(q=>q.userData.motor=1);return G}
