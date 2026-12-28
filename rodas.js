// Rodas desenhadas como peça fundida: face recortada, cantos arredondados e côncavo. Raio 1 = aro.
import * as T from './lib/three.module.js';
import {toCreasedNormals} from './lib/utils/BufferGeometryUtils.js';
const pol=(r,a)=>[r*Math.cos(a),r*Math.sin(a)];
// contorno fechado com cantos arredondados e pontos a cada ~3% do raio
function janela(P,raios){const V=[],n=P.length;for(let i=0;i<n;i++){const a=P[(i+n-1)%n],b=P[i],c=P[(i+1)%n],r=raios[i],la=Math.hypot(a[0]-b[0],a[1]-b[1]),lc=Math.hypot(c[0]-b[0],c[1]-b[1]),k=Math.min(r,la*.48,lc*.48),p=[b[0]+(a[0]-b[0])/la*k,b[1]+(a[1]-b[1])/la*k],q=[b[0]+(c[0]-b[0])/lc*k,b[1]+(c[1]-b[1])/lc*k];
  if(V.length){const u=V.at(-1),d=Math.hypot(p[0]-u[0],p[1]-u[1]),m=Math.floor(d/.13);for(let j=1;j<m;j++)V.push([u[0]+(p[0]-u[0])*j/m,u[1]+(p[1]-u[1])*j/m])}
  for(let j=0;j<=4;j++){const t=j/4,s=1-t;V.push([s*s*p[0]+2*s*t*b[0]+t*t*q[0],s*s*p[1]+2*s*t*b[1]+t*t*q[1]])}}
 {const u=V.at(-1),p=V[0],d=Math.hypot(p[0]-u[0],p[1]-u[1]),m=Math.floor(d/.13);for(let j=1;j<m;j++)V.push([u[0]+(p[0]-u[0])*j/m,u[1]+(p[1]-u[1])*j/m])}return V}
// divide triângulos compridos para a face poder curvar sem vincos
function miudo(g,max=.13){const a=g.attributes.position.array,o=[],P=[];for(let i=0;i<a.length;i+=9)P.push([[a[i],a[i+1],a[i+2]],[a[i+3],a[i+4],a[i+5]],[a[i+6],a[i+7],a[i+8]]]);
 const d=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1],p[2]-q[2]);while(P.length){const[A,B,C]=P.pop(),x=d(A,B),y=d(B,C),z=d(C,A),m=Math.max(x,y,z);if(m<=max){o.push(...A,...B,...C);continue}
  const M=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2,(p[2]+q[2])/2];if(m===x){const k=M(A,B);P.push([A,k,C],[k,B,C])}else if(m===y){const k=M(B,C);P.push([A,B,k],[A,k,C])}else{const k=M(C,A);P.push([A,B,k],[k,B,C])}}
 const r=new T.BufferGeometry();r.setAttribute('position',new T.Float32BufferAttribute(o,3));return r}
// face com buracos, puxada em profundidade e entortada para dentro perto do cubo
// perfil: lista [raio, profundidade]; sem ela a face é um côncavo simples
const curvaP=L=>r=>{if(r<=L[0][0])return L[0][1];for(let i=1;i<L.length;i++)if(r<=L[i][0]){const[a,x]=L[i-1],[b,y]=L[i],t=(r-a)/(b-a);return x+(y-x)*t*t*(3-2*t)}return L.at(-1)[1]};
export function face(janelas,{fundo=-.19,esp=.10,ext=.955,perfil,fino=.13}={}){const prof=perfil?curvaP(perfil):r=>{const t=Math.min(1,Math.max(0,(r-.22)/.72));return fundo*(1-t*t*(3-2*t))};const s=new T.Shape();s.absarc(0,0,ext,0,Math.PI*2);for(const j of janelas)s.holes.push(new T.Path(j.map(p=>new T.Vector2(...p))));
 let g=new T.ExtrudeGeometry(s,{depth:esp,bevelEnabled:true,bevelSize:.026,bevelThickness:.045,bevelSegments:2,curveSegments:32});g=miudo(g.index?g.toNonIndexed():g,fino);const p=g.attributes.position,topo=[];for(let i=0;i<p.count;i+=3)topo.push([0,1,2].every(k=>Math.abs(p.getZ(i+k)-esp-.045)<1e-4));
 for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i);p.setXYZ(i,p.getZ(i)-esp-.045+prof(Math.hypot(x,y)),y,-x)}
 g=toCreasedNormals(g,.7);{const p=g.attributes.position,n=g.attributes.normal;for(let i=0;i<p.count;i++){if(!topo[i/3|0])continue;const y=p.getY(i),z=p.getZ(i),r=Math.hypot(y,z)||1,k=(prof(r+.004)-prof(r-.004))/.008,l=Math.hypot(1,k);n.setXYZ(i,1/l,-k/l*y/r,-k/l*z/r)}}
 return g}
// raios retos: n raios de largura cubo/aro; dupla junta os raios em pares
export function raiada({n=10,cubo=.10,aro=.10,base=.34,dupla=0,torce=0,fundo=-.19,...mais}={}){const J=[],P=Math.PI*2/n;
 const vao=(c,ma,mb)=>{const h=(a,r)=>pol(r,c+a+torce*(r-base)),q=(m,r,w)=>P/2*m-Math.asin(Math.min(.9,w/2/r));const e0=q(ma,base+.05,cubo),e1=q(ma,.905,aro),d0=q(mb,base+.05,cubo),d1=q(mb,.905,aro);if(e0<.03||d0<.03)return;
  J.push(janela([h(-e1,.905),h(-e0,base+.05),h(d0,base+.05),h(d1,.905),h(d1*.35,.922),h(-e1*.35,.922)],[.05,.07,.07,.05,.3,.3]))};
 for(let i=0;i<n;i++)if(!dupla)vao(i*P+P/2,1,1);else{const m=i%2?1+dupla:1-dupla;vao(i*P+P/2,m,m)}
 return face(J,{fundo,...mais})}
// disco quase fechado com furos redondos (orbital) ou em gota (pingo)
export function disco({n=12,gota=false,raio=.72,furo=.135,fundo=-.19}={}){const J=[];for(let i=0;i<n;i++){const a=i*Math.PI*2/n,c=raio,V=[];for(let j=0;j<28;j++){const t=j/28*Math.PI*2,k=gota?1+.75*Math.max(0,-Math.cos(t))**2:1,u=c+Math.cos(t)*furo*k,v=Math.sin(t)*furo*(gota?.95-.35*Math.max(0,-Math.cos(t)):1);V.push([u*Math.cos(a)-v*Math.sin(a),u*Math.sin(a)+v*Math.cos(a)])}J.push(V)}return face(J,{fundo})}
// 5 pares de raios em V, medidos na foto da Krmai M28 do carro de referência
export function m28(){const J=[],P=Math.PI*2/5;for(let i=0;i<5;i++){const c=i*P+.3,h=(a,r)=>pol(r,c+a);
  // dentro do V: estreita e funda
  J.push(janela([h(-.275,.905),h(-.150,.62),h(-.085,.40),h(.085,.40),h(.150,.62),h(.275,.905),h(.10,.922),h(-.10,.922)],[.05,.2,.03,.03,.2,.05,.3,.3]));
  // entre os pares: larga, base em U
  J.push(janela([h(.352,.905),h(.300,.62),h(.385,.375),h(P-.385,.375),h(P-.300,.62),h(P-.352,.905),h(P/2+.09,.922),h(P/2-.09,.922)],[.05,.22,.10,.10,.22,.05,.3,.3]))}
 return face(J)}

// disco estampado com janelas: malha em anéis ao redor de cada furo, sem facetas na curvatura
function estampada({n,r,lt,lr,quina=.75,r1,r2,ext=.95,perfil}){const f=curvaP(perfil),V=[],N=[],I=[],pt=(a,q,fundo=0)=>{const k=(f(q+.003)-f(q-.003))/.006,l=Math.hypot(1,k);V.push(f(q)-fundo,q*Math.cos(a),q*Math.sin(a));N.push(1/l,-k/l*Math.cos(a),-k/l*Math.sin(a));return V.length/3-1};
 const anel=(a,b,m)=>{const S=96,b0=V.length/3;for(let i=0;i<=m;i++)for(let j=0;j<=S;j++)pt(j/S*Math.PI*2,a+(b-a)*i/m);for(let i=0;i<m;i++)for(let j=0;j<S;j++){const p=b0+i*(S+1)+j,q=p+S+1;I.push(p,q,p+1,p+1,q,q+1)}};
 anel(.001,r1+.002,22);anel(r2-.002,ext,6);const P=Math.PI*2/n,M=7,Q=40,e=q=>Math.sign(q)*Math.abs(q)**quina;
 for(let w=0;w<n;w++){const c=w*P,b0=V.length/3,B=[];for(let j=0;j<Q;j++){const t=j/Q*4,l=Math.floor(t),u=(t-l)*2-1,[x,y]=[[1,u],[-u,1],[-1,-u],[u,-1]][l],g=Math.atan2(y,x),ha=lt*e(Math.cos(g))/r,hr=r+lr*e(Math.sin(g));B.push([ha,hr]);const oa=x*P/2,or=y>0?r+(r2-r)*y:r+(r-r1)*y;for(let i=0;i<=M;i++){const k=i/M;pt(c+ha+(oa-ha)*k,hr+(or-hr)*k)}}
  for(let j=0;j<Q;j++)for(let i=0;i<M;i++){const p=b0+j*(M+1)+i,q=b0+(j+1)%Q*(M+1)+i;I.push(p,p+1,q,q,p+1,q+1)}
  // parede da janela
  const b1=V.length/3;for(let j=0;j<Q;j++){const[a,q]=B[j],[a0,q0]=B[(j+Q-1)%Q],[a2,q2]=B[(j+1)%Q],ta=(a2-a0)*r,tr=q2-q0,l=Math.hypot(ta,tr)||1,na=-tr/l,nr=ta/l,A=c+a;for(const d of[0,.075]){V.push(f(q)-d,q*Math.cos(A),q*Math.sin(A));N.push(0,nr*Math.cos(A)-na*Math.sin(A),nr*Math.sin(A)+na*Math.cos(A))}}
  for(let j=0;j<Q;j++){const p=b1+j*2,q=b1+(j+1)%Q*2;I.push(p,q,p+1,q,q+1,p+1)}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(V,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));
 // triângulos virados para a normal que calculamos
 for(let k=0;k<I.length;k+=3){const[a,b,c]=[I[k]*3,I[k+1]*3,I[k+2]*3],u=[0,1,2].map(i=>V[b+i]-V[a+i]),v=[0,1,2].map(i=>V[c+i]-V[a+i]);if((u[1]*v[2]-u[2]*v[1])*N[a]+(u[2]*v[0]-u[0]*v[2])*N[a+1]+(u[0]*v[1]-u[1]*v[0])*N[a+2]<0){const z=I[k+1];I[k+1]=I[k+2];I[k+2]=z}}
 g.setIndex(I);return g.toNonIndexed()}
export const aco=()=>estampada({n:10,r:.745,lt:.115,lr:.050,r1:.655,r2:.845,perfil:[[0,-.13],[.36,-.13],[.45,-.05],[.54,.0],[.63,-.02],[.85,-.115],[.95,-.085]]});
export const ralinho=()=>estampada({n:20,r:.775,lt:.058,lr:.052,r1:.69,r2:.86,perfil:[[0,-.13],[.36,-.13],[.45,-.04],[.52,-.01],[.66,-.012],[.88,-.07],[.95,-.075]]});
// liga de fábrica dos GM esportivos dos anos 80: disco liso com janelas curtas junto da borda
export const gs=()=>estampada({n:16,r:.765,lt:.072,lr:.082,quina:.8,r1:.65,r2:.875,perfil:[[0,-.10],[.30,-.10],[.38,-.055],[.60,-.035],[.88,-.050],[.95,-.075]]});
export const orbital=()=>estampada({n:12,r:.70,lt:.118,lr:.118,quina:1,r1:.55,r2:.85,perfil:[[0,-.11],[.33,-.11],[.38,-.075],[.45,-.06],[.86,-.03],[.95,-.07]]});
// arrancada: cinco raios duplos retos numa bacia polida
export const weld=()=>raiada({n:10,cubo:.135,aro:.075,base:.30,dupla:.42,perfil:[[0,-.03],[.30,-.03],[.42,-.05],[.93,-.13]],ext:.93,fino:.11});
