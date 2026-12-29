'use strict';
/* P-1 · Seguimiento de rehabilitación en el flujo del expediente — CANDIDATO AISLADO.
   Solo expedientes SINTÉTICOS en memoria. No es prescripción, alta, autenticación real
   ni guardado en expediente. No toca saveDB/Firestore/Sheet/Storage/planTto/_protoSel. */
(function(){
 const cat=window.P1_CATALOGO, M=window.P1Motor, T=window.P1Seguimiento, R=window.P1Registro;
 const $=id=>document.getElementById(id);
 const el=(t,txt,cls)=>{const n=document.createElement(t);if(txt!==null&&txt!==undefined)n.textContent=txt;if(cls)n.className=cls;return n};
 const put=(p,...n)=>{p.append(...n);return p};
 const clear=n=>n.replaceChildren();
 const btn=(txt,fn,cls,id)=>{const b=el('button',txt,cls);b.type='button';if(id)b.id=id;b.addEventListener('click',fn);return b};
 const choose=(id,label,pairs,v,change,dis)=>{const lab=el('label');const s=el('select');s.id=id;s.disabled=!!dis;put(lab,el('span',label));for(const [val,disp] of pairs){const o=el('option',disp);o.value=val;s.append(o)}s.value=v||'';if(change)s.addEventListener('change',()=>change(s.value));return put(lab,s)};
 const field=(id,label,v,change,dis)=>{const lab=el('label');const f=el('textarea');f.id=id;f.maxLength=600;f.disabled=!!dis;f.value=v||'';f.addEventListener('input',()=>change(f.value));return put(lab,el('span',label),f)};
 const showRaw=(p,title,src,open)=>{if(!src)return;const d=el('details');d.open=!!open;put(d,el('summary',title),el('div','Líneas '+src.lineStart+'–'+src.lineEnd,'sourcehead'),el('pre',src.text));put(p,d)};
 const litera=t=>String(t||'').replace(/\*\*/g,'').replace(/^- /,'');

 // ---- Expedientes SINTÉTICOS (identificador opaco; sin nombre, PHI ni índice de paciente) ----
 const FIXTURES=[
  {id:'EXP-α-7f3a9c', nombre:'Expediente sintético α', episodios:[
   {episodeId:'DEMO-EP-01', caseId:'DEMO-01', side:'derecha',  routeId:'rehab.tka.primaria',            etq:'Episodio 1 · Rodilla derecha · Prótesis de rodilla (TKA)'},
   {episodeId:'DEMO-EP-02', caseId:'DEMO-02', side:'izquierda', routeId:'rehab.lca.menisco.reparacion',  etq:'Episodio 2 · Rodilla izquierda · LCA + reparación meniscal'},
   {episodeId:'DEMO-EP-03', caseId:'DEMO-03', side:'derecha',  routeId:'rehab.menisco.meniscectomia',   etq:'Episodio 3 · Rodilla derecha · Meniscectomía parcial'},
  ]},
  {id:'EXP-β-2b9c41', nombre:'Expediente sintético β', episodios:[
   {episodeId:'DEMO-EP-02', caseId:'DEMO-01', side:'izquierda', routeId:'rehab.menisco.reparacion',     etq:'Episodio 2 · Rodilla izquierda · Reparación meniscal'},
   {episodeId:'DEMO-EP-01', caseId:'DEMO-02', side:'derecha',  routeId:'rehab.tha.primaria',            etq:'Episodio 1 · Cadera derecha · Prótesis de cadera (THA)'},
   {episodeId:'DEMO-EP-03', caseId:'DEMO-03', side:'izquierda', routeId:'rehab.gtps.conservador',        etq:'Episodio 3 · Cadera izquierda · GTPS conservador'},
  ]},
 ];
 const ACTORS=[['FISIO-DEMO-01','Fisioterapeuta ficticio 1 (escritura)'],['FISIO-DEMO-02','Fisioterapeuta ficticio 2 (escritura)'],['LECTOR-DEMO-01','Lector ficticio (solo consulta)']];

 let registry=null; // se crea exclusivamente después de comprobar integridad del catálogo
 let fxi=0, epi=0, actor='FISIO-DEMO-01';
 let form={criteria:'no_evaluado',response:'no_evaluado',restrictions:'no_evaluado',alarm:'no_evaluado',evidence:''};
 let regPhaseId='', changePhaseId='', note='', evalDraft=null, evalSnap='', err='';
 let renderEpoch=0, advanceNote='', backNote='';
 let staleGoal=false; // demostración opcional de invalidación por edición de contexto
 let holdForm={alarm:'no_evaluado',restrictions:'no_evaluado',response:'no_evaluado',confirm:false};
 const emptyHold=()=>({alarm:'no_evaluado',restrictions:'no_evaluado',response:'no_evaluado',confirm:false});
 const sameSubject=(a,b)=>!!a&&!!b&&['caseId','episodeId','side','routeId'].every(k=>a[k]===b[k]);
 function binding(v){return {subject:identity(),revision:v.revision,actor,epoch:renderEpoch};}
 function guard(b){const v=viewNow();if(!b||!sameSubject(b.subject,identity())||b.revision!==v.revision||b.actor!==actor||b.epoch!==renderEpoch){err='La consulta ficticia ya cambió. Revisa el expediente/episodio y la versión antes de continuar.';render();return false}return true}
 function bound(b,fn){return (...args)=>{if(guard(b))return fn(...args)}}
 function invalidateEvaluation(){evalDraft=null;evalSnap='';const b=$('btn-avanzar');if(b){b.disabled=true;b.title='Reevaluación actual obligatoria';}const n=$('eval-freshness');if(n)n.textContent='Hay cambios sin reevaluar. La revisión anterior solo es historial; no avanzar.';}
 function canAdvance(v){const c=v.current;if(!c||c.status==='BLOQUEADO'||c.assessment?.status!=='CONSIDERAR_REEVALUACION_SIGUIENTE'||!v.next||!evalDraft||!evalSnap||evalSnap!==c.assessment.snapshot)return false;
  const ph=route().phases.find(p=>p.id===c.phaseId), q=c.assessment.record;
  return !!ph&&T.snapshot(cat,evalDraft,M)===evalSnap&&T.snapshot(cat,draftFor(ph),M)===evalSnap&&['criteria','response','restrictions','alarm'].every(k=>form[k]===q?.[k])&&String(form.evidence).trim()===q?.evidence;
 }
 function updateHold(key,val){
  holdForm[key]=val;holdForm.confirm=false;const cb=$('hold-confirm');if(cb)cb.checked=false;
 }
 function updateForm(key,val,b){
  form[key]=val;invalidateEvaluation();
  if((key==='alarm'&&val==='si')||(key==='restrictions'&&val==='incompatible')){
   const cur=viewNow().current;
   if(cur&&cur.status!=='BLOQUEADO'){
    const reason=key==='alarm'?'ALARMA':'RESTRICCIONES_CONFLICTIVAS';
    const res=appendCmd({kind:'bloquear',phaseId:cur.phaseId,reason,note:form.evidence},b);
    if(res.ok){note='';advanceNote='';backNote='';holdForm=emptyHold();resetFormKeepIdentity();}
    render();
   }
  }
 }

 const episodio=()=>FIXTURES[fxi].episodios[epi];
 const identity=()=>{const e=episodio();return {caseId:e.caseId,episodeId:e.episodeId,side:e.side,routeId:e.routeId}};
 const route=()=>cat.routes.find(r=>r.id===identity().routeId);
 const isWriter=()=>actor==='FISIO-DEMO-01'||actor==='FISIO-DEMO-02';
 const nextEventId=()=>'DEMO-EVT-'+Date.now().toString(36).toUpperCase()+'-'+Math.random().toString(36).slice(2,7).toUpperCase();

 // contexto clínico ficticio válido para una fase (equivalente al "demo" del piloto, con episodeId + lado)
 function buildContext(phase){
  const id=identity(), r=route();
  const base={synthetic:true,routeId:r.id,phaseId:phase.id,caseId:id.caseId,episodeId:id.episodeId,side:id.side,
   adult:'si',scopeConfirmed:'si',redFlags:'no',conflicting:'no',restrictionsConfirmed:'si',
   restrictions:'SIMULACIÓN: restricciones y órdenes de la fase ficticia documentadas.',
   phaseConfirmed:'si',criteriaEvidence:'SIMULACIÓN: criterios de entrada verificados para la fase.',
   sourceAcknowledged:'si',goal:'SIMULACIÓN: objetivo funcional del caso sintético.',
   surgeryDate:'2026-12-01',procedure:'SIMULACIÓN: '+r.scope,wound:'estable',
   loadOrder:'SIMULACIÓN: orden de carga documentada.',romOrder:'SIMULACIÓN: límites de ROM documentados.',braceOrder:'SIMULACIÓN: ayudas/órtesis documentadas.',
   approach:M.approaches[0],tissues:'SIMULACIÓN: tejidos y precauciones confirmados.',
   graft:M.grafts[0],graftDetails:'SIMULACIÓN: injerto y fijación confirmados.',
   pattern:M.patterns[0],meniscus:'medial',location:'SIMULACIÓN: localización documentada.',
   gtps:'compatible',irritability:'SIMULACIÓN: tolerancia al esfuerzo revisada.'};
  if(staleGoal)base.goal='SIMULACIÓN: objetivo editado (invalida la revisión previa).';
  return base;
 }
 const draftFor=(phase,overrides={})=>M.createDraft(cat,{...buildContext(phase),...overrides});

 function viewNow(){return registry.view(identity(),actor)}

 // ============== RENDER ==============
 function render(){
  renderEpoch++;renderExpediente(); renderNav(); renderSeguimiento();
 }
 function renderExpediente(){
  const n=$('exp'); clear(n);
  const fx=FIXTURES[fxi];
  put(n,el('div','EXPEDIENTE DE PRUEBA · identificador opaco','exp-eyebrow'),
        el('div',fx.id,'exp-id'),
        el('div','Datos 100% ficticios. Sin nombre, sin PHI, sin índice de paciente real.','subtle'));
  const row=el('div',null,'exp-selectors');
  put(row,
   choose('sel-exp','Expediente sintético',FIXTURES.map((f,i)=>[String(i),f.nombre]),String(fxi),v=>{fxi=+v;epi=0;resetForm();render()}),
   choose('sel-ep','Episodio / lateralidad / ruta',fx.episodios.map((e,i)=>[String(i),e.etq]),String(epi),v=>{epi=+v;resetForm();render()}),
   choose('sel-actor','Actor ficticio (rol simulado, NO autenticación)',ACTORS,actor,v=>{actor=v;resetForm();render()}));
  put(n,row);
 }
 function renderNav(){
  const n=$('nav'); clear(n);
  const b1=btn('Protocolo',()=>{},'protonav'); b1.disabled=true; b1.title='Flujo actual del expediente — no se modifica en este candidato';
  const b2=btn('Seguimiento de rehabilitación P-1',()=>{},'protonav active'); b2.setAttribute('aria-current','page');
  put(n,b1,b2,el('span','El flujo "Protocolo" actual queda intacto; esto es una sección independiente.','subtle'));
 }

 function resetForm(){form={criteria:'no_evaluado',response:'no_evaluado',restrictions:'no_evaluado',alarm:'no_evaluado',evidence:''};regPhaseId='';changePhaseId='';note='';evalDraft=null;evalSnap='';err='';staleGoal=false;holdForm=emptyHold();advanceNote='';backNote='';}

 function renderSeguimiento(){
  const n=$('seg'); clear(n);
  const r=route(), id=identity(), v=viewNow(), b=binding(v);
  // Banner de aislamiento (siempre visible)
  put(n,el('div','🧪 Historial de prueba — no guardado en el expediente. Solo memoria de esta sesión sintética; sin red, sin backend, sin prescripción ni alta.','notice testbanner'));
  // Encabezado de identidad
  put(n,el('h2',r.label),el('p',r.scope,'subtle'),
      el('p','Lado: '+id.side+' · '+FIXTURES[fxi].episodios[epi].etq.split(' · ')[0]+' · Ruta '+r.id,'ident'));

  const cur=v.current;
  // Estado actual
  const estado=el('section',null,'card');
  put(estado,el('h3','Estado actual'));
  if(!cur){put(estado,el('p','Sin fase registrada en este episodio/lado. Registra una fase ficticia para comenzar el seguimiento.','placeholder'))}
  else{
   const st=cur.status==='BLOQUEADO'?'Bloqueada por reevaluación':'Fase registrada (simulación)';
   put(estado,el('div','Fase '+v.position+' de '+v.total+' · '+st,'phase-location'),
       el('p',route().phases.find(p=>p.id===cur.phaseId).name,'phase-current-name'));
   if(cur.assessment)put(estado,el('p','Última reevaluación: '+etqAssess(cur.assessment.status),cur.assessment.status==='ALARMA'?'subtle':'subtle'));
   if(cur.status==='BLOQUEADO'){const last=[...v.events].reverse().find(e=>e.kind==='bloquear'&&e.phaseId===cur.phaseId);
    put(estado,el('div',last?(last.reason==='RESTRICCIONES_CONFLICTIVAS'?'Conflicto de restricciones. ':'')+T.holdMessage(last.reason):'Trayecto bloqueado sin motivo disponible; no continuar.','notice dangerbox'));}
  }
  put(n,estado);

  // Mapa de fases (desde el registro: documentada previamente ≠ cumplida)
  const mapa=el('section',null,'card'); put(mapa,el('h3','Mapa de fases (trayecto)'));
  const list=el('div',null,'phase-track-list');
  const LBL={FASE_ACTUAL_DEMO:'Fase actual',BLOQUEADA_DEMO:'Bloqueada · reevaluar',DOCUMENTADA_PREVIAMENTE_DEMO:'Documentada previamente',SIN_CONSTANCIA:'Sin constancia'};
  v.phases.forEach((ph,i)=>{
   const card=el('div',null,'phase-step'+(ph.status==='FASE_ACTUAL_DEMO'?' actual':'')+(ph.status==='BLOQUEADA_DEMO'?' held':''));
   put(card,el('span','Fase '+(i+1),'phase-num'),el('strong',ph.name,'phase-step-name'),
       el('span',LBL[ph.status]+(ph.visits?(' · '+ph.visits+(ph.visits===1?' registro':' registros')):''),'phase-step-status'));
   put(list,card);
  });
  put(mapa,list,el('p','La posición no es un porcentaje de recuperación. "Documentada previamente" NO significa fase cumplida ni superada.','subtle'));
  put(n,mapa);

  // Próxima fase + criterios de salida literales
  if(cur){
   const prox=el('section',null,'card');
   const ph=route().phases.find(p=>p.id===cur.phaseId);
   put(prox,el('strong',v.next?'Siguiente fase por valorar: '+v.next:'Última fase de la ruta · revisión de criterios de salida'),
       el('h4','Qué valorar antes de '+(v.next?'avanzar':'el cierre')),
       el('p',litera(ph.advance.text),'phase-literal'),
       el('small','Fuente exacta · líneas '+ph.advance.lineStart+'–'+ph.advance.lineEnd));
   showRaw(prox,'Criterios de entrada / previo',ph.prior);
   showRaw(prox,'Todavía no · límites y precauciones vigentes',ph.restrictions);
   put(n,prox);
  }

  // Controles (solo escritura)
  const ctrl=el('section',null,'card'); put(ctrl,el('h3','Registro y reevaluación ficticia'));
  if(!isWriter()){put(ctrl,el('p','Actor en modo LECTOR: consulta sin escritura. Cambia a un fisioterapeuta ficticio para registrar eventos.','notice'))}
  else if(!cur){
   const sel=choose('reg-phase','Fase a registrar (puede ser intermedia confirmada por criterios)',[['','Seleccionar…'],...r.phases.map(p=>[p.id,p.name])],regPhaseId,bound(b,x=>{regPhaseId=x}));
   put(ctrl,sel,field('reg-note','Motivo / evidencia ficticia del registro inicial',note,bound(b,x=>{note=x})),
    btn('Registrar fase inicial',bound(b,()=>doRegistrar(b)),'primary wide','btn-registrar'),
    el('small','El registro inicial no infiere fases previas como cumplidas.'));
  }else if(cur.status==='BLOQUEADO'){
   put(ctrl,el('p','Trayecto bloqueado por alarma/conflicto. Solo una NUEVA valoración ficticia explícita, compatible y de la misma fase, libera la simulación (sin ratificación ni avance).','subtle'),
    choose('hold-alarm','Señales de alarma tras nueva valoración ficticia',[['no_evaluado','No evaluadas'],['no','No reportadas tras reevaluación'],['si','Presentes']],holdForm.alarm,bound(b,x=>updateHold('alarm',x))),
    choose('hold-restrictions','Restricciones / permisos nuevamente comprobados',[['no_evaluado','No evaluados'],['compatible','Compatibles según orden'],['incompatible','No compatibles']],holdForm.restrictions,bound(b,x=>updateHold('restrictions',x))),
    choose('hold-response','Respuesta clínica nuevamente valorada',[['no_evaluado','No evaluada'],['compatible','Compatible con la fuente'],['incompatible','No compatible']],holdForm.response,bound(b,x=>updateHold('response',x))),
    field('rev-note','Motivo y evidencia de nueva valoración ficticia',note,bound(b,x=>{note=x;holdForm.confirm=false;const cb=$('hold-confirm');if(cb)cb.checked=false})));
   const hc=el('label',null,'check'), hcb=el('input');hcb.type='checkbox';hcb.id='hold-confirm';hcb.checked=holdForm.confirm;
   hcb.addEventListener('change',bound(b,()=>{holdForm.confirm=hcb.checked}));put(hc,hcb,el('span','Confirmo nueva valoración ficticia de la misma fase, sin avance automático.'));
   put(ctrl,hc,btn('Revalorar bloqueo (misma fase, explícito)',bound(b,()=>doRevalorar(b)),'primary wide','btn-revalorar'));
  }else{
   // Reevaluación
   put(ctrl,el('h4','Reevaluación de la fase actual'),
    choose('rev-criteria','Criterios de salida',[['no_evaluado','No evaluados'],['parcial','Parciales'],['no_cumple','No se cumplen'],['consignado','Todos consignados (evaluador ficticio)']],form.criteria,bound(b,x=>updateForm('criteria',x,b))),
    choose('rev-response','Respuesta clínica documentada',[['no_evaluado','No evaluada'],['compatible','Compatible con la fuente'],['incompatible','No compatible']],form.response,bound(b,x=>updateForm('response',x,b))),
    choose('rev-restrictions','Restricciones vigentes / permisos',[['no_evaluado','No reevaluados'],['compatible','Compatibles según orden'],['incompatible','Conflicto / permiso insuficiente']],form.restrictions,bound(b,x=>updateForm('restrictions',x,b))),
    choose('rev-alarm','Señales de alarma',[['no_evaluado','No evaluadas'],['no','No reportadas'],['si','Presentes']],form.alarm,bound(b,x=>updateForm('alarm',x,b))),
    field('rev-evidence','Evidencia ficticia observada',form.evidence,bound(b,x=>updateForm('evidence',x,b))),
    btn('Registrar reevaluación ficticia',bound(b,()=>doReevaluar(b)),'wide','btn-reevaluar'));
   // Edición de contexto (demostración de invalidación)
   const chk=el('label',null,'check');const cb=el('input');cb.type='checkbox';cb.id='stale-goal';cb.checked=staleGoal;cb.addEventListener('change',bound(b,()=>{staleGoal=cb.checked;invalidateEvaluation();render()}));
   put(chk,cb,el('span','Editar el contexto/objetivo (invalida la revisión previa; obliga a reevaluar)'));put(ctrl,chk);
   // Avanzar (solo si la última reevaluación lo considera)
   if(cur.assessment?.status==='CONSIDERAR_REEVALUACION_SIGUIENTE'&&v.next){
    const fresh=canAdvance(v);
    const msg=el('p',fresh?'Reevaluación ficticia actual registrada; no equivale a permiso clínico.':'La reevaluación previa queda como historial. Registra una nueva reevaluación antes de avanzar.','subtle');msg.id='eval-freshness';
    put(ctrl,el('div',null,'divider'),el('h4','Cambiar a la siguiente fase (explícito)'),msg);
    if(fresh)put(ctrl,field('chg-note','Motivo clínico ficticio del cambio',advanceNote,bound(b,x=>{advanceNote=x})),
      btn('Confirmar avance a la siguiente fase',bound(b,()=>doAvanzar(b)),'primary wide','btn-avanzar'),
      el('small','Exige reevaluación de salida vigente + motivo + decisión explícita. No por fecha ni por tocar una tarjeta. No salta fases.'));
   }
   // Retroceso explícito
   const prev=route().phases.filter((p,i)=>i<route().phases.findIndex(x=>x.id===cur.phaseId));
   if(prev.length){
    put(ctrl,el('div',null,'divider'),el('h4','Retroceso explícito'),
     choose('chg-back','Fase anterior',[['','Seleccionar…'],...prev.map(p=>[p.id,p.name])],changePhaseId,bound(b,x=>{changePhaseId=x})),
     field('back-note','Motivo del retroceso',backNote,bound(b,x=>{backNote=x})),
     btn('Registrar retroceso',bound(b,()=>doRetroceso(b)),'wide','btn-retroceso'),
     el('small','Salir de una fase no equivale a cumplirla; el evento se conserva en el historial.'));
   }
  }
  if(err)put(ctrl,el('div',err,'notice dangerbox'));
  put(n,ctrl);

  // Historial cronológico
  const hist=el('section',null,'card'); put(hist,el('h3','Historial cronológico (append-only)'));
  if(!v.events.length)put(hist,el('p','Sin eventos registrados en este episodio/lado.','placeholder'));
  else{const ul=el('div',null,'histlist');
   v.events.forEach((e,i)=>{
    const ph=route().phases.find(p=>p.id===e.phaseId);
    const it=el('article',null,'histitem'+(e.kind==='bloquear'?' held':''));
    put(it,el('div','#'+(i+1)+' · '+etqKind(e)+(ph?' · '+ph.name:''),'hist-head'),
        el('div',(e.actor)+' · '+fmtDate(e.date)+' · rev '+e.revision,'hist-meta'));
    if(e.note)put(it,el('p',e.note,'subtle'));
    if(e.assessment){put(it,el('p','Reevaluación: '+etqAssess(e.assessment.status),'subtle'));
     const a=e.assessment.record||{};const labels={no_evaluado:'No evaluado',parcial:'Parcial',no_cumple:'No cumple',consignado:'Consignados',compatible:'Compatible',incompatible:'No compatible',no:'No reportadas',si:'Presentes'};
     put(it,el('p','Criterios: '+(labels[a.criteria]||'Sin dato')+' · Respuesta: '+(labels[a.response]||'Sin dato')+' · Restricciones: '+(labels[a.restrictions]||'Sin dato')+' · Alarmas: '+(labels[a.alarm]||'Sin dato'),'subtle'));
     if(a.evidence)put(it,el('p','Evidencia ficticia: '+a.evidence,'subtle'));
    }
    put(it,el('small','Evento '+e.eventId));
    if(e.reason)put(it,el('p','Motivo de bloqueo: '+(e.reason==='ALARMA'?'alarma reportada':'conflicto de restricciones'),'subtle'));
    put(ul,it);
   });
   put(hist,ul);
  }
  put(hist,el('small','Evidencia textual, IDs de evento, actor, revisión y marca de tiempo simulada. "Historial de prueba — no guardado en expediente".'));
  put(n,hist);
 }

 function etqAssess(s){return ({NO_EVALUADO:'datos incompletos — mantener y reevaluar',MANTENER_REEVALUAR:'no progresar — reevaluar',CONSIDERAR_REEVALUACION_SIGUIENTE:'considerar reevaluar la siguiente fase (no es permiso)',CONSIDERAR_REVISION_CIERRE:'considerar revisión de cierre (no equivale a alta)',ALARMA:'alarma — bloqueo'})[s]||s}
 function etqKind(e){return ({registrar_fase:'Registro inicial de fase',reevaluar:'Reevaluación',cambiar_fase:(e.direction==='retroceso'?'Retroceso de fase':'Cambio a siguiente fase'),bloquear:'Bloqueo de seguridad',revalorar_bloqueo:'Revaloración de bloqueo'})[e.kind]||e.kind}
 function fmtDate(iso){try{return new Date(iso).toLocaleString('es-MX',{dateStyle:'medium',timeStyle:'short'})}catch(_){return iso}}

 // ============== ACCIONES (todas vía registro-p1.js) ==============
 function appendCmd(partial,b){
  if(!guard(b))return {ok:false,code:'STALE_BINDING'};
  const k=identity();
  const cmd={...partial,subject:b.subject,eventId:nextEventId(),expectedRevision:b.revision};
  const res=registry.append(k,cmd,b.actor);
  if(!res.ok){err=res.message||res.code;} else {err='';}
  return res;
 }
 function doRegistrar(b){
  const ph=route().phases.find(p=>p.id===regPhaseId);
  if(!ph){err='Selecciona una fase explícita.';return render()}
  const res=appendCmd({kind:'registrar_fase',draft:draftFor(ph),note},b);
  if(res.ok){note='';regPhaseId=''}
  render();
 }
 function doReevaluar(b){
  const cur=viewNow().current; const ph=route().phases.find(p=>p.id===cur.phaseId);
  const d=draftFor(ph);
  const res=appendCmd({kind:'reevaluar',draft:d,record:{...form}},b);
  if(res.ok&&res.event&&res.event.kind==='reevaluar'){evalDraft=d;evalSnap=T.snapshot(cat,d,M);}
  else {evalDraft=null;evalSnap='';}
  render();
 }
 function doAvanzar(b){
  const v=viewNow();if(!canAdvance(v)){err='Reevaluación actual obligatoria antes de avanzar.';return render()}
  const cur=v.current, r=route();
  const i=r.phases.findIndex(p=>p.id===cur.phaseId); const target=r.phases[i+1];
  if(!target){err='No hay fase siguiente.';return render()}
  // previousDraft debe coincidir con el snapshot de la reevaluación vigente
  const prevDraft=evalDraft;
  const res=appendCmd({kind:'cambiar_fase',draft:draftFor(target),previousDraft:prevDraft,note:advanceNote,confirm:true},b);
  if(res.ok){advanceNote='';backNote='';evalDraft=null;evalSnap='';resetFormKeepIdentity()}
  render();
 }
 function doRetroceso(b){
  if(form.alarm==='si'||form.restrictions==='incompatible'){err='Seguridad pendiente: no se puede cambiar fase.';return render()}
  const target=route().phases.find(p=>p.id===changePhaseId);
  if(!target){err='Selecciona una fase anterior.';return render()}
  const res=appendCmd({kind:'cambiar_fase',draft:draftFor(target),note:backNote,confirm:true},b);
  if(res.ok){advanceNote='';backNote='';changePhaseId='';evalDraft=null;evalSnap='';resetFormKeepIdentity()}
  render();
 }
 function doRevalorar(b){
  const cur=viewNow().current; const ph=route().phases.find(p=>p.id===cur.phaseId);
  if(holdForm.alarm!=='no'||holdForm.restrictions!=='compatible'||holdForm.response!=='compatible'||holdForm.confirm!==true||String(note).trim().length<8){err='Nueva valoración ficticia incompleta: documenta alarmas, restricciones, respuesta, evidencia y confirmación explícita. El bloqueo se mantiene.';return render()}
  const d=draftFor(ph,{redFlags:'no',conflicting:'no',restrictionsConfirmed:'si',criteriaEvidence:note});
  const res=appendCmd({kind:'revalorar_bloqueo',draft:d,note,confirm:true},b);
  if(res.ok){note='';evalDraft=null;evalSnap='';holdForm=emptyHold();resetFormKeepIdentity()}
  render();
 }
 function resetFormKeepIdentity(){form={criteria:'no_evaluado',response:'no_evaluado',restrictions:'no_evaluado',alarm:'no_evaluado',evidence:''};staleGoal=false;}

 // ============== POSTMESSAGE (cerrar desde el padre sandbox, sin PHI) ==============
 const parentOrigin=(new URLSearchParams(location.search)).get('po');
 window.addEventListener('message',ev=>{
  // Solo aceptar el origen esperado del padre; nunca ejecutar datos, nunca exponer nada.
  if(!parentOrigin||ev.source!==window.parent||ev.origin!==parentOrigin)return;
  if(ev.data==='p1-ping' && ev.source){try{ev.source.postMessage('p1-ready', ev.origin||'*')}catch(_){}}
 });
 function requestClose(){const t=window.parent; if(t&&t!==window&&parentOrigin){try{t.postMessage('p1-close',parentOrigin)}catch(_){}}}
 window.P1_requestClose=requestClose;

 // ============== BOOT (fail-closed: integridad SHA-256 + deepFreeze, igual que REV.01) ==============
 async function boot(){
  try{
   if(!M||!T||!R)throw new Error('Módulos de seguimiento/registro no disponibles.');
   const errs=M.validateCatalog(cat); if(errs.length)throw new Error(errs.join('; '));
   if(!await M.verifyIntegrity(cat))throw new Error('No se pudo verificar la huella SHA-256 del catálogo.');
   M.deepFreeze(cat);
   registry=R.createRegistry(cat,M,T);
   render();
   $('foot').textContent='Candidato aislado · catálogo '+cat.sourceBlob.slice(0,8)+' · base '+cat.baselineCommit.slice(0,7)+' · solo memoria sintética, sin almacenamiento';
  }catch(e){clear($('app'));put($('app'),el('div','Candidato bloqueado: '+e.message,'notice dangerbox'))}
 }
 if(document.getElementById('theme'))$('theme').addEventListener('click',()=>{document.body.dataset.theme=document.body.dataset.theme==='dark'?'light':'dark';$('theme').textContent=document.body.dataset.theme==='dark'?'Claro':'Oscuro'});
 boot();
})();
