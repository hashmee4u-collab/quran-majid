(()=>{
 const lines=[...document.querySelectorAll('.page .line')];
 for(const line of lines){
  const nums=[];
  for(const r of line.querySelectorAll('.end .ruku')){
   const end=r.closest('.end'), mark=r.closest('.mark');
   const n=r.querySelector('svg text,small')?.textContent.trim();
   if(n){nums.push(n);r.setAttribute('aria-label','رکوع '+n);r.setAttribute('role','img');}
   r.classList.add('ruku-above');
   if(mark&&!mark.textContent.trim()&&!mark.children.length)mark.remove();
  }
  if(nums.length){const m=document.createElement('span');m.className='ruku-margin';m.textContent=nums.join(' / ');m.setAttribute('aria-hidden','true');line.append(m);}
 }
 function fit(){for(const l of lines){l.style.fontSize='';const f=parseFloat(getComputedStyle(l).fontSize);const kids=[...l.children].filter(c=>!c.classList.contains('ruku-margin'));if(!kids.length)continue;for(let i=0;i<8;i++){const gap=parseFloat(getComputedStyle(l).gap)||0;const w=kids.reduce((a,c)=>a+c.getBoundingClientRect().width,0)+Math.max(0,kids.length-1)*gap;if(w<=l.clientWidth+.5)break;l.style.fontSize=(parseFloat(getComputedStyle(l).fontSize)*l.clientWidth/w*.985)+'px';}}document.documentElement.dataset.layoutReady='true';}
 document.fonts.ready.then(fit);addEventListener('resize',fit);
})();

;(()=>{const send=()=>parent.postMessage({type:'iqra13-position',file:location.pathname.split('/').pop(),y:scrollY},'*');addEventListener('scroll',send,{passive:true});addEventListener('load',()=>{const m=location.hash.match(/^#iqpos=(\d+)/);if(m)document.fonts.ready.then(()=>{scrollTo(0,Number(m[1]));send()});else send()});})();
