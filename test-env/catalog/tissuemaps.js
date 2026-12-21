/* ===== MAPAS DE TEJIDO (Nuevo paciente V2 — catálogo clínico por región/tejido, issue #736) =====
   _VCAP_FIND: hallazgos de PALPACIÓN/exploración ofrecidos según el TEJIDO de la estructura.
   Regla clínica dura: un MÚSCULO nunca ofrece derrame/bloqueo (eso es de articulación por método);
   ligamento no ofrece laxitud (eso es prueba de estrés); profundos (fibrocartílago/cartílago) NO se
   palpan → no tienen lista (se registran por prueba/informe). Cada tejido incluye un negativo explícito. */
var _VCAP_FIND={
  musculo:['Dolor a la palpación','Aumento de tensión','Banda tensa','Espasmo palpable','Dolor referido provocado','Sin dolor a la palpación','Otro'],
  tendon:['Dolor localizado','Engrosamiento palpable','Tumefacción localizada','Crepitación con el movimiento','Sin dolor localizado','Otro'],
  miotendinoso:['Dolor en la unión miotendinosa','Engrosamiento','Sin dolor','Otro'],
  vaina:['Dolor localizado','Engrosamiento de la vaina','Crepitación / resalte','Sin dolor','Otro'],
  ligamento:['Dolor localizado','Tumefacción / equimosis periligamentaria','Sin dolor localizado','Otro'],
  articulacion:['Dolor localizado','Calor','Tumefacción','Crepitación con el movimiento','Sin dolor','Otro'],
  capsula:['Dolor localizado','Limitación capsular','Otro'],
  hueso:['Dolor focal','Prominencia / deformidad observada','Sin dolor focal','Otro'],
  bursa:['Dolor localizado','Tumefacción superficial','Calor','Sin dolor','Otro'],
  fascia:['Dolor localizado','Tensión / engrosamiento palpable','Sin dolor','Otro'],
  nervio:['Dolor local','Síntomas reproducidos (parestesia / irradiación)','Signo de Tinel local','Sin síntomas reproducidos','Otro'],
  neurovascular:['Pulso presente','Pulso disminuido','Pulso ausente','Llenado capilar normal','Llenado capilar retardado','Otro'],
  cutaneo:['Dolor','Adherencia / movilidad reducida','Engrosamiento / induración','Hipersensibilidad','Eritema','Secreción','Dehiscencia','Calor','Sin alteración','Otro']
  /* fibrocartilago y cartilago: SIN lista → profundos, no se registran como palpados (van en prof→prueba/informe) */
};
/* _VCAP_TEJ: metadatos por tejido (etiqueta, grupo colapsable, profundo). */
var _VCAP_TEJ={
  musculo:{lbl:'Músculo',g:'musculo',deep:false},
  tendon:{lbl:'Tendón',g:'tendon',deep:false},
  miotendinoso:{lbl:'Unión miotendinosa',g:'tendon',deep:false},
  vaina:{lbl:'Vaina tendinosa',g:'tendon',deep:false},
  ligamento:{lbl:'Ligamento',g:'ligamento',deep:false},
  articulacion:{lbl:'Articulación',g:'hueso_art',deep:false},
  hueso:{lbl:'Hueso / referencia ósea',g:'hueso_art',deep:false},
  capsula:{lbl:'Cápsula',g:'otras',deep:true},
  bursa:{lbl:'Bursa',g:'otras',deep:false},
  fascia:{lbl:'Fascia',g:'otras',deep:false},
  nervio:{lbl:'Nervio',g:'nervio',deep:false},
  neurovascular:{lbl:'Neurovascular',g:'nervio',deep:false},
  cutaneo:{lbl:'Piel / cicatriz',g:'piel',deep:false},
  fibrocartilago:{lbl:'Fibrocartílago (menisco/labrum/TFCC)',g:'profunda',deep:true},
  cartilago:{lbl:'Cartílago',g:'profunda',deep:true}
};
/* grupos colapsables (orden + etiqueta) para "Más estructuras" */
var _VCAP_GRUPOS=[['musculo','Músculos'],['tendon','Tendones y vainas'],['ligamento','Ligamentos'],['hueso_art','Hueso y articulación'],['nervio','Nervio / neurovascular'],['otras','Otras (bursa, fascia, cápsula)'],['piel','Piel / cicatriz']];
/* selector de dedo (regiones con dedos) */
var _VCAP_DEDOS_MANO=['Pulgar','Índice','Medio','Anular','Meñique'];
var _VCAP_DEDOS_PIE=['1.er dedo (hallux)','2.º dedo','3.er dedo','4.º dedo','5.º dedo'];
/* reproducción (4 opciones, SIN default afirmativo) */
var _VCAP_REPROD=['Reproduce su dolor habitual','Reproduce un dolor diferente','No reproduce dolor','No evaluada'];
