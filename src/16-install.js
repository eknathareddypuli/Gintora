/* ===== 16-install.js : offline pack and install. Only the web version (with a manifest) installs; the preview inside Claude does not. ===== */
let deferredInstall=null,SW_STATE='none',SW_REG=null;
const IS_PWA=!!document.querySelector('link[rel=manifest]');
const isStandalone=()=>{try{return matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;}catch(e){return false;}};
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredInstall=e;if(screen==='parent')render();});
window.addEventListener('appinstalled',()=>{deferredInstall=null;if(screen==='parent')render();});
if(IS_PWA&&'serviceWorker' in navigator&&/^https?:$/.test(location.protocol)){
 try{navigator.serviceWorker.register('sw.js').then(r=>{
  SW_REG=r;SW_STATE=navigator.serviceWorker.controller?'ready':'caching';
  r.addEventListener('updatefound',()=>{const w=r.installing;if(w)w.addEventListener('statechange',()=>{if(w.state==='installed'){SW_STATE=navigator.serviceWorker.controller?'update':'ready';if(screen==='parent')render();}});});
  navigator.serviceWorker.ready.then(()=>{if(SW_STATE==='caching'){SW_STATE='ready';if(screen==='parent')render();}});
 }).catch(()=>{SW_STATE='failed';});}catch(e){SW_STATE='failed';}
}
function doInstall(){if(!deferredInstall)return;deferredInstall.prompt();deferredInstall.userChoice.then(()=>{deferredInstall=null;render();}).catch(()=>{});}
function swUpdate(){try{if(SW_REG&&SW_REG.waiting){navigator.serviceWorker.addEventListener('controllerchange',()=>location.reload());SW_REG.waiting.postMessage('skip');return;}}catch(e){}location.reload();}
function installCard(){
 const ua=navigator.userAgent||'',ios=/iPad|iPhone|iPod/.test(ua)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
 let st,how='';
 if(!IS_PWA){st='📱 This is the preview inside Claude. To use Gintora offline, open the Gintora web page on your device and install it from there.';}
 else if(isStandalone()){st='✅ Installed on this device. It works with no internet.';}
 else{
  st=SW_STATE==='ready'||SW_STATE==='update'?'✅ Saved for offline use on this device.':SW_STATE==='caching'?'⏳ Saving for offline use…':SW_STATE==='failed'?'⚠️ Offline saving is not available in this browser.':'⏳ Preparing offline copy…';
  how=deferredInstall?'<button class="btn primary" data-act="doInstall">📲 Install Gintora</button>':
   ios?'<p class="small">On iPhone or iPad: tap the Share button, then <b>Add to Home Screen</b>.</p>':'<p class="small">In Chrome or Edge: open the menu (⋮), then <b>Install app</b> or <b>Add to Home screen</b>.</p>';
 }
 return `<div class="lbl">Offline and install</div><div class="card instc"><p>${st}</p>${how}${SW_STATE==='update'?'<button class="btn" data-act="swUpdate">🔄 Update ready: restart Gintora</button>':''}
 <p class="small">Gintora saves only its own files on this device. Nothing is sent anywhere. Your child's progress stays here too.</p></div>`;
}
