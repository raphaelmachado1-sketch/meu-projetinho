// Volantes: os originais dos carros cujo modelo não traz um bom, e os esportivos de cada anúncio.
// Peça no plano XZ, +y virado para o motorista e -z para cima. Os desenhos dos esportivos são aproximados.
import * as T from './lib/three.module.js';
import {mergeGeometries} from './lib/utils/BufferGeometryUtils.js';
import {std} from './garagem.js';
import {DS,mesh,casca,cy,ph,sombra,V3} from './base.js';
import {cx} from './motor.js';
const tex=(w,h,f,cor)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;if(cor)t.colorSpace=T.SRGBColorSpace;return t};
const pr=(()=>{let s=7;return()=>(s=s*16807%2147483647)/2147483647})();
let MT;const mats=()=>MT??=(()=>{
 const grao=tex(256,256,x=>{x.fillStyle='#8c8c8c';x.fillRect(0,0,256,256);for(let i=0;i<2600;i++){const a=pr()*256,b=pr()*256,r=2+pr()*3.4;x.fillStyle=pr()<.5?'rgba(255,255,255,.17)':'rgba(0,0,0,.20)';for(const u of[0,-256])for(const v of[0,-256]){x.beginPath();x.ellipse(a+u,b+v,r,r*.7,pr()*3,0,7);x.fill()}}});
 const furo=tex(64,64,x=>{x.fillStyle='#b4b4b4';x.fillRect(0,0,64,64);x.fillStyle='#000';for(const[a,b]of[[16,16],[48,48]]){x.beginPath();x.arc(a,b,7,0,7);x.fill()}}),furoC=tex(64,64,x=>{x.fillStyle='#fff';x.fillRect(0,0,64,64);x.fillStyle='#222';for(const[a,b]of[[16,16],[48,48]]){x.beginPath();x.arc(a,b,7,0,7);x.fill()}},1);
 const rep=[furo,furoC].forEach(t=>t.repeat.set(7,8)),esc=tex(8,256,x=>{for(let i=0;i<256;i++){const v=150+pr()*70|0;x.fillStyle=`rgb(${v},${v},${v})`;x.fillRect(0,i,8,1)}});
 return{couro:std(0x1d1d20,.50,0,{...DS,bumpMap:grao,bumpScale:.9}),perf:std(0x1f1f22,.58,0,{...DS,map:furoC,bumpMap:furo,bumpScale:1.4}),camurca:std(0x1a1a1c,1,0,{...DS,bumpMap:grao,bumpScale:.5}),pu:std(0x19191b,.66,0,{...DS,bumpMap:grao,bumpScale:.5}),
  capa:std(0x1a1a1d,.62,0,DS),capa2:std(0x111113,.50,0,DS),sulco:std(0x050506,.95,0,DS),borr:std(0x0d0d0e,.85,0,DS),
  escov:std(0xb9bcbf,.34,.92,{...DS,roughnessMap:esc}),pol:std(0xd0d3d5,.14,.95,DS),preto:std(0x2b2c2f,.40,.65,DS),grafite:std(0x54575b,.36,.85,DS),titan:std(0x8d8982,.34,.88,DS),aco:std(0x9a9da0,.28,.9,DS),
  black:ph({color:0x070708,roughness:.25,clearcoat:1,clearcoatRoughness:.05}),lBranca:std(0x86868a,.8,0,DS),lVerm:std(0xa81812,.7,0,DS),lAmar:std(0xd0a012,.7,0,DS),lCinza:std(0x5a5b5e,.8,0,DS),azul:std(0x16357e,.3,.3,DS),verm:std(0xb01712,.4,.1,DS)}})();
const no=(a,R,d=0,y=0)=>[Math.sin(a)*(R+d),y,-Math.cos(a)*(R+d)];
// aro: seção oval, mais gorda onde a mão pega, com apoio de polegar às dez para as duas
function aro(g,{R,r,mat,lados,pega=1,linha,topo,emendas}){const M=mats(),N=192,K=18,esp=a=>{const b=Math.abs(Math.atan2(Math.sin(a),Math.cos(a)));return 1+pega*(.10*Math.exp(-(((b-1.55)/.42)**2))+.15*Math.exp(-(((b-1.02)/.10)**2)))};
 const faixa=(a0,a1,m)=>{const V=[],U=[],I=[],n=Math.max(8,Math.round(N*(a1-a0)/6.2832));for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n,e=esp(a);for(let k=0;k<=K;k++){const f=-Math.PI/2+k/K*Math.PI*2,q=e*r;V.push(...no(a,R,Math.cos(f)*q*.94-(e-1)*r*.6,Math.sin(f)*q*1.06));U.push(a*R/.045,k/K*2)}}
  for(let i=0;i<n;i++)for(let k=0;k<K;k++){const b=i*(K+1)+k;I.push(b,b+1,b+K+1,b+1,b+K+2,b+K+1)}const q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute(V,3));q.setAttribute('uv',new T.Float32BufferAttribute(U,2));q.setIndex(I);q.computeVertexNormals();
  const N0=q.attributes.normal;for(let i=0;i<=n;i++){const p=i*(K+1),z=p+K,s=V3(N0.getX(p)+N0.getX(z),N0.getY(p)+N0.getY(z),N0.getZ(p)+N0.getZ(z)).normalize();N0.setXYZ(p,s.x,s.y,s.z);N0.setXYZ(z,s.x,s.y,s.z)}mesh(q,m,g)};
 const E=emendas||[];if(lados&&E.length){const c=E.map(a=>(a+6.2832)%6.2832).sort((a,b)=>a-b);c.forEach((a,i)=>{const b=i+1<c.length?c[i+1]:c[0]+6.2832,m=((a+b)/2)%6.2832,l=Math.abs(m-Math.PI/2)<.8||Math.abs(m-Math.PI*1.5)<.8;faixa(a,b,l?lados:mat)})}else faixa(0,Math.PI*2,mat);
 for(const a of E){const e=esp(a),q=new T.TorusGeometry(r*e*1.0,.0010,6,28);q.scale(.945,1.065,1);q.rotateY(-a);const p=no(a,R,-(e-1)*r*.6);mesh(q,M.sulco,g,...p)}
 if(linha){const L=[],n=Math.round(R*6.2832/.0075);for(let i=0;i<n;i++){const a=i/n*6.2832,e=esp(a),q=new T.BoxGeometry(.0013,.0011,.0066);q.rotateY((i%2?.55:-.55));q.rotateZ(.62);const h=no(a,R,-Math.cos(.62)*r*e*.95-(e-1)*r*.6,Math.sin(.62)*r*e*1.075);q.rotateY(-a+Math.PI/2);q.translate(...h);L.push(q)}mesh(mergeGeometries(L),linha,g)}
 if(topo){const L=[];for(let i=0;i<=6;i++){const a=-.045+i*.015;L.push(Array.from({length:19},(_,k)=>{const f=k/19*6.2832;return no(a,R,Math.cos(f)*r*.965,Math.sin(f)*r*1.09)}))}mesh(casca(L),topo,g)}}
// raio de plástico ou couro: corpo macio que sai da tampa e se funde no aro
const suaveP=u=>u*u*(3-2*u);
function raioM(g,m,{a,r0=.05,R,w0,wm,w1,y0=0,y1=0,e0=.016,e1=.011,des=0}){const L=[];for(let i=0;i<=18;i++){const u=i/18,d=r0+(R-r0)*u,w=(u<.5?w0+(wm-w0)*suaveP(u*2):wm+(w1-wm)*suaveP(u*2-1))/2,e=e0+(e1-e0)*u,y=y0+(y1-y0)*suaveP(u),A=a+des*u,c=Math.cos(A),s=Math.sin(A);L.push(Array.from({length:22},(_,k)=>{const f=k/22*6.2832,q=v=>Math.sign(v)*Math.pow(Math.abs(v),.55),x=q(Math.cos(f))*w,h=q(Math.sin(f))*e;return[s*d+c*x,y+h,-c*d+s*x]}))}return mesh(casca(L),m,g)}
// tampa do airbag: almofada abaulada com contorno livre
function tampa(g,m,cont,{y=.004,h=.022,sulco=true}={}){const L=[[.94,-.022],[1,-.012],[1,.25*h],[.985,.52*h],[.945,.74*h],[.86,.89*h],[.70,.965*h],[.45,.995*h],[.02,h]].map(([k,z])=>cont.map(([x,q])=>[x*k,y+z,q*k]));mesh(casca(L),m,g);if(sulco){const c=new T.CatmullRomCurve3(cont.map(([x,q])=>V3(x*1.012,y+.001,q*1.012)),true);mesh(new T.TubeGeometry(c,96,.0016,8,true),mats().sulco,g)}return y+h}
const cont=(f,n=56)=>Array.from({length:n},(_,i)=>f(i/n*6.2832)),se=(w,h,e,k=0)=>cont(a=>{const p=v=>Math.sign(v)*Math.pow(Math.abs(v),2/e),z=p(Math.sin(a))*h,x=p(Math.cos(a))*w*(1-k*z/h);return[x,z]});
const forma=(P,e=.002,m,g,furos=[])=>{const s=new T.Shape(P.map(p=>new T.Vector2(...p)));s.holes=furos.map(f=>new T.Path(f.map(p=>new T.Vector2(...p))));const q=new T.ExtrudeGeometry(s,{depth:e,bevelEnabled:true,bevelSize:.0004,bevelThickness:.0004,bevelSegments:1,curveSegments:24});q.rotateX(-Math.PI/2);return mesh(q,m,g)};
const elipse=(a,b,x=0,y=0,n=40)=>Array.from({length:n},(_,i)=>[x+a*Math.cos(i/n*6.2832),y+b*Math.sin(i/n*6.2832)]),oval=(g,m,a,b,l,x,z,y,e=.0018)=>{const q=forma(elipse(a,b),e,m,g,[elipse(a-l,b-l).reverse()]);q.position.set(x,y,z);return q};
const LOGO={
 gravata:(g,y)=>{const M=mats(),q=forma([[-.022,-.0062],[-.0105,-.0062],[-.0105,-.0088],[.0085,-.0088],[.0095,-.0062],[.022,-.0062],[.0245,.0062],[.0105,.0062],[.0105,.0088],[-.0085,.0088],[-.0095,.0062],[-.0245,.0062]],.0022,M.pol,g);q.position.y=y-.001},
 ford:(g,y)=>{const M=mats(),q=forma(elipse(.0225,.0092),.0016,M.azul,g);q.position.y=y-.001;oval(g,M.pol,.0225,.0092,.0011,0,0,y)},
 toyota:(g,y)=>{const M=mats();oval(g,M.pol,.021,.0145,.0024,0,0,y-.001);oval(g,M.pol,.0062,.0135,.0020,0,0,y-.001);oval(g,M.pol,.0145,.0052,.0020,0,-.0062,y-.001)},
 honda:(g,y)=>{const M=mats();const q=forma([[-.0130,.0110],[-.0085,.0110],[-.0070,.0022],[.0070,.0022],[.0085,.0110],[.0130,.0110],[.0095,-.0110],[.0055,-.0110],[.0062,-.0022],[-.0062,-.0022],[-.0055,-.0110],[-.0095,-.0110]],.0020,M.pol,g);q.position.y=y-.001;const o=forma([[-.018,.0150],[.018,.0150],[.0135,-.0150],[-.0135,-.0150]],.0016,M.pol,g,[[[-.0158,.0132],[-.0119,-.0132],[.0119,-.0132],[.0158,.0132]]]);o.position.y=y-.001},
 gtr:(g,y)=>{const t=tex(256,96,x=>{x.clearRect(0,0,256,96);x.font='italic 800 84px "Barlow Condensed",sans-serif';x.textAlign='center';x.fillStyle='#c4c7ca';x.fillText('GT',88,78);x.fillStyle='#b5150f';x.fillText('R',182,78)},1),m=mesh(new T.PlaneGeometry(.046,.0172),std(0xffffff,.4,.3,{map:t,transparent:true}),g,0,y+.0012,0,[-Math.PI/2,0,0]);m.name='emblema'}};
// teclas nos raios: bloco preto com botões e marcas claras
function teclas(g,x,z,y,inc=0){const M=mats(),q=new T.Group();q.position.set(x,y,z);q.rotation.y=inc;g.add(q);mesh(cx(.036,.006,.030,.008,.002),M.black,q);for(const[a,b,w,d]of[[0,-.0085,.020,.007],[0,.0085,.020,.007],[-.0115,0,.007,.008],[.0115,0,.007,.008]])mesh(cx(w,.003,d,.002,.0008),M.capa,q,a,.0040,b);for(const[a,b]of[[0,-.0085],[0,.0085],[-.0115,0],[.0115,0]])mesh(new T.BoxGeometry(.0030,.0006,.0010),M.lBranca,q,a,.0058,b)}
const ORIG={
 // volante em T da GM: almofada larga que desce pelo raio de baixo
 gm:o=>({R:.186,r:.0142,mat:'pu',raios:[[1.44,.062,.052,.060],[-1.44,.062,.052,.060],[Math.PI,.078,.058,.066]],pad:cont(a=>{const s=Math.sin(a),c=Math.cos(a),p=(v,e)=>Math.sign(v)*Math.pow(Math.abs(v),e),z=p(s,.62)*(s>0?.066:.044);return[p(c,.55)*(z>.012?.088-.044*suaveP(Math.min(1,(z-.012)/.045)):.088),z]}),h:.021,logo:'gravata'}),
 // miolo redondo e três raios forrados de couro
 redondo:o=>({R:.185,r:.0152,mat:'couro',lados:'perf',linha:'lCinza',raios:[[1.40,.066,.040,.050],[-1.40,.066,.040,.050],[Math.PI,.070,.040,.052]],pad:cont(a=>{const s=Math.sin(a);return[Math.cos(a)*.066,s*(s>0?.070:.058)]}),h:.026,sel:[1.18,-1.18,1.72,-1.72,Math.PI-.20,Math.PI+.20]}),
 quatro:o=>({R:.187,r:.0148,mat:'couro',linha:'lCinza',raios:[[1.30,.050,.036,.046],[-1.30,.050,.036,.046],[2.46,.042,.030,.040],[-2.46,.042,.030,.040]],pad:se(.080,.060,3.4,.10),h:.024,sel:[1.05,-1.05,1.60,-1.60]}),
 fordK:o=>({R:.184,r:.0145,mat:'pu',raios:[[1.50,.060,.044,.052],[-1.50,.060,.044,.052],[Math.PI,.062,.044,.054]],pad:cont(a=>[Math.cos(a)*.084,Math.sin(a)*(Math.sin(a)>0?.066:.056)]),h:.024,logo:'ford'}),
 // três raios com teclas dos dois lados e almofada larga em cima, dos Ford de 2015 em diante
 fordN:o=>({R:.185,r:.0148,mat:'couro',linha:'lCinza',raios:[[1.42,.064,.050,.058],[-1.42,.064,.050,.058],[Math.PI,.070,.046,.058]],pad:cont(a=>{const s=Math.sin(a),c=Math.cos(a),p=(v,e)=>Math.sign(v)*Math.pow(Math.abs(v),e),z=p(s,.74)*(s>0?.062:.058);return[p(c,.66)*(z>0?.080-.030*Math.min(1,z/.062)**2:.080),z]}),h:.023,logo:'ford'}),
 xr3:o=>({R:.186,r:.0142,mat:'pu',raios:[[1.36,.056,.046,.052],[-1.36,.056,.046,.052],[Math.PI,.060,.046,.054]],pad:se(.070,.050,4.2,.14),h:.018,logo:'ford',riscos:1})};
export function volanteOriginal(e,tipo,o={}){const M=mats(),c={...ORIG[tipo](),...o};
 aro(e,{R:c.R,r:c.r,mat:M[c.mat],lados:c.lados&&M[c.lados],linha:M[c.linha],pega:c.mat==='pu'?.45:1,emendas:c.sel});
 const L=c.raios;for(const[a,w0,wm,w1]of L)raioM(e,M.capa,{a,R:c.R-c.r*.35,w0,wm,w1,y0:-.002,y1:0,e0:.013,e1:.0085});
 if(c.prata)for(const[a,w0,wm]of L){const s=raioM(e,M.aco,{a,r0:.068,R:c.R-c.r*1.1,w0:wm*.34,wm:wm*.30,w1:wm*.42,y0:.0085,y1:.0085,e0:.005,e1:.003});s.name='friso_volante'}
 const y=tampa(e,M.capa,c.pad,{h:c.h});if(c.riscos)for(let i=0;i<4;i++)mesh(new T.BoxGeometry(.108-i*.006,.0016,.0016),M.sulco,e,0,y-.0004,.018+i*.007);
 if(c.teclas)for(const s of[-1,1])teclas(e,s*.101,-.018,.0095,s*-.10);
 if(c.borboleta)for(const s of[-1,1])mesh(cx(.034,.004,.090,.012,.0012),M.grafite,e,s*.148,-.030,-.018,[0,s*-.12,0]);
 if(typeof c.logo==='function')c.logo(e,y);else LOGO[c.logo]?.(e,y);
 mesh(new T.LatheGeometry([[.0,-.010],[.050,-.010],[.060,-.022],[.058,-.040],[.046,-.055]].map(p=>new T.Vector2(...p)),40),M.capa2,e);sombra(e);return e}
// quatro bolas da linha VW quadrada: contorno medido no volante que veio no modelo
export function quatroBolas(pai,z){const M=mats(),e=new T.Group();e.rotation.x=Math.PI/2;e.position.set(.0033,-.0041,z);pai.add(e);aro(e,{R:.1705,r:.0135,mat:M.pu,pega:.35});
 const A=[],a0=Math.atan2(.0575,-.147),a1=Math.atan2(-.1125,-.1117)+Math.PI*2;for(let i=0;i<=18;i++){const a=a0+(a1-a0)*i/18;A.push([Math.cos(a)*.160,Math.sin(a)*.160])}const emb=[[-.0980,-.0925],[-.0850,-.0790],[-.0740,-.0712],[-.0600,-.0676]],P=[[0,.0490],[-.0700,.0494],[-.1075,.0502],[-.1300,.0528],...A,...emb];const C=[...P,[0,-.0668],...P.slice(1).reverse().map(([x,y])=>[-x,y])];
 const furos=[-1,1].map(s=>se(.0215,.0365,2.7).map(([x,y])=>[s*.1265+x,-.0250+y]).reverse()),sh=new T.Shape(C.map(p=>new T.Vector2(...p)));sh.holes=furos.map(q=>new T.Path(q.map(p=>new T.Vector2(...p))));const g=new T.ExtrudeGeometry(sh,{depth:.008,bevelEnabled:true,bevelSize:.0035,bevelThickness:.0045,bevelSegments:4,bevelOffset:-.0030,curveSegments:12});g.rotateX(-Math.PI/2);mesh(g,M.capa,e,0,-.012,0);
 const y=.0005;tampa(e,M.capa,se(.0505,.0270,7).map(([x,q])=>[x,q+.0155]),{y:y-.003,h:.0075});for(const s of[-1,1])for(const q of[-.0175,.0396]){const x=s*.0772;mesh(new T.TorusGeometry(.0206,.0016,10,48),M.sulco,e,x,y,q,[Math.PI/2,0,0]);mesh(new T.LatheGeometry([[.0196,-.002],[.0196,.0022],[.0184,.0038],[.0150,.0044],[.0001,.0036]].map(p=>new T.Vector2(...p)),48),M.capa2,e,x,y,q);icM??=std(0xffffff,.5,.2,{map:icoBuzina(),transparent:true});mesh(new T.CircleGeometry(.0110,32),icM,e,x,y+.0047,q,[-Math.PI/2,0,0])}
 const l=tex(128,128,x=>{x.clearRect(0,0,128,128);x.strokeStyle='#b9bcbe';x.lineWidth=9;x.lineJoin='round';x.beginPath();x.arc(64,64,56,0,7);x.stroke();x.beginPath();x.moveTo(42,18);x.lineTo(64,62);x.lineTo(86,18);x.stroke();x.beginPath();x.moveTo(20,44);x.lineTo(44,104);x.lineTo(64,68);x.lineTo(84,104);x.lineTo(108,44);x.stroke()},1);mesh(new T.CircleGeometry(.0085,36),std(0xffffff,.35,.5,{map:l,transparent:true}),e,.031,y+.0050,.0227,[-Math.PI/2,0,0]);
 mesh(new T.LatheGeometry([[0,-.010],[.052,-.010],[.056,-.026],[.042,-.060]].map(p=>new T.Vector2(...p)),40),M.capa2,e);sombra(e);return e}
let icM;const icoBuzina=()=>tex(128,128,x=>{x.clearRect(0,0,128,128);x.strokeStyle='#c9cbcc';x.lineWidth=7;x.lineJoin='round';x.beginPath();x.moveTo(26,54);x.lineTo(54,54);x.lineTo(98,34);x.lineTo(98,94);x.lineTo(54,74);x.lineTo(26,74);x.closePath();x.stroke();x.beginPath();x.arc(54,80,13,0,3.14);x.stroke()},1);
// aro fino de baquelite com dois raios, das corujinhas e fuscas antigos
export function classico(e,m,R=.176,r=.0095){const M=mats();aro(e,{R,r,mat:m,pega:0});for(const a of[1.5708,-1.5708])raioM(e,m,{a,r0:.018,R:R-.004,w0:.034,wm:.020,w1:.026,y0:-.004,y1:0,e0:.010,e1:.0065});mesh(new T.LatheGeometry([[.0001,.016],[.020,.015],[.030,.010],[.036,.002],[.037,-.012],[.030,-.034]].map(p=>new T.Vector2(...p)),48),m,e);mesh(new T.LatheGeometry([[.0001,.0200],[.012,.0192],[.0205,.0165],[.0225,.0130]].map(p=>new T.Vector2(...p)),48),M.pol,e);mesh(new T.TorusGeometry(.0228,.0013,8,48),M.sulco,e,0,.0133,0,[Math.PI/2,0,0]);sombra(e);return e}
// ---------- esportivos ----------
const rasgo=(x0,x1,y0,y1,n=8)=>{const r=Math.min((x1-x0)/2,(y1-y0)/2),P=[];for(const[cx0,cy0,a]of[[x1-r,y1-r,0],[x0+r,y1-r,1],[x0+r,y0+r,2],[x1-r,y0+r,3]])for(let i=0;i<=n;i++){const f=(a+i/n)*Math.PI/2;P.push([cx0+r*Math.cos(f),cy0+r*Math.sin(f)])}return P.reverse()},bola=(y,r)=>elipse(r,r,0,y,28).reverse();
const FUROS={bolas:R=>[bola(.076,.0088),bola(.100,.0076),bola(.122,.0064)],rasgo:R=>[rasgo(-.0065,.0065,.070,R-.034)],tres:R=>[rasgo(-.0085,.0085,.068,.084),rasgo(-.0085,.0085,.090,.106),rasgo(-.0085,.0085,.112,R-.032)],duplo:R=>[rasgo(-.0092,.0092,.066,R-.024)],nada:()=>[]};
// w: meia largura no miolo e no aro; fundo: quanto o miolo fica atrás do aro
const TIPO={
 lotse:{R:.175,r:.0158,mat:'camurca',linha:'lAmar',topo:'lAmar',raio:'preto',w:[.021,.017],furos:'rasgo',fundo:.030,botao:'black'},
 gti:{R:.174,r:.0156,mat:'couro',lados:'perf',linha:'lVerm',raio:'grafite',w:[.022,.019],furos:'tres',fundo:.026,botao:'black',marca:'lVerm'},
 esp:{R:.172,r:.0158,mat:'pu',lados:'perf',linha:'lBranca',raio:'escov',w:[.023,.020],furos:'duplo',fundo:.020,botao:'black',almofada:1},
 preto:{R:.172,r:.0158,mat:'couro',lados:'perf',linha:'lCinza',raio:'preto',w:[.022,.018],furos:'rasgo',fundo:.020,botao:'black',almofada:1},
 evo:{R:.174,r:.0160,mat:'couro',lados:'perf',linha:'lVerm',raio:'preto',w:[.024,.020],furos:'tres',fundo:.022,botao:'black',almofada:1,marca:'lVerm'},
 titan:{R:.173,r:.0156,mat:'couro',lados:'perf',linha:'lCinza',raio:'titan',w:[.023,.020],furos:'duplo',fundo:.020,botao:'black',almofada:1},
 rallye:{R:.176,r:.0138,mat:'pu',linha:null,raio:'pol',w:[.018,.021],furos:'bolas',fundo:.030,botao:'pol'},
 mustang:{R:.178,r:.0136,mat:'couro',linha:'lCinza',raio:'escov',w:[.017,.020],furos:'rasgo',fundo:.034,botao:'pol'},
 gt330:{R:.165,r:.0150,mat:'couro',linha:'lBranca',raio:'escov',w:[.019,.020],furos:'bolas',fundo:.026,botao:'black'},
 dakar:{R:.175,r:.0162,mat:'camurca',linha:'lCinza',topo:'lVerm',raio:'preto',w:[.021,.018],furos:'bolas',fundo:.068,botao:'black'},
 drag:{R:.165,r:.0148,mat:'camurca',linha:'lVerm',raio:'pol',w:[.022,.024],furos:'tres',fundo:.018,botao:'black'}};
function botao(g,m,y,r=.0275){const M=mats();mesh(new T.LatheGeometry([[r+.0065,0],[r+.0065,.007],[r+.004,.0092],[r,.0088],[r,.005]].map(p=>new T.Vector2(...p)),56),M.pol,g,0,y,0);const q=[];for(let i=0;i<=10;i++){const a=i/10*Math.PI/2;q.push(new T.Vector2(r*Math.cos(a),.006+Math.sin(a)*.0062))}mesh(new T.LatheGeometry(q,56),m,g,0,y,0);icM??=std(0xffffff,.5,.2,{map:icoBuzina(),transparent:true});const i=mesh(new T.CircleGeometry(r*.62,40),icM,g,0,y+.0126,0,[-Math.PI/2,0,0]);i.name='buzina'}
function esportivo(e,k){const M=mats(),c=TIPO[k];
 const A=[Math.PI/2*.74,-Math.PI/2*.74,Math.PI];A[0]=Math.PI/3;A[1]=-Math.PI/3;const yc=-c.fundo,r0=.046,R1=c.R-c.r*.55,sel=[];for(const a of A)sel.push(a-.16,a+.16);
 aro(e,{R:c.R,r:c.r,mat:M[c.mat],lados:c.lados&&M[c.lados],linha:c.linha&&M[c.linha],topo:c.topo&&M[c.topo],pega:c.r<.014?0:1,emendas:c.r<.014?null:[...sel]});
 // raios cortados em chapa de 4 mm, do miolo rebaixado até o aro
 for(const a of A){const[w0,w1]=c.w,P=[],n=10;for(let i=0;i<=n;i++){const u=i/n,q=r0+(R1-r0)*u;P.push([w0+(w1-w0)*u-.0035*Math.sin(u*Math.PI)+(u>.82?.009*((u-.82)/.18)**2:0),q])}const s=new T.Shape([...P,...P.map(([x,y])=>[-x,y]).reverse()].map(p=>new T.Vector2(...p)));s.holes=FUROS[c.furos](R1).map(f=>new T.Path(f.map(p=>new T.Vector2(...p))));
  const q=new T.ExtrudeGeometry(s,{depth:.0028,bevelEnabled:true,bevelSize:.0007,bevelThickness:.0007,bevelSegments:2,curveSegments:10}),p=q.attributes.position,uv=q.attributes.uv;for(let i=0;i<p.count;i++){const x=p.getX(i),l=p.getY(i),z=p.getZ(i),y=yc+z+(-yc-.001)*Math.max(0,(l-r0)/(R1-r0));p.setXYZ(i,x,y,-l);uv.setXY(i,x*8,l*8)}q.computeVertexNormals();q.rotateY(-a);mesh(q,M[c.raio],e)}
 mesh(cy(.0530,.0530,.0042,64),M[c.raio],e,0,yc+.0014,0);mesh(new T.TorusGeometry(.0530,.0010,8,64),M[c.raio],e,0,yc+.0030,0,[Math.PI/2,0,0]);
 if(c.almofada){const y=tampa(e,M.capa,cont(a=>{const q=.050+.007*Math.cos(3*(a-Math.PI/2));return[Math.cos(a)*q,Math.sin(a)*q]}),{y:yc+.004,h:.017});botao(e,M[c.botao],y-.004,.0205)}
 else{for(let i=0;i<6;i++){const a=i*Math.PI/3,x=Math.sin(a)*.0415,z=Math.cos(a)*.0415;mesh(cy(.0052,.0052,.0042,20),M.aco,e,x,yc+.0056,z);mesh(cy(.0027,.0027,.0004,6),M.sulco,e,x,yc+.0079,z)}botao(e,M[c.botao],yc+.0035)}
 if(c.marca&&!c.topo)mesh(new T.TorusGeometry(.0345,.0011,8,56),M[c.marca],e,0,yc+(c.almofada?.0170:.0062),0,[Math.PI/2,0,0]);
 // cubo com fole de borracha
 const F=[[.047,yc-.001],[.047,yc-.010]];for(let i=0;i<5;i++)F.push([.044-i*.0015,yc-.014-i*.010],[.039-i*.0015,yc-.019-i*.010]);mesh(new T.LatheGeometry(F.map(p=>new T.Vector2(...p)),44),M.borr,e);sombra(e)}
// troca o volante esportivo que está no carro pelo da peça escolhida
export function poeVolante(g,tipo){const e=g.userData.e,k=TIPO[tipo]?tipo:'esp';if(!e||e.userData.k===k)return;for(const c of e.children)c.visible=false;let q=e.children.find(c=>c.userData.k===k);if(!q){q=new T.Group();q.userData.k=k;esportivo(q,k);e.add(q)}q.visible=true;q.traverse(m=>{if(m.isMesh&&!m.userData.x)m.visible=true});e.userData.k=k}
