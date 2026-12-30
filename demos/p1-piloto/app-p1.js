'use strict';
(function(){
 const cat=window.P1_CATALOGO, M=window.P1Motor, T=window.P1Seguimiento;
 const $=id=>document.getElementById(id);
 const el=(tag,txt,cls)=>{const n=document.createElement(tag); if(txt!==null&&txt!==undefined)n.textContent=txt;if(cls)n.className=cls;return n};
 const put=(parent,...nodes)=>{parent.append(...nodes);return parent};
 const clear=n=>n.replaceChildren();
 const btn=(txt,fn,cls,id)=>{const b=el('button',txt,cls);b.type='button';if(id)b.id=id;b.addEventListener('click',fn);return b};
 const heading=(p,t)=>put(p,el('h3',t));
 const showRaw=(p,title,src,open=false)=>{if(!src)return;const details=el('details');details.open=open;put(details,el('summary',title),el('div','Líneas '+src.lineStart+'–'+src.lineEnd,'sourcehead'),el('pre',src.text));put(p,details)};
 const options=(pairs)=>pairs.map(x=>Array.isArray(x)?x:[x,x]);
 const choose=(id,label,pairs,v,change,disabled=false)=>{const lab=el('label');const s=el('select');s.id=id;s.disabled=disabled;put(lab,el('span',label));for(const [val,display] of options(pairs)){const o=el('option',display);o.value=val;s.append(o)}s.value=v||'';if(change)s.addEventListener('change',()=>change(s.value));return put(lab,s)};
 const field=(id,label,v,change,kind='text',disabled=false)=>{const lab=el('label');const f=el(kind==='area'?'textarea':'input');f.id=id;if(kind!=='area')f.type=kind;f.maxLength=600;f.disabled=disabled;f.value=v||'';f.addEventListener('input',()=>change(f.value));return put(lab,el('span',label),f)};
 const yesNo=[['','Seleccionar…'],['si','Sí, confirmado'],['no','No'],['unknown','No evaluado / desconocido']];
 const blank=[['','Seleccionar…']];
 let r=null,p=null,c={},draft=null,query='',modalReturn=null,assessment=null;
 function pickPhase(v){if(draft)return;p=r.phases.find(x=>x.id===v)||null;c.phaseId=v;c.phaseConfirmed='';c.criteriaEvidence='';c.sourceAcknowledged='';assessment=null;query='';render()}
 const newC=(route)=>({synthetic:true,routeId:route.id,phaseId:''});
 function renderRoutes(){const n=$('routes');clear(n);for(const x of cat.routes){const b=btn(x.label,()=>{if(draft)return;r=x;p=null;c=newC(r);assessment=null;query='';render();},'route','route-'+x.id);b.disabled=!!draft;b.setAttribute('aria-pressed',String(r?.id===x.id));if(x.id.includes('menisco'))b.append(el('small',x.scope));n.append(b);}}
 function write(key,v){c[key]=v;const e=$('errors');if(e)clear(e);}
 function selector(key,label,values){return choose('ctx-'+key,label,[...blank,...values],c[key],v=>write(key,v),!!draft);}
 function answer(key,label){return choose('ctx-'+key,label,yesNo,c[key],v=>write(key,v),!!draft)}
 function input(key,label,kind='area'){return field('ctx-'+key,label,c[key],v=>write(key,v),kind,!!draft)}
 function demo(){if(!p)return;const x={synthetic:true,routeId:r.id,phaseId:p.id,caseId:'DEMO-01',side:'derecha',adult:'si',scopeConfirmed:'si',redFlags:'no',conflicting:'no',restrictionsConfirmed:'si',restrictions:'SIMULACIÓN: restricciones documentadas; respetar límites y órdenes de la fase ficticia.',phaseConfirmed:'si',criteriaEvidence:'SIMULACIÓN: criterios de entrada verificados manualmente para probar el flujo; no corresponde a una evaluación real.',sourceAcknowledged:'si',goal:'SIMULACIÓN: mejorar autonomía funcional respetando la fase.',surgeryDate:'2026-12-01',procedure:'SIMULACIÓN: '+r.scope,wound:'estable',loadOrder:'SIMULACIÓN: orden de carga de ejemplo documentada; no es una pauta clínica.',romOrder:'SIMULACIÓN: límites de ROM consignados en el caso ficticio.',braceOrder:'SIMULACIÓN: instrucciones de ayudas y órtesis consignadas.',approach:M.approaches[0],tissues:'SIMULACIÓN: tejidos, fijación y precauciones confirmados.',graft:M.grafts[0],graftDetails:'SIMULACIÓN: injerto y fijación confirmados.',pattern:M.patterns[0],meniscus:'medial',location:'SIMULACIÓN: localización documentada.',gtps:'compatible',irritability:'SIMULACIÓN: tolerancia al esfuerzo revisada.'};c=x;renderContext()}
 function renderContext(){const n=$('context');clear(n);if(!r){put(n,el('p','Elige una ruta.','placeholder'));return}
 put(n,el('h3','Datos y restricciones'),el('p',r.scope,'scope'));
 const phaseSelect=choose('phase','Fase confirmada por criterios',[...blank,...r.phases.map(x=>[x.id,x.name])],p?.id,pickPhase,!!draft);put(n,phaseSelect);
 if(!draft){const db=btn('Cargar datos ficticios',demo,'wide','demo');db.disabled=!p;put(n,db,el('small','Atajo para probar la interfaz; no equivale a valoración clínica.'))}
 const fields=el('div',null,'formgrid');put(fields,selector('caseId','Caso sintético',M.demoCases),selector('side','Lateralidad',['derecha','izquierda']),answer('adult','Adulto elegible'),answer('scopeConfirmed','Variante exacta confirmada'),answer('redFlags','¿Señales de alarma presentes?'),answer('conflicting','¿Restricciones conflictivas?'),answer('restrictionsConfirmed','Restricciones documentadas'),input('restrictions','Restricciones / permisos'));
 if(r.approach==='quirurgico')put(fields,input('surgeryDate','Fecha de cirugía (solo referencia)','date'),input('procedure','Procedimiento según informe'),selector('wound','Herida y recuperación',[['estable','Compatible / estable'],['no','No compatible'],['unknown','No evaluada']]),input('loadOrder','Orden de carga'),input('romOrder','ROM sin carga y bajo carga'),input('braceOrder','Ayudas u órtesis'));
 if(r.id==='rehab.tha.primaria')put(fields,selector('approach','Abordaje',M.approaches),input('tissues','Fijación, tejidos y precauciones'));
 if(r.id==='rehab.lca.menisco.reparacion')put(fields,selector('graft','Injerto',M.grafts),input('graftDetails','Fijación y procedimientos asociados'));
 if(r.id.includes('menisco.')){if(r.id.includes('reparacion'))put(fields,selector('pattern','Patrón de reparación',M.patterns));put(fields,selector('meniscus','Menisco',['medial','lateral','ambos']),input('location','Localización y características'))}
 if(r.id==='rehab.gtps.conservador')put(fields,selector('gtps','Categoría GTPS',[['compatible','Conservadora compatible'],['no','No compatible'],['unknown','No aclarada']]),input('irritability','Irritabilidad y tolerancia'));
 put(fields,answer('phaseConfirmed','Criterios de entrada confirmados'),input('criteriaEvidence','Evidencia ficticia de criterios'),answer('sourceAcknowledged','Fuente y límites revisados'),input('goal','Objetivo funcional individual'));put(n,fields);
 if(draft){put(n,el('p','Contexto bloqueado para preservar el borrador.','subtle'),btn('Cambiar contexto / reiniciar',()=>{if((draft.items.length||assessment||draft.safetyHold)&&!window.confirm('Se descartará este borrador y su reevaluación ficticia de la sesión. ¿Continuar?'))return;if(draft.safetyHold){c.redFlags='unknown';c.conflicting='unknown';c.restrictionsConfirmed='unknown'}draft=null;assessment=null;c.phaseConfirmed='';c.criteriaEvidence='';c.sourceAcknowledged='';render()},'wide','reset'))}
 else{put(n,el('div',null,'divider'),btn('Crear borrador desde biblioteca',()=>{const result=M.createDraft(cat,c);if(result.status==='BLOQUEADO'){errors($('errors'),result.reasons);return}draft=result;assessment=null;render();$('plan').scrollIntoView({block:'nearest'})},'primary wide','create'))}
 put(n,el('div'));n.lastChild.id='errors';n.lastChild.setAttribute('aria-live','polite');
 }
 function errors(parent,list){clear(parent);const box=el('div',null,'notice dangerbox');put(box,el('strong','No se puede continuar'));const ul=el('ul',null,'errorlist');for(const msg of list)put(ul,el('li',msg));put(box,ul);put(parent,box);}
 function renderQuickPhase(){
 const n=$('phase-quick');if(!n)return;clear(n);
 if(!r){n.hidden=true;return}n.hidden=false;
 const t=T.timeline(cat,r.id,p?.id,draft);
 const block=el('div',null,'phase-quick-inner');
 put(block,el('div',r.label,'phase-quick-route'),el('strong',t.current?'Fase '+t.position+' de '+t.total+' · '+(t.blocked?'Bloqueada por reevaluación':t.recorded?'Registrada (demo)':'En consulta'):'Fase por seleccionar'));
 if(t.current)put(block,el('span',t.current.name,'subtle'));
 put(n,block,btn('Ver trayecto',()=>$('phase-tracker')?.scrollIntoView({block:'start'}),'','quick-jump'));
 }
 function renderTracker(n){
 const t=T.timeline(cat,r.id,p?.id,draft);
 const wrap=el('section',null,'phase-tracker');wrap.id='phase-tracker';wrap.setAttribute('aria-label','Trayecto clínico de rehabilitación');
 put(wrap,el('h3','Trayecto de rehabilitación'));
 if(t.current){
  put(wrap,el('div','Fase '+t.position+' de '+t.total+' · '+(t.blocked?'Bloqueada por reevaluación':t.recorded?'Registrada en simulación':'En consulta (no confirmada)'),'phase-location'),el('p',t.current.name,'phase-current-name'));
 }else put(wrap,el('p','Selecciona una fase para consultar sus criterios.','subtle'));
 const list=el('div',null,'phase-track-list');
 for(const row of t.phases){
  const active=row.id===p?.id;const labels={no_evaluada:'Sin evaluar',en_consulta:'En consulta',registrada_simulacion:'Fase registrada (demo)',bloqueada_reevaluacion:'Bloqueada · reevaluar',anterior_sin_constancia:'Anterior · sin constancia',posterior_no_evaluada:'Posterior · sin evaluar'};
  const b=btn('',()=>pickPhase(row.id),'phase-step','track-'+row.id);b.disabled=!!draft;b.setAttribute('aria-pressed',String(active));if(active)b.setAttribute('aria-current','step');
  put(b,el('span','Fase '+row.position,'phase-num'),el('strong',row.name,'phase-step-name'),el('span',labels[row.status],'phase-step-status'));put(list,b);
 }
 put(wrap,list,el('p','La posición en la biblioteca no es un porcentaje de recuperación; ninguna fase anterior se da por cumplida.','subtle'));
 if(t.current){
  const nxt=el('div',null,'phase-next');put(nxt,el('strong',t.next?'Siguiente fase en la biblioteca':'Última fase de la ruta'),el('p',t.next?t.next.name:'Revisión individual de criterios de salida.',null),el('small','No se cambia por fecha ni por casillas marcadas.'));put(wrap,nxt);
  const adv=el('div',null,'phase-criteria');put(adv,el('h4',t.next?'Qué debe valorar antes de avanzar':'Qué debe valorar antes del cierre'));
  // Literal completo: nunca se infiere un checklist de frases ambiguas.
  put(adv,el('p',t.current.advance.text.replace(/\*\*/g,'').replace(/^- /,''),'phase-literal'),el('small','Fuente exacta · líneas '+t.current.advance.lineStart+'–'+t.current.advance.lineEnd));
  if(draft?.safetyHold){
   put(adv,el('div',T.holdMessage(draft.safetyHold.reason),'notice dangerbox'),el('p','No se habilitan ejercicios ni revisión del borrador. Reinicia el contexto ficticio para una nueva valoración.','subtle'));
  }else if(draft){
   if(!T.isCurrent(cat,draft,M,assessment))assessment=null;
   const rec=assessment?.record||{criteria:'no_evaluado',restrictions:'no_evaluado',response:'no_evaluado',alarm:'no_evaluado',evidence:''};
   const set=(k,v)=>{rec[k]=v;assessment=null;if((k==='alarm'&&v==='si')||(k==='restrictions'&&v==='incompatible')){const x=T.holdDraft(cat,draft,M,k==='alarm'?'ALARMA':'RESTRICCIONES_CONFLICTIVAS');if(x.ok){draft=x.draft;render();return}}const result=$('track-result');if(result){clear(result);put(result,el('p','Cambios pendientes de reevaluación simulada.','subtle'))}};
   put(adv,choose('track-criteria','Criterios de salida',[['no_evaluado','No evaluados'],['parcial','Parciales'],['no_cumple','No se cumplen'],['consignado','Todos consignados por evaluador ficticio']],rec.criteria,v=>set('criteria',v)),
     choose('track-response','Respuesta clínica documentada',[['no_evaluado','No evaluada'],['compatible','Compatible con los criterios de la fuente'],['incompatible','No compatible']],rec.response,v=>set('response',v)),
     choose('track-restrictions','Restricciones vigentes / permisos',[['no_evaluado','No reevaluados'],['compatible','Compatibles según orden documentada'],['incompatible','Conflicto o permiso insuficiente']],rec.restrictions,v=>set('restrictions',v)),
     choose('track-alarm','Señales de alarma en esta reevaluación',[['no_evaluado','No evaluadas'],['no','No reportadas tras evaluación ficticia'],['si','Presentes']],rec.alarm,v=>set('alarm',v)),
     field('track-evidence','Evidencia ficticia y dato pendiente',rec.evidence,v=>set('evidence',v),'area'));
   const result=el('div');result.id='track-result';result.setAttribute('aria-live','polite');
   function showAssessment(x){clear(result);put(result,el('div',x.message,x.status==='ALARMA'||!x.ok?'notice dangerbox':x.status.startsWith('CONSIDERAR')?'notice okbox':'notice'))}
   if(assessment)showAssessment(assessment);
   put(adv,btn('Registrar reevaluación ficticia',()=>{const x=T.evaluate(cat,draft,M,rec);assessment=x.ok?x:null;showAssessment(x)},'wide','track-assess'),result,el('small','Solo memoria de esta sesión. No actualiza la fase, el expediente, el plan ni su revisión.'));
  }else put(adv,el('p','Confirma los datos y crea un borrador ficticio para registrar la reevaluación.','subtle'));
  put(wrap,adv);
 }
 put(n,wrap);
 }
 function renderClinical(){const n=$('clinical');clear(n);if(!r){put(n,el('h2','Biblioteca por fase'),el('p','Selecciona una ruta y una fase. La semana no autoriza avanzar.','placeholder'));return}
 put(n,el('h2',r.label),el('p',r.scope,'subtle'));renderTracker(n);
 const refs=el('details');put(refs,el('summary','Encuadre, seguridad y referencias de la ruta'));for(const x of r.reference)showRaw(refs,x.title,x.source);put(n,refs);
 if(!p){put(n,el('div','Elige explícitamente una fase. No se asigna automáticamente.','notice'));return}
 put(n,el('div',(draft?.safetyHold?'BORRADOR BLOQUEADO · reevaluación':draft?'CRITERIOS CONFIRMADOS EN SIMULACIÓN':'FASE SELECCIONADA · verificar criterios'),'sourcehead'),el('h3',p.name,'phase-title'),el('div','Restricciones de mayor protección y órdenes documentadas prevalecen; no usar el calendario como permiso.','notice'));
 showRaw(n,'Criterios de entrada / previo',p.prior);showRaw(n,'Todavía no · límites y precauciones',p.restrictions);showRaw(n,'Texto original íntegro de la fase',p.source);
 put(n,el('div',null,'divider'),el('h3','Menú de la fase'),el('small','Seleccionar individualmente; no acumulativo ni automáticamente trasladable.'));
 const filter=el('input');filter.type='search';filter.id='filter';filter.placeholder='Buscar ejercicio o grupo';filter.setAttribute('aria-label','Buscar ejercicio');filter.value=query;
 const rows=el('div');rows.id='rowList';filter.addEventListener('input',()=>{query=filter.value;renderRows(rows)});put(n,filter,rows);renderRows(rows);}
 function doseChips(parent,dose){for(const d of dose)put(parent,el('span',d,'pill'));}
 function renderRows(n){clear(n);const normalized=query.toLocaleLowerCase();const rows=p.rows.filter(x=>(x.name+' '+x.group).toLocaleLowerCase().includes(normalized));put(n,el('p',rows.length+' elementos · '+rows.filter(x=>x.mode==='ejercicio_candidato').length+' candidatos con dosis de fuente','count'));let group='';
 for(const row of rows){if(group!==row.group){group=row.group;put(n,el('div',group,'group'))}const card=el('article',null,'exercise');put(card,el('h4',row.name),el('p',row.text.replace(/\*\*/g,'')));doseChips(card,row.dose);if(row.mode!=='ejercicio_candidato')put(card,el('p',row.reason,'subtle'));showRaw(card,'Fuente exacta',row.source);const added=draft?.items.some(x=>x.id===row.id);const chooseBtn=btn(added?'En borrador':'Seleccionar',()=>openModal(row),'wide',row.id);chooseBtn.disabled=!draft||draft.status!=='BORRADOR'||added||row.mode!=='ejercicio_candidato';put(card,chooseBtn);put(n,card)}
 }
 function openModal(row,item){if(draft?.status!=='BORRADOR')return;modalReturn=document.activeElement;const n=$('modalBody');clear(n);$('modalTitle').textContent=(item?'Editar · ':'Seleccionar · ')+row.name;put(n,el('p','Dosis y texto originales; cualquier ajuste exige una justificación del fisioterapeuta ficticio.','subtle'));doseChips(n,row.dose);
 const current={id:row.id,compatible:item?.compatible||'',note:item?.note||'',setting:item?.setting||'',doseMode:item?.doseMode||'fuente',manualDose:item?.manualDose||'',changeReason:item?.changeReason||''};
 put(n,choose('item-compatible','¿Compatible con las restricciones del caso?',yesNo,current.compatible,v=>current.compatible=v),
 field('item-note','Motivo de selección / compatibilidad',current.note,v=>current.note=v,'area'),
 choose('item-setting','Entorno',[...blank,['clinica','Clínica'],['casa','Casa'],['no_asignado','No asignado']],current.setting,v=>current.setting=v));
 const manual=el('div');
 put(n,choose('item-dose','Dosis',[['fuente','Literal de la biblioteca'],['ajuste_manual','Ajuste manual (no generado)']],current.doseMode,v=>{current.doseMode=v;manual.hidden=v!=='ajuste_manual'}));put(manual,field('manual-dose','Dosis ajustada (especificar unidades)',current.manualDose,v=>current.manualDose=v,'area'),field('reason','Justificación del ajuste',current.changeReason,v=>current.changeReason=v,'area'));manual.hidden=current.doseMode!=='ajuste_manual';put(n,manual);
 const err=el('div');err.id='item-errors';err.setAttribute('aria-live','polite');
 put(n,err,put(el('div',null,'buttons'),btn('Cancelar',closeModal,'','cancel-item'),btn(item?'Guardar ajuste ficticio':'Agregar al borrador',()=>{const x=(item?M.editItem:M.addItem)(cat,draft,current);if(!x.ok){errors(err,x.reasons);return}draft=x.draft;closeModal();renderPlan();renderClinical()},'primary','accept-item')));$('modal').hidden=false;$('item-compatible').focus()}
 function closeModal(){ $('modal').hidden=true;modalReturn?.focus();modalReturn=null;}
 document.addEventListener('keydown',e=>{if(!$('modal').hidden&&e.key==='Escape'){closeModal();return}if(!$('modal').hidden&&e.key==='Tab'){const nodes=[...$('modal').querySelectorAll('button, input, select, textarea')].filter(x=>!x.closest('[hidden]')&&!x.disabled);if(e.shiftKey&&document.activeElement===nodes[0]){e.preventDefault();nodes.at(-1).focus()}else if(!e.shiftKey&&document.activeElement===nodes.at(-1)){e.preventDefault();nodes[0].focus()}}});
 function renderPlan(){const n=$('plan');clear(n);put(n,el('h2','Borrador editable'));if(!draft){put(n,el('p','Sin ejercicios seleccionados. Primero confirma los datos y crea el borrador.','placeholder'));return}
 const held=!!draft.safetyHold;const reviewed=!held&&M.isReviewed(draft);put(n,el('div',held?'Bloqueado · reevaluar':reviewed?'Revisión simulada · NO prescripción':'Borrador · requiere revisión','status'),el('p',r.label+' · '+draft.context.side),el('p',p.name,'subtle'),el('h3','Objetivo funcional'),el('p',draft.objective),el('div',null,'divider'),el('h3',draft.items.length+(draft.items.length===1?' ejercicio seleccionado':' ejercicios seleccionados')));
 if(held)put(n,el('div',T.holdMessage(draft.safetyHold.reason),'notice dangerbox'));
 if(!draft.items.length)put(n,el('p','No se seleccionó ningún ejercicio automáticamente.','placeholder'));
 for(const item of draft.items){const row=p.rows.find(x=>x.id===item.id);const card=el('article',null,'exercise');put(card,el('h4',row.name),el('small',item.setting==='no_asignado'?'Entorno no asignado':item.setting));if(item.doseMode==='fuente')doseChips(card,row.dose);else put(card,el('div','Ajuste manual: '+item.manualDose,'notice'),el('p',item.changeReason,'subtle'));put(card,el('p',item.note,'subtle'));showRaw(card,'Fuente original',row.source);if(!held)put(card,put(el('div',null,'buttons'),btn('Editar',()=>openModal(row,item),'','edit-'+item.id),btn('Quitar',()=>{draft=M.removeItem(draft,item.id);renderPlan();renderClinical()},'danger','remove-'+item.id)));put(n,card)}
 const revBox=el('label',null,'check');const chk=el('input');chk.type='checkbox';chk.id='review-check';chk.checked=reviewed;chk.disabled=reviewed||held;put(revBox,chk,el('span','Confirmo revisión del caso ficticio completo.'));const err=el('div');err.id='review-errors';err.setAttribute('aria-live','polite');const rev=btn(reviewed?'Revisión simulada registrada':'Revisar borrador ficticio',()=>{const x=M.reviewMock(cat,draft,chk.checked);if(!x.ok){errors(err,x.reasons);return}draft=x.draft;renderPlan()},'primary wide','review');rev.disabled=reviewed||held;
 put(n,el('div',null,'divider'),revBox,rev,err,el('p','Cualquier edición invalida la revisión simulada. No se guarda al cerrar la página.','subtle'));const off=put(el('div',null,'buttons'),...['Guardar plan','Exportar / PDF','Enviar a rutina'].map(t=>{const b=btn(t,()=>M.disabledAction());b.disabled=true;return b}));put(n,off);
 }
 function render(){renderRoutes();renderContext();renderClinical();renderPlan();renderQuickPhase()}
 $('theme').addEventListener('click',()=>{document.body.dataset.theme=document.body.dataset.theme==='dark'?'light':'dark';$('theme').textContent=document.body.dataset.theme==='dark'?'Claro':'Oscuro'});
 async function boot(){try{if(!T)throw new Error('Componente de seguimiento no disponible.');const err=M.validateCatalog(cat);if(err.length)throw new Error(err.join('; '));if(!await M.verifyIntegrity(cat))throw new Error('No se pudo verificar la huella SHA-256 del catálogo.');M.deepFreeze(cat);render();$('foot').textContent='Fuente: biblioteca_rehab_ortopedia.md · '+cat.sourceBlob.slice(0,8)+' · Base '+cat.baselineCommit.slice(0,7)+' · sesión local sin almacenamiento';}catch(e){clear($('main'));put($('main'),el('div','Catálogo bloqueado: '+e.message,'notice dangerbox'))}}
 boot();
})();
