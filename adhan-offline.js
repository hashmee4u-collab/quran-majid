// Iqra92: one-time offline download for the Makkah Adhan.
(function(){
  'use strict';
  const ADHAN_URL='https://www.muwatta.com/da/audio/adhan_makkah.mp3';
  const CACHE_NAME='iqra92-adhan-audio-v1';
  function init(){
    const test=document.getElementById('testAdhanButton');
    const section=test&&test.closest('.settingsGroup');
    if(!section||section.querySelector('#downloadAdhanButton'))return;
    const button=document.createElement('button');
    button.type='button';
    button.id='downloadAdhanButton';
    button.className='btn';
    button.style.cssText='display:block;width:100%;margin-top:8px';
    const status=document.createElement('div');
    status.id='adhanOfflineStatus';
    status.className='meta';
    status.style.cssText='margin-top:6px;text-align:center';
    test.insertAdjacentElement('afterend',button);
    button.insertAdjacentElement('afterend',status);
    const language=document.getElementById('iqra92LanguageSelect');
    function labels(){
      const en=language&&language.value==='en';
      const description=test.nextElementSibling;
      if(description&&description.classList.contains('meta'))description.textContent=en?'Adhan audio: Makkah recording — save once, then listen offline.':'اذان کی آڈیو: مکہ مکرمہ کی ریکارڈنگ — ایک بار محفوظ کریں، پھر آف لائن سنیں۔';
      button.textContent=en?'⬇ Save Adhan for offline use':'⬇ اذان آف لائن محفوظ کریں';
      status.textContent=en?'Press the button to save Adhan for offline use.':'آف لائن محفوظ کرنے کے لیے بٹن دبائیں۔';
    }
    async function refresh(){
      try{
        const cache=await caches.open(CACHE_NAME);
        const saved=await cache.match(ADHAN_URL);
        if(saved)status.textContent=(language&&language.value==='en')?'✓ Makkah Adhan is saved on this phone.':'✓ مکہ مکرمہ کی اذان اس فون میں محفوظ ہے۔';
      }catch(e){}
    }
    button.addEventListener('click',async()=>{
      if(button.disabled)return;
      button.disabled=true;
      const en=language&&language.value==='en';
      button.textContent=en?'Downloading Adhan…':'اذان ڈاؤن لوڈ ہو رہی ہے…';
      status.textContent=en?'Downloading the Makkah Adhan. Please wait.':'مکہ مکرمہ کی اذان محفوظ کی جا رہی ہے؛ براہِ کرم انتظار کریں۔';
      try{
        if(!window.isSecureContext||!('caches' in window))throw new Error(en?'Open the app over HTTPS to save audio offline.':'آف لائن محفوظ کرنے کے لیے ایپ HTTPS پر کھولیں۔');
        const response=await fetch(ADHAN_URL,{mode:'no-cors',cache:'reload',credentials:'omit'});
        if(response.type!=='opaque'&&!response.ok)throw new Error(en?'The audio server did not provide the file.':'آڈیو سرور سے فائل حاصل نہیں ہو سکی۔');
        const cache=await caches.open(CACHE_NAME);
        await cache.put(ADHAN_URL,response.clone());
        if(!await cache.match(ADHAN_URL))throw new Error(en?'Could not verify the saved audio.':'آڈیو محفوظ ہونے کی تصدیق نہیں ہو سکی۔');
        status.textContent=en?'✓ Makkah Adhan saved on this phone. Reopen the app once, then it can play without internet.':'✓ مکہ مکرمہ کی اذان اس فون میں محفوظ ہو گئی۔ ایپ ایک بار دوبارہ کھولیں؛ پھر انٹرنیٹ کے بغیر بھی چلے گی۔';
      }catch(e){
        status.textContent=e&&e.message?e.message:(en?'Adhan could not be saved. Check your internet connection.':'اذان محفوظ نہیں ہو سکی؛ انٹرنیٹ کنکشن چیک کریں۔');
      }finally{
        button.disabled=false;
        labels();
        refresh();
      }
    });
    if(language)language.addEventListener('change',labels);
    labels();
    refresh();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});
  else init();
})();