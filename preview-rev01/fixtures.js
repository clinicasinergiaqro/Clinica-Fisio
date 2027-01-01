/* PREVIEW REV01 — PACIENTES 100% FICTICIOS (orden §6: A activo · B migrado · C para pruebas de
 * cambio de paciente). Sin PHI: nombres y datos inventados; las "imágenes" son canvas sintéticos. */
(function(){
  'use strict';
  function medida(o){ var base={ key:'cod_flex',grupo:'Codo',mov:'Flexión',lado:'der',grado:110,ref:145,lim:130,
    defic:false,hiperext:false,normTxt:'0–145°',estadoAnatomico:'validada-auto',
    traza:{ algoVersion:'preview', fuente:'foto', protocolo:null, extremoRango:'confirmado', cuadro:'pico' } };
    var m=JSON.parse(JSON.stringify(base)); Object.keys(o||{}).forEach(function(k){ m[k]=o[k]; });
    if(o&&o.traza){ m.traza=Object.assign(JSON.parse(JSON.stringify(base.traza)), o.traza); }
    return m; }
  function sesion(id,fecha,medidas,extra){ return Object.assign({ id:id, tipo:'goniometria', fuente:'foto',
    fecha:fecha, horaCreacion:'10:0'+(id.length%10), fechaHoraISO:'2026-'+fecha.split('/')[1]+'-'+fecha.split('/')[0]+'T10:00:00.000Z',
    terapeuta:'FISIO DEMO', convencion:'clinica', plano:'sagital', medidas:medidas,
    demo:true, demoOrigen:'Fixture ficticio del preview (datos inventados, sin paciente real)',   // F4.2.2 §2: marca persistente
    hallazgos:[], cita:'', calidad:{nMedidas:medidas.length,algoVersion:'preview'}, imagenes:[], video:null,
    reportePdf:null, eliminado:false, _estadoSync:'sincronizada' }, extra||{}); }

  function construir(){
    var A={ id:'pFICTICIO_A', name:'Ficticia Activa Demo', age:34, terapeuta:'FISIO DEMO',
      valoracion:{ rom:'Nota manual del fisioterapeuta: flexión dolorosa al final del arco (TEXTO FICTICIO).\nGoniometría cámara 2D (01/12/2026, cribado ±5–10°, no validado contra goniómetro físico): codo flexión derecha 100°; rodilla flexión derecha 95°.\nGoniometría revisada V4 [mun_flex:der] (05/12/2026, puntos colocados por el fisioterapeuta): Muñeca Flexión derecha: 40°.' },
      biomecanica:[
        sesion('bm_A_1','01/12/2026',[ medida({grado:100}), medida({key:'rod_flex',grupo:'Rodilla',mov:'Flexión',grado:95,ref:135,lim:120,normTxt:'0–135°',traza:{tipoRom:'activo'}}) ]),
        sesion('bm_A_2','12/12/2026',[ medida({grado:112,traza:{tipoRom:'activo'}}) ]),
        // Sesión LEGADA sin metadatos (comparador → "comparabilidad no determinada"):
        (function(){ var s=sesion('bm_A_leg','20/11/2026',[ (function(){ var m=medida({grado:92}); delete m.traza; return m; })() ]); s.calidad={nMedidas:1}; return s; })(),
        // Sesión con evidencia PENDIENTE de subir (P0.02 — para probar ☁️ Subir ahora):
        (function(){ var s=sesion('bm_A_pend','27/12/2026',[ medida({grado:118,traza:{tipoRom:'pasivo',cuadro:'actual'}}) ],{ evidenciaEstado:'pendiente-subida' });
          s.imagenes=[{ key:'cod_flex_der', grupo:'Codo', mov:'Flexión', lado:'der', grado:118, etq:'Codo Flexión (Der)', mime:'image/jpeg', estado:'pendiente-subida', idbKey:'__bio_ev_seed_1' }];
          s._estadoSync='local'; return s; })()
      ] };
    var B={ id:'mig_pac_FICTICIO_B', name:'Ficticio Migrado Demo', age:52, terapeuta:'FISIO DEMO',
      creadoPor:'MIGRACION',
      valoracion:{ rom:'' },
      biomecanica:[ sesion('bm_B_1','10/12/2026',[ medida({key:'rod_flex',grupo:'Rodilla',mov:'Flexión',grado:88,ref:135,lim:120,normTxt:'0–135°',lado:'izq',traza:{tipoRom:'pasivo'}}) ]) ] };
    var C={ id:'pFICTICIO_C', name:'Ficticio Tercero (cambio de paciente)', age:27, terapeuta:'FISIO DEMO',
      valoracion:{ rom:'' }, biomecanica:[] };
    return { A:A, B:B, C:C };
  }
  window.__FIX={ construir:construir, pacientes:null,
    reset:function(){ this.pacientes=construir();
      // evidencia pendiente sembrada: su copia local vive en el IDB simulado
      var cv=document.createElement('canvas'); cv.width=320; cv.height=240; var c=cv.getContext('2d');
      c.fillStyle='#10283D'; c.fillRect(0,0,320,240); c.fillStyle='#E7BB57'; c.font='16px sans-serif';
      c.fillText('EVIDENCIA SINTÉTICA · SIN PHI',20,120); c.fillText('Codo Flexión 118°',20,150);
      window.__IDB['__bio_ev_seed_1']=cv.toDataURL('image/jpeg',0.85);
      try{ localStorage.removeItem('__preview_fixture__'); }catch(e){}
      window.__SIM.nota('🔄 Datos de prueba REINICIADOS (3 pacientes ficticios)');
      return this.pacientes; }
  };
})();
