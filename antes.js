// Roda antes de tudo, em qualquer navegador: guarda o toque dado enquanto a garagem ainda baixa e avisa se ela não abrir.
(function(){
 // a fonte entra depois: sem ela a página abre do mesmo jeito
 var F=document.createElement('link');F.rel='stylesheet';F.href='https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700&family=Barlow:wght@400;600&display=swap';document.head.appendChild(F);
 if(!Array.prototype.at)[Array,String].forEach(function(C){Object.defineProperty(C.prototype,'at',{configurable:true,writable:true,value:function(n){n=Math.trunc(n)||0;return this[n<0?this.length+n:n]}})});
 var A=self.antes={toque:null,pronto:false},$=function(i){return document.getElementById(i)},relogio;
 function diz(t){var l=$('load');if(!l)return;$('escolha').hidden=true;l.hidden=false;$('msg').textContent=t;$('bar').parentElement.hidden=true;if(!$('denovo')){var b=document.createElement('button');b.id='denovo';b.type='button';b.textContent='Tentar de novo';b.onclick=function(){location.reload()};$('msg').after(b)}}
 A.diz=diz;
 function velho(){try{return!document.createElement('canvas').getContext('webgl2')}catch(e){return true}}
 function falhou(){if(A.pronto)return;diz(velho()?'Este navegador não abre 3D. No iPhone é preciso ter iOS 15 ou mais novo.':'A garagem não terminou de baixar. Confira a internet e tente de novo.')}
 addEventListener('error',function(e){if(!A.pronto&&(e.target&&e.target.tagName==='SCRIPT'||/\.js/.test(e.filename||'')))falhou()},true);
 document.addEventListener('click',function(e){if(A.pronto)return;var b=e.target.closest&&e.target.closest('#escolha button');if(!b||!b.id)return;var x=b.id.indexOf('exemplo-')===0;if(!x&&!b.classList.contains('cr'))return;A.toque=[x?b.id.slice(8):b.id,x];$('escolha').hidden=true;$('load').hidden=false;$('msg').textContent='Abrindo a garagem';clearTimeout(relogio);relogio=setTimeout(falhou,45000)},true);
})();
