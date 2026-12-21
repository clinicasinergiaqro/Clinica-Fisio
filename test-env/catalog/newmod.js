/* ============================================================================
   NUEVO MÓDULO _VCAP (render/commit tejido-aware) — issue #736
   Conserva: _VCAP_EST / _vcapPushEst / _vcapHallazgos / espejo de texto (_vcapAppend) /
   estados / procedencia / _altaVcapSnap-Restore / lectura legacy. Downstream (Historia/SOAP/
   Reporte/PDF) NO cambia (lee valoracion.hallazgos + texto). Añade metadatos OPCIONALES
   (tejido/metodo/subloc/dedo/estructuraId) que downstream ignora.
   Depende de: _VCAP_FIND, _VCAP_TEJ, _VCAP_GRUPOS, _VCAP_DEDOS_*, _VCAP_REPROD (tissuemaps)
   y del catálogo _VCAP_MAPA con forma {label,zs,zn,fem,alias,pal:[{n,t,acc,a,sub}],prof:[{n,t,a}],
   prueba:[{n,a,rel}],otros:[{n,a}],fav:[names],dedos?}.
   ============================================================================ */

/* lados: pal/sig admiten Central (línea media); prb mantiene No aplica */
var _VCAP_LADOSPAL=['Derecho','Izquierdo','Bilateral','Central / línea media'];
/* tejidos ofrecidos en el selector "Otro" (solo cuando el tejido es ambiguo/desconocido) */
var _VCAP_TEJ_OTRO=['musculo','tendon','ligamento','articulacion','hueso','bursa','fascia','nervio','cutaneo','vaina'];

function _vcapFindFor(tej){ return _VCAP_FIND[tej]||_VCAP_FIND.musculo; }
function _vcapRegFem(z){ return !!(_VCAP_FEM&&_VCAP_FEM[z]); }
function _vcapPalStruct(zona,name){ var c=_vcapCat(zona),p=(c&&c.pal)||[]; for(var i=0;i<p.length;i++){ if(p[i].n===name) return p[i]; } return null; }
function _vcapPalChip(s){ return '<button type="button" class="vcap-chip" onclick="_vcapPalPick(\''+_vcapEsc(s.n)+'\')">'+_vcapHt(s.n)+'</button>'; }
function _vcapPrbChip(s,isOtros){ return '<button type="button" class="vcap-chip" onclick="_vcapPrbPick(\''+_vcapEsc(s.n)+'\','+(isOtros?1:0)+')">'+_vcapHt(s.n)+'</button>'; }

/* favoritos por región (1 toque, sin saturar) */
function _vcapFavChips(sec,cat){
  var favs=(cat&&cat.fav)||[], pool=(sec==='pal')?((cat&&cat.pal)||[]):([].concat((cat&&cat.prueba)||[],(cat&&cat.otros)||[])), map={};
  pool.forEach(function(s){ map[s.n]=s; });
  var out=favs.filter(function(n){return map[n];}).map(function(n){ var s=map[n]; if(sec==='pal') return _vcapPalChip(s); var isO=((cat&&cat.otros)||[]).some(function(x){return x.n===n;}); return _vcapPrbChip(s,isO?1:0); });
  return out.length?out.join(''):'<span style="font-size:11.5px;color:#8a93a3">— (usa «Más…» o busca)</span>';
}

/* lista completa (agrupada por tejido en <details>) o filtrada por búsqueda */
function _vcapListHTML(sec){
  if(sec==='pal'){
    var z=_vcapSecZona('pal'), cat=_vcapCat(z), pal=(cat&&cat.pal)||[], q=(_VCAP.pal.q||'').trim();
    if(q){ var qn=_qaNorm(q); var hits=pal.filter(function(s){ return _qaNorm(s.n).indexOf(qn)>=0 || (s.a||[]).some(function(a){return _qaNorm(a).indexOf(qn)>=0;}); });
      var tail='<button type="button" class="vcap-chip add" onclick="_vcapPalPick(\'Otro\')">Otro…</button>';
      if(!hits.length) return '<div class="vcap-falta" style="margin-top:6px">Sin coincidencias.</div><div class="vcap-chips" style="margin-top:6px">'+tail+'</div>';
      return '<div class="vcap-chips" style="margin-top:6px">'+hits.map(_vcapPalChip).join('')+tail+'</div>';
    }
    var byg={}; pal.forEach(function(s){ var g=(_VCAP_TEJ[s.t]&&_VCAP_TEJ[s.t].g)||'otras'; (byg[g]=byg[g]||[]).push(s); });
    var inner=''; _VCAP_GRUPOS.forEach(function(gp){ var arr=byg[gp[0]]; if(arr&&arr.length) inner+='<div class="vcap-sl">'+_vcapHt(gp[1])+'</div><div class="vcap-chips">'+arr.map(_vcapPalChip).join('')+'</div>'; });
    inner+='<div class="vcap-chips" style="margin-top:8px"><button type="button" class="vcap-chip add" onclick="_vcapPalPick(\'Otro\')">Otro…</button></div>';
    var op=_VCAP.pal.moreOpen?' open':'';
    return '<details class="vcap-more"'+op+' ontoggle="_VCAP.pal.moreOpen=this.open"><summary>Más estructuras (todas)</summary>'+inner+'</details>';
  }
  if(sec==='prb'){
    var cz=_vcapSecZona('prb'), c=_vcapCat(cz), pru=(c&&c.prueba)||[], otr=(c&&c.otros)||[], qq=(_VCAP.prb.q||'').trim();
    if(qq){ var qn2=_qaNorm(qq); var all=pru.map(function(x){return [x,0];}).concat(otr.map(function(x){return [x,1];}));
      var hh=all.filter(function(p){ var s=p[0]; return _qaNorm(s.n).indexOf(qn2)>=0 || (s.a||[]).some(function(a){return _qaNorm(a).indexOf(qn2)>=0;}); });
      var t2='<button type="button" class="vcap-chip add" onclick="_vcapPrbPick(\'Otra\')">Otra…</button>';
      if(!hh.length) return '<div class="vcap-falta" style="margin-top:6px">Sin coincidencias.</div><div class="vcap-chips" style="margin-top:6px">'+t2+'</div>';
      return '<div class="vcap-chips" style="margin-top:6px">'+hh.map(function(p){return _vcapPrbChip(p[0],p[1]);}).join('')+t2+'</div>';
    }
    var html='<div class="vcap-chips">'+pru.map(function(x){return _vcapPrbChip(x,0);}).join('')+'<button type="button" class="vcap-chip add" onclick="_vcapPrbPick(\'Otra\')">Otra…</button></div>';
    if(otr.length) html+='<div class="vcap-gl">Reglas / tamiz / función <span style="font-weight:400;color:#8a93a3">· no es prueba provocativa</span></div><div class="vcap-chips">'+otr.map(function(x){return _vcapPrbChip(x,1);}).join('')+'</div>';
    return html;
  }
  return '';
}
function _vcapSearch(sec,q){ if(_VCAP[sec]) _VCAP[sec].q=q; var el=document.getElementById('vcap-'+sec+'-list'); if(el) el.innerHTML=_vcapListHTML(sec); }
function _vcapDeepNote(cat){ var pr=(cat&&cat.prof)||[]; if(!pr.length) return ''; var nm=pr.map(function(x){return _vcapHt(x.n);}).join(', '); return '<div class="vcap-warn" style="background:#eef2fb;border-color:#c9d6ef;color:#2c3e66;margin-top:8px">🔒 Estructuras profundas ('+nm+'): no se palpan directo. Regístralas en <b>Pruebas especiales</b> o como informe/imagen; no las marques como palpadas.</div>'; }

/* selector de tejido (solo para "Otro", cuando es ambiguo) */
function _vcapTejSelHTML(b){ return '<div class="vcap-sl">Tipo de tejido</div>'+_VCAP_TEJ_OTRO.map(function(t){ var lbl=(_VCAP_TEJ[t]&&_VCAP_TEJ[t].lbl)||t; return '<button type="button" class="vcap-bc'+(b.tejido===t?' on':'')+'" onclick="_vcapPalTej(\''+t+'\')">'+_vcapHt(lbl)+'</button>'; }).join(''); }

/* ---- PALPACIÓN / EXPLORACIÓN (tejido-aware) ---- */
function _vcapBodyPal(S){ if(S.estado!=='con'){ return S.estado==='noeval'?_vcapMotivoHTML('pal'):''; }
  var z=_vcapSecZona('pal'), cat=_vcapCat(z);
  var html=_vcapZonaPickerHTML('pal');
  html+='<input class="vcap-in" id="vcap-pal-q" placeholder="Buscar estructura (p.ej. peroneos, troquíter, aquiles)" value="'+_vcapHt(_VCAP.pal.q||'')+'" oninput="_vcapSearch(\'pal\',this.value)">';
  html+='<div class="vcap-gl">⭐ Frecuentes</div><div class="vcap-chips">'+_vcapFavChips('pal',cat)+'</div>';
  html+='<div id="vcap-pal-list">'+_vcapListHTML('pal')+'</div>';
  html+=_vcapDeepNote(cat);
  var b=S.build; if(b) html+=_vcapPalBuilder(b,cat);
  return html;
}
function _vcapPalBuilder(b,cat){
  var tej=b.tejido, teLbl=tej?((_VCAP_TEJ[tej]&&_VCAP_TEJ[tej].lbl)||tej):'';
  var h='<div class="vcap-builder"><div class="vcap-bn">📍 '+(b.name==='Otro'?'Otra estructura':_vcapHt(b.name))+(teLbl?' · <span style="font-weight:600;color:#55617a;font-size:11px">'+_vcapHt(teLbl)+'</span>':'')+'<span class="vcap-breg">'+_vcapHt(_vcapZS(b.zona))+'</span></div>';
  if(b.name==='Otro'){ h+='<div class="vcap-sl">Nombre</div><input class="vcap-in" value="'+_vcapHt(b.custom||'')+'" oninput="_vcapField(\'pal\',\'custom\',this.value)" placeholder="estructura / sitio">'+_vcapTejSelHTML(b); }
  if(cat&&cat.dedos){ var dl=(cat.dedos==='pie')?_VCAP_DEDOS_PIE:_VCAP_DEDOS_MANO; h+=_vcapSub('Dedo (si aplica)',dl,b.dedo,'_vcapPalDedo('); }
  if(b.struct&&b.struct.sub&&b.struct.sub.length) h+=_vcapSub('Sublocalización (opcional)',b.struct.sub,b.subloc,'_vcapPalSubloc(');
  if(tej){ var pool=((cat&&cat.pal)||[]).filter(function(x){return x.t===tej&&x.n!==b.name;}); if(pool.length) h+=_vcapTog('¿Otras estructuras con lo mismo? (mismo tejido)',pool.map(function(x){return x.n;}),b.extra||[],'_vcapPalExtra('); }
  if(tej){ h+=_vcapTog('Hallazgo (puedes marcar varios)',_vcapFindFor(tej),b.hall||[],'_vcapPalHall('); if((b.hall||[]).indexOf('Otro')>=0) h+='<input class="vcap-in" value="'+_vcapHt(b.hallOtro||'')+'" oninput="_vcapField(\'pal\',\'hallOtro\',this.value)" placeholder="¿Cuál hallazgo?">'; h+=_vcapPalGradosHTML(b); }
  h+=_vcapSub('Lado',_VCAP_LADOSPAL,b.lado,'_vcapPalB(\'lado\',');
  h+=_vcapSub('Reproducción del dolor (opcional)',_VCAP_REPROD,b.reprod,'_vcapPalReprod(');
  h+='<div class="vcap-sl">Observación (opcional)</div><input class="vcap-in" value="'+_vcapHt(b.obs||'')+'" oninput="_vcapField(\'pal\',\'obs\',this.value)" placeholder="matiz, ubicación exacta…">';
  h+=_vcapAddBtn('pal',_vcapFaltanPal(b),'_vcapPalAdd()')+'</div>';
  return h;
}
function _vcapPalPick(name){ var z=_vcapSecZona('pal'), st=(name==='Otro')?null:_vcapPalStruct(z,name);
  _VCAP.pal.build={name:(st?st.n:'Otro'),struct:st,tejido:(st?st.t:''),custom:'',subloc:'',dedo:'',hall:[],hallOtro:'',grados:{},lado:_qaSide('pal'),reprod:'',obs:'',extra:[],zona:z}; _vcapRenderSec('pal'); }
function _vcapPalTej(t){ var b=_VCAP.pal.build; if(!b)return; b.tejido=t; b.hall=[]; b.grados={}; _vcapRenderSec('pal'); }
function _vcapPalSubloc(v){ var b=_VCAP.pal.build; b.subloc=(b.subloc===v?'':v); _vcapRenderSec('pal'); }
function _vcapPalDedo(v){ var b=_VCAP.pal.build; b.dedo=(b.dedo===v?'':v); _vcapRenderSec('pal'); }
function _vcapPalReprod(v){ var b=_VCAP.pal.build; b.reprod=(b.reprod===v?'':v); _vcapRenderSec('pal'); }
function _vcapPalHall(v){ var b=_VCAP.pal.build; if(!b.hall||!b.hall.push)b.hall=[]; var i=b.hall.indexOf(v); if(i<0)b.hall.push(v); else { b.hall.splice(i,1); if(b.grados)delete b.grados[v]; } _vcapRenderSec('pal'); }
function _vcapPalGrado(t,g){ var b=_VCAP.pal.build; if(!b.grados)b.grados={}; b.grados[t]=(b.grados[t]===g?'':g); _vcapRenderSec('pal'); }
function _vcapPalGradosHTML(b){ var hs=b.hall||[]; if(!hs.length)return ''; return hs.filter(function(h){return !/^Sin /.test(h);}).map(function(h){ var etq=(h==='Otro'?((b.hallOtro||'').trim()||'Otro'):h),cur=(b.grados||{})[h]||''; return '<div class="vcap-sl">Grado de «'+_vcapHt(etq)+'» (opcional)</div>'+_VCAP_GRADO.map(function(g){return '<button type="button" class="vcap-bc'+(cur===g?' on':'')+'" onclick="_vcapPalGrado(\''+_vcapEsc(h)+'\',\''+_vcapEsc(g)+'\')">'+_vcapHt(g)+'</button>';}).join(''); }).join(''); }
function _vcapPalB(k,v){ var b=_VCAP.pal.build; b[k]=(b[k]===v?'':v); _vcapRenderSec('pal'); }
function _vcapPalExtra(v){ var b=_VCAP.pal.build; if(!b.extra||!b.extra.push)b.extra=[]; var i=b.extra.indexOf(v); if(i<0)b.extra.push(v); else b.extra.splice(i,1); _vcapRenderSec('pal'); }
function _vcapFaltanPal(b){ var f=[]; if(b.name==='Otro'){ if(!(b.custom||'').trim())f.push('nombre'); if(!b.tejido)f.push('tipo de tejido'); } var hs=b.hall||[]; if(!hs.length)f.push('hallazgo'); else if(hs.indexOf('Otro')>=0&&!(b.hallOtro||'').trim())f.push('cuál hallazgo'); if(!b.lado)f.push('lado'); return f; }
function _vcapPalAdd(){ var b=_VCAP.pal.build; if(_vcapFaltanPal(b).length)return;
  var name=b.name==='Otro'?b.custom.trim():b.name, zs=_vcapZS(b.zona), tej=b.tejido||'';
  var nms=[name].concat((b.extra||[]).filter(function(x){return x!==name;})), estr=_vcapUnir(nms);
  var det=[]; if(b.dedo)det.push(b.dedo); if(b.subloc)det.push(b.subloc); var detTxt=det.length?(' ('+det.join(', ')+')'):'';
  var halls=(b.hall||[]).map(function(h){ var etq=(h==='Otro'?(b.hallOtro||'').trim():h); if(!etq)return ''; var g=(b.grados||{})[h]; return etq.toLowerCase()+(g?' ('+g.toLowerCase()+')':''); }).filter(Boolean), hall=_vcapUnir(halls);
  var line=estr+detTxt+(zs?' ('+zs+')':'')+' · '+hall+', '+(b.lado||'').toLowerCase();
  if(b.reprod&&b.reprod!=='No evaluada') line+=', '+b.reprod.toLowerCase();
  if((b.obs||'').trim()) line+=' — '+b.obs.trim();
  _vcapPushEst('pal',{estructuras:nms.slice(),hallazgos:(b.hall||[]).map(function(h){return {tipo:(h==='Otro'?(b.hallOtro||'').trim():h),grado:(b.grados||{})[h]||''};}),lado:b.lado,zona:b.zona,tejido:tej,metodo:'palpacion',subloc:(b.subloc||''),dedo:(b.dedo||''),reprod:(b.reprod||''),estructuraId:(b.struct&&b.struct.n)||name,texto:_vcapCap(line)});
  _vcapAppend('pal',_vcapCap(line)); _VCAP.pal.estado='con'; _VCAP.pal.build=null; _vcapRenderSec('pal'); }

/* ---- PRUEBAS ESPECIALES (favoritos + búsqueda; commit conservado) ---- */
function _vcapBodyPrb(S){ if(S.estado!=='real'){ return S.estado==='noeval'?_vcapMotivoHTML('prb'):''; }
  var z=_vcapSecZona('prb'), cat=_vcapCat(z);
  var html=_vcapZonaPickerHTML('prb');
  html+='<input class="vcap-in" id="vcap-prb-q" placeholder="Buscar prueba (p.ej. lachman, finkelstein, neer)" value="'+_vcapHt(_VCAP.prb.q||'')+'" oninput="_vcapSearch(\'prb\',this.value)">';
  html+='<div class="vcap-gl">⭐ Frecuentes</div><div class="vcap-chips">'+_vcapFavChips('prb',cat)+'</div>';
  html+='<div id="vcap-prb-list">'+_vcapListHTML('prb')+'</div>';
  var b=S.build; if(b){ var motLbl=b.res==='No realizada'?'Motivo (por qué no se realizó)':'Respuesta observada (opcional)';
    html+='<div class="vcap-builder"><div class="vcap-bn">🧪 '+(b.name==='Otra'?'Otra prueba':_vcapHt(b.name))+'<span class="vcap-breg">'+_vcapHt(_vcapZS(b.zona))+'</span></div>'+
      (b.name==='Otra'?'<div class="vcap-sl">Nombre</div><input class="vcap-in" value="'+_vcapHt(b.custom||'')+'" oninput="_vcapField(\'prb\',\'custom\',this.value)" placeholder="Nombre de la prueba">':'')+
      _vcapSub('Resultado',_VCAP_RES,b.res,'_vcapPrbB(\'res\',')+
      _vcapSub('Lado',_VCAP_LADOSP,b.lado,'_vcapPrbB(\'lado\',')+
      '<div class="vcap-sl">'+motLbl+'</div><input class="vcap-in" value="'+_vcapHt(b.resp||'')+'" oninput="_vcapField(\'prb\',\'resp\',this.value)" placeholder="'+(b.res==='No realizada'?'¿Por qué no se hizo?':'Ej: dolor en arco, aprensión, clic…')+'">'+
      _vcapAddBtn('prb',_vcapFaltanPrb(b),'_vcapPrbAdd()','Agregar prueba')+'</div>'; }
  return html;
}
function _vcapPrbPick(name,cat){ _VCAP.prb.build={name:name,custom:'',res:'',lado:_qaSide('prb'),resp:'',zona:_vcapSecZona('prb'),categoria:cat?'otros':''}; _vcapRenderSec('prb'); }
function _vcapPrbB(k,v){ var b=_VCAP.prb.build; b[k]=(b[k]===v?'':v); _vcapRenderSec('prb'); }
function _vcapPrbAdd(){ var b=_VCAP.prb.build; if(_vcapFaltanPrb(b).length)return; var name=b.name==='Otra'?b.custom.trim():b.name, zs=_vcapZS(b.zona); var line=name+(zs?' ('+zs+')':'')+' '+(b.lado||'').toLowerCase()+': '+(b.res||'').toLowerCase(); if(b.resp)line+=' — '+b.resp;
  if(!_qaPrbDup(name,line)){ _VCAP.prb.build=null; if((_VCAP_EST.prb||[]).length)_VCAP.prb.estado='real'; _vcapRenderSec('prb'); return; }
  _vcapPushEst('prb',{prueba:name,resultado:b.res,respuesta:(b.resp||''),lado:b.lado,zona:b.zona,metodo:'prueba_especial',categoria:(b.categoria||''),texto:line}); _vcapAppend('prb',line); _VCAP.prb.estado='real'; _VCAP.prb.build=null; _vcapRenderSec('prb'); }
