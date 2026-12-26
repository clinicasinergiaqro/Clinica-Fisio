/* ---- SIGNOS ---- */
/* ============================================================================
   MÓDULO _VCAP v2 (render simplificado tejido-aware) — issue #736 + simplificación UX
   Conserva el MODELO DE SALIDA intacto: _VCAP_EST / _vcapPushEst / _vcapHallazgos /
   espejo de texto / estados / procedencia / _altaVcapSnap-Restore. Downstream
   (Historia/SOAP/Reporte/PDF) NO cambia (lee valoracion.hallazgos + texto).
   UX: zona+lado heredados (barra «Cambiar zona»), favoritos (máx 6) + buscador,
   «Ver todas» = categorías plegables cerradas, al elegir estructura se oculta el
   catálogo y se muestran solo sus hallazgos, cada hallazgo agregado se contrae con
   editar/eliminar, reproducción/observación en «＋ detalle». Mismo criterio en los 3.
   ============================================================================ */

/* lados: pal/sig admiten Central (línea media); prb mantiene No aplica */
var _VCAP_LADOSPAL=['Derecho','Izquierdo','Bilateral','Central / línea media'];
/* tejidos ofrecidos en el selector "Otro" (solo cuando el tejido es ambiguo/desconocido) */
var _VCAP_TEJ_OTRO=['musculo','tendon','ligamento','articulacion','hueso','bursa','fascia','nervio','cutaneo','vaina'];
/* concordancia de género (signos) */
var _SIG_FEM={'Equimosis':1};
var _ZN_FEM={rodilla:1,lumbar:1,muneca_mano:1,cadera:1,dorsal:1,cuello:1};

function _vcapFindFor(tej){ return _VCAP_FIND[tej]||_VCAP_FIND.musculo; }
function _vcapEsNeg(h){ return /^sin\b/i.test(String(h||'')); } /* P1.1: hallazgo negativo (excluyente) */
/* P1.1 (2ª auditoría): EJE semántico de un hallazgo. La exclusión es por ATRIBUTO:
   ausencia de dolor y engrosamiento palpable SÍ coexisten (ejes distintos). Mismo eje con
   polaridad opuesta = contradicción; ejes de valor único (pulso/llenado) = un solo valor. */
function _vcapAxis(h){ var n=_qaNorm(h);
  if(/\bsin (alteracion|hallazgos)\b/.test(n)) return {ax:'*',neg:true};      /* negación global (piel «Sin alteración») */
  if(/^pulso\b/.test(n)) return {ax:'pulso',neg:false,excl:true};              /* valor único */
  if(/^llenado\b/.test(n)) return {ax:'llenado',neg:false,excl:true};          /* valor único */
  var neg=/^sin\b/.test(n);
  if(/sintomas reproducidos/.test(n)||/tinel/.test(n)) return {ax:'reproduccion',neg:neg};
  if(/dolor/.test(n)) return {ax:'dolor',neg:neg};
  return {ax:'ot:'+n,neg:neg}; /* eje propio: engrosamiento, tumefacción, calor, crepitación, banda, espasmo, tensión… */
}
function _vcapHallConflict(a,b){ if(a===b) return false; var x=_vcapAxis(a),y=_vcapAxis(b);
  if(x.ax==='*'||y.ax==='*') return true;   /* la negación global riñe con cualquier otro hallazgo */
  if(x.ax!==y.ax) return false;             /* ejes distintos → coexisten */
  if(x.excl||y.excl) return true;           /* dos valores distintos de un eje de valor único */
  return x.neg!==y.neg; }                    /* mismo eje: negación + positivo = contradicción (dos positivos coexisten) */
function _vcapRegFem(z){ return !!(_VCAP_FEM&&_VCAP_FEM[z]); }
function _vcapPalStruct(zona,name){ var c=_vcapCat(zona),p=(c&&c.pal)||[]; for(var i=0;i<p.length;i++){ if(p[i].n===name) return p[i]; } return null; }
function _vcapPalChip(s){ return '<button type="button" class="vcap-chip" onclick="_vcapPalPick(\''+_vcapEsc(s.n)+'\')">'+_vcapHt(s.n)+'</button>'; }
function _vcapPrbChip(s,isOtros){ return '<button type="button" class="vcap-chip" onclick="_vcapPrbPick(\''+_vcapEsc(s.n)+'\','+(isOtros?1:0)+')">'+_vcapHt(s.n)+'</button>'; }

/* ====== barra de zona + lado (heredados) — punto 1 ====== */
function _vcapZonaBar(sec){
  var z=_vcapSecZona(sec), lbl=_vcapCap(_vcapZS(z)||z), lado=_qaSide(sec);
  if(_VCAP[sec].zonaOpen){
    var chips=_VCAP_ZOPC.map(function(zz){return '<button type="button" class="vcap-bc'+(z===zz?' on':'')+'" onclick="_vcapPickZona(\''+sec+'\',\''+zz+'\')">'+_vcapHt(_VCAP_ZS[zz]||zz)+'</button>';}).join('');
    return '<div class="vcap-sl">Zona del cuerpo</div><div class="vcap-chips">'+chips+'</div><div style="margin-top:5px"><button type="button" class="vcap-chip" onclick="_vcapToggleZona(\''+sec+'\')">Listo</button></div>';
  }
  return '<div class="vcap-zbar" style="display:flex;align-items:center;gap:8px;background:#f3f6fb;border:1px solid #d9e2f1;border-radius:9px;padding:7px 10px;margin:2px 0 8px;font-size:12.5px;color:#2c3e66"><span style="flex:1;min-width:0">📍 <b>'+_vcapHt(lbl)+'</b>'+(lado?(' · lado '+_vcapHt(lado.toLowerCase())):'')+'</span><button type="button" class="vcap-chip" onclick="_vcapToggleZona(\''+sec+'\')">Cambiar zona</button></div>';
}
function _vcapPickZona(sec,z){ if(!_VCAP[sec])return; _VCAP[sec].zona=z; _VCAP[sec].zonaOpen=false; _VCAP[sec].build=null; _vcapRenderSec(sec); }
function _vcapToggleZona(sec){ if(!_VCAP[sec])return; _VCAP[sec].zonaOpen=!_VCAP[sec].zonaOpen; _vcapRenderSec(sec); }

/* ====== hallazgos agregados, contraídos, con editar/eliminar — punto 6 ====== */
function _vcapAddedList(sec){
  var arr=_VCAP_EST[sec]||[]; var editId=_VCAP[sec].build&&_VCAP[sec].build._editId;
  var vis=arr.filter(function(o){return o.id!==editId;}); if(!vis.length) return '';
  var cap=sec==='sig'?'Sig':sec==='pal'?'Pal':'Prb';
  var rows=vis.map(function(o){
    return '<div style="display:flex;align-items:center;gap:6px;background:#fff;border:1px solid #e2e8f2;border-radius:8px;padding:6px 8px;margin-bottom:5px">'+
      '<span style="flex:1;min-width:0;font-size:12.5px;color:#2b3444;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">'+_vcapHt(o.texto||'')+'</span>'+
      '<button type="button" onclick="_vcapEdit'+cap+'(\''+_vcapEsc(o.id)+'\')" title="Editar" style="border:1px solid #d9e2f1;background:#f3f6fb;border-radius:7px;min-width:36px;height:34px;font-size:14px;cursor:pointer">✏️</button>'+
      '<button type="button" onclick="_vcapDelEntry(\''+sec+'\',\''+_vcapEsc(o.id)+'\')" title="Quitar" style="border:1px solid #f0d2d2;background:#fdeeee;border-radius:7px;min-width:36px;height:34px;font-size:14px;cursor:pointer">🗑️</button>'+
      '</div>';
  }).join('');
  return '<div style="margin:4px 0 8px">'+rows+'</div>';
}
function _vcapRebuildText(sec){ /* 3ª auditoría: BLOQUES INDEPENDIENTES. El texto MANUAL (_manual) y el bloque GENERADO (_genBlock) viven por separado en el estado. El bloque generado es SIEMPRE el join determinista de _VCAP_EST y su contenido NUNCA se re-parsea del campo. Si el fisio editó a mano el texto generado, el bloque previo deja de coincidir → se CONSERVA el _manual conocido y el bloque se regenera del dato estructurado (sin contradicciones ni líneas huérfanas). Captura ediciones del texto manual libre (antes o después del bloque) por coincidencia exacta del bloque previo; si no coincide, conserva el manual previo. */
  var S=_VCAP[sec]||{}; var field=(_vcapGet(sec)||''); var prevGen=S._genBlock||'';
  if(!prevGen){ S._manual=field; }
  else { var k=field.lastIndexOf(prevGen);
    if(k>=0){ var pre=field.slice(0,k), post=field.slice(k+prevGen.length);
      if(pre.slice(-1)==='\n') pre=pre.slice(0,-1); else if(post.charAt(0)==='\n') post=post.slice(1);
      S._manual=pre+post; }
    /* else: el bloque previo no está intacto (edición manual del texto generado) → conserva S._manual */ }
  if(typeof S._manual!=='string') S._manual='';
  var gen=(_VCAP_EST[sec]||[]).map(function(o){return o.texto||'';}).filter(Boolean).join('; ');
  S._genBlock=gen;
  _vcapSet(sec,(S._manual&&gen)?(S._manual+'\n'+gen):(S._manual||gen)); }
function _vcapRemoveEst(sec,id){ var arr=_VCAP_EST[sec]||[]; for(var i=0;i<arr.length;i++){ if(arr[i].id===id){ arr.splice(i,1); return; } } }
function _vcapDelEntry(sec,id){ _vcapRemoveEst(sec,id); _vcapRebuildText(sec); _vcapRenderSec(sec); }
function _vcapBack(sec){ if(_VCAP[sec]) _VCAP[sec].build=null; _vcapRenderSec(sec); }

/* favoritos por región (1 toque, máx 6, sin saturar) — punto 2 */
function _vcapFavChips(sec,cat){
  var favs=(cat&&cat.fav)||[], pool=(sec==='pal')?((cat&&cat.pal)||[]):([].concat((cat&&cat.prueba)||[],(cat&&cat.otros)||[])), map={};
  pool.forEach(function(s){ map[s.n]=s; });
  var out=favs.filter(function(n){return map[n];}).slice(0,6).map(function(n){ var s=map[n]; if(sec==='pal') return _vcapPalChip(s); var isO=((cat&&cat.otros)||[]).some(function(x){return x.n===n;}); return _vcapPrbChip(s,isO?1:0); });
  return out.length?out.join(''):'<span style="font-size:11.5px;color:#8a93a3">— usa el buscador o «Ver todas»</span>';
}

/* lista completa: «Ver todas» → categorías plegables individuales (cerradas) — punto 3 */
function _vcapListHTML(sec){
  if(sec==='pal'){
    var z=_vcapSecZona('pal'), cat=_vcapCat(z), pal=(cat&&cat.pal)||[], q=(_VCAP.pal.q||'').trim();
    if(q){ var qn=_qaNorm(q); var hits=pal.filter(function(s){ return _qaNorm(s.n).indexOf(qn)>=0 || (s.a||[]).some(function(a){return _qaNorm(a).indexOf(qn)>=0;}); });
      var tail='<button type="button" class="vcap-chip add" onclick="_vcapPalPick(\'Otro\')">Otro…</button>';
      if(!hits.length) return '<div class="vcap-falta" style="margin-top:6px">Sin coincidencias.</div><div class="vcap-chips" style="margin-top:6px">'+tail+'</div>';
      return '<div class="vcap-chips" style="margin-top:6px">'+hits.map(_vcapPalChip).join('')+tail+'</div>';
    }
    var byg={}; pal.forEach(function(s){ var g=(_VCAP_TEJ[s.t]&&_VCAP_TEJ[s.t].g)||'otras'; (byg[g]=byg[g]||[]).push(s); });
    var inner=''; _VCAP_GRUPOS.forEach(function(gp){ var arr=byg[gp[0]]; if(arr&&arr.length) inner+='<details class="vcap-more"><summary>'+_vcapHt(gp[1])+' ('+arr.length+')</summary><div class="vcap-chips">'+arr.map(_vcapPalChip).join('')+'</div></details>'; });
    inner+='<div class="vcap-chips" style="margin-top:8px"><button type="button" class="vcap-chip add" onclick="_vcapPalPick(\'Otro\')">Otro…</button></div>';
    return '<details class="vcap-more"><summary>Ver todas las estructuras</summary>'+inner+'</details>';
  }
  if(sec==='prb'){
    var cz=_vcapSecZona('prb'), c=_vcapCat(cz), pru=(c&&c.prueba)||[], otr=(c&&c.otros)||[], qq=(_VCAP.prb.q||'').trim();
    if(qq){ var qn2=_qaNorm(qq); var all=pru.map(function(x){return [x,0];}).concat(otr.map(function(x){return [x,1];}));
      var hh=all.filter(function(p){ var s=p[0]; return _qaNorm(s.n).indexOf(qn2)>=0 || (s.a||[]).some(function(a){return _qaNorm(a).indexOf(qn2)>=0;}); });
      var t2='<button type="button" class="vcap-chip add" onclick="_vcapPrbPick(\'Otra\')">Otra…</button>';
      if(!hh.length) return '<div class="vcap-falta" style="margin-top:6px">Sin coincidencias.</div><div class="vcap-chips" style="margin-top:6px">'+t2+'</div>';
      return '<div class="vcap-chips" style="margin-top:6px">'+hh.map(function(p){return _vcapPrbChip(p[0],p[1]);}).join('')+t2+'</div>';
    }
    var inner2='<div class="vcap-chips">'+pru.map(function(x){return _vcapPrbChip(x,0);}).join('')+'<button type="button" class="vcap-chip add" onclick="_vcapPrbPick(\'Otra\')">Otra…</button></div>';
    if(otr.length) inner2+='<div class="vcap-sl" style="margin-top:6px">Reglas / tamiz / función</div><div class="vcap-chips">'+otr.map(function(x){return _vcapPrbChip(x,1);}).join('')+'</div>';
    return '<details class="vcap-more"><summary>Ver todas las pruebas</summary>'+inner2+'</details>';
  }
  return '';
}
function _vcapSearch(sec,q){ if(_VCAP[sec]) _VCAP[sec].q=q; var el=document.getElementById('vcap-'+sec+'-list'); if(el) el.innerHTML=_vcapListHTML(sec); }
/* aviso de profundas: contextual y breve — punto 7 */
function _vcapDeepNote(cat){ var pr=(cat&&cat.prof)||[]; if(!pr.length) return ''; var nm=pr.slice(0,4).map(function(x){return _vcapHt(x.n);}).join(', '); return '<div style="font-size:11.5px;color:#55617a;background:#eef2fb;border:1px solid #d3deef;border-radius:8px;padding:6px 9px;margin-top:8px">🔒 Profundas ('+nm+(pr.length>4?'…':'')+'): regístralas en <b>Pruebas especiales</b> o informe, no como palpadas.</div>'; }

/* selector de tejido (solo para "Otro", cuando es ambiguo) */
function _vcapTejSelHTML(b){ return '<div class="vcap-sl">Tipo de tejido</div>'+_VCAP_TEJ_OTRO.map(function(t){ var lbl=(_VCAP_TEJ[t]&&_VCAP_TEJ[t].lbl)||t; return '<button type="button" class="vcap-bc'+(b.tejido===t?' on':'')+'" onclick="_vcapPalTej(\''+t+'\')">'+_vcapHt(lbl)+'</button>'; }).join(''); }

/* ====== SIGNOS ====== */
function _vcapBodySig(S){ if(S.estado!=='con'){ return S.estado==='noeval'?_vcapMotivoHTML('sig'):''; }
  var html=_vcapZonaBar('sig')+_vcapAddedList('sig');
  var b=S.build;
  if(b){ html+='<div class="vcap-builder"><button type="button" class="vcap-chip" style="margin-bottom:6px" onclick="_vcapBack(\'sig\')">‹ Volver</button>'+
    '<div class="vcap-bn">🔴 '+_vcapHt(b.signo)+'<span class="vcap-breg">'+_vcapHt(_vcapZS(b.zona))+'</span></div>'+
    (b.signo==='Otro'?'<div class="vcap-sl">¿Cuál signo?</div><input class="vcap-in" value="'+_vcapHt(b.otro||'')+'" oninput="_vcapField(\'sig\',\'otro\',this.value)" placeholder="Describe el signo">':'')+
    _vcapSub('Intensidad (opcional)',_VCAP_INTENS,b.inten,'_vcapSigB(\'inten\',')+
    _vcapTog('¿Dónde? (puedes marcar varias)',_VCAP_REG,b.region,'_vcapSigRegion(')+
    _vcapSub('Lado',_VCAP_LADOS,b.lado,'_vcapSigB(\'lado\',')+
    '<details class="vcap-more"><summary>＋ Otros signos (opcional)</summary>'+_vcapTog('',_VCAP_SIGNOS.filter(function(x){return x!==b.signo&&x!=='Otro';}),b.extra,'_vcapSigExtra(')+'</details>'+
    _vcapAddBtn('sig',_vcapFaltanSig(b),'_vcapSigAdd()')+'</div>';
    return html;
  }
  html+='<div class="vcap-gl">Elige un signo</div><div class="vcap-chips">'+_VCAP_SIGNOS.map(function(s){return '<button type="button" class="vcap-chip" onclick="_vcapSigPick(\''+_vcapEsc(s)+'\')">'+_vcapHt(s)+'</button>';}).join('')+'</div>';
  return html;
}
function _vcapSigPick(s){_VCAP.sig.build={signo:s,inten:'',region:[],lado:_qaSide('sig'),extra:[],otro:'',zona:_vcapSecZona('sig')};_vcapRenderSec('sig');}
function _vcapSigRegion(v){var b=_VCAP.sig.build;if(!b.region||!b.region.push)b.region=[];var i=b.region.indexOf(v);if(i<0)b.region.push(v);else b.region.splice(i,1);_vcapRenderSec('sig');}
function _vcapSigB(k,v){var b=_VCAP.sig.build;b[k]=(b[k]===v?'':v);_vcapRenderSec('sig');}
function _vcapSigExtra(v){var b=_VCAP.sig.build,i=b.extra.indexOf(v);if(i<0)b.extra.push(v);else b.extra.splice(i,1);_vcapRenderSec('sig');}
function _vcapAdjGrado(base,masc){var low=String(base||'').toLowerCase();return masc?low.replace(/ada$/,'ado'):low;}
function _vcapLadoConc(lado,masc){var l=String(lado||'').toLowerCase();if(!l||l==='bilateral')return l;return masc?l:l.replace(/o$/,'a');}
function _vcapRegConc(r){var s=String(r||'');if(/^regi/i.test(s)||/^difus/i.test(s))return s.toLowerCase();return 'región '+s.toLowerCase();}
function _vcapEditSig(id){ var arr=_VCAP_EST.sig||[],o=null; for(var i=0;i<arr.length;i++)if(arr[i].id===id){o=arr[i];break;} if(!o)return;
  _VCAP.sig.zona=o.zona; var isStd=_VCAP_SIGNOS.indexOf(o.estructura)>=0;
  _VCAP.sig.build={signo:(isStd?o.estructura:'Otro'),otro:(isStd?'':o.estructura),inten:(o.grado||''),region:(o.region||[]).slice(),lado:o.lado,extra:(o.extra||[]).slice(),zona:o.zona,_editId:id};
  _vcapRenderSec('sig'); }
function _vcapSigAdd(){var b=_VCAP.sig.build;if(!b)return;if(_vcapFaltanSig(b).length)return;
  var sig=b.signo==='Otro'?b.otro.trim():b.signo;
  var masc=!_SIG_FEM[sig], mascZona=!_ZN_FEM[b.zona];
  var p=[sig];
  if(b.inten)p.push(_vcapAdjGrado(b.inten,masc));
  var zn=_vcapZN(b.zona);
  var regs=(b.region||[]).map(_vcapRegConc);
  if(regs.length){var loc=_vcapUnir(regs);if(zn)loc=loc+' '+zn;p.push('en '+loc);}else if(zn){p.push(zn);}
  var ladoT=_vcapLadoConc(b.lado,mascZona);if(ladoT)p.push(ladoT);
  var line=p.join(' ');if(b.extra.length)line+=', con '+b.extra.map(function(x){return x.toLowerCase();}).join(', ');
  var lineText=_vcapCap(line), lineN=_qaNorm(lineText);
  if((_VCAP_EST.sig||[]).some(function(x){return x.id!==b._editId && _qaNorm(x.texto||'')===lineN;})){ if(typeof showToast==='function')showToast('Ese signo ya está registrado con esos datos','warning'); return; }
  var entry={estructura:sig,grado:(b.inten||''),region:(b.region||[]).slice(),extra:(b.extra||[]).slice(),lado:b.lado,zona:b.zona,texto:lineText};
  if(b._editId){ var o0=null;(_VCAP_EST.sig||[]).forEach(function(x){if(x.id===b._editId)o0=x;}); if(o0){ entry.id=o0.id; if(o0.procedencia)entry.procedencia=o0.procedencia; if(o0.fechaAlta)entry.fechaAlta=o0.fechaAlta; if(o0.fuente)entry.fuente=o0.fuente; if(o0.reeval)entry.reeval=o0.reeval; } _vcapRemoveEst('sig',b._editId); }
  _vcapPushEst('sig',entry);
  _vcapRebuildText('sig');_VCAP.sig.estado='con';_VCAP.sig.build=null;_vcapRenderSec('sig');}

/* ====== PALPACIÓN / EXPLORACIÓN (tejido-aware) ====== */
function _vcapBodyPal(S){ if(S.estado!=='con'){ return S.estado==='noeval'?_vcapMotivoHTML('pal'):''; }
  var z=_vcapSecZona('pal'), cat=_vcapCat(z);
  var html=_vcapZonaBar('pal')+_vcapAddedList('pal');
  var b=S.build;
  if(b){ html+=_vcapPalBuilder(b,cat); return html; } /* punto 4: al elegir estructura, ocultar catálogo */
  html+='<input class="vcap-in" id="vcap-pal-q" placeholder="Buscar estructura (p.ej. peroneos, troquíter, aquiles)" value="'+_vcapHt(S.q||'')+'" oninput="_vcapSearch(\'pal\',this.value)">';
  html+='<div class="vcap-gl">⭐ Frecuentes</div><div class="vcap-chips">'+_vcapFavChips('pal',cat)+'</div>';
  html+='<div id="vcap-pal-list">'+_vcapListHTML('pal')+'</div>';
  html+=_vcapDeepNote(cat);
  return html;
}
function _vcapPalBuilder(b,cat){
  var tej=b.tejido, teLbl=tej?((_VCAP_TEJ[tej]&&_VCAP_TEJ[tej].lbl)||tej):'';
  var h='<div class="vcap-builder"><button type="button" class="vcap-chip" style="margin-bottom:6px" onclick="_vcapBack(\'pal\')">‹ Volver</button>'+
    '<div class="vcap-bn">📍 '+(b.name==='Otro'?'Otra estructura':_vcapHt(b.name))+(teLbl?' · <span style="font-weight:600;color:#55617a;font-size:11px">'+_vcapHt(teLbl)+'</span>':'')+'<span class="vcap-breg">'+_vcapHt(_vcapZS(b.zona))+'</span></div>';
  if(b.name==='Otro'){ h+='<div class="vcap-sl">Nombre</div><input class="vcap-in" value="'+_vcapHt(b.custom||'')+'" oninput="_vcapField(\'pal\',\'custom\',this.value)" placeholder="estructura / sitio">'+_vcapTejSelHTML(b); }
  if(cat&&cat.dedos){ var dl=(cat.dedos==='pie')?_VCAP_DEDOS_PIE:_VCAP_DEDOS_MANO; h+=_vcapSub('Dedo (si aplica)',dl,b.dedo,'_vcapPalDedo('); }
  if(b.struct&&b.struct.sub&&b.struct.sub.length) h+=_vcapSub('Sublocalización (opcional)',b.struct.sub,b.subloc,'_vcapPalSubloc(');
  if(tej){ var pool=((cat&&cat.pal)||[]).filter(function(x){return x.t===tej&&x.n!==b.name;}); if(pool.length) h+=_vcapTog('¿Otras con lo mismo? (mismo tejido)',pool.map(function(x){return x.n;}),b.extra||[],'_vcapPalExtra('); }
  if(tej){ h+=_vcapTog('Hallazgo (marca varios)',_vcapFindFor(tej),b.hall||[],'_vcapPalHall('); if((b.hall||[]).indexOf('Otro')>=0) h+='<input class="vcap-in" value="'+_vcapHt(b.hallOtro||'')+'" oninput="_vcapField(\'pal\',\'hallOtro\',this.value)" placeholder="¿Cuál hallazgo?">'; h+=_vcapPalGradosHTML(b); }
  h+=_vcapSub('Lado',_VCAP_LADOSPAL,b.lado,'_vcapPalB(\'lado\',');
  var dOpen=b.detOpen||b.reprod||(b.obs||'').trim();
  h+='<details class="vcap-more"'+(dOpen?' open':'')+' ontoggle="if(_VCAP.pal.build)_VCAP.pal.build.detOpen=this.open"><summary>＋ Reproducción / observación (opcional)</summary>'+
     _vcapSub('Reproducción del dolor',_VCAP_REPROD,b.reprod,'_vcapPalReprod(')+
     '<div class="vcap-sl">Observación</div><input class="vcap-in" value="'+_vcapHt(b.obs||'')+'" oninput="_vcapField(\'pal\',\'obs\',this.value)" placeholder="matiz, ubicación exacta…"></details>';
  h+=_vcapAddBtn('pal',_vcapFaltanPal(b),'_vcapPalAdd()')+'</div>';
  return h;
}
function _vcapPalPick(name){ var z=_vcapSecZona('pal'), st=(name==='Otro')?null:_vcapPalStruct(z,name);
  _VCAP.pal.build={name:(st?st.n:'Otro'),struct:st,tejido:(st?st.t:''),custom:'',subloc:'',dedo:'',hall:[],hallOtro:'',grados:{},lado:_qaSide('pal'),reprod:'',obs:'',extra:[],zona:z}; _vcapRenderSec('pal'); }
function _vcapPalTej(t){ var b=_VCAP.pal.build; if(!b)return; b.tejido=t; b.hall=[]; b.grados={}; _vcapRenderSec('pal'); }
function _vcapPalSubloc(v){ var b=_VCAP.pal.build; b.subloc=(b.subloc===v?'':v); _vcapRenderSec('pal'); }
function _vcapPalDedo(v){ var b=_VCAP.pal.build; b.dedo=(b.dedo===v?'':v); _vcapRenderSec('pal'); }
function _vcapPalReprod(v){ var b=_VCAP.pal.build; b.reprod=(b.reprod===v?'':v); _vcapRenderSec('pal'); }
function _vcapPalHall(v){ var b=_VCAP.pal.build; if(!b.hall||!b.hall.push)b.hall=[]; var i=b.hall.indexOf(v);
  if(i>=0){ b.hall.splice(i,1); if(b.grados)delete b.grados[v]; _vcapRenderSec('pal'); return; }
  /* P1.1 (2ª auditoría): exclusión SEMÁNTICA por atributo — quita SOLO los que riñen con v; conserva compatibles y sus grados */
  b.hall=(b.hall||[]).filter(function(h){ if(_vcapHallConflict(h,v)){ if(b.grados)delete b.grados[h]; return false; } return true; });
  b.hall.push(v);
  _vcapRenderSec('pal'); }
function _vcapPalGrado(t,g){ var b=_VCAP.pal.build; if(!b.grados)b.grados={}; b.grados[t]=(b.grados[t]===g?'':g); _vcapRenderSec('pal'); }
function _vcapPalGradosHTML(b){ var hs=b.hall||[]; if(!hs.length)return ''; return hs.filter(function(h){return !/^Sin /.test(h);}).map(function(h){ var etq=(h==='Otro'?((b.hallOtro||'').trim()||'Otro'):h),cur=(b.grados||{})[h]||''; return '<div class="vcap-sl">Grado de «'+_vcapHt(etq)+'» (opcional)</div>'+_VCAP_GRADO.map(function(g){return '<button type="button" class="vcap-bc'+(cur===g?' on':'')+'" onclick="_vcapPalGrado(\''+_vcapEsc(h)+'\',\''+_vcapEsc(g)+'\')">'+_vcapHt(g)+'</button>';}).join(''); }).join(''); }
function _vcapPalB(k,v){ var b=_VCAP.pal.build; b[k]=(b[k]===v?'':v); _vcapRenderSec('pal'); }
function _vcapPalExtra(v){ var b=_VCAP.pal.build; if(!b.extra||!b.extra.push)b.extra=[]; var i=b.extra.indexOf(v); if(i<0)b.extra.push(v); else b.extra.splice(i,1); _vcapRenderSec('pal'); }
function _vcapFaltanPal(b){ var f=[]; if(b.name==='Otro'){ if(!(b.custom||'').trim())f.push('nombre'); if(!b.tejido)f.push('tipo de tejido'); } var hs=b.hall||[]; if(!hs.length)f.push('hallazgo'); else { var contra=false; for(var i=0;i<hs.length&&!contra;i++){ for(var j=i+1;j<hs.length;j++){ if(_vcapHallConflict(hs[i],hs[j])){contra=true;break;} } } if(contra)f.push('revisa: hallazgos contradictorios'); if(hs.indexOf('Otro')>=0&&!(b.hallOtro||'').trim())f.push('cuál hallazgo'); } if(!b.lado)f.push('lado'); return f; }
function _vcapEditPal(id){ var arr=_VCAP_EST.pal||[],o=null; for(var i=0;i<arr.length;i++)if(arr[i].id===id){o=arr[i];break;} if(!o)return;
  _VCAP.pal.zona=o.zona; var z=o.zona, estrs=(o.estructuras||[]).slice(), name0=estrs[0]||'', st=_vcapPalStruct(z,name0), tej=o.tejido||(st&&st.t)||'';
  var finds=_vcapFindFor(tej), hall=[], grados={}, hallOtro='';
  (o.hallazgos||[]).forEach(function(hz){ if(finds.indexOf(hz.tipo)>=0){ hall.push(hz.tipo); if(hz.grado)grados[hz.tipo]=hz.grado; } else { if(hall.indexOf('Otro')<0)hall.push('Otro'); hallOtro=hz.tipo; if(hz.grado)grados['Otro']=hz.grado; } });
  _VCAP.pal.build={ name:(st?st.n:'Otro'), struct:st, tejido:tej, custom:(st?'':name0), subloc:(o.subloc||''), dedo:(o.dedo||''), hall:hall, hallOtro:hallOtro, grados:grados, lado:o.lado, reprod:(o.reprod||''), obs:(o.obs||''), extra:estrs.slice(1), zona:z, detOpen:!!(o.reprod||o.obs), _editId:id };
  _vcapRenderSec('pal'); }
function _vcapPalAdd(){ var b=_VCAP.pal.build; if(!b)return; if(_vcapFaltanPal(b).length)return;
  var name=b.name==='Otro'?b.custom.trim():b.name, zs=_vcapZS(b.zona), tej=b.tejido||'';
  var nms=[name].concat((b.extra||[]).filter(function(x){return x!==name;})), estr=_vcapUnir(nms);
  var det=[]; if(b.dedo)det.push(b.dedo); if(b.subloc)det.push(b.subloc); var detTxt=det.length?(' ('+det.join(', ')+')'):'';
  var halls=(b.hall||[]).map(function(h){ var etq=(h==='Otro'?(b.hallOtro||'').trim():h); if(!etq)return ''; var g=(b.grados||{})[h]; return etq.toLowerCase()+(g?' ('+g.toLowerCase()+')':''); }).filter(Boolean), hall=_vcapUnir(halls);
  var line=estr+detTxt+(zs?' ('+zs+')':'')+' · '+hall+', '+(b.lado||'').toLowerCase();
  if(b.reprod&&b.reprod!=='No evaluada') line+=', '+b.reprod.toLowerCase();
  if((b.obs||'').trim()) line+=' — '+b.obs.trim();
  var lineText=_vcapCap(line), lineN=_qaNorm(lineText);
  if((_VCAP_EST.pal||[]).some(function(x){return x.id!==b._editId && _qaNorm(x.texto||'')===lineN;})){ if(typeof showToast==='function')showToast('Ese hallazgo ya está registrado con esos datos','warning'); return; }
  /* P1.1 (2ª auditoría): contradicción entre registros SEPARADOS — misma estructura (canónica) + mismo lado con eje opuesto */
  var _canon=_vcapCanonEstr(name), _nl=_qaNorm(b.lado||''), _nh=(b.hall||[]).map(function(h){return h==='Otro'?(b.hallOtro||'').trim():h;}).filter(Boolean);
  if((_VCAP_EST.pal||[]).some(function(x){ if(x.id===b._editId) return false; if(_qaNorm(x.lado||'')!==_nl) return false; if(!((x.estructuras||[]).some(function(e){return _vcapCanonEstr(e)===_canon;}))) return false; var ex=(x.hallazgos||[]).map(function(hz){return hz.tipo;}).filter(Boolean); return _nh.some(function(nn){return ex.some(function(ee){return _vcapHallConflict(nn,ee);});}); })){ if(typeof showToast==='function')showToast('Ya hay un registro de esa estructura y lado con un hallazgo contradictorio — edítalo en vez de agregar otro','warning'); return; }
  var entry={estructuras:nms.slice(),hallazgos:(b.hall||[]).map(function(h){return {tipo:(h==='Otro'?(b.hallOtro||'').trim():h),grado:(b.grados||{})[h]||''};}),lado:b.lado,zona:b.zona,tejido:tej,metodo:'palpacion',subloc:(b.subloc||''),dedo:(b.dedo||''),reprod:(b.reprod||''),obs:(b.obs||''),estructuraId:(b.struct&&b.struct.n)||name,texto:lineText};
  if(b._editId){ var o0=null;(_VCAP_EST.pal||[]).forEach(function(x){if(x.id===b._editId)o0=x;}); if(o0){ entry.id=o0.id; if(o0.procedencia)entry.procedencia=o0.procedencia; if(o0.fechaAlta)entry.fechaAlta=o0.fechaAlta; if(o0.fuente)entry.fuente=o0.fuente; if(o0.reeval)entry.reeval=o0.reeval; } _vcapRemoveEst('pal',b._editId); }
  _vcapPushEst('pal',entry);
  _vcapRebuildText('pal'); _VCAP.pal.estado='con'; _VCAP.pal.build=null; _vcapRenderSec('pal'); }

/* ====== PRUEBAS ESPECIALES ====== */
function _vcapBodyPrb(S){ if(S.estado!=='real'){ return S.estado==='noeval'?_vcapMotivoHTML('prb'):''; }
  var z=_vcapSecZona('prb'), cat=_vcapCat(z);
  var html=_vcapZonaBar('prb')+_vcapAddedList('prb');
  var b=S.build;
  if(b){ var motLbl=b.res==='No realizada'?'Motivo (por qué no se realizó)':'Respuesta observada (opcional)';
    html+='<div class="vcap-builder"><button type="button" class="vcap-chip" style="margin-bottom:6px" onclick="_vcapBack(\'prb\')">‹ Volver</button>'+
      '<div class="vcap-bn">🧪 '+(b.name==='Otra'?'Otra prueba':_vcapHt(b.name))+'<span class="vcap-breg">'+_vcapHt(_vcapZS(b.zona))+'</span></div>'+
      (b.name==='Otra'?'<div class="vcap-sl">Nombre</div><input class="vcap-in" value="'+_vcapHt(b.custom||'')+'" oninput="_vcapField(\'prb\',\'custom\',this.value)" placeholder="Nombre de la prueba">':'')+
      _vcapSub('Resultado',_VCAP_RES,b.res,'_vcapPrbB(\'res\',')+
      _vcapSub('Lado',_VCAP_LADOSP,b.lado,'_vcapPrbB(\'lado\',')+
      '<div class="vcap-sl">'+motLbl+'</div><input class="vcap-in" value="'+_vcapHt(b.resp||'')+'" oninput="_vcapField(\'prb\',\'resp\',this.value)" placeholder="'+(b.res==='No realizada'?'¿Por qué no se hizo?':'Ej: dolor en arco, aprensión, clic…')+'">'+
      _vcapAddBtn('prb',_vcapFaltanPrb(b),'_vcapPrbAdd()','Agregar prueba')+'</div>';
    return html;
  }
  html+='<input class="vcap-in" id="vcap-prb-q" placeholder="Buscar prueba (p.ej. lachman, finkelstein, neer)" value="'+_vcapHt(S.q||'')+'" oninput="_vcapSearch(\'prb\',this.value)">';
  html+='<div class="vcap-gl">⭐ Frecuentes</div><div class="vcap-chips">'+_vcapFavChips('prb',cat)+'</div>';
  html+='<div id="vcap-prb-list">'+_vcapListHTML('prb')+'</div>';
  return html;
}
function _vcapPrbPick(name,cat){ _VCAP.prb.build={name:name,custom:'',res:'',lado:_qaSide('prb'),resp:'',zona:_vcapSecZona('prb'),categoria:cat?'otros':''}; _vcapRenderSec('prb'); }
function _vcapPrbB(k,v){ var b=_VCAP.prb.build; b[k]=(b[k]===v?'':v); _vcapRenderSec('prb'); }
function _vcapEditPrb(id){ var arr=_VCAP_EST.prb||[],o=null; for(var i=0;i<arr.length;i++)if(arr[i].id===id){o=arr[i];break;} if(!o)return;
  _VCAP.prb.zona=o.zona; var c=_vcapCat(o.zona), std=([].concat((c&&c.prueba)||[],(c&&c.otros)||[])).some(function(x){return x.n===o.prueba;});
  _VCAP.prb.build={name:(std?o.prueba:'Otra'),custom:(std?'':o.prueba),res:o.resultado,lado:o.lado,resp:(o.respuesta||''),zona:o.zona,categoria:(o.categoria||''),_editId:id};
  _vcapRenderSec('prb'); }
function _vcapPrbAdd(){ var b=_VCAP.prb.build; if(!b)return; if(_vcapFaltanPrb(b).length)return; var name=b.name==='Otra'?b.custom.trim():b.name, zs=_vcapZS(b.zona); var line=name+(zs?' ('+zs+')':'')+' '+(b.lado||'').toLowerCase()+': '+(b.res||'').toLowerCase(); if(b.resp)line+=' — '+b.resp;
  /* P1.3: validar ANTES de borrar el original -> si es duplicado exacto se cancela y el registro anterior se conserva íntegro */
  var lineN=_qaNorm(line);
  if((_VCAP_EST.prb||[]).some(function(x){return x.id!==b._editId && _qaNorm(x.texto||'')===lineN;})){ if(typeof showToast==='function')showToast('La prueba ya está registrada con esos datos','warning'); return; }
  var entry={prueba:name,resultado:b.res,respuesta:(b.resp||''),lado:b.lado,zona:b.zona,metodo:'prueba_especial',categoria:(b.categoria||''),texto:line};
  if(b._editId){ var o0=null;(_VCAP_EST.prb||[]).forEach(function(x){if(x.id===b._editId)o0=x;}); if(o0){ entry.id=o0.id; if(o0.procedencia)entry.procedencia=o0.procedencia; if(o0.fechaAlta)entry.fechaAlta=o0.fechaAlta; if(o0.fuente)entry.fuente=o0.fuente; if(o0.reeval)entry.reeval=o0.reeval; } _vcapRemoveEst('prb',b._editId); }
  _vcapPushEst('prb',entry); _vcapRebuildText('prb'); _VCAP.prb.estado='real'; _VCAP.prb.build=null; _vcapRenderSec('prb'); }
