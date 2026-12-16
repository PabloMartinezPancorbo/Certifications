/* Install via the browser's native UI, with an explicit fallback. */
(()=>{
 'use strict';
 let promptEvent=null,installed=false,busy=false;
 const mode=window.matchMedia?.('(display-mode: standalone)');
 const isInstalled=()=>installed||!!mode?.matches||navigator.standalone===true;
 const button=document.getElementById('install-app');
 const dialog=document.getElementById('install-help');
 const status=document.getElementById('offline-status');
 if(!button)return;
 function refresh(){button.hidden=isInstalled();button.disabled=busy;button.setAttribute('aria-label',promptEvent?'Install CSA Study app':'Install app or view installation instructions')}
 window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();promptEvent=e;refresh()});
 window.addEventListener('appinstalled',()=>{installed=true;promptEvent=null;if(dialog?.open)dialog.close();refresh()});
 mode?.addEventListener?.('change',refresh);
 button.addEventListener('click',async()=>{
  if(busy||isInstalled())return;
  if(!promptEvent){if(dialog?.showModal)dialog.showModal();else alert('Open the browser menu and choose Install app or Add to Home screen. On iPhone, use Safari > Share > Add to Home Screen.');return}
  const event=promptEvent;promptEvent=null;busy=true;refresh();
  try{await event.prompt();await event.userChoice}catch{if(dialog?.showModal)dialog.showModal()}
  finally{busy=false;refresh()}
 });
 const close=document.getElementById('close-install-help');close?.addEventListener('click',()=>dialog.close());
 refresh();
 const setStatus=text=>{if(status)status.textContent=text};
 if('serviceWorker' in navigator&&window.isSecureContext){
  setStatus('Preparing offline study…');
  navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'}).then(()=>navigator.serviceWorker.ready).then(()=>{setStatus('Core study materials available offline')}).catch(()=>setStatus('Offline preparation unavailable; study online'));
 }else setStatus('Study online');
})();
