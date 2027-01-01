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
    // F4.2.2 §2: toda sesión biomecánica guardada en el PREVIEW queda marcada demo:true de forma PERSISTENTE
    // (sobrevive recargas y viaja en el export JSON); nunca se deduce por nombre.
    try{ (arr||[]).forEach(function(p){ (p&&p.biomecanica||[]).forEach(function(s){ if(s&&s.demo!==true){ s.demo=true; if(!s.demoOrigen) s.demoOrigen='Sesión creada en el preview de pruebas (servicios simulados, sin paciente real)'; } }); }); }catch(e){}
    try{ localStorage.setItem('__preview_fixture__', JSON.stringify(window.__FIX.pacientes)); }catch(e){}
    return {ok:true,guardados:(arr&&arr.length)||1};
  };

  // Storage SIMULADO: genera URLs blob: locales (abribles en esta pestaña); falla con el toggle.
  window.fbStorage={
    ref:function(path){
      // F4.2.1 §6: la referencia también expone getDownloadURL() (como Firebase real; lo usan BIO_pdf/BIO_pdfResumen)
      var refObj={ _url:null, getDownloadURL:function(){ var self=this; return new Promise(function(res,rej){ var n=0; (function w(){ if(self._url) return res(self._url); if(++n>200) return rej(new Error('sin subida previa (SIMULADO)')); setTimeout(w,50); })(); }) } };
      refObj.put=function(blob){
        // Tarea de subida SIMULADA: thenable (await task, como la UploadTask real) + .on('state_changed', prog, err, done).
        var cbs={}, done=false, fallo=null, waiters=[];
        var task={ on:function(ev,prog,err,ok){ cbs={prog:prog,err:err,done:ok}; if(done){ (fallo?(err&&err(fallo)):(ok&&ok())); } },
                   then:function(res,rej){ return new Promise(function(r2,j2){ waiters.push({res:function(v){ try{ r2(res?res(v):v); }catch(e){ j2(e); } }, rej:function(e){ if(rej){ try{ r2(rej(e)); }catch(e2){ j2(e2); } } else j2(e); }}); if(done){ fallo?waiters.pop().rej(fallo):waiters.pop().res(task.snapshot); } }); } };
        setTimeout(function(){
          done=true;
          if(window.__SIM.storageFalla){ fallo=new Error('Storage caído (SIMULADO)'); window.__SIM.nota('⛔ Storage SIMULADO: fallo forzado ('+path.split('/').pop()+')'); cbs.err&&cbs.err(fallo); waiters.forEach(function(w){ w.rej(fallo); }); return; }
          if(cbs.prog) try{ cbs.prog({bytesTransferred:blob.size||1,totalBytes:blob.size||1}); }catch(e){}
          window.__SIM.puts++;
          refObj._url=URL.createObjectURL(blob);
          task.snapshot={ ref:{ getDownloadURL:function(){ return Promise.resolve(refObj._url); } } };
          window.__SIM.nota('☁️ Storage SIMULADO: subido '+path.split('/').pop()+' ('+Math.round((blob.size||0)/1024)+' KB)');
          cbs.done&&cbs.done(); waiters.forEach(function(w){ w.res(task.snapshot); });
        }, window.__SIM.lento?2500:250);
        return task;
      }; return refObj;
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
