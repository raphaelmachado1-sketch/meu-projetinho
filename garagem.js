// Cena da garagem: renderizador, texturas procedurais, móveis, luz e reflexo do piso.
import * as T from './lib/three.module.js';
import {OrbitControls} from './lib/OrbitControls.js';
import {Reflector} from './lib/Reflector.js';
const cv=document.getElementById('c');
const R=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});
R.setPixelRatio(Math.min(devicePixelRatio,2));R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.08;
R.debug.checkShaderErrors=false;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;R.shadowMap.autoUpdate=false;
// sombra de canto: _oc vem calculado no arquivo do carro (build/oclusao.mjs). Quem não tem o atributo fica em 0, aberto
// sombra macia sem o quadriculado do sorteio por pixel: 9 pontos fixos
{const C=T.ShaderChunk,i=C.shadowmap_pars_fragment,p=i.indexOf('float phi = interleaved'),f=i.indexOf(') * 0.2;',p);if(p>0&&f>0)C.shadowmap_pars_fragment=i.slice(0,p)+'shadow=0.;for(int i=0;i<9;i++)shadow+=texture(shadowMap,vec3(shadowCoord.xy+vogelDiskSample(i,9,.4)*radius,shadowCoord.z));shadow/=9.;'+i.slice(f+8)}
{const C=T.ShaderChunk;C.opaque_fragment='outgoingLight=clamp(outgoingLight,vec3(0.),vec3(12.));\n'+C.opaque_fragment;C.color_pars_vertex+='\n#ifdef STANDARD\nattribute float _oc;varying float vOc;\n#endif\n';C.color_vertex+='\n#ifdef STANDARD\nvOc=_oc;\n#endif\n';C.color_pars_fragment+='\n#ifdef STANDARD\nvarying float vOc;\n#endif\n';
 // vidro de verdade: o reflexo não pode sumir junto com a transparência
 C.opaque_fragment+=`
#if defined(STANDARD)&&!defined(OPAQUE)&&!defined(USE_MAP)&&!defined(USE_ALPHAMAP)
 {vec3 b=totalDiffuse+totalEmissiveRadiance,r=max(outgoingLight-b,vec3(0.));float k=min(1.,max(r.r,max(r.g,r.b))),a=diffuseColor.a+(1.-diffuseColor.a)*k;gl_FragColor=vec4((b*diffuseColor.a+r)/max(a,.001),a);}
#endif
`;
 C.aomap_fragment+=`
#ifdef STANDARD
 {float a=1.-clamp(vOc,0.,1.),e=smoothstep(.05,.85,a);reflectedLight.indirectDiffuse*=a*a*.75+a*.25;reflectedLight.indirectSpecular*=e;reflectedLight.directDiffuse*=mix(.35,1.,a);reflectedLight.directSpecular*=e;
 #ifdef USE_CLEARCOAT
 clearcoatSpecularIndirect*=e;clearcoatSpecularDirect*=e;
 #endif
 }
#endif
`}
const LUZ=[];
const S=new T.Scene();S.background=new T.Color(0x070706);
const cam=new T.PerspectiveCamera(32,1,.1,60);
const ctl=new OrbitControls(cam,cv);ctl.target.set(0,.62,.35);ctl.enablePan=false;ctl.enableDamping=true;ctl.minDistance=1.6;ctl.maxDistance=8.5;ctl.minPolarAngle=.7;ctl.maxPolarAngle=1.53;

// ---------- texturas procedurais ----------
let sd=11;const rnd=()=>(sd=sd*16807%2147483647)/2147483647;
const N=256,g=Float32Array.from({length:N*N},rnd);
const vn=(x,y,p)=>{const X=Math.floor(x),Y=Math.floor(y),fx=x-X,fy=y-Y,u=fx*fx*(3-2*fx),v=fy*fy*(3-2*fy),q=(a,b)=>g[((b%p+p)%p)*N+((a%p+p)%p)];return (q(X,Y)*(1-u)+q(X+1,Y)*u)*(1-v)+(q(X,Y+1)*(1-u)+q(X+1,Y+1)*u)*v};
const fbm=(x,y,f,o)=>{let s=0,a=.5,t=0;for(let i=0;i<o;i++){s+=a*vn(x*f,y*f,f);t+=a;a*=.55;f*=2;if(f>256)break}return s/t};
const ss=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
const Z=512;
function tex(fn,rep,normal){ // fn(u,v) -> [r,g,b,altura,rugosidade]
  const mk=()=>{const c=document.createElement('canvas');c.width=c.height=Z;return c},cs=[mk(),mk(),mk()],xs=cs.map(c=>c.getContext('2d')),im=xs.map(x=>x.createImageData(Z,Z)),h=new Float32Array(Z*Z);
  for(let y=0;y<Z;y++)for(let x=0;x<Z;x++){const i=y*Z+x,k=i*4,a=fn(x/Z,y/Z);for(let j=0;j<3;j++)im[0].data[k+j]=a[j]*255;h[i]=a[3];im[2].data[k+1]=a[4]*255;im[0].data[k+3]=im[1].data[k+3]=im[2].data[k+3]=255}
  for(let y=0;y<Z;y++)for(let x=0;x<Z;x++){const k=(y*Z+x)*4,H=(a,b)=>h[((b+Z)%Z)*Z+(a+Z)%Z],dx=(H(x-1,y)-H(x+1,y))*normal,dy=(H(x,y+1)-H(x,y-1))*normal,l=Math.hypot(dx,dy,1);im[1].data[k]=(dx/l*.5+.5)*255;im[1].data[k+1]=(dy/l*.5+.5)*255;im[1].data[k+2]=(1/l*.5+.5)*255}
  const t=cs.map((c,i)=>{xs[i].putImageData(im[i],0,0);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(...rep);t.anisotropy=8;if(!i)t.colorSpace=T.SRGBColorSpace;return t});
  return {map:t[0],normalMap:t[1],roughnessMap:t[2],roughness:1,metalness:0};
}
const floorT=tex((u,v)=>{const a=fbm(u,v,4,7),b=fbm(u+.3,v+.6,3,3),f=fbm(u,v,64,3),stain=ss(.56,.72,b),cr=ss(.012,0,Math.abs(fbm(u+.1,v,5,5)-.5))*ss(.5,.62,b);let c=.27+.16*(a-.5)+.09*(f-.5)-.13*stain-.12*cr;return[c,c,c*.99,f*.25+a*.3-cr*.8,.62+.25*(f-.5)+.35*(a-.5)-.25*stain]},[2,2],3);
const wall=(paint)=>tex((u,v)=>{const row=Math.floor(v*8),X=u*4+(row%2)*.5,fx=X-Math.floor(X),fy=v*8-row,e=Math.min(Math.min(fx,1-fx)*2,Math.min(fy,1-fy)),j=ss(.035,.075,e),id=g[(row*31+(Math.floor(X)%4)*7)%N],n=fbm(u,v,48,4),d=fbm(u,v,4,5);
  let c=.80+.05*(id-.5)+.12*(n-.5)-.12*(d-.4);c*=.62+.38*j;let col=[c,c,c*.985];
  if(paint){const w=ss(.27,.33,d+(n-.5)*.2);const p=[.40,.44,.47].map(q=>q*(.85+.35*n)*(.75+.25*j));col=col.map((q,i)=>q*(1-w)+p[i]*w)}
  return[...col,j*1.1+n*.45,paint?.6+.3*n:.9]},[7,paint?.8:1.3],4);
const W1=wall(false),W2=wall(true);

// ---------- garagem ----------
const room=new T.Group();S.add(room);
const add=(geo,mat,x,y,z,o={})=>{const m=new T.Mesh(geo,mat);m.position.set(x,y,z);if(o.r)m.rotation.set(...o.r);m.castShadow=o.c!==false;m.receiveShadow=true;(o.p||room).add(m);return m};
const std=(c,r=.7,m=0,x={})=>new T.MeshStandardMaterial({color:c,roughness:r,metalness:m,...x}),box=(a,b,c)=>new T.BoxGeometry(a,b,c),pl=(a,b)=>new T.PlaneGeometry(a,b);
export const HX=4.3,ZB=5.6,ZF=-6.4,H=3.3;
add(pl(14,14),new T.MeshStandardMaterial(floorT),0,0,0,{r:[-Math.PI/2,0,0],c:false});
const mw=new T.MeshStandardMaterial(W1),mp=new T.MeshStandardMaterial(W2);
const pu=(w,h)=>{const q=pl(w,h),u=q.attributes.uv;for(let i=0;i<u.count;i++)u.setX(i,u.getX(i)*w/12);return q};
const wl=(w,x,z,ry)=>{add(pu(w,H-1.25),mw,x,1.25+(H-1.25)/2,z,{r:[0,ry,0],c:false});add(pu(w,1.25),mp,x,.625,z,{r:[0,ry,0],c:false})};
wl(12,-HX,-.4,Math.PI/2);wl(12,HX,-.4,-Math.PI/2);wl(8.6,0,ZF,0);
// parede do fundo com o portão
const DW=5.2,DH=2.55,sw=(2*HX-DW)/2;wl(sw,-HX+sw/2,ZB,Math.PI);wl(sw,HX-sw/2,ZB,Math.PI);add(pu(DW,H-DH),mw,0,(H+DH)/2,ZB,{r:[0,Math.PI,0],c:false});
const steel=std(0x55585a,.45,.8),dark=std(0x17181a,.5,.6);
for(const s of[-1,1])add(box(.1,DH,.16),dark,s*DW/2,DH/2,ZB-.05);
for(let i=0;i<5;i++)add(box(DW-.1,.085,.05),steel,0,DH-.04-i*.1,ZB-.04);
add(pl(2*HX,12),std(0x8d8f90,.95),0,H,-.4,{r:[Math.PI/2,0,0],c:false});
for(let z=-5;z<5;z+=2)add(box(2*HX,.16,.1),std(0x5c5f61,.8),0,H-.08,z,{c:false});
// rua desfocada
let rua;{const c=document.createElement('canvas');c.width=1024;c.height=512;const x=c.getContext('2d'),l=x.createLinearGradient(0,0,0,512);l.addColorStop(0,'#070b14');l.addColorStop(.55,'#1b2230');l.addColorStop(.72,'#17161a');l.addColorStop(1,'#2a2420');x.fillStyle=l;x.fillRect(0,0,1024,512);
 const blob=(X,Y,r,col,a)=>{const q=x.createRadialGradient(X,Y,0,X,Y,r);q.addColorStop(0,col);q.addColorStop(.75,col);q.addColorStop(1,'transparent');x.globalAlpha=a;x.fillStyle=q;x.fillRect(X-r,Y-r,2*r,2*r)};
 for(let i=0;i<14;i++)blob(i*80,300,90+rnd()*50,'#0b0c10',.55);
 for(let i=0;i<34;i++)blob(rnd()*1024,215+rnd()*110,6+rnd()*15,['#ffb35c','#ffd9a0','#ff7a4a','#bcd4ff'][rnd()*4|0],.12+rnd()*.35);
 blob(730,120,120,'#ff9e45',.10);blob(730,120,34,'#ffd49a',.95);blob(730,430,260,'#ff9e45',.09);x.globalAlpha=1;
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;const m=new T.Mesh(pl(13,6.5),new T.MeshBasicMaterial({map:t,color:new T.Color(2.2,2.2,2.2)}));m.position.set(0,1.75,ZB+4);m.rotation.y=Math.PI;S.add(m);rua=m}
// luminárias
const tube=new T.MeshBasicMaterial({color:new T.Color(1,1,1).multiplyScalar(5)});
for(const x of[-1.75,1.75])for(const z of[-1.9,1.5]){add(box(.22,.06,2.1),std(0xb9b4aa,.5),x,H-.3,z,{c:false});for(const d of[-.05,.05])add(new T.CylinderGeometry(.018,.018,2,8),tube,x+d,H-.35,z,{r:[Math.PI/2,0,0],c:false})}
// móveis
const red=std(0x7d1a13,.35,.3),wood=std(0x5b4029,.75),tin=std(0x8b8b88,.35,.9),blk=std(0x101011,.6);
{const c=new T.Group();c.position.set(-HX+.42,0,2.6);room.add(c);add(box(.55,.95,1.15),red,0,.6,0,{p:c});for(let i=0;i<5;i++){add(box(.02,.145,1.07),red,.285,.24+i*.175,0,{p:c});add(box(.03,.018,.8),tin,.305,.29+i*.175,0,{p:c})}for(const z of[-.45,.45])add(new T.CylinderGeometry(.06,.06,.05,16),blk,0,.06,z,{p:c,r:[Math.PI/2,0,0]});add(box(.2,.18,.42),blk,0,1.17,-.2,{p:c});add(box(.15,.13,.13),std(0xb87b16,.5),0,1.14,.3,{p:c})}
{const c=new T.Group();c.position.set(-HX+.4,0,-.6);room.add(c);add(box(.75,.07,2.5),wood,0,.88,0,{p:c});for(const z of[-1.15,1.15])for(const x of[-.3,.3])add(box(.07,.86,.07),dark,x,.43,z,{p:c});add(box(.65,.04,2.3),wood,0,.25,0,{p:c});
 const cols=[0x8c2b1c,0x2c4a6b,0xb8b0a0,0x35563f,0xa87b1e];for(let i=0;i<9;i++)add(new T.CylinderGeometry(.055+rnd()*.035,.06+rnd()*.03,.16+rnd()*.14,20),std(cols[i%5],.4,.35),-.15+rnd()*.2,(i<5?1.01:.37),-1+i%5*.42+rnd()*.1,{p:c});
 add(box(.18,.16,.34),tin,.1,.99,.95,{p:c});
 add(box(.03,.95,2.2),std(0x4c3b2a,.9),-.36,1.85,0,{p:c});for(let i=0;i<9;i++){const l=.24+.035*i;add(box(.015,l,.028),tin,-.33,2.15-l/2,-.95+i*.13,{p:c});add(new T.TorusGeometry(.026,.009,6,14,5),tin,-.33,2.16,-.95+i*.13,{p:c,r:[0,Math.PI/2,0]})}
 for(let i=0;i<4;i++)add(new T.TorusGeometry(.09+.02*i,.012,8,30),i%2?blk:std(0x9a3b18,.7),-.32,1.98-.02*i,.35+i*.2,{p:c,r:[0,Math.PI/2,0]})}
// prateleira
{const c=new T.Group();c.position.set(HX-.35,0,1.2);room.add(c);for(const z of[-1.2,1.2])for(const x of[-.25,.25])add(box(.04,2.1,.04),dark,x,1.05,z,{p:c});for(const y of[.2,.85,1.5,2.08])add(box(.55,.03,2.45),steel,0,y,0,{p:c});const cb=std(0x7a5c3c,.9);for(const y of[.2,.85,1.5])for(let z=-.95;z<1;z+=.5){const h=.22+rnd()*.24;add(box(.38,h,.34+rnd()*.1),rnd()>.35?cb:std([0x2d3b4c,0x5c1e18,0x3b3d3e][rnd()*3|0],.6),0,y+.015+h/2,z,{p:c,r:[0,rnd()*.2-.1,0]})}}
for(const x of[2.95])add(new T.CylinderGeometry(.29,.29,.88,40),std(0x1f3a55,.45,.5),x+.75,.44,3.6);

// ---------- luz ----------
const hemi=new T.HemisphereLight(0xffffff,0x3c3f42,.55);S.add(hemi);LUZ.push([hemi,.55]);
const spot=(c,i,x,y,z,tx,ty,tz,an,sh)=>{const l=new T.SpotLight(c,i,14,an,.9,1.6);l.position.set(x,y,z);l.target.position.set(tx,ty,tz);S.add(l,l.target);if(sh){l.castShadow=true;l.shadow.mapSize.set(sh,sh);l.shadow.bias=-.004;l.shadow.normalBias=.06;l.shadow.radius=4;l.shadow.camera.near=.5;l.shadow.camera.far=12}LUZ.push([l,i]);return l};
spot(0xf7faff,27,-1.75,H-.4,-1.6,-.2,0,-.2,1.25,1024);
spot(0xf7faff,24,1.75,H-.4,1.4,.2,0,.4,1.25,1024);
spot(0xe9f0ff,16,2.4,3.4,ZB+3,0,.2,0,.55,0);

// ambiente para os reflexos: caixas de luz longas, como as calhas da garagem
{const E=new T.Scene(),b=(w,h,d,c,k,x,y,z)=>{const m=new T.Mesh(box(w,h,d),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(k)}));m.position.set(x,y,z);E.add(m)};
 E.add(new T.Mesh(box(9,4,13),new T.MeshBasicMaterial({color:0x2c2e32,side:T.BackSide})));
 b(9,.1,13,0x8a8c8e,.20,0,-1.6,0);b(.1,1.2,11,0x6d757c,.28,-4.4,-1,0);b(.1,1.2,11,0x6d757c,.28,4.4,-1,0);b(.1,1.6,11,0xdcdedf,.30,-4.4,.6,0);b(.1,1.6,11,0xdcdedf,.30,4.4,.6,0);
 for(const x of[-1.9,1.9]){b(.50,.05,6.5,0xffffff,2.5,x,1.85,0);b(1.9,.05,8,0xffffff,.22,x,1.88,0)};
 for(const x of[-4.3,4.3]){b(.1,.9,9,0xf1f3f6,.55,x,.75,0);b(.1,.20,7.5,0xf6f9ff,5.2,x*.99,1.02,0)}
 b(5,2.2,.1,0x2b3a55,1.1,0,-.2,6.3);b(.5,.5,.1,0xffffff,1.5,1.6,.9,6.2);b(5,.35,.1,0xffffff,1.5,0,.9,-6.3);
 const pm=new T.PMREMGenerator(R);S.environment=pm.fromScene(E,.012,.1,40).texture;S.environmentIntensity=1}

// ---------- fundo fora de foco, como em foto ----------
// a sala é desenhada pequena, desfocada, e as paredes e móveis só mostram esse desenho: mais real e mais leve que tijolo nítido
const FOCO=!!R.getContext().getExtension('EXT_color_buffer_float')||!!R.getContext().getExtension('EXT_color_buffer_half_float'),tela={value:new T.Vector2(1,1)},turva={value:null};
let fundoL=null,ligado=false;
const rt=()=>new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType,depthBuffer:true}),A=rt(),B=rt(),D=rt();turva.value=B.texture;
const fundoM=new T.ShaderMaterial({uniforms:{t:turva,z:tela},vertexShader:'void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`uniform sampler2D t;uniform vec2 z;void main(){gl_FragColor=vec4(texture2D(t,gl_FragCoord.xy/z).rgb,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`});
const bok=new T.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:{t:{value:null},r:{value:new T.Vector2()}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',
 fragmentShader:'uniform sampler2D t;uniform vec2 r;varying vec2 u;void main(){vec3 c=vec3(0.);for(int i=0;i<22;i++){float f=float(i),a=f*2.39996,s=sqrt((f+.5)/22.);c+=min(texture2D(t,u+vec2(cos(a),sin(a))*s*r).rgb,vec3(6.));}gl_FragColor=vec4(c/22.,1.);}'}),
 Q=new T.Scene(),qc=new T.OrthographicCamera(-1,1,1,-1,0,1);Q.add(new T.Mesh(pl(2,2),bok));
const piso=room.children[0];piso.material.onBeforeCompile=s=>{s.uniforms.tF=turva;s.uniforms.zF=tela;s.uniforms.lF=pisoL;s.vertexShader='varying vec3 vW;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvW=(modelMatrix*vec4(transformed,1.)).xyz;');
 s.fragmentShader='uniform sampler2D tF;uniform vec2 zF;uniform float lF;varying vec3 vW;\n'+s.fragmentShader.replace('#include <opaque_fragment>','#include <opaque_fragment>\ngl_FragColor.rgb=mix(gl_FragColor.rgb,texture2D(tF,gl_FragCoord.xy/zF).rgb,lF*smoothstep(2.4,4.4,length(vW.xz)));')};
const pisoL={value:0};
function troca(on){if(!ligado||!fundoL)return;for(const o of fundoL)o.material=on?fundoM:o.userData.m0;pisoL.value=on?1:0}
// quadro completo: fundo desfocado primeiro, carro nítido por cima
const db=new T.Vector2();
export function desenha(){if(!FOCO){R.render(S,cam);return}
 if(!fundoL){fundoL=[];for(const g of[room,rua])g.traverse(o=>{if(o.isMesh&&o!==piso){o.userData.m0=o.material;fundoL.push(o)}})}
 R.getDrawingBufferSize(db);tela.value.copy(db);const w=Math.max(64,Math.round(db.x/2.5)),h=Math.max(64,Math.round(db.y/2.5));if(A.width!==w||A.height!==h)for(const q of[A,B,D])q.setSize(w,h);
 const vis=S.children.map(o=>o.visible),sm=R.shadowMap.needsUpdate;
 for(const o of S.children)if(!o.isLight&&o!==room&&o!==rua)o.visible=false;
 ligado=true;troca(false);R.shadowMap.needsUpdate=false;const am=cam.aspect;R.setRenderTarget(A);R.clear();R.render(S,cam);S.children.forEach((o,i)=>o.visible=vis[i]);
 const ry=.0125*(32/cam.fov)**.5;bok.uniforms.t.value=A.texture;bok.uniforms.r.value.set(ry/am,ry);R.setRenderTarget(D);R.render(Q,qc);bok.uniforms.t.value=D.texture;bok.uniforms.r.value.set(ry/am*.45,ry*.45);R.setRenderTarget(B);R.render(Q,qc);
 R.setRenderTarget(null);R.shadowMap.needsUpdate=sm;troca(true);R.render(S,cam);troca(false)}

// reflexo do piso, borrado
const refl=new Reflector(pl(8.5,11.9),{textureWidth:448,textureHeight:448,clipBias:.002,multisample:0,shader:{name:'piso',uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},n:{value:floorT.roughnessMap}},
 vertexShader:'uniform mat4 textureMatrix;varying vec4 q;varying vec3 w;void main(){q=textureMatrix*vec4(position,1.);w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`uniform sampler2D tDiffuse,n;varying vec4 q;varying vec3 w;void main(){vec2 u=q.xy/q.w;float r=texture2D(n,w.xz/7.).g;vec3 c=vec3(0.);float k=0.;float gi=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))))*6.28;for(int i=0;i<10;i++){float f=float(i),a=f*2.4+gi,s=sqrt((f+.5)/10.)*(.006+.030*r);vec2 o=vec2(cos(a)*.55,sin(a))*s;c+=min(textureLod(tDiffuse,u+o,1.4+1.9*r).rgb,vec3(1.6));k+=1.;}
 vec3 v=normalize(cameraPosition-w);float f=.05+.75*pow(1.-max(v.y,0.),3.);gl_FragColor=vec4(c/k*f*(1.15-r),1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`}});
{const t=refl.getRenderTarget().texture;t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter}
refl.material.transparent=true;refl.material.blending=T.AdditiveBlending;refl.material.depthWrite=false;refl.rotation.x=-Math.PI/2;refl.position.set(0,.004,-.4);S.add(refl);
// no reflexo não entram peças que o piso não enxerga
export const semReflexo=[];{const f=refl.onBeforeRender;refl.onBeforeRender=(...a)=>{troca(false);const v=semReflexo.map(o=>o.visible);for(const o of semReflexo)o.visible=false;f.apply(refl,a);semReflexo.forEach((o,i)=>o.visible=v[i]);troca(true)}}
// sombra de contato
{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d'),d=x.createImageData(256,256);for(let j=0;j<256;j++)for(let i=0;i<256;i++){const X=Math.abs(i/255-.5)*2.9,Y=Math.abs(j/255-.5)*5.6,dx=Math.max(X-.55,0),dy=Math.max(Y-1.7,0);d.data[(j*256+i)*4+3]=235*Math.pow(1-ss(0,.72,Math.hypot(dx,dy)),1.3)}x.putImageData(d,0,0);
 const m=new T.Mesh(pl(2.9,5.6),new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.set(0,.007,.48);m.renderOrder=2;S.add(m)}


// noite: apaga as calhas e deixa só a luz da rua, para ver os faróis
let nt=false,cl=1;
function acende(){const k=nt?.15:1;LUZ.forEach(([l,i],j)=>l.intensity=i*(j===3&&nt?.45:k)*(j?1:cl));tube.color.setRGB(.96,.98,1).multiplyScalar(nt?.12:5);S.environmentIntensity=(nt?.2:1)*(1+(cl-1)*.45)}
export function noite(on){nt=on;acende()}
// dentro do carro e no cofre a vista se acostuma: mais luz de preenchimento
export function claridade(v){cl=v;acende()}
// modo leve: sem o reflexo do piso e com sombra menor
export function economia(){refl.visible=false;for(const[l]of LUZ)if(l.shadow&&l.castShadow)l.shadow.mapSize.set(512,512)}
export {R,S,cam,ctl,cv,room,add,std,box,pl,ss,tex,fbm};
