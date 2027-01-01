// Textura de uso: metal fundido, graxa no motor, grão no plástico e no tecido. Vale para qualquer carro, sem baixar imagem.
import * as T from './lib/three.module.js';
// uma imagem só, que se repete: R e G inclinação do grão, B manchas grandes, A poros
const ruido=(()=>{let t;return()=>{if(t)return t;const N=256;let sd=7;const ale=()=>(sd=(sd*16807)%2147483647)/2147483647;
 const liso=n=>{const g=Float32Array.from({length:n*n},ale);return(x,y)=>{const u=x/N*n,v=y/N*n,i=Math.floor(u),j=Math.floor(v),a=u-i,b=v-j,s=a*a*(3-2*a),q=b*b*(3-2*b),G=(p,r)=>g[((r%n+n)%n)*n+(p%n+n)%n];return(G(i,j)*(1-s)+G(i+1,j)*s)*(1-q)+(G(i,j+1)*(1-s)+G(i+1,j+1)*s)*q}};
 // células, como couro e plástico texturizado
 const M=44,pt=Array.from({length:M*M},()=>[ale(),ale()]),cel=(x,y)=>{const u=x/N*M,v=y/N*M,i=Math.floor(u),j=Math.floor(v);let a=9,b=9;for(let r=-1;r<2;r++)for(let c=-1;c<2;c++){const p=pt[((j+r+M)%M)*M+(i+c+M)%M],d=Math.hypot(i+c+p[0]-u,j+r+p[1]-v);if(d<a){b=a;a=d}else if(d<b)b=d}return Math.min(1,(b-a)*2.2)};
 const f1=liso(128),f2=liso(40),h=new Float32Array(N*N),m=[liso(4),liso(9),liso(22),liso(60)];for(let y=0;y<N;y++)for(let x=0;x<N;x++)h[y*N+x]=cel(x,y)*.75+f1(x,y)*.25+f2(x,y)*.25;
 const d=new Uint8Array(N*N*4),c=v=>Math.max(0,Math.min(255,v));for(let y=0;y<N;y++)for(let x=0;x<N;x++){const i=(y*N+x)*4,H=(a,b)=>h[((b+N)%N)*N+(a+N)%N];d[i]=c(128+(H(x+1,y)-H(x-1,y))*130);d[i+1]=c(128+(H(x,y+1)-H(x,y-1))*130);d[i+2]=c(255*(m[0](x,y)*.4+m[1](x,y)*.3+m[2](x,y)*.2+m[3](x,y)*.1));d[i+3]=c(255*h[y*N+x]/1.25)}
 t=new T.DataTexture(d,N,N);t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=1;t.needsUpdate=true;return t}})();
const feito=new WeakSet();
// k: [força do grão, tamanho do desenho em metros, sujeira, variação de brilho]
function gasta(m,k){if(feito.has(m))return;feito.add(m);const a=m.onBeforeCompile,K=m.customProgramCacheKey,u={value:new T.Vector4(...k)};
 m.onBeforeCompile=(s,r)=>{a?.call(m,s,r);s.uniforms.txR={value:ruido()};s.uniforms.txK=u;
  s.vertexShader='varying vec3 vTx;varying vec3 vTn;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvTx=position*vec3(length(modelMatrix[0].xyz),length(modelMatrix[1].xyz),length(modelMatrix[2].xyz));vTn=normal;');
  s.fragmentShader=`varying vec3 vTx;varying vec3 vTn;uniform sampler2D txR;uniform vec4 txK;vec4 txA,txB;vec3 txU,txV;float txS;
`+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 {vec3 n=abs(vTn),dd=fwidth(vTx);float px=log2(max(dd.x,max(dd.y,dd.z))*256.+1e-6);vec2 q;if(n.x>n.y&&n.x>n.z){q=vTx.zy;txU=vec3(0.,0.,1.);txV=vec3(0.,1.,0.);}else if(n.y>n.z){q=vTx.xz;txU=vec3(1.,0.,0.);txV=vec3(0.,0.,1.);}else{q=vTx.xy;txU=vec3(1.,0.,0.);txV=vec3(0.,1.,0.);}
  float e=1./txK.y,la=px+log2(e);txA=vec4(.502,.502,.5,.62);if(la<4.5)txA=mix(textureLod(txR,q*e,max(la-.4,0.)),txA,smoothstep(3.2,4.5,la));txB=vec4(.5);if(txK.z>.2||la<4.5)txB=textureLod(txR,q*3.1+.37,max(px+1.63,0.));
  float canto=clamp(vOc*1.3,0.,1.);txS=clamp(smoothstep(.40,.74,txB.b+canto*.30-vTn.y*.05)+canto*.35,0.,1.)*txK.z;
  diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.34,.29,.24)+vec3(.010,.008,.006),txS);diffuseColor.rgb*=1.+(txA.a-.62)*.30*step(.001,txK.x);}`)
  .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=clamp(roughnessFactor+(txB.b-.5)*txK.w*1.6+(txA.a-.6)*txK.w*.5+txS*.28,.05,1.);')
  .replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\nmetalnessFactor*=1.-txS*.55;')
  .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\nnormal=normalize(normal-(mat3(viewMatrix)*(txU*(txA.r-.502)+txV*(txA.g-.502)))*txK.x);')};
 m.customProgramCacheKey=()=>K.call(m)+'tx';m.needsUpdate=true}
// lataria de dentro do cofre: mesma tinta do carro, com poeira, respingo e sem o brilho do verniz
function empoeira(m){if(feito.has(m))return;feito.add(m);const a=m.onBeforeCompile,K=m.customProgramCacheKey;
 m.onBeforeCompile=(s,r)=>{a?.call(m,s,r);s.uniforms.txR={value:ruido()};
  s.vertexShader='attribute float _suj;varying float vSuj;varying vec3 vTx;varying vec3 vTn;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvSuj=_suj;vTx=position;vTn=normal;');
  s.fragmentShader='varying float vSuj;varying vec3 vTx;varying vec3 vTn;uniform sampler2D txR;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 float txP=0.;if(vSuj>.01){vec3 n=abs(vTn),dd=fwidth(vTx);float px=log2(max(dd.x,max(dd.y,dd.z))*256.+1e-6);vec2 q=n.x>n.y&&n.x>n.z?vTx.zy:n.y>n.z?vTx.xz:vTx.xy;
  vec4 A=textureLod(txR,q*1.3,max(px+.38,0.)),B=textureLod(txR,q*6.,max(px+2.58,0.));float baixo=1.-smoothstep(.45,.86,vTx.y),cn=clamp(vOc*1.2,0.,1.);
  txP=clamp(.05+smoothstep(.44,.86,A.b*.6+B.b*.4+baixo*.24+cn*.18)*.42+baixo*.10,0.,.6);float l=dot(diffuseColor.rgb,vec3(.3,.6,.1));vec3 po=diffuseColor.rgb*.42+vec3(.024,.020,.016)*(.5+.6*max(vTn.y,0.));diffuseColor.rgb=mix(mix(diffuseColor.rgb,vec3(l),.05)*.86,po,txP)*(.94+.1*B.a);}`)
  .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.78,min(1.,txP*1.2+vSuj*.15));')
  .replace('#include <lights_physical_fragment>','#include <lights_physical_fragment>\n#ifdef USE_CLEARCOAT\nmaterial.clearcoat*=1.-min(1.,txP*1.3+vSuj*.35);\n#endif')};
 m.customProgramCacheKey=()=>K.call(m)+'tp';m.needsUpdate=true}
export function texturas(car){car.traverse(o=>{if(!o.isMesh)return;for(const m of Array.isArray(o.material)?o.material:[o.material]){if(m.isMeshStandardMaterial&&m.clearcoat>.3&&!m.transparent&&!m.map){empoeira(m);if(o.userData.motor&&!o.geometry.attributes._suj){const g=o.geometry;g.setAttribute('_suj',new T.BufferAttribute(new Uint8Array(g.attributes.position.count).fill(255),1,true))}continue}if(!m.isMeshStandardMaterial||feito.has(m)||m.transparent||m.emissiveMap||m.transmission>0)continue;
  const motor=o.userData.motor||(()=>{for(let q=o;q;q=q.parent)if(q.userData.cofre)return 1})(),mt=m.metalness,r=m.roughness;
  if(motor){if(m.map)continue;if(r<.05)continue;if(mt>.3)gasta(m,r>.3?[3.2,.045,.85,.34]:[.8,.045,.45,.24]);else gasta(m,[2.2,.055,.72,.22])}
  else if(mt<.3&&r>.45&&!m.bumpMap&&!m.normalMap&&!m.map)gasta(m,r>.84?[3.2,.040,.19,.06]:[3.0,.060,.16,.16])}})}
