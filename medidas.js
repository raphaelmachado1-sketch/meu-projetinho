// Roda e pneu originais de cada carro e o espaço no para-lama.
// tala em polegadas, et e folgas em mm, pneu: largura, perfil, aro (ou diâmetro, quando a medida antiga não tem perfil).
// lado: quanto falta do pneu original até a borda do para-lama [frente, trás]. alto: vão acima do pneu [frente, trás].
// As folgas saíram do modelo 3D, conferidas com a largura do carro real: têm erro de 1 a 2 cm. Quem mede no próprio carro digita a folga no app.
export const BASE={
 etios:{tala:5.5,et:45,pneu:[185,60,15],lado:[28,15],alto:[84,90]},
 chevette:{tala:5,et:40,pneu:[165,80,13],lado:[38,40],alto:[42,42]},
 civic:{tala:7,et:45,pneu:[215,45,17],lado:[6,5],alto:[72,78]},
 civic10:{tala:7,et:45,pneu:[215,50,17],lado:[12,8],alto:[66,42]},
 onix:{tala:6,et:40,pneu:[195,55,16],lado:[24,22],alto:[48,52]},
 argo:{tala:6,et:42,pneu:[195,55,16],lado:[20,31],alto:[32,31]},
 up:{tala:5.5,et:41,pneu:[185,60,15],lado:[10,16],alto:[62,52]},
 kanovo:{tala:5.5,et:47.5,pneu:[175,65,14],lado:[27,27],alto:[48,48]},
 celta:{tala:5,et:49,pneu:[165,70,13],lado:[38,33],alto:[51,29]},
 corsa:{tala:5,et:49,pneu:[165,70,13],lado:[24,32],alto:[24,12]},
 escort:{tala:6,et:41,pneu:[185,60,14],lado:[15,27],alto:[24,40]},
 uno:{tala:5,et:40,pneu:[165,70,13],lado:[15,17],alto:[84,78]},
 f147:{tala:5,et:30,pneu:[145,80,13],lado:[45,50],alto:[57,24]},
 kombi:{tala:5,et:30,pneu:[163,0,14],diam:650,lado:[25,20],alto:[50,30]},
 fusca:{tala:5,et:30,pneu:[145,0,15],diam:655.4,lado:[32,40],alto:[84,54]},
 gol:{tala:5,et:38,pneu:[175,70,13],lado:[25,25],alto:[15,15]},
 voyage:{tala:5,et:38,pneu:[175,70,13],lado:[25,25],alto:[15,15]},
 golg3:{tala:5,et:38,pneu:[175,70,13],lado:[28,28],alto:[72,72]},
 saveirog3:{tala:5,et:38,pneu:[175,70,13],lado:[28,28],alto:[72,72]},
 saveiro:{tala:5,et:38,pneu:[175,70,13],lado:[25,25],alto:[15,18]},
 golf:{tala:6.5,et:42,pneu:[205,55,16],lado:[7,12],alto:[48,30]},
 ka:{tala:5,et:40,pneu:[165,65,13],lado:[21,27],alto:[54,66]},
 kadett:{tala:6,et:49,pneu:[185,60,14],lado:[12,29],alto:[62,5]},
 monza:{tala:6,et:49,pneu:[185,70,13],lado:[12,22],alto:[8,5]},
 astra:{tala:6,et:49,pneu:[195,60,15],lado:[12,12],alto:[24,18]},
 opala:{tala:6,et:10,pneu:[185,0,14],diam:651.4,lado:[60,60],alto:[0,0]},
 passat:{tala:7,et:47,pneu:[215,55,16],lado:[12,15],alto:[42,54]},
 lancer:{tala:7,et:46,pneu:[215,45,18],lado:[8,15],alto:[48,24]},
 bmw:{tala:7,et:46,pneu:[225,50,16],lado:[14,25],alto:[66,30]},
 skyline:{tala:9,et:30,pneu:[245,40,18],lado:[11,13],alto:[18,12]},
 supra:{tala:8.5,et:50,pneu:[245,45,17],lado:[18,13],alto:[12,6]}};
export const diam=(l,p,a)=>l*p/50+a*25.4;
export const leMedida=t=>{const m=/(\d+)\/(\d+) ?R(\d+)/.exec(t||'');return m&&m.slice(1).map(Number)};
// talas que costumam aceitar um pneu dessa largura
export const talas=l=>[.68,.93].map(k=>Math.round(l*k/25.4*2)/2);
// meia largura que conta: a do pneu ou a da roda, a que for maior
const meia=(l,tala)=>Math.max(l/2,tala*12.7+6);
// faixa de ET que cabe com esta tala e este pneu: não passa do para-lama nem entra mais de 12 mm
export function etServe(v,b,s,sp=0){const m=s.minha||{},e=v.roda.eixos[0],w=meia(e.l,e.tala)-meia(b.pneu[0],b.tala),lado=Math.min(m.vf??b.lado[0],m.vt??b.lado[1]);return[Math.ceil(b.et+sp-(lado-w-5)),Math.floor(b.et+sp-(w-12))]}
export const frase=([a,z])=>a<=z?`Para esta medida, procure ET de ${a} a ${z}.`:a-z<=12?`Fica justo: procure ET perto de ${Math.round((a+z)/2)} e meça antes.`:'Esta medida é larga demais para caber sem mexer no para-lama.';
const vir=x=>String(x).replace('.',',');
// v: o que o 3D mostra; b: original; s: projeto. nível 0 folga boa, 1 no limite, 2 não serve assim
export function risco(v,b,s){const m=s.minha||{},R=v.roda,M0=meia(b.pneu[0],b.tala);
 return[0,1].map(t=>{const e=R.eixos[t],med=m[t?'vt':'vf'],baixa=t?s.ht:s.hf,c=(e.camb||0)*Math.PI/180,sobra=Math.round((med??b.lado[t])+M0-e.centro-meia(e.l,e.tala)+Math.sin(Math.abs(c))*(e.camb<0?1:-1)*.85*b.D/2+(v.alarg?v.larg[t]:0)),dentro=Math.round(meia(e.l,e.tala)-e.centro-M0),vao=Math.round(b.alto[t]-baixa-R.dR),T=[];let n=0;const poe=(k,x)=>{n=Math.max(n,k);T.push(x)};
  if(sobra<(med!=null?0:-7))poe(2,`pneu ${-sobra} mm para fora do para-lama${vao<50?', e raspa quando a suspensão afunda':''}`);else if(sobra<0)poe(1,`rente ao para-lama ou até ${-sobra} mm para fora`);else if(sobra<5&&e.mudou)poe(1,`só ${sobra} mm até o para-lama${vao<50?', pode raspar em buraco ou com o carro cheio':''}`);
  if(dentro>22)poe(2,`roda entra ${dentro} mm a mais, deve encostar no amortecedor`);else if(dentro>12)poe(1,`roda entra ${dentro} mm a mais, meça até o amortecedor`);
  if(baixa+R.dR>60)poe(1,'baixo demais, o pneu pode bater dentro da caixa de roda');if(!t&&n<2&&(dentro>12||R.dR>8))poe(1,'confira com o volante todo virado');
  if(R.chuta){n=1;T.length=0;T.push('depende do ET da roda')}
  return{t,n,sobra,dentro,vao,texto:(t?'Trás: ':'Frente: ')+(T.join('; ')||(sobra<5&&!e.mudou?'folga original':`folga boa, ${sobra} mm até o para-lama`))+'.'}})}
// avisos que valem para o jogo inteiro
export function geral(v,b,s,sp=0){const R=v.roda,G=[],d=(2*R.dR)/b.D*100;if(Math.abs(d)>3)G.push(`Pneu ${vir(Math.abs(d).toFixed(1))}% ${d>0?'maior':'menor'} que o original: o velocímetro marca ${d>0?'a menos':'a mais'}. O ideal é ficar em até 3%.`);
 if(R.pneu)for(const e of new Set(R.eixos.map(e=>e.tala))){const[a,z]=talas(R.pneu[0]);if(e<a||e>z)G.push(`Pneu ${R.pneu[0]} costuma pedir tala de ${vir(a)} a ${vir(z)}; a roda tem ${vir(e)}. Confira na tabela do fabricante.`)}
 if(R.chuta)G.unshift('A loja não informa o ET. '+frase(etServe(v,b,s,sp)));return G}
