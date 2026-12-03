// Stub de Firebase para la RÉPLICA AISLADA de la app real (demos/flujo-ejercicios/harness).
// Sustituye SOLO los servicios externos (Storage / Auth / Firestore) para poder cargar el
// index.html REAL y ejercitar el flujo de ejercicios sin red ni credenciales. NO reemplaza
// ninguna lógica de la app: _subirVariosEjercicios / _abrirDosisBloque / subirMediaEjercicioAStorage
// y helpers siguen siendo el código real.
//
// Se inyecta ANTES de los scripts del index (page.addInitScript) y los <script src=gstatic> se
// bloquean (page.route abort), así `firebase.initializeApp` / `firebase.storage()` / `firebase.auth()`
// del index usan este stub en vez del SDK real.
//
// La subida de Storage se simula con una UploadTask controlable por window.__STUB.upload:
//   { stepMs, chunks, failPaths:[subcadena...] }  -> failPaths fuerza error en rutas que casen
//     (para probar el reintento individual). Progreso real por bytes (el watchdog real lo ve avanzar).
(function(){
  'use strict';
  var apps = [];

  function makeUploadTask(file, path){
    var cfg = (window.__STUB && window.__STUB.upload) || {};
    var total = (file && file.size) || 1000000;
    var stepMs = cfg.stepMs || 25;
    var chunks = cfg.chunks || 6;
    var fail = Array.isArray(cfg.failPaths) && cfg.failPaths.some(function(fp){ return String(path).indexOf(fp) >= 0; });
    var task = {
      _cancelled: false,
      snapshot: { ref: { getDownloadURL: function(){ return Promise.resolve('https://stub.local/o/' + encodeURIComponent(path) + '?alt=media'); } } },
      cancel: function(){ this._cancelled = true; },
      on: function(_ev, prog, err, done){
        var i = 0, self = this;
        var iv = setInterval(function(){
          if(self._cancelled){ clearInterval(iv); return; }
          i++;
          var sent = Math.min(total, Math.round(total * i / chunks));
          try{ prog && prog({ bytesTransferred: sent, totalBytes: total }); }catch(_){}
          if(i >= chunks){
            clearInterval(iv);
            if(fail){ try{ err && err(new Error('stub-upload-fail')); }catch(_){} }
            else { try{ done && done(); }catch(_){} }
          }
        }, stepMs);
      }
    };
    return task;
  }

  var storage = {
    ref: function(path){
      return {
        _path: path,
        put: function(file){ return makeUploadTask(file, path); },
        getDownloadURL: function(){ return Promise.resolve('https://stub.local/o/' + encodeURIComponent(path) + '?alt=media'); },
        delete: function(){ return Promise.resolve(); }
      };
    }
  };

  var fv = {
    serverTimestamp: function(){ return { __fv: 'ts' }; },
    arrayUnion: function(){ return { __fv: 'au', v: Array.prototype.slice.call(arguments) }; },
    arrayRemove: function(){ return { __fv: 'ar', v: Array.prototype.slice.call(arguments) }; },
    delete: function(){ return { __fv: 'del' }; },
    increment: function(n){ return { __fv: 'inc', n: n }; }
  };

  function docStub(){
    return {
      set: function(){ return Promise.resolve(); },
      update: function(){ return Promise.resolve(); },
      get: function(){ return Promise.resolve({ exists: false, data: function(){ return {}; } }); },
      collection: function(){ return colStub(); }
    };
  }
  function colStub(){
    return {
      doc: function(){ return docStub(); },
      where: function(){ return colStub(); },
      orderBy: function(){ return colStub(); },
      limit: function(){ return colStub(); },
      get: function(){ return Promise.resolve({ docs: [], empty: true, forEach: function(){} }); }
    };
  }
  function firestore(){ return { collection: function(){ return colStub(); }, doc: function(){ return docStub(); }, runTransaction: function(fn){ return Promise.resolve().then(function(){ return fn({ get:function(){return Promise.resolve({exists:false,data:function(){return {};}});}, set:function(){}, update:function(){} }); }); } }; }
  firestore.FieldValue = fv;
  firestore.FieldPath = { documentId: function(){ return '__name__'; } };

  function authInstance(){
    return {
      currentUser: null,
      onAuthStateChanged: function(){ return function(){}; },
      setPersistence: function(){ return Promise.resolve(); },
      useDeviceLanguage: function(){},
      signInWithEmailAndPassword: function(){ return Promise.resolve({ user: null }); },
      signOut: function(){ return Promise.resolve(); }
    };
  }
  function auth(){ return authInstance(); }
  auth.Auth = { Persistence: { LOCAL: 'local', NONE: 'none', SESSION: 'session' } };

  var firebase = {
    apps: apps,
    initializeApp: function(cfg, name){
      var a = { name: name || '[DEFAULT]', options: cfg || {}, firestore: firestore, auth: auth, storage: function(){ return storage; } };
      apps.push(a); return a;
    },
    app: function(name){ return apps.find(function(a){ return a.name === (name || '[DEFAULT]'); }) || apps[0]; },
    storage: function(){ return storage; },
    auth: auth,
    firestore: firestore
  };

  window.firebase = firebase;
  // Marca para que el harness/boot sepa que el stub está activo.
  window.__FB_STUB__ = true;
})();
