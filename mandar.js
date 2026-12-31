// Projeto dentro do link: empacota só o que mudou do original e, na volta, confere tudo, porque o link pode vir de qualquer um.
const CH=['pecas','est','med','cor','teto','capo','retro','aero','corRoda','aro','hf','ht','minha'],RUIM=/^(__proto__|constructor|prototype)$/;
const b64=t=>btoa(String.fromCharCode(...new TextEncoder().encode(t))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''),
 de64=t=>new TextDecoder().decode(Uint8Array.from(atob(t.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0)));
const limpo=(v,n=0)=>{if(v===null||typeof v==='boolean')return v;if(typeof v==='number')return Number.isFinite(v)&&Math.abs(v)<1000?v:undefined;if(typeof v==='string')return /^[\p{L}\p{N} #._()-]{0,60}$/u.test(v)?v:undefined;
 if(typeof v!=='object'||n>2||Array.isArray(v))return undefined;const o={};for(const k of Object.keys(v).slice(0,24)){if(RUIM.test(k))continue;const q=limpo(v[k],n+1);if(q!==undefined)o[k]=q}return o};
const cor=c=>c&&typeof c==='object'&&/^#[0-9a-f]{6}$/i.test(c.hex)&&typeof c.nome==='string';
export const empacota=(st,zero)=>{const o={};for(const k of CH)if(st[k]!==undefined&&JSON.stringify(st[k])!==JSON.stringify(zero[k]))o[k]=st[k];return b64(JSON.stringify(o))};
export function abre(t,zero,por){try{if(typeof t!=='string'||t.length>4000)return null;const o=JSON.parse(de64(t)),st={...zero};if(!o||typeof o!=='object')return null;
 for(const k of CH){if(!Object.hasOwn(o,k))continue;if(k==='pecas'){st.pecas=Array.isArray(o.pecas)?[...new Set(o.pecas.filter(i=>typeof i==='string'&&Object.hasOwn(por,i)))].slice(0,80):[];continue}
  const v=limpo(o[k]),z=zero[k];if(v===undefined||k==='cor'&&!cor(v)||z!=null&&typeof z!==typeof v)continue;if(['est','med','minha'].includes(k)&&(!v||typeof v!=='object'))continue;st[k]=v}
 return st}catch{return null}}
