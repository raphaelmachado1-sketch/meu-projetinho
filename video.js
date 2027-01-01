// Grava a montagem num vídeo em pé, no próprio aparelho: nada é enviado para servidor.
const TIPOS=['video/mp4;codecs=avc1.42E01F','video/mp4;codecs=avc1','video/mp4','video/webm;codecs=vp9','video/webm;codecs=vp8','video/webm'];
export const tipoVideo=()=>typeof MediaRecorder==='function'&&HTMLCanvasElement.prototype.captureStream?TIPOS.find(t=>{try{return MediaRecorder.isTypeSupported(t)}catch{return false}}):undefined;
const R$=v=>v.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
// c: tela onde o vídeo é composto; cv: tela do 3D; diz(): o que escrever agora
export function gravador(c,cv,diz){const W=c.width,H=c.height,k=W/720,g=c.getContext('2d',{alpha:false}),tipo=tipoVideo(),st=c.captureStream(30),pedacos=[],rec=new MediaRecorder(st,{mimeType:tipo,videoBitsPerSecond:W>600?6e6:4e6});let valor=0,erro=null;
 rec.ondataavailable=e=>{if(e.data?.size)pedacos.push(e.data)};rec.onerror=e=>{erro=e.error||Error('gravação')};
 const sombra=g.createLinearGradient(0,0,0,H);for(const[p,a]of[[0,.68],[.15,.6],[.27,0],[.6,0],[.72,.84],[1,.9]])sombra.addColorStop(p,`rgba(21,17,14,${a})`);
 const fonte=(w,z)=>g.font=`${w} ${z*k}px "Barlow Condensed",sans-serif`,txt=(t,y,w,z,cor,mx=600)=>{fonte(w,z);while(z>26&&g.measureText(t).width>mx*k)fonte(w,--z);if(g.measureText(t).width>mx*k){while(t&&g.measureText(t+'…').width>mx*k)t=t.slice(0,-1);t=t.trimEnd()+'…'}g.fillStyle=cor;g.fillText(t,46*k,y*k);return g.measureText(t).width/k};
 return{comeca(){rec.start(1000)},
  quadro(dt){const d=diz();valor=d.zera?0:Math.abs(d.total-valor)<1?d.total:valor+(d.total-valor)*Math.min(1,dt*4);g.drawImage(cv,0,0,W,H);g.fillStyle=sombra;g.fillRect(0,0,W,H);g.textBaseline='alphabetic';
   txt(d.nome,150,700,60,'#f2ede4',628);fonte(700,36);const w=g.measureText(d.fase).width+28*k;g.fillStyle='#d8432a';g.beginPath();g.rect(43*k,172*k,w,50*k);g.fill();g.fillStyle='#fff';g.fillText(d.fase,57*k,209*k);
   let y=880;if(d.fim){txt(d.antes,y,600,36,'#f2ede4');txt(d.total?R$(d.total):'Ideia visual',y+82,700,88,'#ff7a5c',628);txt('Monte o seu em 3D, de graça',y+140,700,44,'#f2ede4');txt(d.site,y+182,600,30,'#f2ede4',628)}
   else{for(const n of d.linhas){txt(n,y,600,36,'#f2ede4');y+=43}if(valor)txt(R$(valor),y+38,700,68,'#ff7a5c')}},
  para:()=>new Promise((ok,nao)=>{const fim=()=>{st.getTracks().forEach(t=>t.stop());const b=new Blob(pedacos,{type:tipo.split(';')[0]});erro||!b.size?nao(erro||Error('vídeo vazio')):ok(b)};if(rec.state==='inactive')return fim();rec.onstop=fim;rec.stop()})}}
