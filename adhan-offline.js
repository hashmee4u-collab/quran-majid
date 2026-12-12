(function(){
'use strict';
const url=new URL('./adhan_alrajhi_2026-12-12_1.5x.mp3',document.baseURI).href, cacheName='iqra92-adhan-audio-v4', key='iqra92_adhan_speed_alrajhi';
window.iqra92AdhanSpeed=()=>{try{const n=Number(localStorage.getItem(key));return [0.95,1,1.05].includes(n)?n:1;}catch{return 1;}};
function init(){
 const test=document.getElementById('testAdhanButton');if(!test||document.getElementById('downloadAdhanButton'))return;
 const lang=document.getElementById('iqra92LanguageSelect');
 const wrap=document.createElement('div');wrap.style.marginTop='8px';
 const label=document.createElement('label'), select=document.createElement('select');select.id='adhanSpeed';label.htmlFor=select.id;
 const button=document.createElement('button');button.type='button';button.id='downloadAdhanButton';button.className='btn';button.style.cssText='display:block;width:100%;margin-top:8px';
 const status=document.createElement('div');status.className='meta';status.setAttribute('role','status');
 wrap.append(label,select,button,status);const desc=test.nextElementSibling;(desc?.classList.contains('meta')?desc:test).after(wrap);
 const words={ur:['اذان کی رفتار','آہستہ','اصل رفتار','تیز','اذان آف لائن محفوظ کریں','اذان محفوظ ہے','اذان محفوظ نہیں ہو سکی','محفوظ ہو رہی ہے…'],en:['Adhan speed','Slow','Normal','Fast','Save Adhan offline','Adhan saved offline','Could not save Adhan','Saving…'],nl:['Adhansnelheid','Langzaam','Normaal','Snel','Adhan offline opslaan','Adhan offline opgeslagen','Opslaan mislukt','Opslaan…']};
 let state=0; const localFile=location.protocol==='file:'; const localMessage={ur:'اذان مقامی فولڈر میں موجود ہے؛ آف لائن سننے کے لیے Listen دبائیں۔',en:'Local audio file: keep the MP3 beside index.html and use Listen to Adhan offline.',nl:'Lokaal audiobestand: bewaar de MP3 naast index.html en luister offline.'};function w(){let l=lang?.value;if(l==='auto')l=navigator.language.slice(0,2);return words[l]||words.ur;}
 function render(){const a=w();label.textContent=a[0]+' ';select.replaceChildren();[0.95,1,1.05].forEach((n,i)=>select.add(new Option(a[i+1]+' ('+n.toFixed(2)+'x)',String(n))));select.value=String(window.iqra92AdhanSpeed());button.textContent=a[4];status.textContent=localFile?(localMessage[lang?.value]||localMessage.en):(state?a[state]:''); if(localFile)button.disabled=true;}
 select.onchange=()=>{const n=Number(select.value);localStorage.setItem(key,String(n));if(window.iqra92CurrentAdhan)window.iqra92CurrentAdhan.playbackRate=n;};
 async function refresh(){try{if(await (await caches.open(cacheName)).match(url)){state=5;render();}}catch{}}
 button.onclick=async()=>{button.disabled=true;state=7;render();try{const r=await fetch(url,{cache:'reload'});if(!r.ok||r.status!==200)throw Error('audio');await (await caches.open(cacheName)).put(url,r);state=5;}catch{state=6;}finally{button.disabled=false;render();}};
 lang?.addEventListener('change',render);render();if(!localFile)refresh();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
