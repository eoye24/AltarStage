'use strict';
(() => {
  if (location.protocol !== 'https:' || location.hostname === '127.0.0.1') return;
  // Register even before the user has paired a database.
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js', {updateViaCache:'none'}).then(r=>r.update()).catch(console.warn);
  if (new URLSearchParams(location.search).get('mode') === 'display') return;
  const standalone=()=>matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  if (standalone()) return;
  const box=document.createElement('aside');
  box.style.cssText='max-width:680px;margin:12px auto;padding:12px 16px;color:#e8f4ec;background:#19221e;border:1px solid #40554a;border-radius:12px';
  const button=document.createElement('button');button.textContent='How to install AltarStage';
  const help=document.createElement('p');help.hidden=true;
  help.textContent='On iPhone or iPad, open in Safari and choose Share → Add to Home Screen. In Chrome or Edge, open the browser menu and look for Install app or Add to Home Screen. Installation availability depends on your browser. The remote also works here without installation.';
  box.append(button,help);document.body.prepend(box);
  let prompt=null;
  window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();prompt=e;button.textContent='Install AltarStage';});
  button.onclick=async()=>{if(!prompt){help.hidden=!help.hidden;return}const event=prompt;prompt=null;try{await event.prompt();await event.userChoice;}catch{help.hidden=false}button.textContent='How to install AltarStage';};
  window.addEventListener('appinstalled',()=>{prompt=null;box.remove();});
})();
