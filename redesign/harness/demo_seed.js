/* ============================================================================
   DEMO SEED — datos SINTÉTICOS (sin PHI) para la réplica/capturas.
   Define window.__demoBoot(). Llama entrarComo() como supervisor y siembra
   patientsDB con pacientes ficticios ricos (todos los campos del expediente).
   Pacientes/datos 100% inventados. Ningún correo/teléfono/nombre real.
   ============================================================================ */
(function(){
  // Placeholder de imagen (SVG navy/gold) como data URI — evita red/Storage.
  function ph(txt, c1, c2){
    c1=c1||'#1B3A6B'; c2=c2||'#C9A84C';
    var svg='<svg xmlns="http://www.w3.org/2000/svg" width="480" height="360">'
      +'<rect width="480" height="360" fill="'+c1+'"/>'
      +'<rect x="12" y="12" width="456" height="336" fill="none" stroke="'+c2+'" stroke-width="3"/>'
      +'<text x="240" y="190" fill="'+c2+'" font-family="Arial" font-size="26" font-weight="700" text-anchor="middle">'+txt+'</text>'
      +'<text x="240" y="225" fill="#fff" font-family="Arial" font-size="13" text-anchor="middle">muestra sintética · sin datos reales</text></svg>';
    return 'data:image/svg+xml;utf8,'+encodeURIComponent(svg);
  }
  function soap(fecha, ter, evaI, evaF, s, o, a, pl, mods, modalidad){
    return { id:'s_'+Math.random().toString(36).slice(2,9), fecha:fecha, terapeuta:ter,
      atendidoPor:ter, creadoPor:ter, completa:true, revisionPendiente:false,
      modalidad:modalidad||'trauma',
      evaI:evaI, evaF:evaF, eva:evaI,
      s:{ dolor:s, cambios:'Mejoría respecto a la sesión previa', actFisica:'Tolera actividad ligera sin aumento de dolor' },
      o:{ rom:o, fuerza:'Cuádriceps 4/5', hallazgos:o },
      a:{ evolucion:a, respuesta:'Favorable', analisis:a },
      p:{ tratamiento:pl, indicaciones:'Continuar ejercicios en casa', contraindicaciones:'' },
      objetivoSesion:'Progresar carga según tolerancia',
      ejerciciosSesion:[], media:[],
      modalidades:(Array.isArray(mods)?mods:String(mods||'Ejercicio terapéutico, Tecarterapia C').split(/\s*,\s*/).filter(Boolean)) };
  }
  function ej(nombre, dosis, ind){
    return { id:'e_'+Math.random().toString(36).slice(2,9), nombre:nombre, dosis:dosis,
      indicaciones:ind, estado:'activo', paraCasa:true, origen:'manual',
      media:{ url:ph('🏋️ '+nombre,'#122950','#C9A84C'), type:'image/svg+xml' } };
  }
  function est(nombre, tipoClinico, desc){
    return { id:'est_'+Math.random().toString(36).slice(2,9), tipo:'imagen', type:'image/svg+xml',
      tipoClinico:tipoClinico, descripcion:desc, name:nombre, fechaEstudio:'2026-10-02',
      fechaAgregado:'02/10/2026', agregadoPor:'Demo', url:ph('🩻 '+nombre,'#1B3A6B','#9BA3B5'), fbPath:'' };
  }
  function bioGonio(fecha, etq, grado, ref){
    return { id:'b_'+Math.random().toString(36).slice(2,9), tipo:'gonio', fecha:fecha,
      eliminado:false,
      medidas:[{ clave:etq.k, etq:etq.t, grado:grado, ref:ref, fuente:'imagen', lado:'Derecho',
        traza:{ algoVersion:'bio-2d-2026-11-20', aspect:0.5625, fuente:'imagen' } }],
      imagenes:[{ url:ph('📐 '+etq.t+' '+grado+'°','#122950','#C9A84C'), fbPath:'', etq:etq.t, grado:grado }],
      calidad:{ algoVersion:'bio-2d-2026-11-20', captura:null } };
  }
  function bioMarcha(fecha){
    return { id:'b_'+Math.random().toString(36).slice(2,9), tipo:'marcha', fecha:fecha, eliminado:false,
      medidas:[{clave:'cadencia',etq:'Cadencia',grado:108,ref:110,confiable:true},
               {clave:'flex_rodilla',etq:'Flexión rodilla (apoyo)',grado:18,ref:20,confiable:true}],
      video:{ url:'', fbPath:'clinica/sinergia/demo/biomecanica/marcha_demo.webm' },
      calidad:{ algoVersion:'bio-2d-2026-11-20', tiempoDudoso:false } };
  }

  var HOY = (window.todayISO || new Date().toISOString().split('T')[0]);

  function base(id, name, age, sexo, ter, dx, n){
    return {
      id:id, name:name, age:age, sexo:sexo, telefono:'4421234567',
      fechaNacimiento:'15/03/1990', terapeuta:ter, terapeutaSeguimiento:ter,
      date:HOY, fechaCreacion:'2026-09-15', fechaActualizacion:'2026-11-20',
      ultimoUsuario:ter, sesiones:n, dx:dx,
      alergias:'Ninguna referida', consentimientos:[],
      historialCambios:[{fecha:'15/09/2026', usuario:ter, accion:'Creó el expediente'},
                         {fecha:'20/11/2026', usuario:ter, accion:'Actualizó valoración'}],
      fotos:[], docs:[]
    };
  }

  var P = [];

  // 1) Trauma completo — rodilla (agenda hoy, con nota pendiente)
  var p1 = base('p_demo_0001','Juan Pérez Demo',34,'Masculino','ZARA','Tendinopatía rotuliana derecha',12);
  p1.motivo={ padecimiento:'Dolor en cara anterior de rodilla derecha al correr y bajar escaleras, de 3 meses de evolución, que ha ido en aumento con el entrenamiento.', mecanismo:'Sobreuso / repetitivo', zonaPrincipal:'Rodilla', lado:'Derecho', desdeCuando:'3 meses', evolucion:'Progresiva', dxMedico:'Tendinopatía rotuliana (RM: engrosamiento del tendón rotuliano proximal)' };
  p1.motivoHC={ relato:p1.motivo.padecimiento, desdeCuando:'3 meses', irradiacion:'No' };
  p1.valoracion={ eva:'6', rom:'Flexión 125°, extensión 0° (completa)', fuerza:'Cuádriceps 4/5, isquios 5/5', pruebasEspeciales:'Prueba de Clarke +, salto monopodal doloroso', palpacion:'Dolor a la palpación del polo inferior de la rótula', marcha:'Antiálgica leve', inflamacion:'Leve' };
  p1.dxFuncional={ dxClinico:'Tendinopatía rotuliana en fase reactiva, con déficit de fuerza de cuádriceps y control excéntrico.', objetivosCP:'Reducir dolor a EVA ≤3/10 en 4 semanas; tolerar sentadilla a 60°.', objetivosLP:'Retorno a carrera sin dolor en 12 semanas.', pronostico:'Favorable', limitaciones:'Correr, saltar, bajar escaleras' };
  p1.antecedentes={ patologicos:'Sin antecedentes heredofamiliares relevantes', cirugias:'Ninguna', medicamentos:'Ninguno', deportivos:'Corre 30 km/semana' };
  p1.seguridadClinica={ tienePrecaucion:false, implantes:[], implantesDetalle:'', condiciones:[], condicionesObs:'', banderasRojas:[], banderasDetalle:'', contraindicaciones:'' };
  p1.planTto={ protocolo:{ id:'P1', fase:'M1', fechaGuardado:'20/11/2026', guardadoPor:'ZARA' }, enfoqueTerapeutico:'Carga progresiva (HSR) + manejo de síntomas', contraindicaciones:'' };
  p1.soap=[ soap('02/11/2026','ZARA','6','4','Dolor 6/10 al bajar escaleras','ROM flexión 120°; fuerza cuádriceps 4/5','Mejora respecto a sesión previa','Isométricos de cuádriceps + tecar C','Ejercicio terapéutico, Tecarterapia C'),
            soap('09/11/2026','ZARA','5','3','Dolor 5/10 solo al correr','Sentadilla a 60° sin dolor','Buena evolución','Progresar a HSR 70% CVM','Ejercicio terapéutico, Láser') ];
  p1.ejercicios=[ ej('Isométrico de cuádriceps','5×45 s · ~70% CVM · diario','Mantén la contracción 45 s, descansa 2 min, 5 repeticiones. No debe doler más de 3/10.'),
                  ej('Sentadilla a la pared','3×12 · tempo 3-3 · 3×/sem','Baja controlado en 3 s, sube en 3 s. Rodilla alineada con el pie.') ];
  p1.estudiosDocs=[ est('RM rodilla derecha','resonancia','Engrosamiento tendón rotuliano proximal') ];
  p1.biomecanica=[ bioGonio('02/11/2026',{k:'rod_flex',t:'Flexión de rodilla'},100,140), bioGonio('09/11/2026',{k:'rod_flex',t:'Flexión de rodilla'},125,140), bioMarcha('09/11/2026') ];
  // Fuerza estructurada (escala 0–10, 10 = lado sano) — demo de comparativa y evolución
  p1.valoracion.fuerzaEval=[
    {id:'fz_d1', reg:'Rodilla', mus:'Cuádriceps',   lado:'der', valor:5,  ref:'sano', fecha:'02/11/2026'},
    {id:'fz_d2', reg:'Rodilla', mus:'Cuádriceps',   lado:'der', valor:7,  ref:'sano', fecha:'09/11/2026'},
    {id:'fz_d3', reg:'Rodilla', mus:'Cuádriceps',   lado:'izq', valor:10, ref:'sano', fecha:'09/11/2026'},
    {id:'fz_d4', reg:'Rodilla', mus:'Isquiotibiales',lado:'der',valor:9,  ref:'sano', fecha:'09/11/2026'},
    {id:'fz_d5', reg:'Cadera',  mus:'Glúteo medio', lado:'der', valor:6,  ref:'sano', fecha:'09/11/2026'}
  ];
  p1.sugerenciaIA='💡 Sugerencia de anamnesis (por ejes):\n• Mecanismo: [sobreuso en carrera — por confirmar]\n• Comportamiento del dolor: agrava al bajar escaleras y correr; alivia con reposo.\n• Limitación funcional: no puede correr >2 km.\n— Texto original: '+p1.motivo.padecimiento;
  P.push(p1);

  // 2) Trauma hombro — con bandera roja (metal) para mostrar alerta ROJA
  var p2 = base('p_demo_0002','María López Demo',58,'Femenino','DAF','Síndrome de manguito rotador izquierdo',8);
  p2.motivo={ padecimiento:'Dolor en hombro izquierdo al elevar el brazo y al dormir sobre ese lado, desde hace 5 meses.', mecanismo:'Insidioso', zonaPrincipal:'Hombro', lado:'Izquierdo', desdeCuando:'5 meses', evolucion:'Estable', dxMedico:'Tendinopatía del supraespinoso' };
  p2.valoracion={ eva:'7', rom:'Abducción activa 90° (dolorosa), pasiva 150°', fuerza:'Supraespinoso 3/5 (Jobe +)', pruebasEspeciales:'Hawkins +, Jobe +', palpacion:'Dolor subacromial', marcha:'No aplica', inflamacion:'No' };
  p2.dxFuncional={ dxClinico:'Tendinopatía del manguito con déficit de abducción y fuerza.', objetivosCP:'Abducción activa a 120° sin dolor en 4 semanas.', objetivosLP:'Recuperar actividades de la vida diaria por encima de la cabeza.', pronostico:'Favorable con rehabilitación', limitaciones:'Peinarse, alcanzar estantes altos' };
  p2.antecedentes={ patologicos:'Madre con artritis reumatoide', cirugias:'Osteosíntesis de muñeca izquierda (placa) 2019', medicamentos:'Anticoagulante (acenocumarol)', deportivos:'Sedentaria' };
  p2.seguridadClinica={ tienePrecaucion:true, implantes:['Material de osteosíntesis'], implantesDetalle:'Placa en muñeca izquierda (2019)', condiciones:['Anticoagulantes'], condicionesObs:'Acenocumarol', banderasRojas:['Otro'], banderasDetalle:'Anticoagulación — precaución con agentes físicos/punción', contraindicaciones:'No RF/tecar térmica/US térmico sobre el material' };
  p2.soap=[ soap('28/10/2026','DAF','7','5','Dolor 7/10 nocturno','Abducción activa 90°','Limitación por dolor','Movilidad asistida + isométricos','Ejercicio terapéutico, Electroterapia (TENS)') ];
  p2.ejercicios=[ ej('Péndulo de Codman','3×30 s · 2×/día','Deja colgar el brazo y haz círculos suaves. Sin forzar.') ];
  p2.estudiosDocs=[ est('US hombro izquierdo','ultrasonido','Tendinopatía del supraespinoso sin rotura') ];
  p2.biomecanica=[ bioGonio('28/10/2026',{k:'hombro_abd',t:'Abducción de hombro'},92,180) ];
  P.push(p2);

  // 3) Dermato funcional (rosa) — post-quirúrgico
  var p3 = base('p_demo_0003','Ana Torres Demo',41,'Femenino','JESS','Post-lipoabdominoplastia (fibrosis)',5);
  p3.motivo={ padecimiento:'Acude para rehabilitación post-quirúrgica tras lipoabdominoplastia hace 3 semanas; refiere endurecimiento y edema en abdomen.', mecanismo:'Post-cirugía', zonaPrincipal:'Abdomen', lado:'Bilateral', desdeCuando:'3 semanas', evolucion:'Mejorando', dxMedico:'Post-lipoabdominoplastia' };
  p3.valoracion={ eva:'3', rom:'', fuerza:'', pruebasEspeciales:'', palpacion:'', marcha:'',
    dermato:{ es:true, version:6, tipos:['postqx'], procedimiento:'Lipoabdominoplastia', fechaCirugia:'2026-11-01', cirujano:'Dr. Demo', hallazgosQx:'Lipoaspiración de flancos + plicatura de rectos', complicaciones:['Ninguna'], fototipo:'III', edema:'+2', equimosis:'Flancos', fibrosis:'N1', fibrosisZonas:'Hemiabdomen inferior', cicatriz:'Plana móvil', drenajes:'Retirados', faja:'Cumple', autorizacionCirujano:'Sí sin restricciones', equipos:['DLM','Presoterapia','Corriente Aura'], frecuencia:'3×/semana', planEstetico:'F1 desinflamatoria: DLM + presoterapia + Corriente Aura', objetivoEstetico:'Reducir edema y prevenir fibrosis' } };
  p3.dxFuncional={ dxClinico:'Fibroedema post-lipoabdominoplastia en fase inflamatoria.', objetivosCP:'Reducir edema por godete de +2 a +1 en 3 semanas.', objetivosLP:'Cicatriz plana y móvil, sin fibrosis, a las 12 semanas.', pronostico:'Favorable', limitaciones:'Uso de faja, no esfuerzos' };
  p3.antecedentes={ patologicos:'Sin relevantes', cirugias:'Lipoabdominoplastia 2026', medicamentos:'Analgésico', deportivos:'Pilates' };
  p3.seguridadClinica={ tienePrecaucion:false, implantes:[], condiciones:[], banderasRojas:[], contraindicaciones:'' };
  p3.soap=[ soap('18/11/2026','JESS','3','2','Tirantez abdominal','Edema +2 por godete; fibrosis N1','Evolución esperada','DLM + presoterapia','Drenaje linfático, Presoterapia, Corriente Aura','derma') ];
  p3.ejercicios=[];
  p3.estudiosDocs=[];
  p3.biomecanica=[];
  P.push(p3);

  // 4) Lumbalgia (agenda hoy, nota completa)
  var p4 = base('p_demo_0004','Carlos Ramírez Demo',47,'Masculino','CAMI','Lumbalgia mecánica inespecífica',3);
  p4.motivo={ padecimiento:'Dolor lumbar bajo sin irradiación, aparece tras estar sentado mucho tiempo en la oficina.', mecanismo:'Postural / sobreuso', zonaPrincipal:'Columna lumbar', lado:'Central', desdeCuando:'6 semanas', evolucion:'Fluctuante', dxMedico:'Lumbalgia mecánica inespecífica' };
  p4.valoracion={ eva:'5', rom:'Flexión lumbar limitada 50%', fuerza:'Core 3/5', pruebasEspeciales:'SLR negativo', palpacion:'Contractura paravertebral', marcha:'Normal', inflamacion:'No' };
  p4.dxFuncional={ dxClinico:'Lumbalgia mecánica con déficit de control motor del core.', objetivosCP:'Reducir dolor y mejorar tolerancia a sedestación.', objetivosLP:'Reincorporación laboral sin dolor.', pronostico:'Muy favorable', limitaciones:'Estar sentado >1 h' };
  p4.antecedentes={ patologicos:'Hipertensión (padre)', cirugias:'Ninguna', medicamentos:'Losartán', deportivos:'Caminata' };
  p4.seguridadClinica={ tienePrecaucion:false, implantes:[], condiciones:['Diabetes'], condicionesObs:'Tipo 2 controlada', banderasRojas:[], contraindicaciones:'' };
  p4.soap=[ soap('20/11/2026','CAMI','5','3','Dolor 5/10 al final del día','Flexión lumbar 50%','Mejora de movilidad','Educación + ejercicio graduado + termoterapia','Ejercicio terapéutico, Termoterapia') ];
  p4.ejercicios=[ ej('Bird-dog','3×10 por lado · diario','Mantén la espalda neutra, extiende brazo y pierna opuestos lentamente.') ];
  p4.estudiosDocs=[];
  p4.biomecanica=[];
  P.push(p4);

  // 5) Migrado histórico (mig_pac_) — para mostrar estilo migrado
  var p5 = base('mig_pac_demo00000005','Rosa Jiménez Demo',63,'Femenino','DUL','Gonartrosis bilateral',20);
  p5.date='2026-10-15'; p5.creadoPor='MIGRACION';
  p5.motivo={ padecimiento:'Dolor crónico en ambas rodillas, mayor a la izquierda, al caminar y subir escaleras.', mecanismo:'Degenerativo', zonaPrincipal:'Rodilla', lado:'Bilateral', desdeCuando:'2 años', evolucion:'Crónica', dxMedico:'Gonartrosis grado II-III' };
  p5.valoracion={ eva:'5', rom:'Flexión 110° bilateral', fuerza:'Cuádriceps 4/5', pruebasEspeciales:'Crepitación +', palpacion:'Dolor interlínea medial', marcha:'Antiálgica', inflamacion:'Leve' };
  p5.dxFuncional={ dxClinico:'Gonartrosis con déficit de fuerza y movilidad.', objetivosCP:'Control del dolor y fortalecimiento.', objetivosLP:'Mantener independencia funcional.', pronostico:'Reservado', limitaciones:'Escaleras, caminatas largas' };
  p5.antecedentes={ patologicos:'Diabetes e HTA (familiares)', cirugias:'Ninguna', medicamentos:'Paracetamol', deportivos:'Sedentaria' };
  p5.seguridadClinica={ tienePrecaucion:false, implantes:[], condiciones:[], banderasRojas:[], contraindicaciones:'' };
  p5.soap=[ soap('15/10/2026','DUL','5','4','Dolor 5/10 al caminar','Flexión 110°','Estable','Fortalecimiento + termoterapia','Ejercicio terapéutico, Termoterapia') ];
  p5.ejercicios=[]; p5.estudiosDocs=[]; p5.biomecanica=[];
  P.push(p5);

  // 6) Alta reciente (agenda hoy), expediente incompleto — para mostrar semáforo "qué falta"
  var p6 = base('p_demo_0006','Luis Hernández Demo',29,'Masculino','ZARA','Esguince de tobillo lateral derecho',1);
  p6.motivo={ padecimiento:'Torcedura de tobillo derecho jugando fútbol hace 1 semana, con inflamación y dolor al apoyar.', mecanismo:'Inversión forzada (gesto deportivo)', zonaPrincipal:'Tobillo', lado:'Derecho', desdeCuando:'1 semana', evolucion:'Aguda', dxMedico:'' };
  p6.valoracion={ eva:'6', rom:'Dorsiflexión limitada', fuerza:'No evaluado', pruebasEspeciales:'No evaluado', palpacion:'Dolor en ligamento peroneo-astragalino anterior', marcha:'Con cojera', inflamacion:'Moderada' };
  p6.dxFuncional={ dxClinico:'', objetivosCP:'', objetivosLP:'', pronostico:'', limitaciones:'' };
  p6.antecedentes={ patologicos:'', cirugias:'', medicamentos:'', deportivos:'Fútbol amateur' };
  p6.seguridadClinica={ tienePrecaucion:false, implantes:[], condiciones:[], banderasRojas:[], contraindicaciones:'' };
  p6.soap=[]; p6.ejercicios=[]; p6.estudiosDocs=[]; p6.biomecanica=[];
  P.push(p6);

  // [AUDITORÍA SOAP] 7 pacientes ficticios por especialidad (sin PHI) para simular el llenado del SOAP.
  (function(){
    function esp(id,name,age,sexo,ter,dx,dxf,obj,seg,val){
      return {id:id,name:name,age:age,sexo:sexo,terapeuta:ter,terapeutaSeguimiento:ter,sesiones:4,date:'',
        dx:dx,motivoConsulta:dx,
        dxFuncional:{dxClinico:dxf,dxFuncional:'',objetivosCP:obj,objetivosLP:'',pronostico:'Favorable',limitaciones:''},
        valoracion:val||{eva:'4',rom:'Flexión 110°',fuerza:'Cuádriceps 7/10'},
        seguridadClinica:seg||{},antecedentes:{},planTto:{sesiones:12,contraindicaciones:''},
        soap:[{id:id+'_n1',num:1,fecha:'08/11/2026',completa:true,terapeuta:ter,creadoPor:ter,
          s:{dolor:'5/10 al inicio',cambios:'Primera sesión',actFisica:''},o:{rom:'Flexión 110°',fuerza:'7/10',hallazgos:''},
          a:{evolucion:'Inicio de tratamiento',respuesta:'Toleró bien',analisis:'Fase inicial'},
          p:{tratamiento:'Ultrasonido. Ejercicio.',indicaciones:'Movilidad articular diaria',contraindicaciones:'Sin carga en extremidad'},
          objetivoSesion:'Progresar carga la próxima cita',
          evaI:5,evaF:4,modalidades:['Ultrasonido'],atendidoPor:[ter]}],
        motivosAnteriores:[],estudiosDocs:[],ejercicios:[],biomecanica:[]};
    }
    var E=[
      esp('sim_orto','Orto Demo',32,'Masculino','ZARA','Reconstrucción de LCA rodilla derecha','LCA en fase de fuerza; déficit de cuádriceps','Cuádriceps LSI ≥80% en 4 semanas',{}),
      esp('sim_postqx','Postqx Demo',68,'Femenino','DAF','Artroplastia total de cadera derecha (abordaje posterior)','Post-THA con precauciones de luxación','Marcha con andadera sin dolor',{implantes:['Prótesis metálica'],implantesDetalle:'PTC derecha',condiciones:['Anticoagulantes']}),
      esp('sim_deporte','Deporte Demo',24,'Masculino','ZARA','Desgarro grado II de isquiotibiales','Isquiotibiales en readaptación; corredor','Sprint al 80% sin dolor',{}),
      esp('sim_neuro','Neuro Demo',59,'Masculino','JESS','Hemiparesia izquierda post-EVC','Hemiparesia espástica; marcha asistida','Marcha 10 m con bastón',{condiciones:['Epilepsia']},{eva:'2',rom:'Hombro limitado por espasticidad',fuerza:'Hemicuerpo izq disminuida'}),
      esp('sim_geri','Geri Demo',81,'Femenino','CAMI','Gonartrosis bilateral + síndrome de caídas','Fragilidad; riesgo de caídas','Levantarse de la silla sin apoyo',{condiciones:['Diabetes','Alteración vascular']}),
      esp('sim_pedia','Pedia Demo',3,'Masculino','DULCE','Retraso psicomotor / tortícolis congénita','Retraso del desarrollo motor','Sedestación estable sin apoyo',{},{eva:'',rom:'Cuello: rotación limitada',fuerza:'Hipotonía axial'}),
      esp('sim_derma','Derma Demo',41,'Femenino','JESS','Fibroedema post-lipoabdominoplastia','Fibrosis post-quirúrgica en fase inflamatoria','Reducir edema y prevenir fibrosis',{},{eva:'3',rom:'',fuerza:'',dermato:{es:true,version:6,tipos:['postqx'],procedimiento:'Lipoabdominoplastia',fechaCirugia:'2026-10-25',edema:'+2',fibrosis:'N1',faja:'Cumple'}})
    ];
    E.forEach(function(x){ P.push(x); });
  })();

  // ───────────────────────────────────────────────────────────────────────
  // [C8] Pacientes de prueba para los casos límite de las correcciones del SOAP.
  // ───────────────────────────────────────────────────────────────────────
  // T1) MÚLTIPLES EPISODIOS: episodio 0 cerrado (nota vieja) + episodio 1 activo (2 notas).
  //     El resolver NO debe traer la nota del episodio 0 como referencia del episodio 1.
  var t1 = base('test_eps','Episodios Demo',40,'Masculino','ZARA','Lumbalgia (2º episodio)',6);
  t1.motivoActualIndex=1;
  t1.motivo={ padecimiento:'Segundo episodio de lumbalgia tras recaída tras esfuerzo.', mecanismo:'Sobreesfuerzo', zonaPrincipal:'Columna lumbar', lado:'Central', desdeCuando:'2 semanas', evolucion:'Aguda', dxMedico:'Lumbalgia mecánica (recaída)' };
  t1.valoracion={ eva:'6', rom:'Flexión lumbar 60%', fuerza:'Core 3/5', pruebasEspeciales:'SLR negativo', palpacion:'Contractura', marcha:'Normal', inflamacion:'No' };
  t1.dxFuncional={ dxClinico:'Lumbalgia recurrente.', objetivosCP:'Control del dolor.', objetivosLP:'Prevención de recaídas.', pronostico:'Favorable', limitaciones:'Cargar peso' };
  t1.antecedentes={ patologicos:'', cirugias:'', medicamentos:'', deportivos:'Gym' };
  t1.seguridadClinica={ tienePrecaucion:false, implantes:[], condiciones:[], banderasRojas:[], contraindicaciones:'' };
  t1.planTto={ enfoqueTerapeutico:'Control motor + carga', contraindicaciones:'' };
  t1.motivosAnteriores=[{ motivoConsulta:'Lumbalgia (1er episodio)', dx:'Lumbalgia mecánica', motivoIndex:0, fechaInicio:'2026-06-01', fechaCierre:'15/07/2026', numSesionesEpisodio:5,
    valoracion:{ eva:'4', rom:'Flexión lumbar 80%', fuerza:'Core 4/5' },
    dxFuncional:{ dxClinico:'Lumbalgia mecánica (episodio 1).', objetivosCP:'Analgesia episodio 1.', objetivosLP:'Retorno al gym (episodio 1).' },
    planTto:{ enfoqueTerapeutico:'Ejercicio', contraindicaciones:'Sin flexión lumbar cargada (episodio 1)' } }];
  // nota del EPISODIO 0 (vieja, NO debe aparecer como referencia del episodio 1)
  var t1n0 = soap('10/07/2026','ZARA','3','2','Dolor 3/10 residual (episodio 1)','ROM lumbar 90%','Alta del 1er episodio','Alta: continuar ejercicio en casa','Ejercicio terapéutico'); t1n0.motivoIndex=0; t1n0.numEpisodio=5;
  // notas del EPISODIO 1 (actual)
  var t1a = soap('05/11/2026','ZARA','6','5','Dolor 6/10 recaída','ROM lumbar 60%','Inicio 2º episodio','Tecar C + control motor','Ejercicio terapéutico, Tecarterapia C'); t1a.motivoIndex=1; t1a.numEpisodio=1;
  var t1b = soap('12/11/2026','ZARA','5','4','Dolor 5/10','ROM lumbar 70%','Mejora','Progresar core','Ejercicio terapéutico, Tecarterapia C'); t1b.motivoIndex=1; t1b.numEpisodio=2;
  t1.soap=[t1n0, t1a, t1b];
  t1.ejercicios=[]; t1.estudiosDocs=[]; t1.biomecanica=[];
  P.push(t1);

  // T2) NOTA POSTERIOR A LA FECHA EDITADA: 3 notas (02, 09, 16 nov). Al EDITAR la del 09,
  //     la referencia debe ser la del 02 (anterior), NUNCA la del 16 (posterior).
  var t2 = base('test_fut','Futuro Demo',35,'Femenino','DAF','Cervicalgia mecánica',7);
  t2.motivo={ padecimiento:'Dolor cervical por postura prolongada.', mecanismo:'Postural', zonaPrincipal:'Columna cervical', lado:'Central', desdeCuando:'1 mes', evolucion:'Fluctuante', dxMedico:'Cervicalgia mecánica' };
  t2.valoracion={ eva:'5', rom:'Rotación cervical 70%', fuerza:'Flexores profundos 3/5', pruebasEspeciales:'Spurling negativo', palpacion:'Trapecio superior tenso', marcha:'No aplica', inflamacion:'No' };
  t2.dxFuncional={ dxClinico:'Cervicalgia mecánica con déficit de control.', objetivosCP:'Reducir dolor.', objetivosLP:'Ergonomía laboral.', pronostico:'Favorable', limitaciones:'Pantalla prolongada' };
  t2.antecedentes={ patologicos:'', cirugias:'', medicamentos:'', deportivos:'Yoga' };
  t2.seguridadClinica={ tienePrecaucion:false, implantes:[], condiciones:[], banderasRojas:[], contraindicaciones:'' };
  t2.planTto={ enfoqueTerapeutico:'Control motor cervical', contraindicaciones:'' };
  var t2a=soap('02/11/2026','DAF','5','4','Dolor 5/10','Rotación 60°','Inicio','Terapia manual + ejercicio','Terapia manual, Ejercicio terapéutico'); t2a.num=1;
  var t2b=soap('09/11/2026','DAF','4','3','Dolor 4/10','Rotación 70°','Mejora','Progresar control','Ejercicio terapéutico'); t2b.num=2;
  var t2c=soap('16/11/2026','DAF','3','2','Dolor 3/10','Rotación 80°','Buena evolución','Mantener','Ejercicio terapéutico'); t2c.num=3;
  t2.soap=[t2a,t2b,t2c];
  t2.ejercicios=[]; t2.estudiosDocs=[]; t2.biomecanica=[];
  P.push(t2);

  // T3) RESTRICCIÓN MÉDICA HEREDADA (planTto.contraindicaciones): debe verse read-only en el SOAP
  //     y un clic en "Sin restricciones vigentes" NO debe borrarla del plan.
  var t3 = base('test_restr','Restriccion Demo',52,'Masculino','CAMI','Fractura de tibia en consolidación',4);
  t3.motivo={ padecimiento:'Rehabilitación tras fractura de tibia, en fase de consolidación.', mecanismo:'Traumático (caída)', zonaPrincipal:'Tibia', lado:'Derecho', desdeCuando:'6 semanas', evolucion:'En consolidación', dxMedico:'Fractura diafisaria de tibia derecha' };
  t3.valoracion={ eva:'4', rom:'Rodilla flexión 100°', fuerza:'Cuádriceps 3/5', pruebasEspeciales:'', palpacion:'Sin dolor en foco', marcha:'Con muletas, carga parcial', inflamacion:'Leve' };
  t3.dxFuncional={ dxClinico:'Fractura en consolidación con carga protegida.', objetivosCP:'Mantener ROM y activación sin comprometer el foco.', objetivosLP:'Carga completa tras consolidación radiológica.', pronostico:'Favorable', limitaciones:'Carga completa, impacto' };
  t3.antecedentes={ patologicos:'', cirugias:'Enclavado endomedular de tibia 2026', medicamentos:'', deportivos:'' };
  t3.seguridadClinica={ tienePrecaucion:true, implantes:['Material de osteosíntesis'], implantesDetalle:'Clavo endomedular tibia derecha', condiciones:[], banderasRojas:[], contraindicaciones:'' };
  t3.planTto={ enfoqueTerapeutico:'Carga protegida + ROM', contraindicaciones:'Carga parcial (máx 50% peso) hasta consolidación radiológica; no impacto; no RF/US térmico sobre el clavo.' };
  var t3a=soap('18/11/2026','CAMI','4','3','Dolor 4/10 al apoyar','Rodilla flexión 100°','En consolidación','ROM + isométricos + carga parcial','Ejercicio terapéutico'); t3a.num=1; t3a.p.contraindicaciones='Carga parcial, sin impacto';
  t3.soap=[t3a];
  t3.ejercicios=[]; t3.estudiosDocs=[]; t3.biomecanica=[];
  P.push(t3);

  window.__SEED_PACIENTES = P;

  window.__demoBoot = function(){
    try{
      // Fecha de agenda: los 4 primeros + el 6 caen HOY
      var hoy = (window.todayISO || HOY);
      P.forEach(function(p,i){ if(i!==2 && i!==4) p.date=hoy; }); // p3(derma) y p5(migrado) con otra fecha
      // Siembra directa de la base
      window.patientsDB = P.slice();
      try{ localStorage.setItem('sinergia_pts', JSON.stringify(P)); }catch(e){}
      // Neutraliza el backend: getPacientes devuelve el seed; todo lo demás ok benigno
      window.callAppsScriptPrivado = function(action){
        if(action==='getPacientes') return Promise.resolve(P.slice());
        return Promise.resolve({ ok:true, guardados:1 });
      };
      try{ window.callAppsScript = window.callAppsScriptPrivado; }catch(e){}
      // Red: cualquier fetch al backend → ok benigno (por si algo lo llama directo)
      var _f = window.fetch;
      window.fetch = function(u, o){
        try{
          var s = (typeof u==='string')?u:(u&&u.url)||'';
          if(/script\.google\.com|googleapis\.com|gstatic\.com/.test(s)){
            return Promise.resolve(new Response(JSON.stringify({ok:true}), {status:200, headers:{'Content-Type':'application/json'}}));
          }
        }catch(e){}
        return _f ? _f.apply(this, arguments) : Promise.reject(new Error('no fetch'));
      };
      // Entra como SUPERVISOR (ve los 4 módulos del nav)
      var perfil = { name:'DEMO', role:'supervisor', initials:'DS' };
      entrarComo(perfil, 'demo.supervisor@sinergia.local', true);
      window.__DEMO_BOOTED__ = true;
      return true;
    }catch(e){ console.error('demoBoot error', e); return false; }
  };
})();
