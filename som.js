// Motor de 4 cilindros sintetizado: um laço de ciclos de combustão, com o escape como filtro.
// Tudo aqui é simulado: não é gravação do Etios.
let ex={intake:false,turbo:false},adm,admF,assob,assobG,ruido,carga=0;
let A,src,g,lp,p1,p2,dr,rpm=0,alvo=0,liga=false,tipo=0,aberto=0,fim;
const BASE=2000;
const ESC=[{f:230,q:.5,a:2,b:-9,d:1,v:.62},{f:620,q:.9,a:11,b:0,d:2,v:.55},{f:1900,q:.8,a:6,b:11,d:3.6,v:.55}];
function laco(){const sr=A.sampleRate,C=16,n=Math.round(sr*120/BASE),b=A.createBuffer(1,n*C,sr),d=b.getChannelData(0),L=d.length;let s=5;const r=()=>(s=s*16807%2147483647)/2147483647;
 const cil=[1,.9,.96,.87];for(let c=0;c<C*4;c++){const t0=Math.round((c+(r()-.5)*.018)*n/4),k=cil[c%4]*(.9+.2*r());for(let i=0;i<n*.9;i++){const t=i/sr,e=Math.exp(-t*95)*(1-Math.exp(-t*1800));d[(t0+i+L)%L]+=k*e*(Math.sin(6.283*92*t)+.55*Math.sin(6.283*187*t+.4)+.3*Math.sin(6.283*331*t)+.35*(r()*2-1)*Math.exp(-t*160))}}
 let m=0;for(let i=0;i<L;i++)m=Math.max(m,Math.abs(d[i]));for(let i=0;i<L;i++)d[i]/=m;return b}
const curva=k=>{const c=new Float32Array(1024);for(let i=0;i<1024;i++){const x=i/511.5-1;c[i]=Math.tanh(k*x)/Math.tanh(k)}return c};
function monta(){A=new (window.AudioContext||window.webkitAudioContext)();g=A.createGain();g.gain.value=0;dr=A.createWaveShaper();lp=A.createBiquadFilter();lp.type='lowpass';p1=A.createBiquadFilter();p1.type='peaking';p1.frequency.value=120;p1.Q.value=1.1;p2=A.createBiquadFilter();p2.type='peaking';p2.frequency.value=430;p2.Q.value=1.2;
 // eco curto de garagem
 const n=A.sampleRate*.55|0,ir=A.createBuffer(2,n,A.sampleRate);for(let c=0;c<2;c++){const d=ir.getChannelData(c);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.exp(-i/n*7)}
 const cv=A.createConvolver(),w=A.createGain(),cp=A.createDynamicsCompressor();cv.buffer=ir;w.gain.value=.28;dr.connect(p1).connect(p2).connect(lp).connect(g);g.connect(cp);g.connect(cv).connect(w).connect(cp);cp.connect(A.destination);
 // admissão (ar passando no filtro) e assobio da turbina
 ruido=A.createBuffer(1,A.sampleRate*2,A.sampleRate);{const d=ruido.getChannelData(0);let y=0;for(let i=0;i<d.length;i++){y=y*.6+(Math.random()*2-1)*.4;d[i]=y}}
 const n1=A.createBufferSource();n1.buffer=ruido;n1.loop=true;admF=A.createBiquadFilter();admF.type='bandpass';admF.Q.value=1.6;adm=A.createGain();adm.gain.value=0;n1.connect(admF).connect(adm).connect(g);n1.start();
 assob=A.createOscillator();assob.type='sine';assobG=A.createGain();assobG.gain.value=0;assob.connect(assobG).connect(g);assob.start();
 A._l=laco();escape(tipo)}
export const extras=o=>{ex=o};
function espirro(){if(!A||!liga)return;const s=A.createBufferSource(),f=A.createBiquadFilter(),v=A.createGain(),T=A.currentTime;s.buffer=ruido;f.type='bandpass';f.Q.value=1.1;f.frequency.setValueAtTime(3400,T);f.frequency.exponentialRampToValueAtTime(900,T+.38);v.gain.setValueAtTime(.0001,T);v.gain.exponentialRampToValueAtTime(1.1,T+.02);v.gain.exponentialRampToValueAtTime(.001,T+.42);s.connect(f).connect(v).connect(g);s.start(T);s.stop(T+.45)}
export function escape(t){tipo=t;if(!A)return;const e=ESC[t],T=A.currentTime;dr.curve=curva(e.d);lp.Q.value=e.q;p1.gain.setTargetAtTime(e.a,T,.05);p2.gain.setTargetAtTime(e.b,T,.05)}
export async function ligar(){if(!A)monta();clearTimeout(fim);await A.resume();if(src)src.stop();src=A.createBufferSource();src.buffer=A._l;src.loop=true;src.connect(dr);src.start();liga=true;rpm=250;alvo=1500;setTimeout(()=>{if(liga&&!aberto)alvo=800},500)}
export function desligar(){liga=false;aberto=0;alvo=0;fim=setTimeout(()=>{if(!liga){src?.stop();src=null;A?.suspend()}},900)}
export function acelerar(v){if(aberto&&!v&&ex.turbo&&carga>.45)espirro();aberto=v;if(liga)alvo=v?6000:800}
export function toque(){if(liga){alvo=4200;setTimeout(()=>{if(liga&&!aberto)alvo=800},450)}}
export const ligado=()=>liga;
export function passo(dt){if(!A||!src)return 0;const k=alvo>rpm?(liga&&rpm<700?9:2.6):liga?1.7:4;rpm+=(alvo-rpm)*Math.min(1,k*dt);if(aberto&&rpm>5850)rpm=5500;const e=ESC[tipo],T=A.currentTime,x=rpm/6000;carga+=((aberto?x:0)-carga)*Math.min(1,dt*(aberto?1.8:7));admF.frequency.setTargetAtTime(260+700*x,T,.05);adm.gain.setTargetAtTime(ex.intake||ex.turbo?(aberto?.9*x:.05):0,T,.06);assob.frequency.setTargetAtTime(1800+5200*carga,T,.05);assobG.gain.setTargetAtTime(ex.turbo?.045*carga*carga:0,T,.05);src.playbackRate.setTargetAtTime(Math.max(.08,rpm/BASE*(1+.006*Math.sin(T*17)+.004*Math.sin(T*7.3))),T,.02);lp.frequency.setTargetAtTime(e.f*(.7+2.2*x+(aberto?.8:0)),T,.04);g.gain.setTargetAtTime(e.v*(liga?1:rpm/900)*(.42+.4*x+(aberto?.18:0)),T,.04);return Math.round(rpm/50)*50}
