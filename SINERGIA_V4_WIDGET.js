/* Adaptador opcional a la aplicación existente.
 * Sólo abre la herramienta en el MISMO origen e informa de las mediciones revisadas.
 * No escribe en currentPatient ni en DB: el host debe mostrar revisión y aprobación.
 */
(function(){'use strict';
 let container=null,callback=null,nonce=null,iframeReady=false,sendQueue=[];
 // (REV02 P1.03) Envío INTERNO host→iframe (cuadro + detección) sin descargas. Se postea con '*'
 // porque el iframe sandboxeado tiene origen opaco; es NUESTRO iframe (src propio, sin navegación
 // permitida fuera) y el contenido viaja solo hacia él, con el nonce de la apertura adjunto.
 function _post(msg){try{const f=container?.querySelector('iframe');if(f&&f.contentWindow)f.contentWindow.postMessage(msg,'*');}catch(_e){}}
 function send(msg){ if(!container||!nonce) return false; const m=Object.assign({},msg,{nonce}); if(iframeReady)_post(m); else sendQueue.push(m); return true; }
 function open(url='/biomecanica-v4/index.html',aperturaNonce=null){
   if(container){container.remove();container=null;}
   // REV01 P0.03: nonce de sesión — solo los mensajes del iframe que ESTE host abrió (y con ESTE nonce) se aceptan.
   // REV02 P0.01: si el host pasa el nonce de SU apertura (BIO_v4Abrir), se usa ESE, de modo que cada
   // medición recibida queda atada a la apertura (y al paciente) que la originó.
   nonce=aperturaNonce||((typeof crypto!=='undefined'&&crypto.randomUUID)?crypto.randomUUID():(Date.now().toString(36)+Math.random().toString(36).slice(2)));
   url=url+(url.indexOf('?')>=0?'&':'?')+'v4nonce='+encodeURIComponent(nonce);
   container=document.createElement('div');container.id='sinergia-v4-host';
   container.style.cssText='position:fixed;inset:0;z-index:100000;background:#f3f6f8;display:flex;flex-direction:column';
   const bar=document.createElement('div');bar.style.cssText='display:flex;justify-content:space-between;align-items:center;background:#10283d;color:#fff;padding:8px 15px;font:700 14px sans-serif';
   const label=document.createElement('span');label.textContent='SINERGIA | revisión anatómica V4';
   const close=document.createElement('button');close.textContent='Cerrar';close.style.cssText='padding:8px 13px;background:#c9a34d;border:0;border-radius:6px;color:#142c43;cursor:pointer;font-weight:700';close.onclick=()=>{container?.remove();container=null};
   bar.append(label,close);
   iframeReady=false;sendQueue=[];
   const iframe=document.createElement('iframe');iframe.src=url;iframe.title='Medidor Sinergia V4';iframe.style.cssText='border:0;width:100%;flex:1';
   iframe.onload=()=>{iframeReady=true;sendQueue.splice(0).forEach(_post);};
   // REV02 P0.01: SANDBOX sin allow-same-origin → el iframe corre con origen OPACO y NO puede tocar
   // window.parent (expediente, currentPatient, saveDB). Solo le queda postMessage, que este listener
   // filtra por source + nonce + esquema + tamaño. allow-modals/downloads: avisos y export de escritorio.
   iframe.setAttribute('sandbox','allow-scripts allow-modals allow-downloads');
   iframe.setAttribute('allow','');container.append(bar,iframe);document.body.appendChild(container);
 }
 window.addEventListener('message',e=>{
   // REV02 P0.01: con el sandbox el origen del iframe es OPACO ('null'); la identidad fuerte es
   // e.source === NUESTRO iframe (más nonce+esquema+tamaño abajo). Cualquier otro origen se descarta.
   const _okOrigin=(e.origin==='null' || e.origin===window.location.origin);
   if(!_okOrigin || e.source!==container?.querySelector('iframe')?.contentWindow) return;
   if(e.data?.type!=='SINERGIA_V4_REVIEWED_MEASUREMENT')return;
   // REV01 P0.03: nonce de sesión + tope de tamaño + esquema mínimo. No confiar solo en flags del iframe:
   // el host re-valida DE NUEVO cada registro con _v4ComprobarRegistro al recibir y al guardar.
   if(!nonce || e.data.nonce!==nonce){console.warn('[V4] mensaje descartado: nonce ausente o ajeno');return;}
   const rec=e.data.record;
   if(!rec || typeof rec!=='object' || typeof rec.selection!=='object' || typeof rec.calculation!=='object' || typeof rec.evidence!=='object'){console.warn('[V4] mensaje descartado: esquema inválido');return;}
   try{ if(JSON.stringify(rec).length>3500000){console.warn('[V4] mensaje descartado: excede el tope de tamaño');return;} }catch(_sz){return;}
   // El host puede escuchar y pedir confirmación del terapeuta. NO hay guardado automático.
   // REV02 P0.01: el registro viaja con el nonce verificado, para que el host lo ate a SU apertura.
   try{ rec._v4Nonce=nonce; }catch(_nn){}
   window.dispatchEvent(new CustomEvent('sinergia:medicion-revisada',{detail:rec}));
   if(typeof callback==='function') callback(rec);
 });
 window.SinergiaV4Bridge={open,send,onMeasurement(fn){callback=fn;},close(){container?.remove();container=null;iframeReady=false;sendQueue=[];}};
})();
