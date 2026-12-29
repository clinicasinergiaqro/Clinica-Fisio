/* PREVIEW REV01 — SERVICIOS SIMULADOS (rotulados). Entorno de prueba AISLADO:
 * NO hay Firebase productivo, NO hay Sheets, NO hay datos de pacientes reales.
 * Todo lo que "sube" vive en la memoria de esta pestaña (URLs blob: locales). */
(function(){
  'use strict';
  window.__SIM = {
    storageFalla:false, offline:false, lento:false,
    saves:0, puts:0, log:[],
    nota:function(t){ this.log.unshift(new Date().toLocaleTimeString()+' · '+t); if(this.log.length>40) this.log.pop();
      var el=document.getElementById('sim-log'); if(el) el.innerHTML=this.log.map(function(l){return '<div>'+l+'</div>';}).join(''); }
  };

  // El sandbox del artifact IGNORA confirm()/alert() nativos → shim ROTULADO: la respuesta la decide
  // el toggle "Confirmaciones" del preview (por defecto Aceptar) y cada pregunta queda en la bitácora.
  window.__SIM.confirmAceptar=true;
  window.confirm=function(msg){ var r=!!window.__SIM.confirmAceptar;
    window.__SIM.nota('❓ CONFIRM (simulado): "'+String(msg).slice(0,120)+'…" → '+(r?'ACEPTAR':'CANCELAR')); return r; };
  window.alert=function(msg){ window.__SIM.nota('⚠️ ALERT (simulado): '+String(msg).slice(0,140)); if(window.showToast) showToast(String(msg),'warning'); };

  // Toasts visibles (el módulo usa showToast si existe).
  window.showToast=function(msg,tipo){
    var box=document.getElementById('toasts'); if(!box){ console.log('[toast]',msg); return; }
    var d=document.createElement('div'); d.className='toast '+(tipo||''); d.textContent=msg;
    box.appendChild(d); setTimeout(function(){ d.remove(); }, 6500);
    window.__SIM.nota('🔔 '+String(msg).slice(0,110));
  };

  // saveDB SIMULADO: cuenta escrituras, respeta los toggles de fallo. NUNCA toca una base real.
  window.saveDB=async function(tipo,arr,opts){
    await new Promise(function(r){ setTimeout(r, window.__SIM.lento?1200:60); });
    if(window.__SIM.offline){ window.__SIM.nota('📴 saveDB SIMULADO: sin conexión → pendiente'); return {pendiente:true}; }
    window.__SIM.saves++; window.__SIM.nota('💾 saveDB SIMULADO ok (#'+window.__SIM.saves+') → memoria local de la pestaña');
    try{ localStorage.setItem('__preview_fixture__', JSON.stringify(window.__FIX.pacientes)); }catch(e){}
    return {ok:true,guardados:(arr&&arr.length)||1};
  };

  // Storage SIMULADO: genera URLs blob: locales (abribles en esta pestaña); falla con el toggle.
  window.fbStorage={
    ref:function(path){
      return { put:function(blob){
        var cbs={};
        var task={ on:function(ev,prog,err,done){ cbs={prog:prog,err:err,done:done};
          setTimeout(function(){
            if(window.__SIM.storageFalla){ window.__SIM.nota('⛔ Storage SIMULADO: fallo forzado ('+path.split('/').pop()+')'); cbs.err&&cbs.err(new Error('Storage caído (SIMULADO)')); return; }
            if(cbs.prog) try{ cbs.prog({bytesTransferred:blob.size||1,totalBytes:blob.size||1}); }catch(e){}
            window.__SIM.puts++;
            task.snapshot={ ref:{ getDownloadURL:function(){ return Promise.resolve(URL.createObjectURL(blob)); } } };
            window.__SIM.nota('☁️ Storage SIMULADO: subido '+path.split('/').pop()+' ('+Math.round((blob.size||0)/1024)+' KB)');
            cbs.done&&cbs.done();
          }, window.__SIM.lento?2500:250);
        } };
        return task;
      } };
    }
  };

  // IndexedDB SIMULADO (preservación durable de evidencia P0.02) — mapa en memoria, rotulado.
  window.__IDB={};
  window.idbSet=async function(k,v){ if(v===''){ delete window.__IDB[k]; } else { window.__IDB[k]=v; } return true; };
  window.idbGet=async function(k){ return window.__IDB[k]; };
  window.idbGetAllKeys=async function(){ return Object.keys(window.__IDB||{}); };   // REV06: para BIO_inventarioHuerfanos

  // Sync a Firestore SIMULADO: marca las sesiones 'sincronizada' salvo con el toggle offline.
  window._syncBiomecanicaFS=async function(p){
    if(window.__SIM.offline){ window.__SIM.nota('📴 sync SIMULADO: sin conexión (las sesiones quedan _estadoSync=local)'); return; }
    (p.biomecanica||[]).forEach(function(s){ if(s&&!s.eliminado&&s._estadoSync!=='sincronizada'){ s._estadoSync='sincronizada'; s._estadoSyncFecha=new Date().toISOString(); } });
    window.__SIM.nota('🔁 sync SIMULADO: sesiones de '+(p.name||p.id)+' marcadas sincronizadas (memoria)');
  };
  window._borradorBiomecanicaServidor=function(){ window.__SIM.nota('🧾 rastro de respaldo SIMULADO (no sale de la pestaña)'); };

  // renderExpediente del app → repintar la pestaña del preview.
  window.renderExpediente=function(){ if(window.__PREVIEW && window.__PREVIEW.pintarPestana) window.__PREVIEW.pintarPestana(); };
  window.currentUser={ name:'FISIO DEMO' };
  window.fbAuth={currentUser:{uid:'UID_DEMO_PRIVADO'}}; // únicamente preview ficticio, sin Firebase real
})();
