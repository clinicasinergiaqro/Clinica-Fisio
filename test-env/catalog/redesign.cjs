// Pruebas del rediseño UX v2 (10 puntos): herencia zona/lado, 3 toques, editar/eliminar,
// builder oculta catálogo, favoritos <=6, barra de zona, detalle contextual, rebuild de texto.
const fs=require('fs'),vm=require('vm');
const H=__dirname;
const catalog=fs.readFileSync(H+'/catalog_js.txt','utf8');
const tiss=fs.readFileSync(H+'/tissuemaps.js','utf8');
const newmod=fs.readFileSync(H+'/newmod.js','utf8');
let P=0,F=0; const fail=[];
function ok(c,m){ if(c)P++; else {F++;fail.push(m);} }

const ctx={}; ctx.window=ctx;
ctx.document={getElementById:function(){return null;}}; // render funcs solo devuelven string; _vcapSearch tolera null
ctx._qaNorm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\s+/g,' ').trim();
ctx._SIDE='Derecho'; ctx._qaSide=function(){return ctx._SIDE;}; // lado heredado del anamnesis
ctx._qaPrbDup=function(name,line){ return !(ctx._VCAP_EST.prb||[]).some(x=>ctx._qaNorm(x.texto)===ctx._qaNorm(line)); };
ctx._vcapHt=s=>String(s); ctx._vcapEsc=s=>String(s).replace(/\\/g,'\\\\').replace(/'/g,"\\'");
ctx._vcapCap=s=>{s=String(s);return s.charAt(0).toUpperCase()+s.slice(1);};
ctx._vcapUnir=a=>a.length>1?a.slice(0,-1).join(', ')+' y '+a[a.length-1]:(a[0]||'');
ctx._vcapSub=(l,arr,cur,fn)=>'<sub>'+(arr||[]).map(v=>cur===v?('['+v+']'):v).join('|')+'</sub>';
ctx._vcapTog=(l,arr,cur,fn)=>'<tog>'+(arr||[]).map(v=>(cur||[]).indexOf(v)>=0?('['+v+']'):v).join('|')+'</tog>';
ctx._vcapAddBtn=(sec,fal,on,lab)=>'<add dis='+(fal.length?1:0)+'>';
ctx._vcapMotivoHTML=()=>'<mot>';
ctx._vcapField=(sec,k,v)=>{if(ctx._VCAP[sec].build)ctx._VCAP[sec].build[k]=v;};
ctx._vcapRenderSec=function(){};
ctx._vcapHoyISO=()=>'2026-12-21';
ctx._vcapProc=sec=>{var p=ctx._VCAP[sec].proc;if(!p)p=ctx._VCAP[sec].proc={tipo:'fisio',fecha:''};return p;};
ctx.__TXT={sig:'',pal:'',prb:''};
ctx._vcapGet=sec=>ctx.__TXT[sec]||''; ctx._vcapSet=(sec,v)=>{ctx.__TXT[sec]=v;};
ctx._vcapSinFrase=sec=>sec==='sig'?'Sin edema ni otros signos':sec==='pal'?'Sin hallazgos a la palpación':'';
ctx._vcapAppend=(sec,line)=>{var cur=(ctx._vcapGet(sec)||'').trim();if(cur.split(';').some(x=>ctx._qaNorm(x)===ctx._qaNorm(line)))return;ctx._vcapSet(sec, (cur===''||cur===ctx._vcapSinFrase(sec)||/^No evaluado/.test(cur))?line:cur+'; '+line);};
ctx._VCAP={sig:{estado:'con',build:null,zona:null,proc:null,q:'',zonaOpen:false},pal:{estado:'con',build:null,zona:null,proc:null,q:'',zonaOpen:false},prb:{estado:'real',build:null,zona:null,proc:null,q:'',zonaOpen:false}};
ctx._VCAP_EST={sig:[],pal:[],prb:[]};
ctx._vcapPushEst=function(sec,o){o.seccion=sec;try{var n=ctx._qaNorm(o.texto||'');if(n&&(ctx._VCAP_EST[sec]||[]).some(x=>ctx._qaNorm(x.texto||'')===n))return;}catch(e){}o.id='h'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);if(!o.procedencia){var p=ctx._vcapProc(sec);o.procedencia={tipo:p.tipo,fecha:p.fecha};}ctx._VCAP_EST[sec].push(o);};
ctx._vcapHallazgos=function(){var out=[];['sig','pal','prb'].forEach(s=>(ctx._VCAP_EST[s]||[]).forEach(o=>{var c=Object.assign({},o);c.fechaAlta='2026-12-21';c.fuente='valoracion';c.reeval=[];out.push(c);}));return out;};
ctx._VCAP_RES=['Positivo','Negativo','No concluyente','No realizada'];
ctx._VCAP_LADOSP=['Derecho','Izquierdo','Bilateral','No aplica'];
ctx._VCAP_GRADO=['Leve','Moderado','Marcado'];
ctx._VCAP_INTENS=['Leve','Moderada','Marcada']; ctx._VCAP_LADOS=['Derecho','Izquierdo','Bilateral'];
ctx._VCAP_REG=['Anterior','Posterior','Medial','Lateral','Difuso'];
ctx._vcapFaltanSig=function(b){var f=[];if(b.signo==='Otro'&&!(b.otro||'').trim())f.push('cuál signo');if(!b.lado)f.push('lado');return f;};
ctx._vcapFaltanPrb=function(b){var f=[];if(b.name==='Otra'&&!(b.custom||'').trim())f.push('nombre');if(!b.res)f.push('resultado');if(!b.lado)f.push('lado');if(b.res==='No realizada'&&!(b.resp||'').trim())f.push('motivo');return f;};
ctx._VCAP_SIGNOS=['Edema','Equimosis','Calor','Enrojecimiento','Derrame local','Otro'];
ctx._VCAP_SINON={'angular de la escapula':'Elevador de la escápula','angular del omoplato':'Elevador de la escápula','elevador de la escapula':'Elevador de la escápula'};
ctx._vcapCanonEstr=function(name){ if(!name) return name; var k=String(name).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim(); return ctx._VCAP_SINON[k]||name; };
vm.createContext(ctx);
vm.runInContext(tiss+'\n'+catalog+'\n'+newmod,ctx,{filename:'v2'});

// ===== helpers del entorno que el módulo asume definidos fuera (en index) =====
vm.runInContext(`
var _VCAP_ZS={},_VCAP_ZN={},_VCAP_FEM={},_VCAP_ZOPC=[];
Object.keys(_VCAP_MAPA).forEach(function(k){var c=_VCAP_MAPA[k];_VCAP_ZS[k]=c.zs||k;_VCAP_ZN[k]=c.zn||'';if(c.fem)_VCAP_FEM[k]=1;if(k!=='_general')_VCAP_ZOPC.push(k);});
function _vcapSecZona(sec){return (_VCAP[sec]&&_VCAP[sec].zona)||'_general';}
function _vcapCat(z){return _VCAP_MAPA[z]||_VCAP_MAPA._general;}
function _vcapZS(z){return (_VCAP_ZS&&_VCAP_ZS[z])||z;}
function _vcapZN(z){return (_VCAP_ZN&&_VCAP_ZN[z])||'';}
`,ctx);

const V=ctx._VCAP, EST=ctx._VCAP_EST;

// ---------- 1) herencia de zona + lado; barra de zona ----------
V.pal.zona='rodilla';
const bar=ctx._vcapBodyPal(V.pal);
ok(/Cambiar zona/.test(bar),'barra de zona muestra «Cambiar zona»');
ok(/lado derecho/i.test(bar),'barra muestra lado heredado (derecho)');
ok(!/Zona del cuerpo \(puedes capturar/.test(bar),'no vuelca las 15 zonas de golpe');
V.pal.zonaOpen=true; const barOpen=ctx._vcapBodyPal(V.pal);
ok(/Listo/.test(barOpen) && (barOpen.match(/_vcapPickZona/g)||[]).length>=5,'«Cambiar zona» abre el picker de zonas con Listo');
V.pal.zonaOpen=false;

// ---------- 2) favoritos <=6 + buscador ----------
const favChips=(bar.match(/_vcapPalPick\(/g)||[]).length;
ok(/Buscar estructura/.test(bar),'hay buscador de estructura');
const cat=ctx._vcapCat('rodilla');
const favHTML=ctx._vcapFavChips('pal',cat);
ok((favHTML.match(/_vcapPalPick\(/g)||[]).length<=6,'favoritos acotados a <=6');
ok(/Ver todas las estructuras/.test(bar),'«Ver todas» presente');

// ---------- 3) tres toques: estructura -> hallazgo -> agregar (lado heredado) ----------
const muscFav=(cat.fav||[]).map(n=>(cat.pal||[]).find(p=>p.n===n)).filter(Boolean).find(s=>s.t==='musculo') || (cat.pal||[]).find(s=>s.t==='musculo');
ok(!!muscFav,'hay un músculo palpable en rodilla');
ctx._vcapPalPick(muscFav.n);                 // toque 1
ok(V.pal.build && V.pal.build.lado==='Derecho','al elegir estructura el lado queda heredado (0 toques de lado)');
const bld=ctx._vcapPalBuilder(V.pal.build,cat);
ok(/‹ Volver/.test(bld),'builder trae ‹ Volver');
// al tener build, el cuerpo OCULTA el catálogo (punto 4)
const bodyWithBuild=ctx._vcapBodyPal(V.pal);
ok(!/Ver todas las estructuras/.test(bodyWithBuild) && !/Buscar estructura/.test(bodyWithBuild),'con estructura elegida se oculta el catálogo');
const finds=ctx._vcapFindFor('musculo');
ctx._vcapPalHall(finds[0]);                   // toque 2
ok(ctx._vcapFaltanPal(V.pal.build).length===0,'tras elegir 1 hallazgo (lado heredado) el botón Agregar queda habilitado = 3er toque Agregar');
ctx._vcapPalAdd();                            // toque 3
ok(EST.pal.length===1,'palpación: 1 hallazgo agregado');
ok(EST.pal[0].lado==='Derecho' && EST.pal[0].metodo==='palpacion','entrada con lado heredado + metodo palpacion');
const id1=EST.pal[0].id;

// ---------- 6) contraído con editar/eliminar ----------
const added=ctx._vcapAddedList('pal');
ok(/✏️/.test(added)&&/🗑️/.test(added)&&/_vcapEditPal/.test(added)&&/_vcapDelEntry/.test(added),'lista contraída con editar y eliminar');
// editar: oculta la fila vieja mientras edita, re-agrega sin duplicar
ctx._vcapEditPal(id1);
ok(V.pal.build && V.pal.build._editId===id1,'editar abre el builder con _editId');
ok(ctx._vcapAddedList('pal')==='' ,'durante la edición la fila vieja se oculta');
ctx._vcapPalHall(finds[1]);                    // agrega 2º hallazgo a la edición
ctx._vcapPalAdd();
ok(EST.pal.length===1,'editar NO duplica (sigue 1 entrada)');
ok((EST.pal[0].hallazgos||[]).length===2,'la edición conservó/añadió hallazgos (2)');
// eliminar
ctx._vcapDelEntry('pal',EST.pal[0].id);
ok(EST.pal.length===0,'eliminar quita la entrada');
ok(ctx.__TXT.pal==='','rebuild de texto deja el espejo vacío al borrar la última');

// ---------- texto espejo reconstruido desde estructurado ----------
V.pal.zona='rodilla'; ctx._vcapPalPick(muscFav.n); ctx._vcapPalHall(finds[0]); ctx._vcapPalAdd();
V.pal.zona='rodilla';
const lig=(cat.pal||[]).find(s=>s.t==='ligamento');
if(lig){ ctx._vcapPalPick(lig.n); ctx._vcapPalHall(ctx._vcapFindFor('ligamento')[0]); ctx._vcapPalAdd(); }
ok(EST.pal.length===(lig?2:1),'2 entradas acumuladas');
ok(ctx.__TXT.pal.split('; ').length===EST.pal.length,'espejo de texto = join de las entradas (rebuild)');

// ---------- signos: mismo criterio (volver, editar) ----------
V.sig.zona='rodilla'; const sb=ctx._vcapBodySig(V.sig);
ok(/Cambiar zona/.test(sb)&&/Elige un signo/.test(sb),'signos: barra de zona + chips');
ctx._vcapSigPick('Edema'); ok(V.sig.build&&V.sig.build.signo==='Edema','signo elegido');
ok(/‹ Volver/.test(ctx._vcapBodySig(V.sig)),'signos builder trae Volver');
ok(V.sig.build.lado==='Derecho','signo: lado heredado');
ctx._vcapSigAdd();
ok(EST.sig.length===1,'signo agregado (lado heredado)');
ctx._vcapEditSig(EST.sig[0].id); ok(V.sig.build&&V.sig.build._editId,'editar signo abre builder');
ctx._vcapSigB('inten','Moderada'); ctx._vcapSigAdd(); ok(EST.sig.length===1,'editar signo no duplica');

// ---------- pruebas: mismo criterio + dedup ----------
V.prb.zona='rodilla'; V.prb.estado='real';
const pru=(cat.prueba||[])[0];
ctx._vcapPrbPick(pru.n,0); ok(V.prb.build&&V.prb.build.lado==='Derecho','prueba: lado heredado');
ctx._vcapPrbB('res','Positivo'); ctx._vcapPrbAdd();
ok(EST.prb.length===1,'prueba agregada');
// duplicado exacto no se agrega
ctx._vcapPrbPick(pru.n,0); ctx._vcapPrbB('res','Positivo'); ctx._vcapPrbAdd();
ok(EST.prb.length===1,'prueba duplicada no se agrega (dedup)');
ctx._vcapEditPrb(EST.prb[0].id); ok(V.prb.build&&V.prb.build._editId,'editar prueba abre builder');
ctx._vcapPrbB('res','Negativo'); ctx._vcapPrbAdd(); ok(EST.prb.length===1&&EST.prb[0].resultado==='Negativo','editar prueba cambia resultado sin duplicar');

// ---------- profundas no palpables (se conserva) ----------
const catR=ctx._vcapCat('rodilla'); const deep=ctx._vcapDeepNote(catR);
ok(catR.prof&&catR.prof.length? /Pruebas especiales/.test(deep):true,'aviso de profundas breve y contextual');

console.log('REDISEÑO v2:  PASS='+P+'  FAIL='+F);
if(F){ console.log('FALLOS:'); fail.forEach(m=>console.log(' -',m)); process.exit(1);} else console.log('✅ 10 puntos de simplificación verificados');
