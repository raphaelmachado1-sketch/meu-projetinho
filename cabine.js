// Peças de interior que servem em mais de um carro.
import * as T from './lib/three.module.js';
import {std,box} from './garagem.js';
import {DS,cy,mesh,casca,ph} from './base.js';
const alcaM=std(0x141416,.95,0,DS),polido=std(0xc9cdd0,.18,.95,DS);
// banco concha: casca em U ao longo do assento e do encosto
export function banco(carb,x){const g=new T.Group(),pt=[[.02,.500,.20,.05],[.12,.475,.215,.10],[.26,.450,.225,.13],[.38,.450,.225,.15],[.47,.50,.225,.17],[.52,.60,.215,.17],[.555,.74,.215,.15],[.585,.88,.22,.12],[.605,.98,.17,.09],[.62,1.06,.13,.08],[.625,1.10,.11,.05]],F=[],B=[];pt.forEach(([z,y,w,h],i)=>{const a=pt[Math.max(0,i-1)],b=pt[Math.min(pt.length-1,i+1)],dz=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dz,dy),nz=-dy/l,ny=dz/l,q=(u,k)=>[u*w,y+ny*k,z+nz*k];F.push([q(-1.08,h),q(-1,h*1.02),q(-.86,.035),q(-.4,.008),q(.4,.008),q(.86,.035),q(1,h*1.02),q(1.08,h),q(1.0,-.01),q(0,-.022),q(-1.0,-.01)]);B.push([q(-.80,.040),q(-.4,.030),q(.4,.030),q(.80,.040),q(.4,.014),q(-.4,.014)])});mesh(casca(F),carb,g).geometry;{const u=g.children[0].geometry,p=u.attributes.position,uv=new Float32Array(p.count*2);for(let i=0;i<p.count;i++){uv[i*2]=p.getX(i)*9;uv[i*2+1]=(p.getY(i)+p.getZ(i))*9}u.setAttribute('uv',new T.BufferAttribute(uv,2))}mesh(casca(B),alcaM,g);for(const s of[-1,1])mesh(box(.03,.10,.38),std(0x18191b,.5,.6),g,s*.17,.385,.26);g.position.x=x;return g}

// assoalho, túnel e laterais dos pés: tapam a lata e os canos que apareciam por baixo do painel
export function bacia(f,d=0){const m=std(0x141415,.95,0,DS),L=[[.690-d,-.468],[.735-d,-.42],[.752-d,-.30],[.756-d,-.14],[.756-d,.06]];for(const s of[-1,1])mesh(casca(L.map(([x,z])=>[[s*x,.205,z],[s*x,.60,z],[s*(x+(z>-.2?.004:0)),.895,z]]),false),m,f).name='forro';
 // carro com a lateral recuada: fecha também a soleira, vista por cima do painel dos pés
 if(d)for(const s of[-1,1])mesh(casca([-.62,.12].map(z=>[[s*.70,.205,z],[s*.748,.24,z],[s*.752,.53,z]]),false),m,f).name='forro';
 for(const s of[-1,1])mesh(casca([.06,.5,1.0].map(z=>[[s*(.756-d),.205,z],[s*(.756-d),.40,z],[s*.768,.46,z]]),false),m,f).name='forro';
 mesh(box(1.50,.006,1.42),m,f,0,.224,.24).name='forro';mesh(casca([-.468,-.2,.2,.7].map((z,i)=>[[-.235,.222,z],[-.185,[.345,.325,.29,.28][i],z],[-.10,[.40,.37,.31,.30][i],z],[.10,[.40,.37,.31,.30][i],z],[.185,[.345,.325,.29,.28][i],z],[.235,.222,z]]),false),m,f).name='forro'}
